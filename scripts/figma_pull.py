"""피그마 파일에서 디자인 원본을 받아 design/<폴더>/에 둔다(디자인 자료를 다시 받을 때마다 같은 방법으로).

    uv run --no-project python scripts/figma_pull.py <파일 키> design/2026-12-03-figma [--images]

- 토큰: 환경 변수 FIGMA_TOKEN(없으면 Windows 사용자 환경 변수). 출력·저장하지 않는다.
- 받는 것(git에 넣는다): screens.json(최종 HF 화면 id·이름·크기·섹션), components.json(화면마다 부품 인스턴스·속성·크기,
  2026-12-01 인계본과 같은 모양이라 둘을 비교할 수 있다), specs/*.md(디자이너가 텍스트로 쓴 '개발 명세'),
  meta.json(파일 이름·고친 시각·버전).
- --images: 화면 PNG를 screens/<id>.png로(용량이 커서 git에서 뺀다, .gitignore).
- 변수(variables.json)는 피그마 API로 받을 수 없어(Enterprise 권한) 디자이너가 플러그인으로 내보낸 것을 그대로 둔다.
"""
from __future__ import annotations

import argparse
import json
import os
import re
import sys
import urllib.request
from pathlib import Path

API = "https://api.figma.com/v1"
HF_PAGE_PREFIX = "최종 프로토타입"
SPEC_NAME = re.compile(r"^(개발 명세|개발 인계)")


def token() -> str:
    value = os.environ.get("FIGMA_TOKEN")
    if not value and sys.platform == "win32":
        import winreg

        with winreg.OpenKey(winreg.HKEY_CURRENT_USER, "Environment") as key:
            value = winreg.QueryValueEx(key, "FIGMA_TOKEN")[0]
    if not value:
        sys.exit("FIGMA_TOKEN이 없습니다.")
    return value


def get(path: str, tok: str) -> bytes:
    request = urllib.request.Request(path if path.startswith("http") else API + path, headers={"X-Figma-Token": tok})
    with urllib.request.urlopen(request, timeout=600) as response:
        return response.read()


def walk(node: dict):
    yield node
    for child in node.get("children", []):
        yield from walk(child)


def texts(node: dict) -> str:
    return "".join(n.get("characters", "") for n in walk(node) if n["type"] == "TEXT" and n.get("visible", True))


def screens_of(page: dict) -> list[tuple[dict, str]]:
    """최종 HF 페이지의 화면 프레임(이름에 '|')과 그 섹션 이름."""
    found: list[tuple[dict, str]] = []

    def visit(node: dict, section: str) -> None:
        for child in node.get("children", []):
            if child["type"] == "FRAME" and "|" in child.get("name", ""):
                found.append((child, section))
            elif child["type"] in ("SECTION", "GROUP"):
                visit(child, child["name"] if child["type"] == "SECTION" else section)

    visit(page, "")
    return found


def size(node: dict) -> tuple[float, float]:
    box = node.get("absoluteBoundingBox") or {}
    return round(box.get("width", 0), 2), round(box.get("height", 0), 2)


def component_name(instance: dict, components: dict, sets: dict) -> str:
    meta = components.get(instance.get("componentId", ""), {})
    set_id = meta.get("componentSetId")
    return sets.get(set_id, {}).get("name") or meta.get("name") or instance.get("name", "")


def safe(name: str) -> str:
    return re.sub(r'[\\/:*?"<>|]', "_", name).strip()


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("file_key")
    parser.add_argument("out", type=Path)
    parser.add_argument("--images", action="store_true")
    args = parser.parse_args()
    tok = token()
    out: Path = args.out
    out.mkdir(parents=True, exist_ok=True)

    data = json.loads(get(f"/files/{args.file_key}?geometry=omit", tok))
    components, sets = data.get("components", {}), data.get("componentSets", {})
    pages = data["document"]["children"]
    hf = next(p for p in pages if p["name"].startswith(HF_PAGE_PREFIX))

    screen_rows, instance_rows = [], []
    for frame, section in screens_of(hf):
        width, height = size(frame)
        screen_rows.append({"id": frame["id"], "name": frame["name"], "section": section, "width": width, "height": height})
        for node in walk(frame):
            if node["type"] != "INSTANCE" or node is frame:
                continue
            w, h = size(node)
            instance_rows.append({
                "nodeId": node["id"], "screenId": frame["id"], "name": component_name(node, components, sets),
                "properties": node.get("componentProperties", {}), "width": w, "height": h,
            })

    specs = out / "specs"
    specs.mkdir(exist_ok=True)
    spec_rows = []
    for page in pages:
        for node in walk(page):
            if node["type"] != "SPEC_BLOCK" and SPEC_NAME.match(node.get("name", "")):
                body = texts(node)
                (specs / f"{safe(node['name'])}.md").write_text(body, encoding="utf-8", newline="\n")
                spec_rows.append({"id": node["id"], "name": node["name"], "page": page["name"], "chars": len(body)})

    def dump(name: str, value: object) -> None:
        (out / name).write_text(json.dumps(value, ensure_ascii=False, indent=1) + "\n", encoding="utf-8", newline="\n")

    dump("screens.json", screen_rows)
    dump("components.json", instance_rows)
    dump("meta.json", {"file_key": args.file_key, "name": data.get("name"), "lastModified": data.get("lastModified"),
                       "version": data.get("version"), "specs": spec_rows})
    print(f"화면 {len(screen_rows)}개, 부품 {len(instance_rows)}개, 명세 {len(spec_rows)}개 → {out}")

    if args.images:
        folder = out / "screens"
        folder.mkdir(exist_ok=True)
        ids = [row["id"] for row in screen_rows]
        for start in range(0, len(ids), 40):
            batch = ids[start:start + 40]
            urls = json.loads(get(f"/images/{args.file_key}?ids={','.join(batch)}&format=png&scale=1", tok))["images"]
            for node_id, url in urls.items():
                if url:
                    (folder / f"{node_id.replace(':', '-')}.png").write_bytes(get(url, tok))
        print(f"화면 그림 {len(list(folder.glob('*.png')))}장 → {folder}")


if __name__ == "__main__":
    main()
