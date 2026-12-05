# 디자인 HTML 원본

디자인 팀원이 피그마에서 내보낸 프로토타입 HTML을 **받은 그대로** 보관한다. 이 폴더의 파일은 고치지 않는다.

## 새 디자인을 받았을 때

1. `design/YYYY-MM-DD[-설명]/` 폴더를 만들고 HTML과 에셋을 그대로 넣는다.
2. 직전 버전과 비교한다: `git diff --no-index design/<이전 폴더> design/<새 폴더>`
3. 화면·상태(설계서 9.3: 초기·정보 부족·생성 중·완료·실패·수정)를 대조해 API가 바뀌어야 하는지 먼저 정리한다.
4. API가 바뀌면 백엔드 `app/schemas/`를 고치고 `npm --prefix frontend run gen:api`로 프론트 타입을 다시 만든다.
5. React 컴포넌트에 바뀐 화면만 반영한다.

## 개발 화면을 피그마로 가져가기 (html.to.design)

1. 미리보기 주소를 연다. 버셀 정식 주소의 `/preview`를 쓰고, PR이면 그 PR의 미리보기 주소에 `/preview`를 붙인다.
   - 로컬에서는 `npm --prefix frontend run dev`를 켜고 `http://localhost:5173/preview`를 연다.
2. 피그마에서 html.to.design 플러그인으로 그 주소를 가져온다.
   - 로컬 주소는 플러그인의 Chrome 확장으로 현재 페이지를 가져온다.
   - 프레임마다 `data-screen` 이름표(예: `question-desktop`)가 붙어 있다.
3. 피그마에서 수정한다. 색·글꼴·간격처럼 여러 화면에 걸친 값을 바꿨다면 바꾼 값을 따로 적어 개발에 넘긴다.
   - 그 값은 `frontend/src/styles/tokens.css` 한 곳에서 고친다.
4. 수정본을 HTML로 내보내 새 `design/YYYY-MM-DD[-설명]/` 폴더에 넣는다.
5. 개발은 위 "새 디자인을 받았을 때" 절차로 바뀐 화면을 반영한다.

## 받은 디자인 기록

- `2026-12-05-fi/`: 같은 Figma의 2026-12-05 13:45 판(`scripts/figma_pull.py`). 디자이너가 프리뷰와 비교한 수정 명세 `specs/개발 명세 · 데스크톱 프리뷰 수정사항 전체 · 12.05.md`(18개 항목, 비교 프레임 3073:*), 명세 15개의 12.05 추가절(C01 카드 오른쪽 화살표, 아이콘 circle-help·arrow-right, 제안서·IR 8단계 표시), 토큰 내보내기 `design-tokens.tokens.json`(12-03 `variables.json` 대비 제안서 진행 라벨 글자 2개만 추가). 화면 157개(C01 활성화 복사본 1571:22884 삭제), 기존 부품 속성 변경 없음.

- `2026-12-03-figma/`: 시현 Figma "개발자와 소통"(`HnvyHauYU2VpwusW2xonsx`, 2026-12-04 09:24 판)을 `scripts/figma_pull.py`로 받은 것. 최종 HF 화면 목록 `screens.json`(158개, 12-01 인계본 157개 + `1571:22884` C01 활성화), 화면별 부품 `components.json`(12-01 인계본과 같은 모양: 두 판의 부품 1,936개는 속성·크기가 모두 같다), 디자이너가 텍스트로 쓴 개발 명세 `specs/*.md`(38개: HF 섹션 01~19·전체 색인·Foundation·Component), 변수 `variables.json`(디자이너가 Figma Design Tokens 플러그인으로 내보냄, API로는 받을 수 없다). 화면 그림은 `--images`로 `screens/`에 받고 git에서 뺀다(약 63MB). 다시 받을 때: `uv run --no-project python scripts/figma_pull.py HnvyHauYU2VpwusW2xonsx design/<새 폴더> --images`(토큰은 환경 변수 `FIGMA_TOKEN`). 명세의 '기준 우선순위'(최종 HF 실제값 → 명세 실측 → 공통 가이드)와 이 저장소의 규칙(기능·문구는 앱 기준, 디자인에만 있는 기능은 만들지 않는다)을 함께 따른다.

- `2026-12-01-sihyeon-handoff/`: 시현 Figma 페이지 `1448:28`의 개발 인계 패키지(157개 화면). 받은 패키지에서 큰 파일 셋은 넣지 않았다: `design/snapshot.json`(19MB, Figma 레이어 원본 데이터), `src/data/design.js`(6MB, 같은 데이터를 JS로 묶은 것), `assets/fonts/NotoSansKR-Variable.ttf`(10MB, 앱은 Google Fonts로 불러온다). 이 셋이 없어 `index.html`·`handoff.html` 프로토타입은 이 폴더만으로는 돌지 않는다. 원본은 디자이너가 보낸 패키지에 있다. 이 버전부터 **화면 모양만 맞추고 기능은 지금 앱 기준**으로 둔다(디자인에만 있는 기능은 만들지 않고, 맞지 않으면 디자인을 앱 기능에 맞춘다).
