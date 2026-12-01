# 남은 시간 표시(묶음 C1) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 초안 만들기·고쳐 달라고 말하기를 기다리는 동안 생성 중 화면에 예상 남은 시간과 진행 막대를 보인다. 예상은 실제로 걸린 시간 기록에서 계산한다.

**Architecture:** 생성(`generate`)·고쳐 쓰기(`refine`)가 성공하면 라우터가 걸린 시간을 `TimingStore`(메모리·SQLite·Postgres, 계약 테스트)에 남긴다. `GET /api/v1/coaching/estimates?task=`가 순수 함수 `estimate_seconds`(최근 20건의 75번째 백분위, 5건 미만이면 기본값)로 초를 낸다. 프론트는 요청 시작 시각과 예상 초로 순수 함수 `remainingView`가 문구·막대 값을 정하고 `GeneratingMain`이 1초마다 다시 그린다.

**Tech Stack:** FastAPI + Pydantic v2 + psycopg/sqlite3(pytest), React + TypeScript(vitest).

설계: `docs/superpowers/specs/2026-11-27-usability-feedback-design.md` 4.1·4.2(4.3 미디어 작업은 이 계획 범위가 아니다 — 묶음 D와 함께). 브랜치 `task/53-remaining-time`.

## Global Constraints

- 기록하는 종류는 `generate`·`refine` 둘(이미지·영상은 묶음 D). 성공한 요청만 기록한다(실패·422·502·503은 기록하지 않는다). 기록이 실패해도 요청은 성공으로 끝난다(로그만).
- 걸린 시간 = 라우터가 잰 그 요청의 벽시계 시간(ms, `time.monotonic()`), 잠금 대기 제외(잠금 안에서 잰다).
- 예상: 같은 종류·과제·제공자 이름의 최근 20건, 75번째 백분위(nearest-rank: 오름차순 정렬 후 `ceil(0.75 × n)`번째), 초로 올림. 5건 미만이면 기본값. 기본값: 실제 제공자 `generate` 60초·`refine` 45초, Mock(제공자 이름 `mock`) 둘 다 3초.
- API: `GET /api/v1/coaching/estimates?task={task}` → `{"generate": int, "refine": int}`(초, 1 이상). 없는 과제 404. 사용자 헤더(`X-Client-Id`) 없이 읽힌다(개인 정보 없음, `GET /glossary`와 같다). 응답 모델 `Estimates(ContractModel)`.
- 화면 문구(정확히):
  - 예상 안: `예상 남은 시간 약 {t}` — t는 남은 초를 5초 단위로 내림(최소 5초), 60초 이상이면 `{m}분` 또는 `{m}분 {s}초`(s가 0이면 생략). 막대 = 경과/예상 × 100, 정수로 내림, 최대 95.
  - 예상 초과(예상 < 경과 ≤ 예상×2): `예상보다 조금 더 걸려요. 거의 다 됐어요.` 막대 95.
  - 예상 2배 초과: `예상보다 오래 걸리고 있어요. 입력한 내용은 그대로 있어요.` 막대 95.
  - 예상을 모르면(불러오기 실패) 남은 시간 줄과 막대를 그리지 않는다(지금 화면 그대로).
- 막대는 `role="progressbar"`, `aria-valuemin=0`·`aria-valuemax=100`·`aria-valuenow`·`aria-valuetext`(남은 시간 문구). 매초 바뀌는 글은 화면 읽기에 계속 읽히지 않게 `aria-live` 영역에 넣지 않는다(기존 `role="status"` 문장은 그대로).
- 프론트 규칙: 판단은 순수 함수, 상태는 reducer만, screens·components는 props만(시계 틱은 부품 안 UI 상태로 허용), 원시 값은 `tokens.css`에만.
- 비용 0(Mock), 한국어 커밋, AI 공동저자·생성 표기 금지, push 금지.

---

### Task 1: 백엔드 — 기록 저장소, 예상 계산, 경로

**Files:**
- Create: `backend/app/core/timings.py` (`Timing`, `TimingStore` 계약, `InMemoryTimingStore`, `SqliteTimingStore`), Postgres 구현은 `backend/app/core/postgres.py`에 `PostgresTimingStore`
- Modify: `backend/app/core/storage.py` (`Storage.timings`, `build_storage` 세 갈래)
- Modify: `backend/app/main.py` (`app.state.timings`)·`backend/app/api/deps.py` (`Timings` 의존성)
- Create: `backend/app/harness/estimate.py` (순수: `estimate_seconds`, `default_seconds`)
- Modify: `backend/app/api/coaching.py` (generate·refine 기록, `GET /estimates`), `backend/app/schemas/`(`Estimates`)
- Test: `backend/tests/test_timing_store_contract.py`(모든 구현, Postgres는 기존 계약 테스트처럼 `pgserver`/`TEST_DATABASE_URL`), `backend/tests/test_estimate.py`, `backend/tests/test_api_estimates.py`, 인수 `backend/tests/acceptance/test_tc12_remaining_time.py` + `docs/test-cases.yaml` 행(TC12-1)

**Interfaces (Produces):**
- `class Timing(BaseModel)`: `kind: Literal["generate", "refine"]`, `task_type: str`, `provider: str`, `model: str | None`, `duration_ms: int (ge=0)`, `at: datetime = utcnow`
- `class TimingStore(Protocol)`: `def add(self, timing: Timing) -> None`, `def recent(self, kind: str, task_type: str, provider: str, limit: int = 20) -> list[int]`(duration_ms, 최근 것부터)
- `def estimate_seconds(recent_ms: Sequence[int], default: int) -> int`
- `def default_seconds(kind: str, provider: str) -> int`
- `class Estimates(ContractModel)`: `generate: int`, `refine: int`

- [ ] **Step 1: 실패하는 테스트**
  - `test_estimate.py`: 4건이면 기본값, 5건 `[1000, 2000, 3000, 4000, 10000]` → 4초(ceil(3.75)=4번째=4000ms), 1001ms만 다섯 → 2초(올림), 기본값 표(실제 60/45, mock 3/3).
  - 계약: 추가한 순서와 상관없이 `recent`가 `at` 최근 순, `limit` 지킴, 종류·과제·제공자가 다르면 섞이지 않음. SQLite는 같은 파일을 다시 열어도 남음.
  - API: Mock 앱으로 `GET /estimates?task=product_planning` → `{"generate": 3, "refine": 3}`, 헤더 없이 200, 없는 과제 404(`{"detail": …}`). 생성 한 번 성공 뒤 `timings.recent("generate", "product_planning", "mock")` 길이 1, 생성 실패(제공자가 예외를 내는 가짜 제공자, 기존 테스트 도우미 사용)면 0, refine 성공이면 refine 기록 1.
  - 인수 TC12-1(`flow.py` 순서): 같은 과제로 결과를 다섯 번 만들면 예상이 기본값에서 기록 기반 값으로 바뀐다(`timings`에 큰 값을 직접 넣어 예상이 그 값이 됨을 본다 — 실제 시간은 Mock이라 0에 가깝다).
- [ ] **Step 2: 실패 확인**.
- [ ] **Step 3: 구현** — 라우터:

```python
@router.post("/sessions/{session_id}/generate", ...)
def generate(session_id: str, registry: Registry, store: Store, locks: Locks, timings: Timings, owner: Owner) -> ResultView:
    with _session_update(locks, registry, store, session_id, owner) as (state, harness):
        started = time.monotonic()
        harness.generate(state)
        elapsed = _elapsed_ms(started)
    _record(timings, "generate", state, harness, elapsed)
    return to_result_view(...)
```

  `_record`(라우터 모듈의 작은 함수): `Timing(kind, task_type=state.task_type, provider=harness의 LLM 제공자 이름, model=그 단계(generate/refine)의 마지막 trace 항목 model, duration_ms=elapsed)`를 `add`하고 예외는 `logger.exception` 후 삼킨다. 생성이 `FAILED`로 끝난 경우(예외 없이 실패 상태)는 기록하지 않는다 — 버전 수가 늘었을 때만 기록한다(들어가기 전 `len(state.versions)`와 비교). 제공자 이름을 하네스에서 얻는 방법은 기존 코드(`HarnessRegistry`·`BaseHarness`의 provider 속성, `LimitedProvider.name`)를 보고 가장 단순한 것을 쓴다. `GET /estimates`는 `registry`로 과제 존재를 확인(없으면 기존 과제 404 문구)하고 `app.state.llm.name`을 제공자로 쓴다. 표 이름 `timings`, 열 `kind, task_type, provider, model, duration_ms, at`, 조회용 색인 `(kind, task_type, provider, at)`.
- [ ] **Step 4: 통과 확인** — `uv run --directory backend pytest -q`(전체).
- [ ] **Step 5: 커밋** — `git commit -m "생성·고쳐 쓰기 걸린 시간 기록과 예상 시간 경로"`

### Task 2: 프론트 — 남은 시간 계산·생성 중 화면

**Files:**
- Run: `npm --prefix frontend run gen:api`
- Create: `frontend/src/lib/remaining.ts`·`remaining.test.ts` (`remainingView`)
- Modify: `frontend/src/api/coaching.ts` (`getEstimates(task)`)
- Modify: `frontend/src/app/requests.ts` (`Call.generating: GenerationKind | null`, `createRunner(dispatch, now = Date.now)`가 `requested`에 `startedAt` 실음), `app/state.ts` (`Inflight.generating: GenerationKind | null`, `Inflight.startedAt: number`, `estimates: Record<string, Estimates>`, 액션 `estimatesLoaded`), `app/handlers.ts` (생성 `"generate"`, refine `"refine"`, 나머지 `null` — `PLAIN.generating: null`), `app/screenModel.ts` (`kind: "generating"`에 `generation: GenerationKind`·`startedAt`·`estimateSeconds: number | null`), `app/App.tsx` (세션의 과제 예상이 없으면 한 번 불러오는 effect — 실패하면 조용히 넘어가고 다시 부르지 않는다, 같은 과제를 받는 중 두 번 부르지 않는다: `glossary` 불러오기 패턴)
- Modify: `frontend/src/screens/GenerationScreens.tsx` (`GeneratingMain` props `generation`, `startedAt`, `estimateSeconds`, `now?`), `app/view.tsx`
- Modify: `frontend/src/styles/screens.css` (막대), `preview/frames.tsx`·`fixtures.ts` (프레임 `generating-remaining`·`generating-over`·`generating-long`, `now`를 고정해 그린다), 관련 테스트(`state.test.ts`·`requests` 테스트·`screenModel.test.ts`·`handlers.test.ts`·`components.test.tsx`·`acceptance/tc1.test.ts`가 `generating: true`를 쓰면 종류로)

**Interfaces:**
- Consumes: Task 1의 `Estimates` 생성 타입, `GET /api/v1/coaching/estimates?task=`.
- Produces: `type GenerationKind = "generate" | "refine"`, `type RemainingView = { text: string; percent: number }`, `function remainingView(startedAt: number, now: number, estimateSeconds: number | null): RemainingView | null`.

- [ ] **Step 1: 실패하는 테스트**
  - `remaining.test.ts`(예상 40초 기준): 경과 0 → `예상 남은 시간 약 40초`, 0%; 경과 12초 → 남은 28 → 25초로 내림, 30%; 경과 38초 → 최소 `5초`, 95%; 예상 90초·경과 0 → `약 1분 30초`; 예상 120·경과 0 → `약 2분`; 경과 41초 → 초과 문구, 95; 경과 81초 → 2배 초과 문구, 95; `estimateSeconds` null → null. 경계: 경과 = 예상 → 아직 '예상 안'(남은 0 → 최소 5초), 경과 = 예상×2 → 초과 문구.
  - reducer: `requested`가 `startedAt`·`generating` 종류를 inflight에 싣고, `estimatesLoaded`가 그 과제 값을 둔다. 화면 모델: 생성 중이면 `generation`·`startedAt`·그 과제 그 종류의 `estimateSeconds`(없으면 null).
  - handlers: 생성은 `generating: "generate"`, refine은 `"refine"`, 다른 요청은 `null`.
  - `GeneratingMain`(`renderToString`, `now` 고정): 예상이 있으면 남은 시간 문구와 `role="progressbar"`(`aria-valuenow`), 없으면 둘 다 없음. refine이면 머리말을 "고쳐 쓰는 중"·제목 "요청한 내용으로 초안을 고치고 있어요"로(생성은 지금 문구 그대로).
- [ ] **Step 2: 실패 확인**.
- [ ] **Step 3: 구현** — `GeneratingMain`은 `now`가 없을 때만 `useEffect`로 1초마다 `Date.now()`를 상태에 넣어 다시 그린다(언마운트 때 `clearInterval`). 막대 모양: 높이 `--space-2`, 배경 `--color-soft`, 채움 `--color-accent`, 모서리 `--radius-md`(새 원시 값이 필요하면 `tokens.css`에 더한다).
- [ ] **Step 4: 통과 확인** — `npm --prefix frontend test`, `npm --prefix frontend run build`, `uv run --directory backend pytest tests/test_plain_words.py -q`.
- [ ] **Step 5: 커밋** — `git commit -m "생성 중 화면에 예상 남은 시간과 진행 막대"`
