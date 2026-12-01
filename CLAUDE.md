# AX 코칭 플랫폼

창작자가 좋은 프롬프트를 쓰지 못해도 과제별 적응형 질문으로 생각을 구체화해 사업계획·상품기획·브랜딩·마케팅 콘텐츠 결과물로 바꾸도록 돕는 모바일 친화형 코칭 플랫폼. 학교 수업 팀 프로젝트다(개발 1명, 디자인 1명).

- 기획 근거: `docs/planning/` (기능 설계, 기획 및 하네스 설계서 — PDF와 추출 텍스트)
- 현재 설계·계획: `docs/superpowers/specs/`, `docs/superpowers/plans/`
- **지금 상태·다음 할 일·이어서 일하는 법: `docs/HANDOFF.md`** (새 세션은 이것부터 읽는다), 배포: `docs/DEPLOY.md`
- **요구사항·디자인·하네스는 자주 바뀐다.** 바뀌었을 때 고칠 곳이 적은 쪽을 고른다.

## 실행

| 할 일 | 명령 (저장소 루트에서) |
|---|---|
| 백엔드 테스트 | `uv run --directory backend pytest` |
| 백엔드 서버 | `uv run --directory backend fastapi dev app/main.py` → http://localhost:8000/docs |
| 하네스 튜닝(YAML·프롬프트 저장 시 재시작) | `uv run --directory backend python -m uvicorn app.main:app --reload --reload-include "*.yaml" --reload-include "*.md"` |
| 프론트 테스트 | `npm --prefix frontend test` (vitest) |
| 프론트 타입 재생성 | `npm --prefix frontend run gen:api` |
| 프론트 개발 서버 | `npm --prefix frontend run dev` → http://localhost:5173 (`/api`는 8000으로 프록시) |
| 프론트 빌드·타입 검사 | `npm --prefix frontend run build` |
| 화면 미리보기 갤러리 | `npm --prefix frontend run dev` → http://localhost:5173/preview (백엔드 없이 모든 화면 상태) |
| 테스트 케이스 문서(제출용 엑셀) | `uv run --directory backend python ../scripts/test_cases.py run` (원본 `docs/test-cases.yaml` → 자동 테스트 실행 → `docs/TEST-CASES.xlsx`, 실패가 있으면 종료 코드 1) |

Windows에서 응용 프로그램 제어 정책이 `uvicorn.exe` 직접 실행을 막으면 `uv run --directory backend python -m uvicorn app.main:app --port 8000`을 쓴다.

설정은 `backend/.env`(실행 위치와 상관없이 이 파일)나 환경 변수에서 읽는다. `DEBUG` 기본값은 `false`이고, `.env.example`을 복사하면 로컬 개발용으로 `DEBUG=true`가 된다.

저장소는 `STORE`로 고른다. `memory`(기본, 테스트)는 재시작하면 사라지고, `sqlite`(`.env.example`의 로컬 개발값)는 `DATABASE_PATH`(기본 `backend/data/sessions.db`, git에서 제외) 파일에 남는다. `postgres`(배포: Neon)는 `DATABASE_URL`(비밀 값, 없으면 시작 실패)로 연결하고 세션·결과 이미지가 같은 DB에 남는다. 저장소는 `build_storage`(`app/core/storage.py`)가 `STORE`로 만들고 서버가 시작할 때 열고 끝날 때 닫는다. 계약은 `tests/test_store_contract.py`가 모든 구현에 함께 돌린다(Postgres는 내장 `pgserver`나 `TEST_DATABASE_URL`). 테스트는 `tests/conftest.py`가 개발자 `.env`와 상관없이 늘 `memory`로 정한다(실제 DB를 건드리지 않는다). 목록 조회(`list_by_owner`)는 무거운 trace를 빼고 읽는다. 삭제(`delete`)도 두 구현의 같은 계약이다.

배포: 세션별 잠금(`app/api/locks.py`)은 서버 프로세스 하나를 전제로 한다. SQLite 파일도 한 프로세스가 쓴다. 인스턴스(워커)는 하나만 띄우고, 여러 프로세스가 필요해지면 잠금과 저장소를 공유 저장소(DB 잠금)로 함께 바꾼다.

줄바꿈은 `.gitattributes`가 LF로 고정한다(`design/**`는 받은 바이트 그대로, PDF·이미지는 바이너리).

## 구조

- `backend/app/harness/base.py` — 모든 과제가 공유하는 파이프라인. 단계 하나 = 메서드 하나.
- `backend/app/harness/tasks/<task>/` — 과제별 하네스 전부(결과물 스키마, 정책, 프롬프트, 검증, 시나리오).
- `backend/app/harness/prompts/` — 공통 프롬프트. 과제 폴더 `prompts/`에 같은 이름이 있으면 그게 우선. 단계 템플릿은 `{% block system %}`(과제 설명 `_task.md`·규칙·지침·할 일 — 과제마다 고정이라 캐시되는 앞부분)과 `{% block user %}`(세션 맥락 `_context.md`·이번 요청)로 나뉜다. 출력 구조(JSON Schema)는 제공자가 `response_model`로 강제하므로 프롬프트에 싣지 않는다.
- `backend/app/harness/prompting.py` — 단계별 템플릿 변수 선언(`STAGE_CONTEXT`). 넘긴 키가 선언과 다르면 렌더링이 실패한다. 렌더 결과는 `Prompt(system, user)`.
- `backend/app/harness/evidence.py` — 근거 자료(`EvidenceSource`, 과제 폴더 `evidence.yaml`을 `load_evidence`로 읽음)와 점검 문구를 결과 기록으로 바꾸는 순수 함수 `evidence_record`.
- `backend/app/harness/finish.py` — 과제 단위 흐름 판단(순수): `is_finished`(마무리됨 = 마무리한 버전이 마지막·결과 최신·걸린 질문 없음), `context_outdated`, `started_from`.
- `backend/app/harness/glossary.py`·`glossary.yaml` — 공통 용어 풀이(`GlossaryEntry`: 용어·다른 표기·뜻·예시, 같은 표기가 두 항목에 있으면 읽을 때 거부, `GET /glossary`는 사용자 헤더 없이 읽힌다). `plain_words.py`·`plain_words.yaml` — 쓰지 말 어려운 말 → 쉬운 말(`find_hard_words`, 순수). `tests/test_plain_words.py`가 정책 글·`guide.yaml`·용어 풀이·근거 자료·검증 문구·`messages.py`·`SOURCE_LABELS`·프론트 소스 글을 검사하고, 용어 풀이와 겹치면 실패한다. `guide.py`·과제 폴더 `guide.yaml` — '이게 뭐예요?' 과제 소개(`TaskGuide`: summary·when·receive·effort·prepare → `TaskSummary.guide`). 문구 규칙은 `docs/WRITING.md`.
- `backend/app/harness/registry.py` — 과제 등록부(`TASK_TYPES`). 등록되지 않은 과제는 `build_harness`가 거부한다.
- `backend/app/api/` — 얇은 라우터(`/api/v1/coaching/...`), 상태→응답 변환(`views.py`, 순수 함수), 예외 처리기(`errors.py`), 경로별 오류 응답 선언(`responses.py`), 세션별 잠금(`locks.py`), 요청한 사용자(`owner.py`), 결과 이미지 파일 바이트(`assets.py`, 주인에게만. 응답은 `Cache-Control: private, no-store`).
- `backend/app/core/` — 세션 상태(`state.py`, 출처 라벨 `SOURCE_LABELS` 포함), 결과(`results.py`), 저장소(`store.py`: 메모리·SQLite, `postgres.py`: Postgres 풀·세션/이미지 저장소, `storage.py`: `Storage` 열기·닫기·`build_storage`, 계약은 `tests/test_store_contract.py`. `list_all`은 평가 통계만 쓴다), 파일 저장소(`assets.py`: 결과 이미지 바이트, 메모리·로컬 폴더 `ASSET_DIR`, `delete` 있음. 세션 저장소 `STORE`와 짝), 응답 모델의 공통 부모 `ContractModel`(`contract.py`), 사용자에게 보이는 실패 문구(`messages.py`).
- `backend/app/providers/` — 모델 제공자. `MockProvider`(기본, 비용 0), `ClaudeProvider`(`claude.py`, 공식 SDK `anthropic`, `PROVIDER=claude`, 모델 `CLAUDE_MODEL`·노력 `CLAUDE_EFFORT`, 키는 `CLAUDE_API_KEY` 또는 환경 변수 `ANTHROPIC_API_KEY`)와 `OpenAIProvider`(`openai_chat.py`, 공식 SDK `openai`의 Chat Completions + strict JSON Schema, `PROVIDER=openai`, `OPENAI_MODEL`·`OPENAI_EFFORT`·`OPENAI_API_KEY`). 게이트웨이(BAZE, `docs/DEPLOY.md`)는 `CLAUDE_BASE_URL`·`OPENAI_BASE_URL`로 거친다. 고른 제공자의 값은 `config.provider_options`(순수)가 골라 `factory.get_provider`에 넘긴다. `mock_fill.py`가 스키마 제약(길이·개수·범위·형식)을 지키는 Mock 값을 만든다. 이미지는 별도 제공자 `ImageProvider`(`image.py`, Mock은 SVG 자리표시)다. 단계별 모델 라우팅은 `routing.py`(`RoutedProvider`, 설정 `CLAUDE_STAGE_MODELS`·`CLAUDE_STAGE_EFFORTS`, 기본 꺼짐, Mock이면 쓰지 않는다). 동시 호출 상한은 `limit.py`(`CallSlots` 자리 하나를 `LimitedProvider`·`LimitedImageProvider`가 같이 쓴다, 설정 `AI_MAX_CONCURRENT_CALLS`·`AI_QUEUE_WAIT_SECONDS`, `create_app`이 Mock까지 늘 감싼다).
- `backend/app/inventory/` — 재고 관리(코칭과 별개 업무 기능, 설계 `docs/superpowers/specs/2026-11-08-inventory-design.md`). owner마다 묶음 하나(`InventoryState`, JSON 문서 하나)이고 수량은 저장하지 않고 원장(`count`·`adjust`)에서 계산한다(`rules.py`, 순수: 보유 = 마지막 실사 + 그 뒤 조정, 미입력 ≠ 0, 상태·제안 주문량(구매 단위로 올림)·이상 수량). 상태 변경은 `service.py` 한 곳(규칙 위반 `InventoryError` 422, 없는 품목·거래처 `InventoryNotFound` 404), 응답은 `views.py`(순수), 저장소는 `store.py`(메모리·SQLite·Postgres `inventories` 표, 계약 `tests/test_inventory_store_contract.py`, `build_storage`가 `STORE`로 함께 만든다). 라우터 `app/api/inventory.py`(`/api/v1/inventory`)는 owner별 잠금(`app.state.inventory_locks`) 안에서 복사본을 고치고 성공해야 저장한다(원자적). 원장 기록이 있는 품목은 단위를 못 바꾼다. 주문은 거래처 계약 `supplier.py`(`SupplierProvider`: `place`·`lookup`, 통신 오류는 예외가 아니라 `unknown`이고 예외를 내도 `unknown`으로 남긴다, 응답 가격은 `Money`로 검증, 설정 `SUPPLIER`, 기본 `MockSupplier` — 거래처의 `mock_outcome`이 접수·가격 변동·품절·접수 불명을 정한다)로 넣는다. 같은 `request_id`면 기존 주문을 돌려주고, 접수 불명은 다시 주문하지 않고 재조회만 한다. 금액은 줄마다 0.01 반올림(`rules.line_amount`). 입고는 원장 `receipt`(`already_counted`면 보유에 더하지 않음), 배송 중 = 접수된 주문의 남은 수량. 거절·불명·계획 보류는 `holds`(품목·사유·주문이 같은 미해결 보류는 하나). 자동 주문은 하루 마감 저장 직후 같은 잠금 안에서 `plan_auto_orders`(순수: 동의·배송지·구매 품목·부족·오래된 실사·접수 불명·1회/품목별 월 한도(한국 시간 달), 가격 변동·품절 보류가 풀리지 않은 품목은 건너뜀)대로 돌고 `request_id = auto:{마감}:{품목}`이다. AI는 주문을 정하지 않고 보충 기준만 추천한다(`advisor.py`, 단계 `inventory_policy`, 프롬프트 `app/inventory/prompts/`, 코칭과 같은 가림·`inline`·유출 차단, 결과는 '확인 전' `suggestions`, 적용해야 기준이 된다).
- `backend/app/schemas/` — API 요청·응답 스키마.
- `backend/tests/acceptance/` — 테스트 케이스(TC)별 인수 테스트. 사용자가 API로 하는 순서를 그대로 따라간다(공통 흐름 `flow.py`). 프론트는 `frontend/src/acceptance/`. 테스트 케이스 문서 원본 `docs/test-cases.yaml`의 `tests:`가 이 테스트들을 가리키고, `tests/test_test_cases_doc.py`가 위치·엑셀 행이 어긋나지 않는지 확인한다. 테스트 이름을 바꾸면 YAML도 고친다.
- `backend/app/harness/measure.py`·`stats.py` — 측정(시나리오 → 시간·토큰·비용·결과 글, `scripts/measure.py`, 제공자 비교는 `compare`·`scripts/compare_providers.py`, 결과는 `docs/PROVIDER-COMPARISON.md`)과 평가 통계(저장된 세션 → 기획서 14장 지표, `scripts/session_stats.py`). 둘 다 비용 0으로 돌고, 지표의 뜻은 `docs/EVALUATION.md`.
- `frontend/src/api/coaching.ts` — 백엔드 호출은 전부 여기를 거친다. `schema.d.ts`는 생성물이므로 손으로 고치지 않는다.
- `frontend/src/app/` — 앱 상태와 연결. `state.ts`의 `reducer`(순수)만 상태를 바꾼다(작업 삭제 `sessionDeleted`, 이름·저장 표시 반영 `summaryChanged`). 응답은 지금 기다리는 요청 번호(`inflight.seq`)일 때만 받고, 과제·세션 묶음(`contextOf`)을 떠나면 늦게 온 응답을 버린다. `load.ts`의 `needsLoad`가 화면에 모자란 데이터를, `screenModel.ts`가 그릴 화면을 정하고, `handlers.ts`가 버튼을 이동·요청으로 바꾼다(`requests.ts`가 요청 번호를 붙여 실행). 생성 요청(`Call.generating`)이 기다리는 동안은 세션 화면 대신 생성 중 화면, 생성이 실패하면 `failedRoute`로 실패 화면을 보인다. 이어가기 미리보기는 `state.carry`(과제·출처 키 `carryKey`·가져올 기준)다. 주소에 출처(`from`)가 있는 요청 화면이면 `needsLoad`가 `carry` 불러오기를 걸고, 실패하면(`stalled`가 그 키) 화면 모델의 `carryFailed`로 안내를 띄운다. 이때 '코칭 시작'은 막히고 '가져오지 않고 계속'(`dropCarry`, 출처 없는 같은 화면으로 이동)으로만 간다. 세션의 가져온 내용 빼기(`clearContext`)는 응답에 걸린 질문이 있으면 그 질문으로 간다. `view.tsx`의 `AppView`는 앱과 미리보기 갤러리가 같이 쓴다. 내 세션 목록(`sessions`)은 목록 화면(홈·내 작업·결과물)에 새로 들어올 때마다 다시 받는다. 내려받는 문서는 `documentFile.ts`가 화면 모델에서 형식과 무관하게(`DocumentFile`: 이름·내용) 만들고, 형식(`lib/documentFormats.ts`: PDF·Word·HTML)별 변환은 `lib/documentHtml.ts`(이스케이프한 HTML 한 파일, 인쇄 규칙 포함)·`lib/documentDocx.ts`(Word, `docx`는 내보낼 때만 불러온다)가 한다. 내보내기(`lib/download.ts`의 `exportDocument`: PDF는 숨은 iframe 인쇄 창(10초 안에 열리지 않으면 실패), 나머지는 파일 저장)는 App이 handlers에 넘기고(만드는 중 `state.exporting`에 다시 누르면 만들지 않고 경고, 실패 경고는 형식별 `EXPORT_FAILED_NOTICE`), 버튼은 `components/DownloadMenu`(형식 목록, 메뉴 열림 판단은 `lib/downloadMenu.ts`의 `menuAfter`, 순수)다. 결과 이미지는 화면 불러오기(요청 번호)와 따로 받는다: `app/assets.ts`의 `assetsToLoad`가 고르고 App이 `loadAsset`(헤더를 붙여 받아 data URL, 실패하면 null)으로 받아 `state.assets`에 둔다. 같은 이미지를 받는 동안은 다시 부르지 않고(`notInFlight`, StrictMode의 effect 두 번 실행 대비) 끝나면 목록에서 뺀다. effect가 할 일은 순수 함수 `assetWork`가 정한다: '받는 중' 요청(`assetRequested`)은 부를 id마다 언제나 하고 내려받기만 `notInFlight`로 거르므로, 받는 중에 세션을 떠났다 돌아와도 늦게 온 응답이 받아들여진다. 버튼을 막지 않고 실패해도 알림 없이 대체 글을 보인다. 과제 고르기 목록은 `state.nextTasks`(세션·버전), 마무리 응답은 `sessionFinished`(결과물로 가고 목록·결과를 다시 받는다)다. 결과·저장 완료 화면의 '다음에 할 일'은 `components/NextSteps.tsx`(ResultSide·SavedMain), 보완 메뉴·과제 고르기 화면은 `screens/RefineScreen.tsx`(RefineMain·RefineSide)·`NextTasksScreen.tsx`, 가져온 기준 상자(`ContextBox`)는 `outdated` props로, 결과 화면 옆 패널(`ResultSide`)은 `session.context_outdated`로 새 버전 안내(`components/ContextOutdatedNote`)를 띄운다. 지난 버전을 보는 저장 완료 화면은 마무리를 막고(`nextSteps`의 `shownIsLatest`) 최신 버전에서 하라고 알린다. '고쳐 달라고 말하기'가 실패하면 생성 실패 화면이 아니라 보완 메뉴(`#/s/{id}/refine`)로 돌아가 요청 글 초안과 실패 알림을 남긴다(다시 누르면 같은 요청이 간다). 내 작업·결과물은 마무리한 작업에 '마무리'를 보인다. `testing/shallow.ts`는 부품 안에서 끝나는 버튼 → 콜백 테스트만 위한 작은 훅 대역 렌더러다(저장소에 DOM 테스트 도구가 없어 `vi.mock("react")`와 함께 쓴다). `base.css`가 `select`를 전역으로 꾸민다.
- `frontend/src/inventory/` — 재고 화면(코칭 상태와 섞지 않는다). 코칭 앱 상태는 주소만 알고, 주소가 `inventory`면 `App`이 `InventoryApp`(자기 `useReducer`)을 그린다(문서 제목은 `App`이 `inventoryTitle`로 정한다). 호출은 `api/inventory.ts`만, 상태는 `state.ts`의 `inventoryReducer`(순수, 요청 번호로 늦은 응답을 버린다. 저장하지 않은 입력은 마감 입력 `dirty`와 양식별 `edited`이고 그 양식 저장이 성공해야 빠진다, 판단은 `hasUnsaved`), 화면 모델은 `screenModel.ts`(순수), 버튼은 `handlers.ts`(저장 요청은 어느 양식인지 함께 알리고, 탭·왼쪽 메뉴로 떠날 때 저장하지 않은 입력이 있으면 주입받은 `confirmLeave`로 묻고 떠나면 `discarded`로 버린다. 마감 입력을 비우거나 버리면 기다리던 검사·마감 응답은 받지 않는다), 주문 초안은 reducer의 `order`(거래처 하나, 멱등 `request_id`를 초안을 열 때 주입받은 `newRequestId`로 만들어 다시 시도까지 지킨다, 탭을 옮겨도 남고 탭 줄 아래 카드로 모든 탭에 뜬다)와 결과 안내 `orderResult`이고, 주문 제안·주문 확인·주문 카드·보류·자동 주문 화면 모델은 `orderModel.ts`(순수, 예상 총액만 화면이 계산: 줄마다 0.01 절반 올림, 서버 `line_amount`와 같다), 입고·자동 주문 양식 판단은 `forms.ts`(`receiptRequest`·`autoOrderRequest`). 화면은 `screens/inventory/`(props만, 양식은 `saved[양식]`이 key라 저장이 성공한 양식만 새 값으로 다시 시작한다), 표는 `components/DataTable`(뼈대 폭이 좁으면 카드), CSS는 `styles/inventory.css`, 수량 글은 `lib/inventory/format.ts`(미입력 ≠ 0, 계산하지 않는다). 미리보기 프레임은 `inventory-*`.
- `frontend/src/lib/terms.ts`(순수: `markTerms`·`markSection`이 글에서 용어를 찾아 `Piece`로 나눔)·`components/TermText.tsx`(`TermText`, `TermPopover` 풀이창)·`components/QuestionHelp.tsx`('왜 묻나요?' 본문)·`lib/guide.ts`(첫 방문 판단, 브라우저 저장소 `ax.guide-seen.{과제}`, 저장소를 못 쓰면 자동으로 열지 않음)·`components/GuideDialog.tsx`(과제 소개 창, 닫으면 연 버튼으로 포커스). `state.glossary`(App이 한 번 불러옴, 실패하면 과제 목록이 온 뒤 한 번 더)와 `state.guideSeen`(`markGuideSeen`은 handlers에 주입)이 쓴다. 요청 화면은 첫 방문에 소개 창을 자동으로 연다(`guideAutoOpen`). 미리보기 프레임 `question-help`·`result-terms`·`term-popover`·`guide-dialog`(홈 닫힘 상태는 `home-new`가 같다).
- `frontend/src/lib/routes.ts` — 해시 주소. `#/{task}/request`, `#/{task}/mode`(예전 주소, 요청 화면으로 읽음), `#/{task}/request/from/{세션}/{버전}`·`#/{task}/mode/from/{세션}/{버전}`(같은 뜻, 이어가기 출처), `#/s/{id}/question|confirm|result`, `#/s/{id}/failed`(생성 실패), `#/s/{id}/saved/{n}`(저장 완료, 저장한 그 버전), `#/s/{id}/question/{question_id}`(답 고치기), `#/s/{id}/v/{n}`(버전 보기), `#/s/{id}/edit/{order}`(결과 문구 고치기), `#/s/{id}/evidence`(근거 자료 검토), `#/s/{id}/refine`(보완 메뉴), `#/s/{id}/next/{n}`(과제 고르기, 그 버전에서 이어감), `#/work`(내 작업), `#/documents`(결과물), `#/guide`, `#/inventory`·`#/inventory/close`·`#/inventory/orders`·`#/inventory/auto`·`#/inventory/items`(재고 탭). 주소를 읽고 만드는 곳은 `parseRoute`·`toHash`뿐이다. 본문 바로가기 같은 문서 안 앵커(`#main`)는 `isRouteHash`가 화면 이동에서 거른다.
- `frontend/src/lib/` — 화면 판단(순수 함수): 흐름 표시(`flowView`), 질문 제목·도움 버튼(`question`), 모드 문구(`modes`), 기준 요약(`criteria`), 결과 문서(`document`), 이어가기(`carry`: 미리보기 이름 `carryKey`), 다음에 할 일(`nextSteps`: 세 갈래 `nextSteps`, 보완 메뉴 `refineItems`, 과제 고르기 `nextTaskRows`), 보완 패널 문구와 대화상자 단계(`supplements`의 `supplementStatus`·`panelAfter`), 결과 버튼(`actions`, 최신 결과가 있으면 새 생성 없이 `결과 보기`가 먼저. 낡은 결과는 저장·내려받기를 막는다: `saveButton.disabled`, 배너 `STALE_BANNER`), 브라우저 저장소(`storage`·`drafts`·`clientId`), 내려받는 파일 이름(`fileName`의 `safeFileName`, `{작업 이름}_V{n}`). `screens/`·`components/`는 props만 받아 그린다. 대화상자 열림처럼 그 부품 안에서 끝나는 UI 상태만 부품이 가진다(`SupplementPanel`: 저장 요청이 성공해야 닫고 연 버튼으로 포커스 복귀, 실패하면 입력을 둔 채 열어 둔다). 근거 버튼·반영 전 버전·안전한 링크(`evidence`, 원문 주소는 http(s)만 링크로), data URL(`dataUrl`).
- `frontend/src/styles/tokens.css` — 디자인 원시 값(색·글꼴·글자 크기·간격·모서리·폭·선 두께)은 여기에만 둔다. 다른 CSS에서 색과 글자 크기·폭·선·모서리는 `var(--…)`만 쓴다(`tokens.test.ts`가 검사한다. 컴포넌트 안쪽 여백의 잔값과 위치 값은 예외).
- `frontend/src/layout/` — 앱 뼈대(왼쪽 메뉴·위쪽 로고와 맥락 줄·본문 패널·오른쪽 패널·아래 안내). props만 받는다. 배치는 창 폭이 아니라 뼈대 폭(`@container app`)으로 바뀐다(미리보기 390px 프레임도 모바일 배치).
- `frontend/src/preview/` — 미리보기 갤러리. 앱과 같은 컴포넌트를 샘플 데이터(`fixtures.ts`, 생성된 API 타입)로 그린다. 새 화면 상태를 만들면 `frames.tsx`에 프레임을 더한다. 프레임 폭은 `--preview-desktop`·`--preview-mobile` 토큰이고, 프레임을 감싸는 스크롤 상자를 두지 않는다(html.to.design이 잘린 채 가져온다). 대화상자를 연 상태는 `dialogFrame`이 같은 양식을 대화상자 표면에 담아 겹쳐 그린다. 이미지는 백엔드 없이 그리므로 픽스처의 data URL(`PREVIEW_IMAGES`)을 쓴다.
- `design/` — 디자인 HTML 원본. 고치지 않는다.

## 과제 하네스를 고칠 때

결과물에서 거꾸로 따라간다.

1. `output_schema.py` — 원하는 결과물이 바뀌었나?
2. `policy.yaml` — 그 결과물에 필요한 정보(필드·가중치·종류), 질문 문구와 순서, '왜 묻나요?' 도움말(`help`: why·example), '다른 예시 보기' 사다리(`easier_questions`, `max_easier_level`보다 적게. 고정 단계는 기본 단일 선택이고 `multi_select: true`로 바꾼다), 모드별 질문 상한(`question_caps`, 양의 정수), 준비도 기준(`readiness_threshold`), 미확인 정보 항목(`supplement_fields`, 필드와 다른 이름), 금지 규칙(`rules`), 참고 이미지(`image_generation`, 기본 꺼짐·비용), 이어가기 대응(`carry_over`, 대상은 이 정책의 필드), 처음부터 AI에 보내지 않을 항목(`private_fields`, 필드·보완 항목 이름만), 병렬 생성(`parallel_generation`, 기본 꺼짐: 조각마다 결과 스키마 필드를 빠짐없이·겹치지 않게 나눈다. 하네스를 만들 때 스키마와 맞는지 확인한다)
3. `prompts/` — 이 과제에서만 다르게 할 단계 템플릿 (`diagnose`, `easier_question`, `propose_value`, `generate`, `validate`, `image`. 병렬 생성의 `generate_part`는 그 과제의 `generate`를 물려받고 범위만 더한다). 과제마다 고정인 내용은 `system` 블록, 세션 값은 `user` 블록에 둔다(`generate`는 보통 `task_guidance` 블록만 덮는다). 단계마다 쓸 수 있는 변수는 `prompting.py`의 `STAGE_CONTEXT`에 있다.
3-1. `guide.yaml` — 홈·요청 화면의 과제 소개(summary·when·receive·effort·prepare, 모두 필수, 쉬운 말 검사 대상)
4. `evidence.yaml` — 결과를 검토할 근거 자료(지금은 샘플, 없으면 검토 없음). 자료마다 `id`·`title`·`publisher`·`meta`·`summary`·`scope`·`url`(http(s))·`applies_to`(기록을 둘 섹션 종류)·`record`(결과에 붙일 점검 문구 `title`·`text`·`note`·`caution`, 배경 자료면 생략).
5. `validators.py` — 결과를 기계적으로 확인할 규칙. '이 표현이 있으면 경고'는 `validation.term_rule(rule, terms, message_template)`로 만든다.
6. `harness.py` — 위로 표현할 수 없는 로직만 `BaseHarness` 메서드를 오버라이드
7. `evals/*.yaml` — 바뀐 흐름을 시나리오로 남긴다(Mock 회귀 `run_scenario`는 계획이 어긋나면 실패, 측정용 `play_questions`는 어긋남을 센다)

고친 뒤 `uv run --directory backend pytest`. `tests/test_tasks.py`가 정책·템플릿·시나리오·스키마가 서로 맞는지 확인한다.

- 정책·시나리오 YAML은 모르는 키를 거부한다. 오타는 조용히 무시되지 않고 읽을 때 실패한다.
- 단계마다 선언된 변수만 넘겨 모든 템플릿을 렌더링한다. 다른 단계 변수를 쓰면 실패한다. system·user가 모두 비어 있지 않고, system에 세션 값(처음 입력)이 섞이지 않고, 빈 줄이 두 개 연속 나오지 않아야 한다.
- 시나리오는 끝까지 돌아 `expect_status`에 닿아야 하고 결과는 과제 스키마를 통과해야 한다. `answers`의 키는 물을 수 있는(kind가 default가 아닌) 필드여야 하고, 계획한 답은 모두 쓰여야 한다. 흐름이 바뀌어 답이 남으면 시나리오 이름과 함께 실패한다. 생성 실패는 예외가 아니라 `failed` 상태로 끝나므로 `expect_status: failed` 시나리오도 쓸 수 있다.
- `tasks/` 아래 `harness.py`가 있는 폴더와 `TASK_TYPES`가 같아야 한다.

하네스 동작을 볼 때는 `GET /api/v1/coaching/sessions/{id}/trace`(`DEBUG=true`일 때만 열림)로 단계별 프롬프트(`input.system`·`input.user`)와 응답, 제공자(`provider`)와 실제 모델 id(`model`, 실패한 호출은 null), 걸린 시간(`duration_ms`, 부르지 않은 기록은 null)을 본다. 여러 시나리오를 한 번에 재려면 `scripts/measure.py`(로직 `app/harness/measure.py`, 기본 Mock, 실제 모델은 `--budget-usd` 필수)를 쓴다. 검증 요약은 `kind: "summary"` 항목으로 남는다.

새 과제를 추가할 때는 폴더를 만들고 `app/harness/registry.py`의 `TASK_TYPES`에 넣는다.

## 하네스 원칙 (설계서 2.2, 16장)

- 부족한 정보는 질문하고, 모호한 정보는 확인한다. 선택지는 제안일 뿐이며 직접 입력을 항상 허용한다.
- 질문 화면의 '아직 모르겠어요'(`skip`)는 그 필드를 미정(`unknowns`)으로 두고 다음 질문으로 넘어간다. 질문이 어려우면 '다른 예시 보기'(`easier`)로 같은 필드를 한 단계 더 쉽게 묻는다(policy 사다리 → LLM 쉬운 질문 → AI 후보 제안). 사다리에 있는 동안은 그 필드에 머물고, '원래 예시 보기'(`POST /sessions/{id}/question/original`, LLM 호출 없음)는 사다리를 지우고 기본 질문으로 돌아간다. 질문 상한은 기본 질문(level 0)에 답한 필드 수로 센다(같은 필드는 한 번).
- AI가 보완한 정보는 가정(`assumptions`)으로 두고 사실(`facts`)과 섞지 않는다. 모든 정보에 출처를 남긴다. 세션의 가정은 LLM이 다시 적어 주길 믿지 않고 `generate`가 코드로 결과 가정에 합친다.
- 필드는 내부 이름(`name`)으로 다룬다. 프롬프트는 `이름 (라벨)`로 보여 주고, 화면용 라벨은 API 뷰가 붙인다.
- 사용자는 언제든 현재 정보로 결과를 만들 수 있다. 일찍 만들어도 질문은 끝나지 않는다: `POST /sessions/{id}/continue`(`BaseHarness.resume`)가 평소 규칙으로 다음 질문을 걸고, 남은 질문이 없으면 세션을 그대로 둔다. 결과는 그대로 남고 새 답이 생기면 stale이 된다.
- 답변 처리는 원자적이다. 도중에 실패하면 세션 상태가 바뀌지 않는다. 같은 세션을 바꾸는 요청(답변·수정·생성·이어 가기)은 세션별 잠금으로 한 번에 하나씩 돈다.
- 값을 정한 답(답변·수정)이 생기면 같은 필드의 이전 기록은 `superseded`로 표시된다(trace·디버깅용 이력, 응답에는 아직 싣지 않는다). 지금 값의 기준은 언제나 `facts`다.
- 다른 필드 질문을 둔 채 이전 답을 고쳤는데 이제 멈출 때가 되면, 걸린 질문이 기본 질문(level 0)일 때만 내리고 질문을 끝낸다. 사다리 질문은 둔다.
- 생성이 실패하면 질문·입력은 그대로 두고 `FAILED`로 표시한다. 이전 결과는 남기고 `result_stale`은 건드리지 않는다(입력이 그대로면 여전히 맞는 결과다). `FAILED`는 다음 답변·수정·보완 정보 저장(값이 바뀔 때)·성공한 생성까지 이어지고, 이어 가기(`continue`)는 걸 질문이 있을 때만 `FAILED`를 푼다(남은 질문이 없으면 다시 생성해야 하므로 그대로 둔다). '원래 예시 보기'도 질문을 다시 걸므로 `FAILED`를 푼다. 질문 단계의 상태(CLARIFYING·CONFIRMING·REVISING)는 `question_status` 한 곳에서 정해지므로, 질문이 걸린 채 수정하거나 이어 가면 CLARIFYING으로 돌아간다. 생성 중 `HarnessError`(입력·규칙 문제)는 세션을 되돌리고 422로 나간다(이미 성공한 LLM 호출의 trace는 저장된다). 프론트에서는 이 422도 실패 화면으로 가며, 구체 사유는 알림으로 나간다(실패 화면 문구는 고정).
- 문구는 `docs/WRITING.md`를 따른다. 어려운 말은 `plain_words.yaml`(쓰지 않는다), 풀이를 붙일 말은 `glossary.yaml`(둘이 겹치면 테스트 실패). 모든 단계 system에는 `prompts/_plain_language.md`('## 쉽게 쓰기')가 `_task.md`로 들어간다. 질문 도움말 `SessionView.question_help`(정책 `FieldPolicy.help`: why·example)는 저장하지 않고 `views.question_help(fields, field)`가 걸린 질문의 필드로 계산한다(다른 예시·AI 제안 질문도 같은 필드면 같은 도움말, 없는 필드는 null). 지금 IR 과제만 `help`와 용어 풀이가 있다.
- 시스템 프롬프트와 정책은 프론트로 내보내지 않는다.
- 오류 본문은 언제나 `{"detail": "<한국어 문장>"}`(OpenAPI `ErrorBody`)이다. 404(없는 과제·세션·결과·경로), 405, 422(요청 형식·답변 규칙, AI 출력이 내부 지침을 새게 해 막은 경우 `PromptLeakError`), 500(예상하지 못한 예외), 502(AI 호출·결과 생성 실패), 503(AI 호출 자리가 없음 `ProviderBusy`, `Retry-After`. 세션은 되돌리고 생성도 `FAILED`로 두지 않는다) 모두 그렇다. 문구는 `app/core/messages.py`에 모여 있다. OpenAPI에는 경로마다 실제로 낼 수 있는 오류만 `error_responses(...)`로 적는다(500은 공통).
- 내부 사정은 노출하지 않는다. 제공자 원문 오류와 생성 실패 상세는 trace에, 500 예외는 로그에 한 번만 남는다. 422 검증 상세는 로그에 남고, `DEBUG=true`일 때만 422 본문에 `errors`(개발용 선택 필드)로도 실린다.
- `SessionView.error`는 저장값이 아니라 상태에서 나온다(`FAILED`일 때만 생성 실패 문구). 실패 뒤 답하거나, 이전 답을 고치거나, 보완 정보를 바꿔 저장하거나, 질문이 걸린 채 이어 가거나, '원래 예시 보기'를 누르면 함께 사라진다.
- 흐름 패널의 질문 목록(`SessionView.flow`)은 `app/harness/flow.py`의 `plan_flow`(순수)가 만든다. 물어본 필드(처음 물은 순서, 완료·미정·멈춤) → 지금 질문 → 예정(정책 순서, `questions_left`만큼)이다. 멈춤(`paused`)은 '다른 예시 보기' 중에 결과를 먼저 만들어 걸린 질문이 내려간 필드다. 이미 상한에 셌으므로 예정 자리를 쓰지 않고, 이어 가면 다시 묻는다. 답한 항목에는 그 답을 정한 질문이 실려 있어 그 `question_id`로 답을 고친다.
- 과제 단위 흐름: 결과 화면·저장 완료 화면의 '다음에 할 일'은 마무리(`POST /sessions/{id}/finish`: 마지막 버전 저장 표시 + `finished_version`, 낡은 결과는 422, `DELETE`로 풀기·멱등)·더 보완하기·다른 과제로 이어가기다. 마무리됨은 저장값이 아니라 계산(`is_finished`)이라 보완으로 새 버전·질문·낡은 결과가 생기면 저절로 풀린다. `finish`는 걸린 질문이 있으면 내리고(CLARIFYING→COMPLETED, FAILED는 FAILED 그대로) 성공한 생성처럼 `deep_questions`도 끈다. 고쳐 달라고 말하기(`POST /sessions/{id}/refine`, 요청 1~500자·고를 섹션)는 단계 `refine`(과제 `generate.md`를 물려받음, 요청 글·지금 결과 글은 `| block`)으로 만드는 새 생성 버전 `refine`이다. `generate`와 생성 본체 `_produce`를 함께 쓴다(원자성·FAILED·이미지·검증 같다, 병렬 생성은 쓰지 않는다). 지금 결과 글로는 모델의 `full_text`가 아니라 보이는 섹션을 이어 붙인 글(`compose_full_text(sections)`, 직접 고친 글 포함)을 보내고, 결과가 없으면 `HarnessError`다. 비용 주의: 고칠 때마다 이미지 과제는 이미지를 다시 만들고 `llm_validation`이 켜져 있으면 검토 호출도 한다. 보내기 전에 그 글에서 지금 비공개인 값(`privacy.private_values`: 비공개 이름의 사실·가정·보완 정보·가져온 값, 처음 입력 필드가 비공개면 요청 글)을 `mask_values`(긴 값 먼저)로 가리고, 그 위에 `outbound_prompt` 개인정보 가림을 거친다(문구 직접 고치기로 도로 쓴 비공개 값이 새지 않게. validate·image 단계는 방금 AI가 만든 글만 보므로 해당 없다). 질문 더 받기(`POST /sessions/{id}/deepen`)는 `deep_questions`를 켜서 준비도 기준 없이 가장 큰 상한까지 묻고, 생성이 성공하면 꺼진다(생성이 실패하면 켜진 채다). 고를 질문이 없으면 세션은 이전 `deep_questions` 값까지 그대로다. `SessionView.progress.cap`은 `max(question_cap, asked)`라 질문 더 받기가 끝난 뒤에도 asked가 cap을 넘지 않는다. 과제 고르기 `GET /sessions/{id}/next-tasks?version=`은 다른 과제마다 가져올 내용 수(`build_context`)와 이미 이어 온 내 작업을 낸다. `SessionView.context_outdated`는 가져온 출처에 새 버전이 생겼는지다(안내만, 다시 가져오지 않는다). 라우터(`_view`·`_context_outdated`)가 계산하고, 남의 출처나 지워진 출처는 False다.
- 결과는 버전으로 쌓인다(`SessionState.versions`, `ResultVersion`). 생성이 성공할 때마다 `new_version`이 하나를 덧붙이고(첫 번째는 `first`, 그 뒤는 `regenerate`·`refine`), 마지막 버전의 결과가 지금 결과(`state.result`)다. 버전은 그때의 사실·가정·미정을 복사해 두므로 결과 화면·버전 보기의 '반영한 기준'은 그 버전의 것이다(`ResultView.summary`). 실패한 생성은 버전을 남기지 않는다. `POST /sessions/{id}/versions/{n}/save`가 저장 표시를 하고, `GET …/versions/{n}`이 지난 버전을 보여 준다.
- 근거 자료는 `find_evidence`(지금은 `evidence.yaml`, 웹 검색을 붙이면 이 단계만 바꾼다)가 내고 `GET /sessions/{id}/evidence`가 보여 준다(결과가 있어야 한다). `POST …/evidence/{source_id}/apply`는 그 자료의 점검 문구와 출처를 결과 `evidence`에 붙인 `evidence` 버전이다. 문구 수정처럼 LLM 없이 직전 버전의 기준을 이어받고(`_add_derived_version`) 상태·`result_stale`은 그대로다. 기록은 `applies_to` 종류의 첫 섹션 뒤에 자리 잡고(없으면 문서 끝), 다시 만든 초안으로는 코드가 옮긴다(`carry_evidence`, 생성 프롬프트에는 싣지 않는다). 같은 자료를 다시 반영하면 버전을 만들지 않고, 점검 문구가 없는 배경 자료는 반영할 수 없다(422).
- 다음 과제로 이어가기: `POST /tasks/{task}/sessions`의 `from_session_id`(·`from_version`, 없으면 마지막 버전)로 이전 작업 그 버전의 사실·보완 정보를 새 과제 필드로 가져온다(`harness/carry.py`의 `build_context`, 순수). 필드마다 같은 이름, 그다음 정책 `carry_over`(이전 이름 → 이 과제 필드)에서 그 필드를 가리키는 이름 순서로 고르고 사실이 보완 정보보다 먼저다. 가져온 값은 출처 `previous_task` 사실이라 묻지 않고, 처음 입력 필드도 가져온 값이 이긴다(새 요청 글은 `raw_input`으로 프롬프트의 '처음 입력한 내용'에 남는다). 이전 작업의 정책 기본값(출처 `default`)은 가져오지 않는다. 미리보기 `GET /tasks/{task}/context`가 같은 함수를 쓴다. `DELETE /sessions/{id}/context`는 아직 `previous_task`인 값만 지우고(기본값 필드는 정책 기본값, 처음 입력 필드는 요청 글로 되살린다 — `fill_raw_input`을 진단과 같이 쓴다) 결과가 있으면 최신 여부를 다시 정한다. 지울 값이 없으면(모두 사용자가 고쳤으면) 가져온 기준 표시만 뺀다(뺀 필드는 평소 규칙대로 다시 물을 수 있어 AI 호출이 날 수 있다: 404·422·502). 남의·없는 이전 작업은 404. 가져온 결과의 제목·요약은 프롬프트 맥락(`_context.md`)에 실린다.
- 미확인 정보 보완은 정책의 `supplement_fields`(필드와 이름이 겹치지 않는 별도 항목)다. `PUT /sessions/{id}/supplements`가 세션의 `supplements`에 사용자 입력(`user_supplement`, "사용자 입력 · 확인 전")으로 두고, 질문 흐름·준비도에는 넣지 않는다. 값이 바뀌면 수정처럼 `FAILED`를 풀고, 결과가 있으면 `result_stale`을 "답(사실·가정·미정) 또는 보완 정보가 마지막 버전과 다른지"(`answers_changed`·`supplements_changed`)로 다시 정한다(바꿨다 되돌려 마지막 버전과 같아지면 답도 그대로인 한 결과는 다시 최신이고, 답이 바뀐 채면 낡은 채다). 결과가 없으면 `result_stale`은 건드리지 않는다. 보완 정보는 생성과 LLM 검토 프롬프트(user 블록, `_supplements.md`)에만 "보완 정보"로 실린다(질문 단계에는 싣지 않는다). 생성 이유는 `generate_reason`이 정한다: 답(사실·가정·미정)은 그대로이고 보완 정보만 바뀌었으면 `supplement`. 문구 수정(`PATCH /sessions/{id}/result/sections/{order}`)은 LLM 없이 섹션 글을 바꾼 `edit` 버전이고 직전 버전의 기준(사실·가정·미정·보완 정보)을 이어받고 코드 검증도 그 기준으로 돈다. `content`(과제 스키마 값)는 LLM이 쓴 그대로 두고 섹션과 `full_text`(섹션을 이어 붙인 글)만 바꾸므로, `content`를 읽는 과제 검증은 원래 내용을 판정한다. 상태(`FAILED` 포함)와 `result_stale`은 건드리지 않는다. 고친 글이 지금 글과 같으면 버전을 만들지 않는다. 카드 본문(`ResultCard.body`)은 2500자 이하라(LLM 출력 제약. 상한 전에 저장한 옛 카드는 검증 없이 읽는다) 수정 상한(`EditSectionRequest`)을 넘지 않는다. 섹션 `order`는 카드 순서대로 1..n으로 다시 매긴다.
- 병렬 생성(정책 `parallel_generation`, 기본 꺼짐, `app/harness/parallel.py`)은 결과 항목을 조각으로 나눠 `generate_part`를 스레드 풀(`max_workers`)로 동시에 부르고 코드로 합친다(`merge_parts`: content는 전체 스키마로 검증, 카드 번호는 조각 순서대로 다시, 가정은 같은 필드면 처음 것). 나갈 프롬프트는 `_outbound`(가림 그대로), 보내기는 `_send`(세션을 건드리지 않고 받은 trace 목록에만 남긴다)라 스레드에서 세션을 바꾸지 않는다. 끝난 조각은 `SessionState.generation_parts`(키는 나간 프롬프트 해시 `prompt_key`, 응답에 싣지 않음)에 두고 `_atomic`이 되돌리지 않으므로, 다시 생성하면 입력이 같은 한 실패한 조각만 부른다. 성공하면 비운다. 실패는 조각 순서의 첫 실패를 그대로 올린다(붐빔 503·유출 422·그 밖 FAILED). 켜기 전에 잴 것은 `docs/HARNESS-ROADMAP.md` 0단계.
- 결과 이미지는 정책 `image_generation`을 켠 과제(지금은 브랜딩·마케팅)에서만 생성마다 한 장 만든다(`BaseHarness.illustrate`, 단계 `image`). 첫 섹션 끝에 `ImageBlock`(파일 id·대체 글·설명·출처)을 붙이고, 바이트는 `AssetStore`에 세션 주인 것으로 둔다. 이미지는 보조라 제공자가 실패해도 결과는 살리고 경고(`image_unavailable`) 하나로 줄인다. 문구 수정은 글 블록만 바꾸고 이미지 블록은 지킨다. `GET /assets/{asset_id}`가 주인에게만 바이트를 낸다(남의 것·없는 것은 404).
- 작업 정리: `DELETE /sessions/{id}`는 작업과 결과 이미지 파일까지 지우고, `PATCH /sessions/{id}`는 작업 이름(`session_name`, `api/views.py`, 프롬프트에는 싣지 않는다)을 바꾸며, `DELETE /sessions/{id}/versions/{n}/save`는 결과물에서 뺀다(멱등).
- 외부로 나가는 길목은 `_call`과 `illustrate` 두 곳이고, 둘 다 `privacy.masked_state`(비공개 이름의 값 → `[비공개 입력 · AI에 보내지 않음]`)로 렌더한 뒤 `privacy.outbound_prompt`(개인정보 가림)를 거친 프롬프트만 보내고 trace에 남긴다(`redactions` 개수). 세션 값은 그대로다. 비공개 이름 = 정책 `private_fields` + 사용자 설정 `private_overrides`(답·답 고치기·보완 정보 요청의 `private`). 비공개만 바뀌어도 결과는 최신 아님이다(`ResultVersion.private`, 기록이 없는 옛 버전(`None`)은 비교하지 않는다). 보완 정보 요청의 `private`는 보완 항목 이름만 받는다(필드는 답·답 고치기로 정한다). 이어가기는 이전 작업에서 비공개였던 값을 새 세션에서도 비공개로 둔다(그 버전의 `private`와 이전 세션의 지금 비공개 이름을 `build_context`에 넘겨 `CarriedItem.private`, `apply_context`가 새 세션 설정에 넣는다. 미리보기 `ContextItem.private`). 세션은 외부 전송 고지 동의가 있어야 만든다(`notice_version`·`notice_acknowledged_at`. 없는 과제·남의 이전 작업 404가 동의 422보다 먼저다). 프론트는 요청 화면의 '확인했어요'(`state.notices`, `lib/privacy.ts`)를 코칭을 시작할 때 서버에 알리고, 세션을 만들 때마다 확인을 새로 받는다(세션을 새로 만든 응답만 `sessionLoaded.noticeConsumed`로 그 과제의 확인을 지운다. 확인 여부는 그대로 보내고 판정은 서버가 한다). 질문·답 고치기의 '🔒 이 답은 AI에 보내지 않기'와 보완 항목의 'AI에 보내지 않기'는 부품이 체크 상태를 가지고 답('다른 예시 보기' 포함)·저장에 실어 보내며(`privateChanges`), 기준 표(확인 화면·결과 문서·내려받는 HTML)는 `private` 행에 'AI에 보내지 않음'을 붙인다.
- 프롬프트 주입 기본 방어: 바깥 값(사용자 입력·이전 AI 출력)은 템플릿에서 `| inline`(한 줄, 줄바꿈 지움)·`| block`(여러 줄)으로만 넣는다(`app/harness/untrusted.py`, `<user_input>` 태그, `<`·`>` 무력화). 새 템플릿 값도 같다. 위조 렌더 테스트(`tests/test_untrusted.py`)는 지금 렌더되는 값(요청 글·사실·가정·보완 정보·가져온 결과·프로필·단계 변수)을 위조해 확인하므로, 새 세션 값을 템플릿에 실으면 그 값도 `forged_state`에 더한다. 모든 system에는 `_untrusted.md`(자료로만 다루기)가 `_task.md`로 들어간다. `_call`은 AI 출력에 system 프롬프트의 20자 이상 줄이 그대로 있으면(`leaked_lines`) trace에 `prompt_leak`(출력 없이)을 남기고 `PromptLeakError`(422, `PROMPT_LEAK_MESSAGE`)로 세션을 되돌린다.
- 세션에는 주인(`owner_id`)이 있다. 지금은 브라우저가 만든 익명 ID를 `X-Client-Id` 헤더로 보내고(`frontend/src/lib/clientId.ts`, `api/client.ts`의 `withClientId`), 백엔드는 `app/api/owner.py`의 `current_owner`로 받는다. 세션 경로는 모두 owner를 받고, 남의 세션은 없는 세션과 같은 404다(잠금도 만들지 않는다). 헤더가 없거나 형식이 틀리면 422. 로그인을 붙일 때는 `current_owner` 하나만 바꾼다. 테스트는 `tests/conftest.py`의 `api_client(app, client_id=...)`를 쓴다. 내 세션 목록은 `GET /sessions`(`SessionSummary`, 최근에 바뀐 순서, 저장한 버전 포함)다.

## API 계약이 바뀔 때

1. `backend/app/schemas/`(또는 응답에 실리는 `app/core/state.py`·`results.py`의 모델)를 고친다. 응답에서 닿는 모든 스키마는 모든 속성을 required로 내야 한다(생성된 프론트 타입이 `?:`로 느슨해지지 않게). `tests/test_contract.py`가 이를 확인하므로 새 응답 모델은 `ContractModel`을 상속하면 된다. 개발용 선택 필드는 그 테스트의 `DEBUG_ONLY_FIELDS`에 이유와 함께 올린다.
   화면용 값(라벨 등)은 LLM이 채우는 모델(`TaskResult`·`ResultAssumption`)이 아니라 `schemas/`의 뷰 모델에 두고 `api/views.py`에서 붙인다(예: `LabeledResult`, `UnknownItem`).
   결과는 섹션·블록이다(`GenerationResult.sections`, `ResultSection`, `TextBlock`). LLM은 카드(`TaskResult.cards`)를 쓰고 `to_generation_result`가 섹션으로 바꾼다. 저장된 옛 결과(`cards`)는 읽을 때 섹션이 된다. 블록은 `TextBlock`·`ImageBlock`(`type`으로 구분)이고, 결과의 근거 기록은 `GenerationResult.evidence`다.
2. `uv run --directory backend pytest`
3. `npm --prefix frontend run gen:api` → `npm --prefix frontend run build`에서 나는 타입 오류를 따라 프론트를 고친다.

## 디자인 HTML을 받았을 때

`design/README.md`의 절차를 따른다. 원본은 날짜 폴더에 그대로 두고, 직전 버전과 diff해 바뀐 화면만 React에 반영한다. 디자인 때문에 API가 바뀌어야 하면 위 "API 계약이 바뀔 때"를 먼저 한다.

배포(무료 구성, 절차는 `docs/DEPLOY.md`): 프론트는 버셀(Root Directory `frontend`, `frontend/vercel.json`)에 올린다. main은 정식 주소, PR마다 미리보기 주소가 생긴다. 디자이너는 `/preview`를 html.to.design으로 가져가 수정한다(`design/README.md`). `/preview`는 `cleanUrls`가 `preview.html`로 연결한다(로컬 Vite 서버도 같다). 백엔드는 렌더 Free(`render.yaml` 블루프린트, 루트 `backend`, uv, Mock·`STORE=postgres`(Neon 무료, `DATABASE_URL`은 렌더 대시보드에만)·디스크 없음 — 다시 시작해도 데이터가 남는다)이고, `vercel.json`의 `rewrites`가 `/api/:path*`를 렌더로 넘겨 같은 출처로 쓴다(CORS 불필요, `VITE_API_BASE`는 비운다). 다른 출처로 직접 부르려면 백엔드 CORS(버셀 도메인)와 `VITE_API_BASE`가 필요하다. 앱 화면에서 JSON이 아닌 실패 응답(버셀 404·프록시·게이트웨이, 렌더가 깨어나는 중)과 연결 예외는 `BACKEND_UNREACHABLE` 안내로 보인다(`api/client.ts`의 `toOutcome`).

## 코드 품질 기준

- 함수와 모듈은 기능적 응집도를 목표로 한다. 하나가 한 가지 일만 한다.
- 모듈끼리는 데이터 결합으로 통신한다. 필요한 데이터만 넘긴다.
- 피한다: 제어 결합(동작을 바꾸는 플래그 인자), 공통 결합(전역·변경 가능한 모듈 상태), 스탬프 결합(필드 하나면 되는데 큰 구조체를 통째로 넘기기).
- 판단은 값을 받아 값을 돌려주는 순수 함수로 만든다. 상태 변경은 한 곳에서만 한다.
- 과제 계약이라 그대로 둔다: `stage(self, state)` 형태의 오버라이드 구조, `Validator(state, result, policy)` 시그니처.
- 백엔드 라우터는 얇게 둔다. 프론트 컴포넌트는 URL 경로를 직접 들지 않고 `src/api/coaching.ts`를 거친다.

## 개발 방식

- 항상 TDD: 실패하는 테스트 → 구현 → 통과.
- 작업마다 `task/<번호>-<이름>` 브랜치를 따고 PR을 올려 squash merge한다.
- 커밋 메시지와 PR 본문에 AI 공동저자·생성 표기를 넣지 않는다(저자는 사용자 단독).
- 작업(PR)을 머지할 때마다 WBS(`docs/WBS.xlsx`, 팀 공유용 작업 현황)를 같은 PR에서 고친다: 끝난 작업은 상태 `완료`·완료일·진척률 1·PR 번호, 시작한 작업은 `진행 중`과 시작일, 계획에 없던 작업은 행을 더하고, 기준일(2행)을 오늘로. `uv run --no-project --with openpyxl python scripts/wbs.py list|set|add|date`로 고친다(엑셀에서 직접 고친 다른 칸은 그대로 둔다). 단계 행 진척률과 '요약' 시트는 수식이라 손대지 않는다.
- 같은 PR에서 `docs/HANDOFF.md`의 기준일·main·테스트 수, "지금 상태" 표, "다음 할 일"도 고친다.

## 비용

학교 수업이라 LLM 비용을 아낀다. 개발·테스트는 `MockProvider`(`PROVIDER=mock`, 기본값)로 한다. 실제 모델 어댑터를 추가할 때는 `app/providers/`에 `LLMProvider`를 구현하고 `factory.py`의 `_builder`에 등록한다(설정은 `config.provider_options`). `prompt.system`은 시스템 프롬프트(캐시 앞부분), `prompt.user`는 사용자 메시지로 보내고, 출력 구조는 `response_model`로 강제하며, SDK·파싱 오류는 `ProviderError`/`ProviderOutputError`로 감싼다. 테스트는 계속 Mock으로 돌아야 한다. `policy.llm_validation`은 생성마다 호출이 하나 늘어나므로 기본으로 끈다. 실제 호출 확인은 `scripts/claude_smoke.py`(사용자가 키를 넣고 실행). 거절되면 서버 측 대체 모델(`fallbacks: "default"`, Haiku 제외)로 다시 돌고, 그래도 거절이면 다시 부르지 않고 `ProviderError`(502)다. `stop_reason`을 스키마 검증보다 먼저 보므로(SDK `parse` 대신 `create` + `output_config.format` json_schema) 길이 상한 잘림은 `ProviderOutputError`(하네스가 한 번 더 부른다)다. 키(`ANTHROPIC_API_KEY`)가 없으면 서버 시작 때 실패한다.

단계마다 다른 모델·노력은 `CLAUDE_STAGE_MODELS`·`CLAUDE_STAGE_EFFORTS`로 정한다(측정 전에는 켜지 않는다, `docs/HARNESS-ROADMAP.md`).
