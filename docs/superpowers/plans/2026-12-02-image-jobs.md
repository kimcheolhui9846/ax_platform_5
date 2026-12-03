# 요청형 이미지 만들기 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 결과를 만들 때마다 이미지를 자동으로 그리던 것을 없애고, 사용자가 결과 화면에서 '이미지 만들기'를 누를 때만 백그라운드로 한 장을 만들어 진행 상태를 보여 주고, 다 되면 '결과에 넣기'로 결과에 붙인다. 사람마다 하루 한도를 둔다.

**Architecture:** 작업 기록(`MediaJob`)은 세션 상태(`SessionState.media_jobs`)에 둔다 — 세 저장소(메모리·SQLite·Postgres)에 그대로 남고, 세션 삭제·주인 검사도 따라온다. 요청은 세션 잠금 안에서 프롬프트를 만들고(가림 그대로) 작업을 `queued`로 저장한 뒤 `MediaRunner`(스레드 실행기)에 넘긴다. 실행기는 잠금 밖에서 이미지를 그리고, 잠금 안에서 세션을 다시 읽어 결과를 적는다. 결과에 넣기는 근거 반영과 같은 LLM 없는 새 버전(`media`)이다.

**Tech Stack:** FastAPI·Pydantic v2·`concurrent.futures`(백엔드), React·TypeScript·vitest(프론트).

설계: `docs/superpowers/specs/2026-11-27-usability-feedback-design.md` 4.3·5.2(이미지만).

## 결정 사항

- **영상은 이번 범위 밖**(README에 적어 둠, R2 필요). 종류(`kind`)는 `"image"` 하나지만 필드는 남겨 영상을 더할 자리로 둔다.
- **정책 키는 그대로 `image_generation`**, 뜻만 "이 과제에서 이미지 만들기를 쓸 수 있다"로 바꾸고 다섯 과제 모두 켠다(설계 5.2: 모든 과제 이미지). 생성·고쳐 쓰기는 더 이상 이미지를 그리지 않는다(`_produce`에서 `illustrate` 호출 제거).
- **서버 전체 하루 예산(`MEDIA_DAILY_BUDGET_USD`)은 만들지 않는다**(2026-12-01 사용자: BAZE 요금 상관없음). 사람마다 하루 한도만 둔다.
- **하루 한도는 저장된 작업에서 센다**(새 저장소 없음): 그 주인의 세션들(`list_by_owner`)의 `media_jobs` 중 한국 시간 오늘 만든 같은 종류 수. 작업을 지우면(세션 삭제) 수가 줄어드는 것은 받아들인다.
- **서버가 다시 시작돼 멈춘 작업**은 시작 때 훑지 않고 화면용으로 계산한다: 저장된 상태가 `queued`·`running`인데 실행기가 모르는 작업이면 `failed`와 문구로 보여 준다(순수 함수).
- **섹션 고르기 화면은 만들지 않는다.** API는 `section_order`(없으면 대표 섹션 `image_target`)를 받지만 화면은 늘 null을 보낸다.
- 걸린 시간은 기존 `timings`에 종류 `image`로 남기고 예상 시간(`GET /estimates`)에 `image`를 더한다(기본값: 실제 40초, Mock 3초).

## Global Constraints

- 문구(그대로):
  - 버튼 `이미지 만들기`, 확인 창 제목 `이미지를 만들까요?`, 본문 `결과의 첫 내용을 바탕으로 참고 이미지 한 장을 만들어요. 약 {t} 걸려요. 오늘 {남은}장 더 만들 수 있어요.`(t는 `remaining.ts`의 시간 글과 같은 규칙), 확인 `만들기`, 취소 `닫기`.
  - 작업 카드: 대기·만드는 중 `이미지를 만들고 있어요`(+ 남은 시간 줄, `remainingView`), 완료 `이미지가 준비됐어요` + 버튼 `결과에 넣기`(넣은 뒤 `결과에 넣었어요`, 버튼 없음), 실패 `이미지를 만들지 못했어요` + 버튼 `다시 만들기`.
  - 서버 문구(`messages.py`): 한도 초과 503 `오늘 만들 수 있는 이미지를 모두 만들었어요. 내일 다시 만들 수 있어요.`, 멈춘 작업 `서버가 다시 시작돼 멈췄어요. 다시 만들어 주세요.`, 그 밖 실패 `잠시 뒤 다시 만들어 주세요.`(2026-12-03 바꿈: 카드 제목과 같은 말이 겹쳐서), 이 과제에서 끈 종류 422 `이 작업에서는 이미지를 만들 수 없어요.`, 다 되지 않은 작업 넣기 422 `아직 다 만들지 않은 이미지예요.`.
- 설정: `MEDIA_DAILY_LIMIT_IMAGE`(양의 정수, 기본 10), `AI_MAX_CONCURRENT_MEDIA`(양의 정수, 기본 2).
- 한국 시간 하루: `Asia/Seoul` 날짜 기준(재고 월 한도와 같은 방식이 있으면 그 함수를 쓴다).
- 조회 주기: 대기·만드는 중 작업이 있을 때만 3초마다 `GET /sessions/{id}/media`.
- 테스트는 네트워크 없이 Mock, 실행기는 테스트에서 동기 실행기를 주입한다.
- 외부로 나가는 길목 원칙 유지: `masked_state` → `outbound_prompt`를 거친 프롬프트만 보내고 trace에 `redactions`와 함께 남긴다.
- 문구는 `docs/WRITING.md`·`plain_words.yaml`(쉬운 말 검사)을 지킨다.

---

### Task 1: 백엔드 — 작업 기록·실행기·API

**Files:**
- Create: `backend/app/core/media.py`(모델 `MediaJob`·`MediaKind`·`MediaStatus`, 순수 함수), `backend/app/api/media.py`(라우터), `backend/app/api/media_runner.py`(`MediaRunner`)
- Modify: `app/core/state.py`(`SessionState.media_jobs: list[MediaJob] = []`), `app/core/results.py`(`VersionReason.MEDIA = "media"`), `app/harness/base.py`(`_produce`에서 `illustrate` 제거, 이미지 프롬프트 만들기와 결과에 넣기 메서드), `app/harness/tasks/*/policy.yaml`(다섯 과제 `image_generation: true`), `app/harness/policy.py`(필드 주석), `app/core/timings.py`(`TimingKind`에 `image`), `app/harness/estimate.py`(`image` 기본 40초), `app/schemas/coaching.py`(`Estimates.image`, `TaskSummary.image: bool`, 요청·응답 모델), `app/api/views.py`, `app/core/messages.py`, `app/config.py`, `app/main.py`(실행기 만들기·닫기), `app/api/coaching.py`(estimates에 image, 세션 삭제는 그대로 — 작업은 세션 안에 있고 파일은 기존 삭제가 지운다: 작업의 `asset_id`도 지우는지 확인하고 아니면 더한다)
- Test: `tests/test_media.py`(순수 함수), `tests/test_api_media.py`, `tests/acceptance/test_tc13_image_jobs.py`, 기존 이미지 자동 생성 테스트 정리, `docs/test-cases.yaml`·`docs/TEST-CASES.xlsx`(TC13 행)

**Interfaces (Produces):**
- `MediaJob(ContractModel)`: `id: str`(`media_<hex>`), `kind: Literal["image"]`, `status: Literal["queued","running","done","failed"]`, `version: int`(만든 기준 결과 버전), `section_order: int | None`, `created_at: datetime`, `started_at: datetime | None`, `finished_at: datetime | None`, `asset_id: str | None`, `error: str | None`(사용자 문구), `inserted_version: int | None`.
- 순수 함수: `used_today(states, kind, now) -> int`, `shown_job(job, active_ids) -> MediaJob`(멈춘 작업을 failed+문구로), `find_job(jobs, job_id)`.
- `POST /api/v1/coaching/sessions/{id}/versions/{n}/media` 본문 `{kind: "image", section_order: int | null}` → `202` `MediaJob`. 오류: 404(남의·없는 세션·버전), 422(이 과제에서 끈 종류·없는 섹션), 503(한도, `Retry-After` 없음).
- `GET /api/v1/coaching/sessions/{id}/media` → `MediaJobsView {jobs: MediaJob[](최근 것 먼저), daily_limit: int, used_today: int}`. `GET …/media/{job_id}` → `MediaJob`. 
- `POST …/media/{job_id}/insert` → `ResultView`(근거 반영과 같다). 같은 작업을 다시 넣으면 버전을 만들지 않고 지금 결과. 다 되지 않은 작업 422, 없는 작업 404, 결과가 없으면 404.
- `GET /estimates` → `{generate, refine, image}`. `TaskSummary.image` = 정책 `image_generation`.

**동작:**
1. 요청(잠금 안): 결과·그 버전·섹션 확인 → 한도 확인(`used_today >= MEDIA_DAILY_LIMIT_IMAGE`면 503) → 그 버전 결과의 섹션으로 `image` 단계 프롬프트 렌더(`masked_state`·`outbound_prompt`, 지금 `illustrate`와 같은 값) → `MediaJob(queued)` 덧붙여 저장 → 잠금을 놓은 뒤 `runner.submit(session_id, owner, job_id, prompt, redactions, task_type)`.
2. 실행기(스레드, `ThreadPoolExecutor(AI_MAX_CONCURRENT_MEDIA)`, 테스트는 동기 실행기 주입): 잠금 안에서 `running`·`started_at` 저장 → 잠금 밖에서 `images.generate`(기존 `LimitedImageProvider`) → `assets.put(owner, …)` → 잠금 안에서 다시 읽어 `done`·`asset_id`·`finished_at`, trace `image` 항목(input: system·user·redactions, output: asset_id·mime·bytes 또는 error, provider·model·duration_ms) 저장, `timings`에 `image` 기록(성공만). 세션이 그사이 지워졌으면 파일을 지운다. `ProviderError`·`ProviderBusy`·`OSError`는 `failed`+문구(내부 사정은 trace에만). 실행 중 id 집합(`active_ids`)을 실행기가 들고 있다.
3. 결과에 넣기(잠금 안): `done`이고 아직 안 넣었으면 그 작업의 섹션(없으면 `image_target`, 지금 결과에 그 섹션이 없으면 첫 섹션)에 `ImageBlock`(대체 글 `{섹션 제목} 참고 이미지`, 설명·출처 지금과 같다)을 `with_image`로 붙인 `media` 버전(`_add_derived_version`)을 만들고 `inserted_version`을 적는다.
4. 생성·고쳐 쓰기는 이미지를 그리지 않는다(`illustrate` 제거, 이미지 경고 `image_unavailable` 경로도 정리). 옛 결과의 `ImageBlock`은 그대로 보인다.

- [ ] 실패하는 테스트(순수 함수 → API → 인수 TC13) → 구현 → `uv run --directory backend pytest -q` 전체 통과(1분 안쪽)
- [ ] `tests/test_contract.py`(새 응답 모델 required), `tests/test_plain_words.py`(새 문구) 통과
- [ ] `uv run --directory backend python ../scripts/test_cases.py run`으로 TC13 행을 넣은 엑셀 재생성
- [ ] 커밋

### Task 2: 프론트 — 이미지 패널·조회·결과에 넣기

**Files:**
- Modify: `frontend/src/api/coaching.ts`(`requestImage(sessionId, version)`·`getMedia(sessionId)`·`insertMedia(sessionId, jobId)`), `api/types.ts`, `api/schema.d.ts`(생성물), `app/state.ts`(`media: {sessionId, view: MediaJobsView} | null`, 액션), `app/handlers.ts`, `app/App.tsx`(조회 effect), `app/assets.ts`(작업의 `asset_id`도 받을 이미지로), `app/screenModel.ts`, `app/view.tsx`, `screens/ResultScreen.tsx`(ResultSide에 패널), `preview/fixtures.ts`·`frames.tsx`, `styles/screens.css`
- Create: `components/MediaPanel.tsx`(props만, 확인 창 열림만 부품 상태), `lib/media.ts`(순수: `mediaPollDelay(jobs) -> number | null`(대기·만드는 중이면 3000), `mediaCards(view, estimates, now)` 카드 문구·버튼, `imageConfirmText(estimateSeconds, left)`), 테스트 `lib/media.test.ts`·`app/*.test.ts`

**동작:**
- 결과 화면(지금 결과가 있고 `task.image`)의 오른쪽 패널 보완 패널 아래에 '이미지' 묶음: `이미지 만들기` → 확인 창(남은 장수 0이면 버튼을 막고 한도 문구) → `만들기`가 `requestImage(세션, 지금 버전)`(보통 요청, 생성 중 화면 아님) → 응답 작업을 목록 맨 앞에 넣는다. 503이면 알림에 서버 문구.
- 세션 결과 화면에 들어오면 `getMedia`를 한 번 받고, `mediaPollDelay`가 3000이면 그만큼 뒤 다시 받는다(세션을 떠나면 멈춤, 늦은 응답은 세션 id로 버린다).
- 완료 카드는 작은 미리보기 이미지(`state.assets`, 기존 `loadAsset`)와 `결과에 넣기` → `insertMedia` → 결과 갱신(근거 반영과 같은 액션) + 목록 다시 받기. 실패 카드 `다시 만들기`는 새 요청.
- 미리보기 프레임: `result-media-running`·`result-media-done`·`result-media-failed`·`result-media-limit`, 확인 창 `media-confirm`(`dialogFrame`). 시각 고정은 C1처럼 `now`.

- [ ] `npm --prefix frontend run gen:api` → TDD(순수 함수·리듀서·핸들러) → `npm --prefix frontend test`·`npm --prefix frontend run build`·`uv run --directory backend pytest tests/test_plain_words.py -q` 통과
- [ ] 커밋
