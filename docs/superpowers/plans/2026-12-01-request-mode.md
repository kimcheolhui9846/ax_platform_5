# 요청 화면 모드 전환 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 요청 화면 패널 안에서 코칭 방식(빠른/스탠다드/정밀)을 고르고 '코칭 시작'으로 바로 세션을 만든다. 따로 있던 모드 화면은 없앤다.

**Architecture:** 프론트만 바뀐다. `RequestScreen`이 기존 `ChoiceCards`로 모드를 고르고(부품 안 상태) `onStart(mode)`를 부른다. `view.tsx`가 그것을 기존 `on.pickMode(task, mode)`에 잇는다. 그다음 주소 종류 `mode`·화면 모델 `kind: "mode"`·`ModeScreen`·`submitRequest`·`editRequest`를 지우고, 예전 주소 `#/{task}/mode…`는 `parseRoute`가 `request`로 읽는다.

**Tech Stack:** React 18 + TypeScript, vitest(`renderToString`, `testing/shallow.ts`).

설계: `docs/superpowers/specs/2026-12-01-design-v3-features-design.md` A장. 브랜치 `task/50-request-mode`(이미 있음).

## Global Constraints

- 모드 이름은 `MODE_COPY[mode].name` 그대로('빠른'·'스탠다드'·'정밀'). 요약 줄은 `` `${name} · ${headline}` ``, 질문 수는 쓰지 않는다.
- 기본 선택은 `RECOMMENDED_MODE`, 양식(`form.modes`)에 없으면 첫 모드. 순서는 `form.modes` 순서.
- '코칭 시작' 막는 조건: 글이 공백뿐 · `acknowledged` false · `carryFailed` · `busy`. 요청 중 버튼 글자 "코칭을 준비하는 중…".
- 설명 문장은 "질문이나 아이디어를 보내 주세요. 코칭 방식을 고르고 시작해요."
- screens·components는 props만 받는다(고른 모드 같은 부품 안 UI 상태는 예외). CSS 원시 값은 `tokens.css`에만, 다른 CSS는 `var(--…)`만(`tokens.test.ts`).
- 모바일(`@container app` ≤719px)에서 가로 넘침 없음. 모드 줄은 세 칸 균등 한 줄.
- 한국어 커밋, AI 공동저자·생성 표기 금지, push 금지. `design/`은 고치지 않는다.
- 확인: `npm --prefix frontend test`, `npm --prefix frontend run build`.

---

### Task 1: 요청 화면에 모드 전환과 '코칭 시작'

**Files:**
- Modify: `frontend/src/screens/RequestScreen.tsx`
- Modify: `frontend/src/screens/RequestScreen.test.tsx`
- Modify: `frontend/src/app/view.tsx` (case `"request"`만)
- Modify: `frontend/src/styles/screens.css` (`.request-mode` 규칙 추가)
- Modify: `frontend/src/styles/inventory.css` → `frontend/src/styles/base.css` (ChoiceCards 공용 규칙 옮김)
- Create/Modify: `frontend/src/lib/modes.ts`, `frontend/src/lib/modes.test.ts`
- Modify: `frontend/src/preview/frames.tsx` (`request-precise` 프레임 추가)

**Interfaces:**
- Consumes: `ChoiceCards<T>`(`components/ChoiceCards.tsx`: `legend`, `options: {value,label}[]`, `value`, `disabled?`, `onChange`), `MODE_COPY`·`RECOMMENDED_MODE`(`lib/modes.ts`), `CoachingMode`·`TaskForm`(`api/types`; `form.modes`는 `{ mode: CoachingMode, ... }[]`).
- Produces: `RequestScreen` props — `onSubmit` 삭제, `onStart: (mode: CoachingMode) => void` 추가, `initialMode?: CoachingMode` 추가(미리보기용). 순수 함수 `export function defaultMode(modes: CoachingMode[]): CoachingMode`를 `lib/modes.ts`에 둔다.

- [ ] **Step 1: 실패하는 테스트 쓰기**

`lib/modes.test.ts`(없으면 만든다)에:

```ts
import { describe, expect, it } from "vitest";
import { defaultMode } from "./modes";

describe("defaultMode", () => {
  it("추천 모드가 있으면 그것, 없으면 첫 모드", () => {
    expect(defaultMode(["quick", "standard", "precise"])).toBe("standard");
    expect(defaultMode(["quick", "precise"])).toBe("quick");
  });
});
```

`RequestScreen.test.tsx`: `draw`가 `onSubmit` 대신 `onStart={noop}`을 넘기고 `acknowledged`·`draft`·`busy`·`carryFailed`·`initialMode`를 바꿀 수 있게 객체 인자로 바꾼다(`draw({ guideAutoOpen: true })` 식, 기본값 지금과 같음). 기존 "큰 패널" 순서 테스트의 `"요청 전송 ↑"`를 `"코칭 방식"`, `"코칭 시작"`으로 바꿔 순서를 `["내 질문 · 의견", "이 문장 넣기", "코칭 방식", "스탠다드 · 단계별로 함께 구체화해요", "코칭 시작", "외부 AI 전송 안내", "확인했어요"]`로 확인한다. 새 테스트:

```ts
describe("RequestScreen 코칭 방식", () => {
  it("양식의 모드를 라디오로 보이고 기본은 스탠다드다", () => {
    const html = draw({});
    for (const name of ["빠른", "스탠다드", "정밀"]) expect(html).toContain(`<span>${name}</span>`);
    expect(html).toMatch(/<input[^>]*value="standard"[^>]*checked/);
  });
  it("initialMode가 있으면 그 모드와 요약 줄", () => {
    const html = draw({ initialMode: "precise" });
    expect(html).toMatch(/<input[^>]*value="precise"[^>]*checked/);
    expect(html).toContain("정밀 · 배경과 조건까지 깊이 살펴봐요");
  });
  it("글·안내 확인이 있어야 코칭 시작을 누를 수 있다", () => {
    const button = (html: string) => html.match(/<button[^>]*>코칭 시작<\/button>/)?.[0] ?? "";
    expect(button(draw({ draft: "향초", acknowledged: true }))).not.toContain("disabled");
    expect(button(draw({ draft: "", acknowledged: true }))).toContain("disabled");
    expect(button(draw({ draft: "향초", acknowledged: false }))).toContain("disabled");
    expect(button(draw({ draft: "향초", acknowledged: true, carryFailed: true }))).toContain("disabled");
  });
  it("요청 중에는 준비 중 글자로 막는다", () => {
    expect(draw({ draft: "향초", acknowledged: true, busy: true })).toMatch(/<button[^>]*disabled[^>]*>코칭을 준비하는 중…<\/button>/);
  });
});
```

`makeForm()`의 `modes`가 세 모드가 아니면 테스트에서 `makeForm({ modes: ... })`로 맞춘다(`testing/factories.ts`를 먼저 확인). 정확한 속성 순서가 정규식과 다르면 정규식을 `[^>]*` 양쪽으로 넉넉히 고친다.

- [ ] **Step 2: 실패 확인** — `npm --prefix frontend test -- RequestScreen modes` → FAIL(`defaultMode` 없음, '코칭 시작' 없음).

- [ ] **Step 3: 구현**

`lib/modes.ts`에:

```ts
/** [순수] 요청 화면에서 처음 고른 모드. 추천 모드가 양식에 있으면 그것, 없으면 첫 모드. */
export function defaultMode(modes: CoachingMode[]): CoachingMode {
  return modes.includes(RECOMMENDED_MODE) ? RECOMMENDED_MODE : modes[0];
}
```

`RequestScreen.tsx` 바꿀 곳:
- props: `onSubmit` → `onStart: (mode: CoachingMode) => void`, `initialMode?: CoachingMode`.
- `const modes = form.modes.map((m) => m.mode); const [mode, setMode] = useState<CoachingMode>(initialMode ?? defaultMode(modes));`
- 설명 문장을 Global Constraints 문구로.
- Composer: `submitLabel={busy ? "코칭을 준비하는 중…" : "코칭 시작"}`, `busy={busy}`, `canSubmit={acknowledged && !carryFailed}`, `onSubmit={() => onStart(mode)}`. children = 예시(지금 그대로) 다음에:

```tsx
<div className="request-mode stack8">
  <ChoiceCards legend="코칭 방식" options={modes.map((m) => ({ value: m, label: MODE_COPY[m].name }))} value={mode} disabled={busy} onChange={setMode} />
  <p className="small muted">{`${MODE_COPY[mode].name} · ${MODE_COPY[mode].headline}`}</p>
</div>
```

- 머리말 주석: "01 내 요청: 하고 싶은 이야기를 쓰고 코칭 방식을 골라 시작한다. 글은 초안으로 남고, '코칭 시작'이 세션을 만든다."

`view.tsx` case `"request"`: `onSubmit={() => on.submitRequest(task)}` → `onStart={(mode) => on.pickMode(task, mode)}`. (`submitRequest` 핸들러 자체는 Task 2에서 지운다.)

`screens.css`(`.request-example` 근처)에 — 세 칸 균등, 붙은 버튼 줄:

```css
.request-mode .choice-cards-row { display: grid; grid-template-columns: repeat(auto-fit, minmax(0, 1fr)); gap: 0; }
.request-mode .choice-card { justify-content: center; border-radius: 0; }
.request-mode .choice-card:first-child { border-radius: var(--radius-md) 0 0 var(--radius-md); }
.request-mode .choice-card:last-child { border-radius: 0 var(--radius-md) var(--radius-md) 0; }
.request-mode .choice-card + .choice-card { margin-left: calc(-1 * var(--line-width)); }
.request-mode .choice-card.is-checked { position: relative; }
```

`ChoiceCards` 공용 규칙(`.choice-cards`·`.choice-cards-row`·`.choice-card…`, 지금 `styles/inventory.css` 167~180줄)은 이제 코칭·재고가 함께 쓰므로 `styles/base.css` 끝으로 그대로 옮긴다(값 변경 없음, `main.tsx`·`preview/main.tsx` 모두 base.css를 먼저 불러온다). 위 `.request-mode` 규칙은 선택자가 더 구체적이라 이긴다. 원시 값 금지.

`preview/frames.tsx`: `request` 프레임 다음에 같은 모델로 `frame("request-precise", "01 내 요청 · 정밀 고름", request, …)` — 프레임이 `AppView`로 그리므로 `initialMode`를 넘길 길이 없으면, 화면 모델 `kind: "request"`에 `initialMode?`를 두지 말고 대신 `dialogFrame`처럼 `RequestScreen`을 직접 그리는 작은 프레임 함수를 쓴다(`frames.tsx`의 기존 패턴을 따른다). 어느 쪽이든 앱 화면 모델(`screenModel.ts`)에는 모드 값을 넣지 않는다.

- [ ] **Step 4: 통과 확인** — `npm --prefix frontend test`, `npm --prefix frontend run build` → 모두 PASS.

- [ ] **Step 5: 커밋**

```bash
git add frontend/src/screens/RequestScreen.tsx frontend/src/screens/RequestScreen.test.tsx frontend/src/lib/modes.ts frontend/src/lib/modes.test.ts frontend/src/app/view.tsx frontend/src/styles/screens.css frontend/src/styles/base.css frontend/src/styles/inventory.css frontend/src/preview/frames.tsx
git commit -m "요청 화면에서 코칭 방식을 고르고 바로 시작"
```

### Task 2: 모드 화면·주소 없애기, 예전 주소는 요청으로

**Files:**
- Delete: `frontend/src/screens/ModeScreen.tsx`
- Modify: `frontend/src/lib/routes.ts`, `lib/routes.test.ts`
- Modify: `frontend/src/lib/shell.ts`, `lib/shell.test.ts`
- Modify: `frontend/src/app/screenModel.ts`, `app/screenModel.test.ts`
- Modify: `frontend/src/app/handlers.ts`, `app/handlers.test.ts`
- Modify: `frontend/src/app/view.tsx`, `app/view.test.tsx`, `app/load.test.ts`, `app/state.test.ts`
- Modify: `frontend/src/preview/frames.tsx`, `preview/frames.test.tsx`, `preview/handlers.ts`
- Modify: `frontend/src/acceptance/tc1.test.ts`
- Modify: `frontend/src/screens/ConfirmScreen.tsx` ("03 / 답변 의미 확인" → "02 / 답변 의미 확인") 및 그 문구를 확인하는 테스트
- Modify: `docs/test-cases.yaml`(TC1-1 제목·`tests:` 줄), `CLAUDE.md`(routes 설명)

**Interfaces:**
- Consumes: Task 1의 `RequestScreen onStart`.
- Produces: `Route`에서 `{ name: "mode" }` 삭제. `CarryScreen = { task: string; from: CarrySource | null }`(`screen` 필드 삭제 — 이제 요청 화면 하나). `Handlers`에서 `submitRequest`·`editRequest` 삭제. `ScreenModel`에서 `kind: "mode"` 삭제.

- [ ] **Step 1: 실패하는 테스트 쓰기**

`routes.test.ts`에:

```ts
it("예전 모드 주소는 같은 과제·출처의 요청 화면이다", () => {
  expect(parseRoute("#/branding/mode")).toEqual({ name: "request", task: "branding", from: null });
  expect(parseRoute("#/branding/mode/from/s1/2")).toEqual({ name: "request", task: "branding", from: { sessionId: "s1", version: 2 } });
});
```

기존 테스트 가운데 `name: "mode"` 주소를 만들거나 `toHash`로 `/mode`를 기대하는 것은 지운다(위 테스트가 대신한다). `handlers.test.ts`: `submitRequest`·`editRequest` 테스트를 지우고, `dropCarry`는 요청 화면에서 `{ name: "request", task, from: null }`로 가는지 확인하는 기존 사례만 남긴다(470~484줄 근처의 모드 사례는 요청 화면 사례로 바꾸거나 지운다). `tc1.test.ts`: "요청 → 모드(다음)"과 "모드 → 첫 질문" 전환을 하나로 합친다:

```ts
{
  name: "요청 → 첫 질문(코칭 시작, 세션 만들기 응답)",
  from: at(REQUEST, { form: FORM }),
  actions: [requested(1, null), { type: "sessionLoaded", seq: 1, session: ASKING, next: QUESTION, noticeConsumed: "product_planning", notice: null }],
  screen: "question:q_next",
},
```

그리고 `MODE` 상수를 지운다. TC1-1 테스트 이름의 "홈→요청→모드→질문"을 "홈→요청→질문"으로.

- [ ] **Step 2: 실패 확인** — `npm --prefix frontend test -- routes` → 예전 모드 주소 테스트 FAIL.

- [ ] **Step 3: 구현**

`routes.ts`:
- `Route`에서 `mode` 줄 삭제, 주석 "과제 화면(요청)은 세션 전이라 과제 이름으로…".
- `TASK_VIEWS`는 그대로 `new Set(["request", "mode"])`(예전 주소를 읽기 위해). 주석: `// "mode"는 예전 주소(모드 화면이 있던 때). 요청 화면으로 읽는다`.
- `taskView`를 `(task, from) => ({ name: "request", task, from })`로 바꾸고 부르는 두 곳에서 view 인자를 뺀다.
- `toHash`·`contextOf`·`taskOf`·`carryOf`·`carryScreenOf`에서 `mode` 분기를 지운다. `carryScreenOf`는 `route.name === "request" ? { task: route.task, from: route.from } : null`.

`handlers.ts`: `submitRequest`·`editRequest` 삭제. `dropCarry`는 `go({ name: "request", task, from: null })`. `Handlers` 타입(`view.tsx`의 정의)에서도 두 키 삭제.

`screenModel.ts`: `kind: "mode"` 타입 줄 삭제, `case "mode":` 삭제, 마지막 줄은 `return { kind: "request", ...data, guideAutoOpen: state.guideSeen[route.task] === false };`.

`shell.ts`: `routePhase`의 `case "mode":` 삭제.

`view.tsx`: `case "mode"` 블록과 `ModeScreen` import 삭제. `ModeScreen.tsx` 파일 삭제(`git rm`).

`preview/frames.tsx`: `mode` 상수와 `frame("mode", …)` 삭제. `preview/handlers.ts`(`NOOP_HANDLERS`)에서 두 키 삭제. `frames.test.tsx`가 프레임 id 목록을 확인하면 `mode`를 빼고 `request-precise`를 넣는다.

`ConfirmScreen.tsx`: "03 / 답변 의미 확인" → "02 / 답변 의미 확인".

`tsc`(build)가 남은 `"mode"` 참조를 모두 알려 준다 — 전부 지운다. 남은 문자열 `"mode"`가 모드 값(`CoachingMode`, `session.mode`)이면 그대로 둔다.

문서:
- `docs/test-cases.yaml`: TC1-1의 `title`과 `tests:` 줄에서 "요청→모드→질문"을 "요청→질문"으로(테스트 이름과 같게). 그 뒤 `uv run --directory backend pytest tests/test_test_cases_doc.py`로 위치 확인.
- `CLAUDE.md` 프론트 routes 설명: `` `#/{task}/mode`(세션 전) `` → `` `#/{task}/mode`(예전 주소, 요청 화면으로 읽음) ``, `` `#/{task}/mode/from/{세션}/{버전}` `` 도 같은 뜻으로. 이어가기 설명의 "출처(`from`)가 있는 요청·모드 화면이면 … 이때 모드 버튼은 막히고" → "출처(`from`)가 있는 요청 화면이면 … 이때 '코칭 시작'은 막히고".

- [ ] **Step 4: 통과 확인** — `npm --prefix frontend test`, `npm --prefix frontend run build`, `uv run --directory backend pytest tests/test_test_cases_doc.py` → 모두 PASS. `grep -rn '"mode"' frontend/src --include=*.ts --include=*.tsx`의 남은 결과가 모두 모드 값 또는 `TASK_VIEWS`인지 확인.

- [ ] **Step 5: 커밋**

```bash
git add -A frontend/src docs/test-cases.yaml CLAUDE.md
git commit -m "모드 화면 없앰: 예전 모드 주소는 요청 화면으로"
```

(이 저장소의 이 작업에는 다른 작업자가 없으므로 `frontend/src` 범위의 `git add -A`는 괜찮다. `ModeScreen.tsx` 삭제가 함께 들어가야 한다.)
