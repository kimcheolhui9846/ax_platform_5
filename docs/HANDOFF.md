# 작업 인수인계 (HANDOFF)

세션이 바뀌어도 이 문서만 읽고 이어서 일할 수 있게 둔다. **PR을 머지할 때마다 같은 PR에서 "지금 상태"와 "다음 할 일"을 고친다**(WBS와 같이).

- 기준일: 2026-12-05
- main: `0f12192` (PR #60까지 머지, 2026-12-05). 디자이너 12-05 피드백은 브랜치 `task/61-design-feedback`(PR #61)
- 테스트: 백엔드 1394 passed, 프론트 949 passed, 빌드 OK
- 배포(개인 계정, 무료): 앱 https://ax-platform-5.vercel.app · 미리보기 https://ax-platform-5.vercel.app/preview · API https://ax-coaching-api.onrender.com (문서 `/docs`)

새 세션에서는 "docs/HANDOFF.md 읽고 이어서 해"라고 하면 된다. 프로젝트 규칙은 `CLAUDE.md`, 팀 공유용 작업 현황은 `docs/WBS.xlsx`다.

## 지금 상태

디자인 V2 화면 개발(묶음 0~4)과 디자이너 피드백 반영이 끝났다. 실제 Claude 제공자(`ClaudeProvider`)는 준비돼 있지만 이 프로토타입은 `PROVIDER=mock`(비용 0)으로 둔다. 실제 호출·모델 선택·비용은 인수하는 회사가 정한다. 이미지·근거 자료는 아직 Mock·샘플이다.

| 작업 | PR | 내용 |
|---|---|---|
| 백엔드 기반 | #1~#10 | 세션 상태, Mock 제공자, 정책·프롬프트, 질문 흐름, 생성·검증, 과제 4개, API |
| V2 설계 | #11 | `docs/superpowers/specs/2026-10-16-ux-v2-design.md` |
| 묶음 0 | #12 | 디자인 토큰, 앱 뼈대, 미리보기 갤러리(`/preview`), 버셀 설정 |
| 묶음 1 | #13 | 질문 흐름 화면, 답변 종류(skip·easier·원래 예시), 흐름 패널, 익명 사용자 |
| 묶음 2 | #14 | SQLite 저장, 결과 버전·저장, 내 작업·결과물, 문서 내려받기 |
| 묶음 3a | #15 | 결과 섹션·블록, 문구 수정, 미확인 정보 보완 |
| 묶음 3b | #16 | 근거 자료 검토(샘플), 결과 이미지(Mock SVG), 파일 저장소 |
| 디자인 피드백 | #17 | 생성 중·생성 실패 화면, 최신 아님 배너, 이미지 상자, 모드 설명, WBS·`scripts/wbs.py` |
| 묶음 4 | #18 | 다음 과제로 이어가기(이전 결과의 기준 가져오기·빼기) |
| 인수인계 | #19 | 이 문서, PR마다 갱신하는 규칙(`CLAUDE.md` 개발 방식) |
| 실제 Claude 연결 | #20 | `ClaudeProvider`(공식 SDK, 구조화 출력·시스템 캐시·거절 시 서버 측 대체), `PROVIDER=claude`·`CLAUDE_MODEL`·`CLAUDE_EFFORT`, `scripts/claude_smoke.py` |
| 무료 배포 설정 | #21 | `render.yaml`(렌더 Free), `vercel.json` rewrites, `docs/DEPLOY.md` |
| 배포 완료 기록 | #22 | 실제 주소, WBS 5.1·5.2 완료 |
| README 정리 | #23 | 바로 보기 주소, 된 것, 남은 일(맡을 사람·상의할 점) |
| 외부 전송 보호 | #24 | 외부 AI로 나가는 프롬프트의 개인정보 가림(주민번호·카드·계좌·전화·이메일), 비공개 항목(정책 `private_fields` + 사용자 체크) 제외, 세션 생성 때 외부 전송 고지 동의, 비공개만 바뀌어도 결과 최신 아님, 기준 표 'AI에 보내지 않음' 표시 |
| 프롬프트 주입 기본 방어 | #25 | 바깥 값을 `<user_input>` 태그로 감싸고 system에 자료 취급 지시, AI 출력에 system 줄이 그대로 섞이면 422 |
| 단계별 모델 라우팅(기본 꺼짐) | #26 | `CLAUDE_STAGE_MODELS`·`CLAUDE_STAGE_EFFORTS`(JSON)로 단계마다 모델·노력을 다르게(`providers/routing.py`, `RoutedProvider`). 비어 있으면 모든 단계가 `CLAUDE_MODEL`·`CLAUDE_EFFORT` |
| 하네스 성능 로드맵·인수 안내(README) | #26 | `docs/HARNESS-ROADMAP.md`(측정 → 라우팅 → 선택 단계), README "인수 기업이 알아야 할 것" |
| AI 동시 호출 상한 | #27 | LLM·이미지 호출을 자리 수(`AI_MAX_CONCURRENT_CALLS`, 기본 4)로 묶는다(`providers/limit.py`). 자리를 `AI_QUEUE_WAIT_SECONDS`(기본 10초) 안에 못 얻으면 503 + `Retry-After`, 세션은 그대로(생성도 `FAILED`가 되지 않는다). 메모리·스레드 부하가 사용자 수가 아니라 설정값에 묶인다 |
| 병렬 생성(기본 꺼짐)·설계 고민 기록(README) | #28 | 정책 `parallel_generation`으로 결과 항목을 조각으로 나눠 `generate_part`를 동시에 부르고 코드로 합친다(`harness/parallel.py`). 끝난 조각은 세션 캐시(프롬프트 해시)에 남아 실패한 조각만 다시 부른다. 모든 과제에서 꺼 둠. README "설계 고민 기록"(메모리·동시 호출·n중 파이프라인·병렬·종합 방식), 로드맵 0단계 측정표·3-1절 |
| 측정 준비(비용 0) | #29 | trace `duration_ms`(호출마다 걸린 시간), `evals.play_questions`(실제 모델용: 계획 어긋남을 센다), 과제마다 `quick-skip.yaml`, 측정 도구 `scripts/measure.py`(과제×시나리오×한 번 호출·병렬×반복 → `rows.csv`·`summary.md`, 기본 Mock, 실제 모델은 `--budget-usd` 필수) |
| 시연·평가 준비 | #30 | `docs/DEMO.md`(시연 순서·질문 대비), `docs/EVALUATION.md`(14장 지표를 무엇으로 재나·사용성 테스트·비교 실험), 평가 통계 `scripts/session_stats.py`(`app/harness/stats.py`, 저장소 `list_all`) |
| 결과 문서 내보내기 | #31 | 결과·저장 완료·버전 보기의 '문서 내려받기' 메뉴: PDF(인쇄 창 'PDF로 저장')·Word(.docx)·HTML. 요청 예시를 한글 북백으로 |
| 작업·결과물 정리 | #32 | 내 작업: 작업 삭제(확인 대화상자)·이름 바꾸기, 결과물: 결과물에서 빼기. 내려받는 파일 이름은 작업 이름 |
| 데이터 보존(Neon Postgres) | #33 | STORE=postgres(세션·결과 이미지), 렌더가 다시 시작해도 남는다. 계약 테스트는 내장 Postgres(pgserver) |
| BAZE 게이트웨이(Claude·GPT) | #34 | 키 하나로 실제 Claude·GPT 호출. `PROVIDER=openai`(`OpenAIProvider`, Chat Completions strict 스키마), 게이트웨이 주소·키 설정 `CLAUDE_BASE_URL`·`CLAUDE_API_KEY`·`OPENAI_*`(`config.provider_options`). 측정·스모크 스크립트가 두 제공자 모두 돈다. 절차 `docs/DEPLOY.md` "BAZE" |
| 렌더에서 실제 AI | #35 | `render.yaml`: `PROVIDER`는 대시보드에서(`sync: false`), BAZE 주소·모델은 파일, 키 `CLAUDE_API_KEY`·`OPENAI_API_KEY`는 대시보드에만 |
| IR 피치덱 과제 | #36 | 다섯 번째 과제 `ir_pitch`(투자자 발표용 슬라이드별 원고). 결과 스키마(슬라이드 5~12장: 종류·제목 문장·원고, 한 줄 소개·투자 요청·예상 질문), 검증(투자 요청 없음=오류, 문제·해결·투자 요청 슬라이드 누락·근거 없는 기업가치·시장 규모=경고), 질문 9개(투자 유치 목적이 스탠다드에서도 물어지게 순서 조정), 희망 투자 금액·현재 매출은 처음부터 AI에 보내지 않음, 이전 과제에서 아이디어·고객·문제·수익 이어받기. 홈 카드 5개(홀수면 마지막 카드가 한 줄) |
| 테스트 케이스(TC2·TC4~TC8) | #37 | 제출용 테스트 케이스 = 인수 테스트 + 엑셀. `backend/tests/acceptance/test_tcN_*.py`(사용자가 API로 하는 순서, 공통 흐름 `flow.py`)·`frontend/src/acceptance/tc8.test.ts`. 원본 `docs/test-cases.yaml` → `scripts/test_cases.py run`이 자동 테스트를 돌려 `docs/TEST-CASES.xlsx`에 결과·통과·실행일을 채운다(수동 행은 `manual_result`·`ran_on`). `tests/test_test_cases_doc.py`가 참조 위치·엑셀 행을 확인. 렌더 실제 Claude로 IR 1회 확인(TC4-4) 뒤 슬라이드 종류를 한국어 이름으로 쓰게 지침 수정 |
| 화면 전환 계산 시간(TC1) | #38 | 버튼 → 다음 화면의 상태 갱신·화면 판단(reducer → screenModel·needsLoad, 네트워크·렌더 제외)을 화면 전환 15개(실제 앱에서 가능한 시작 상태 → 이동·요청·응답, 도착 화면·남은 불러오기 없음 확인)마다 중앙값으로 재는 인수 테스트 `frontend/src/acceptance/tc1.test.ts`(기준 0.5ms, 측정 도우미 `testing/timing.ts`). 시작 전 측정 중앙값 약 0.0013ms(개발 PC)라 코드 최적화는 하지 않았다 |
| 제공자 비교(TC3) | #39 | 같은 평가 시나리오를 제공자마다 돌려 나란히 비교하는 `scripts/compare_providers.py`(`measure.compare`·`write_comparison`, 예산은 제공자마다 나눔, 실제 제공자는 `--budget-usd` 필수), 실행마다 결과 글(`documents/`)과 제공자별 합계 표(`provider_totals`). 2026-11-04 실제 실행(승인): Claude Sonnet 5.5 vs GPT-6.1 terra, 시나리오 10개씩 모두 완료·실패 0, 추정 $0.41 vs $0.11. 결과·관찰 `docs/PROVIDER-COMPARISON.md` |
| 재고 관리 핵심 | #40 | 설계(`docs/superpowers/specs/2026-11-08-inventory-design.md`)·IA 원본(`design/2026-11-05-ia-inventory-proposal/`), owner별 재고 묶음, 원장 기반 수량, 품목·거래처·설정·보충 기준·하루 마감(이상 수량 확인) API |
| 재고 주문·자동 주문·AI 추천 | #42 | 모의 거래처(`SupplierProvider`, `mock_outcome`로 접수·가격 변동·품절·접수 불명), 수동 주문(멱등 `request_id`)·재조회·일부 입고(`already_counted`)·보류(해결), 자동 주문(마감 직후, 동의·배송지·1회/품목별 월 한도·오래된 실사·접수 불명은 보류, 가격 변동·품절 보류 중인 품목은 멈춤), AI 보충 기준 추천(확인 전 → 적용). API 7개 + 마감 응답 `auto_orders` |
| QA 피드백 반영(2026-11-08) | #43 | QA(김혜수) FAIL 7건 중 4건 수정: 직접 답변·답 고치기 서버 길이 상한 1,200자(PERF-020), 배포(`DEBUG=false`)에서 `/docs`·`/redoc`·`/openapi.json` 닫기(SEC-014), 보완 정보 비공개 체크·저장 완료 내려받기 버튼 배치(UI-004), 보내기 전 입력 초안(직접 답변·답 고치기·문구 고치기, 결과 버전별)을 브라우저에 남기기(UI-005). 고치지 않은 것: SEC-001(가림은 외부 AI 전송에만, 본인 화면은 원문), SEC-006(세션 id는 비밀 아님, 열람은 owner 확인 — SEC-005 PASS), PERF-002(렌더 무료 서버 깨우기, 재측정). 배포 DB의 QA 측정 세션(익명 ID `qa-perf-20261108`)은 두고 `session_stats.py --exclude-owner`로 뺀다 |
| 재고 화면 1 | #44 | 재고 탭 3개(`#/inventory`·`/close`·`/items`, 왼쪽 메뉴 '재고'): 현황(부족·미입력·마지막 마감 요약, 검색·분류, 표 → 좁으면 카드, 미입력은 0이 아님), 하루 마감(날짜, 수량 입력, 검사 → 이상 수량 '맞아요'·조정, 저장 → 자동 주문 요약), 품목·기준(일괄 등록, 품목 편집(수량 기록이 있으면 단위 잠금), 보충 기준·AI 추천(확인 전 → 적용, 기준을 저장해야 추천), 거래처(모의 응답 선택), 설정). 저장하지 않은 입력은 탭·왼쪽 메뉴로 떠날 때 확인. 코칭 상태와 분리(`frontend/src/inventory/`), 미리보기 프레임 `inventory-*`. 시각 디자인은 디자이너 와이어프레임을 받은 뒤 |
| 재고 화면 2 | #45 | 탭 '주문·입고'(`#/inventory/orders`: 보류 — 새 단가로 다시 주문·다시 확인·해결로 표시, 주문 카드 — 상태·남은 수량·다시 확인·입고(줄마다 수량, '이미 마감에서 셌어요'))와 '자동 주문'(`#/inventory/auto`: 품목별 켜짐·한도·최근 결과, 편집 카드 — 켜기·동의·1회/월 한도). 재고 현황에 부족한 구매 품목 제안(거래처별) → 주문 확인 카드(모든 탭 위, 수량·예상 총액·배송지, 같은 초안은 같은 `request_id`로 다시 보내 두 번 주문하지 않음) → 결과 안내. 미리보기 프레임 8종, 인수 테스트 TC9 6개(`backend/tests/acceptance/test_tc9_inventory.py`)와 `docs/test-cases.yaml`·`TEST-CASES.xlsx` |
| 사용성 피드백 묶음 A: 과제 단위 흐름 | #46 | 마무리·더 보완하기(고쳐 달라고 말하기·질문 더 받기·기존 보완 모음)·다른 과제 고르기, 가져온 작업 새 버전 안내, TC10 |
| 사용성 피드백 묶음 B: 설명창·쉬운 문구 | #47 | 과제 소개 창('이게 뭐예요?', 요청 화면은 첫 방문에 자동으로 한 번 열림, `guide.yaml`), 질문 '왜 묻나요?' 도움말(`FieldPolicy.help` → `SessionView.question_help`), 용어 풀이창(`glossary.yaml`, `GET /glossary`, 화면·결과 글의 용어에 밑줄), 쉬운 말 규칙(`docs/WRITING.md`, `plain_words.yaml` 검사, 모든 단계 프롬프트의 '## 쉽게 쓰기'), TC11 |
| 디자인 V3 원본·토큰·뼈대 배치 | #48 | 시현 Figma 인계 패키지(157화면)를 `design/2026-12-01-sihyeon-handoff/`에 넣음(큰 데이터 파일 제외, `design/README.md`). **모양만 맞추고 기능은 지금 앱 기준.** 토큰: 강조색 파랑 `#0056ff`·글자 `#152238`·선 `#d4dce8`, 비활성·메뉴 활성 색, 패널 모서리 24px, 로고 글꼴 Sora, 왼쪽 메뉴 96px·오른쪽 패널 300px. 뼈대: 머리줄 대신 위쪽 가운데 로고(`창작자 AX`·부제)와 맥락 줄(과제 이름·단계·과제 선택), 본문·오른쪽 패널은 그림자 있는 큰 패널, 메뉴 항목 카드, 아래 가운데 안내 문장, 은은한 배경, 선택지 가운데 정렬, 재고 탭 버튼 줄. 화면 세부: 홈 과제 카드 패널, 답변 확인 행 상자, 생성 중·실패 가운데 정렬, 재고 현황 숫자 카드(부족·미입력·마지막 마감)·검색 라벨 위 |
| 디자인 V3 남은 화면 세부·디자인 준거 배치 | #49 | 과제 고르기 2열 카드, 모드·내 작업·결과물·근거 자료 카드 모양, 요청 화면 상자·라벨, 보완 메뉴, 재고 표(흰 패널·넓은 줄·표 안 입력), 하루 마감 목록·버튼 줄 오른쪽. 배치(마크업): 요청 화면을 큰 패널 하나로(제목 가운데), 자동 주문·품목·기준을 왼쪽 표 + 오른쪽 편집 패널 2열(품목은 select 대신 표의 '선택'), 종류·조달을 버튼 카드(`components/ChoiceCards`, 진짜 라디오), 현재 탭 ✓ |
| 디자인 V3 기능 1: 요청 화면 모드 전환 | #50 | 요청 패널 안 '코칭 방식' 붙은 버튼 줄(빠른·스탠다드·정밀, 기본 스탠다드)과 요약 줄, '코칭 시작'이 바로 세션을 만든다. 모드 화면(`ModeScreen`, 주소 `mode`) 없앰 — 예전 주소 `#/{task}/mode…`는 요청 화면으로 읽는다. 확인 화면 단계 번호 02로. `ChoiceCards` 규칙은 `base.css`로 |
| 디자인 V3 기능 2: 자동 주문 방식·앱 안 알림 | #51 | 자동 주문 설정에 주문 방식(`method`: 알림 후 확인 `confirm` 기본 / 자동 `auto`)·주문 전 알림(`notify_before`). 알림 후 확인은 마감 뒤 거래처를 부르지 않고 확인 대기(`pending_orders`, 품목마다 하나)를 남기고 주문·입고 탭의 '주문하기'(`POST /inventory/pending-orders/{id}/confirm`, 그때 `confirm_blocker`로 다시 검사)·'넘기기'. 자동 주문으로 바꾼 품목의 남은 확인 대기는 주문 전에 넘김으로 닫는다. 앱 안 알림(`alerts`, 100개 상한, 보류는 새로 생길 때만, 외부 발송 없음)을 자동 주문 탭 아래에. TC9-7. **주의: 이미 켜 둔 옛 설정은 `method`가 없어 알림 후 확인으로 읽힌다(확인 전에는 주문하지 않음)** |
| 사용성 피드백 묶음 C1: 남은 시간 표시 | #53 | 생성·고쳐 쓰기가 성공할 때마다 잠금 안에서 잰 걸린 시간을 기록(`core/timings.py`, 메모리·SQLite·Postgres `timings`, 계약 `tests/test_timing_store_contract.py`)하고, `GET /coaching/estimates?task=`가 같은 종류·과제·제공자의 최근 20건 75백분위(5건 미만이면 기본값: 실제 모델 생성 60초·고쳐 쓰기 45초, Mock 3초)를 낸다(`harness/estimate.py`). 생성 중 화면에 진행 막대와 '예상 남은 시간 약 …'(예상을 넘으면 안내 문구, 막대 95% 상한, 예상을 모르면 숨김, `lib/remaining.ts`), 고쳐 쓰기는 제목이 '고쳐 쓰는 중'. TC12-1. **같이 고침: 테스트가 개발자 `.env`의 `PROVIDER=claude`를 따라 실제 호출하던 것을 `conftest.py`에서 Mock으로 고정(`tests/test_test_env.py`)** |
| 예상 시간 불러오기 보강 | #54 | 예상 시간을 받을지를 순수 함수 `estimatesShouldLoad`(`frontend/src/app/estimates.ts`, 테스트 있음)로 정한다. 처음 실패하면(렌더가 깨어나는 중 등) 생성을 시작할 때 한 번 더 받는다(과제마다 최대 두 번) |
| 실제 이미지 생성(BAZE) | #55 | `IMAGE_PROVIDER=baze`이면 `BazeImageProvider`(`providers/baze_image.py`)가 BAZE `POST /v1/gateway/images/generate/`로 그린다(기본 `gpt-image-2.6-sunburst`, `IMAGE_OPTIONS` 기본 1536x1024·medium·webp, 주소·키 `IMAGE_BASE_URL`·`IMAGE_API_KEY`). 응답 data URL·http(s) 주소 모두 받는다. 지금 흐름(브랜딩·마케팅에서 생성마다 한 장) 그대로. 2026-12-01 실제 확인: 브랜딩 생성 33초(이미지 포함), webp 1536×1024 약 1.4MB. 기본값은 여전히 Mock. 영상은 README에만 적어 둠(R2 필요) |
| 요청형 이미지 만들기 | #56 | 생성마다 그리던 이미지를 없애고, 다섯 과제 결과 화면의 '이미지 만들기'(확인 창: 예상 시간·오늘 남은 장수) → 뒤에서 한 장(`MediaRunner`, `AI_MAX_CONCURRENT_MEDIA` 기본 2) → 3초마다 진행 조회 → '결과에 넣기'(LLM 없는 `media` 버전). 작업 기록은 세션 상태 `media_jobs`(저장소 셋 그대로, 세션 삭제 때 파일도 지움), 서버가 다시 시작돼 멈춘 작업은 화면에서 실패로 보인다. 사람마다 하루 한도 `MEDIA_DAILY_LIMIT_IMAGE`(기본 10, 한국 시간, 넘으면 503). 걸린 시간은 `timings`의 `image`, 예상 시간 `Estimates.image`. API `POST /sessions/{id}/versions/{n}/media`·`GET …/media`·`POST …/media/{job}/insert`. TC13. 2026-12-02 실제 BAZE로 브라우저에서 만들기→결과에 넣기 확인. 한계: 서로 다른 세션 동시 요청은 한도를 한 장쯤 넘을 수 있고, 세션을 지우면 그날 센 수도 줄어든다 |
| 회귀·통합 테스트(2026-12-03) | #57 | 회귀: 백엔드 1393(외부 게이트웨이 차단)·프론트·빌드·테스트 케이스 문서 실행 통과. 통합: 실제 서버(SQLite)와 브라우저로 질문(직접 입력·아직 모르겠어요·다른 예시)→확인→생성→문구 고치기→저장→HTML·Word 내려받기→고쳐 달라고 말하기→마무리→결과물, 다른 과제로 이어가기→이미지 만들기→결과에 넣기, 서버 재시작 뒤 작업·결과·이미지 유지, 재고(거래처·품목 등록·하루 마감·현황), 390px 폭 가로 넘침 없음. 고친 것: 첫 생성 직후 결과를 받기 전 '아직 만든 결과가 없어요'가 잠깐 보이던 것(`screenModel`), 과제 고르기 버튼 이름에 과제 이름(화면 읽기 도구 구분), 셸 환경 변수에 흔들리던 설정 테스트, 이미지 실패 카드에서 제목과 같은 말이 겹치던 문구(`MEDIA_FAILED_MESSAGE` → "잠시 뒤 다시 만들어 주세요.") |
| 실제 모델 측정·문서(2026-12-03) | #58 | 로드맵 0단계 첫 측정(Sonnet 5.5·BAZE, 다섯 과제 × 시나리오 2 × 한 번 호출·병렬, 결과 `docs/HARNESS-ROADMAP.md` 2-1절). README "결과 영상을 붙이는 방법"(R2 → `VideoProvider` → 작업 실행기 → `VideoBlock` → 화면, 구현하지 않음). 사용성 테스트는 하지 않기로 함(README·`docs/EVALUATION.md`·이 문서). 이미지 키 넣는 법 `docs/DEPLOY.md` "결과 이미지를 실제로 만들기"(렌더·로컬). `render.yaml`의 `IMAGE_PROVIDER`를 고정값 `mock`에서 대시보드 선택(`sync: false`)으로, `IMAGE_BASE_URL`·`IMAGE_API_KEY` 칸 추가 |
| 디자인 교체(Figma 12-04 최종 HF) | #60 | 디자이너 Figma "개발자와 소통"을 `scripts/figma_pull.py`로 받아 `design/2026-12-03-figma/`(화면 158·부품·개발 명세 38·변수, 화면 그림은 git 제외)에 두고 앱 시각 디자인을 전부 교체: 공통 토큰(색·버튼 상태·포커스 2px+2px·모서리 역할·그림자·Soft Ambient 배경), 왼쪽 메뉴 아이콘(Figma SVG), 1512 배치(작업 패널 936·y127, 보조 300, 간격 C03 34·그 밖 24), 코칭 C01~C07·R01·R02·M01·M02, 재고 S01~S11(`.inv` 범위, 경로·'재고 관리' 제목). 디자이너 12-05 결정(`decisions-12-05.md`): 결과 화면 주 버튼 하나(저장 → 저장 뒤 마무리 → 마무리 뒤 다른 과제), 로고 아래 맥락 줄 제거(과제 이름·'과제 선택'은 작업 패널 제목 줄, 단계는 흐름 패널, 요청 화면은 단일 폼에 '과제 선택' 아래), 한 줄 버튼은 보조 → 주(DOM·Tab 순서도). 기능·문구는 앱 기준, 디자인에만 있는 기능은 만들지 않음, 모바일은 범위 밖(2026-12-04 결정) |
| 디자이너 12-05 프리뷰 피드백 | #61 | 원본 `design/2026-12-05-fi/`(수정 명세 18항목 `개발 명세 · 데스크톱 프리뷰 수정사항 전체 · 12.05.md`, 비교 프레임 3073:*). 요청: 왼쪽 정렬·예시를 입력에 묶음·'코칭 시작'을 모드 선택 옆. 질문: '다른 예시'는 선택지 아래, 흐름 패널은 단계·현재 위치만('← 이전 단계'·답별 수정은 뺌, 앞 답은 답변 확인에서 고친다). 답변 확인: 답마다 본문 수정. 결과: 저장(주)·내려받기·보완 먼저, 문구 수정·기준 답변·질문 이어 가기는 보완 메뉴(`refineItems`에 `continue`), 마무리·다른 과제는 저장 뒤, 마무리는 늘 보조. 저장 완료: '✓ 저장 완료 · V{n}'·'저장한 결과 다시 보기' 먼저. 보완 정보: '예시 넣기'·'되돌리기'는 칸마다. 보완 메뉴: 선택 목록. 내 작업: '이어서 작업하기' + '더보기' 메뉴(`MoreMenu`). 홈 카드 화살표. 재고: 본문 왼쪽 기준선(x128), 주문·보류·확인 대기를 품목·상태·수량·작업 열(`.inv-row`)에 맞추고 행마다 주 행동 하나(`holdNextAction`·`orderNextAction`), 입고 저장은 품목 줄마다, 알림 날짜·내용 열, 저장 버튼에 대상 이름. 의논 중이라 하지 않은 것: 01 홈 공통 시작 버튼, 10 과제 카드 '이게 뭐예요?' 제거 |

계획 문서는 `docs/superpowers/plans/`에 묶음마다 있다(무엇을 왜 그렇게 정했는지는 각 계획의 "결정 사항").

## 다음 할 일 (WBS 순서)

**디자인 V3 반영(2026-12-01 결정: 디자인만 맞추고 기능은 지금 앱이 우선, 맞지 않으면 디자인을 앱에 맞춘다)**: #48 토큰·뼈대 배치·주요 화면 세부 → #49 남은 화면 세부와 디자인 준거 배치(2026-12-01 결정: 배치·마크업도 디자인 그림에 맞추되 기능·정보·문구는 앱 기준, 디자인에만 있는 기능은 만들지 않는다). 다음: 디자이너 검토(PR 미리보기 `/preview`), 디자인에만 있던 기능 추가(2026-12-01 결정, 설계 `docs/superpowers/specs/2026-12-01-design-v3-features-design.md`): #50 요청 화면 모드 전환 → #51 자동 주문 방식(알림 후 확인·자동)·확인 대기·앱 안 알림. 남긴 차이: 디자인의 '거래처·최대 주문 수량' 칸(앱은 거래처가 품목에 묶이고 수량은 기준이 정한다), 알림 읽음 표시·외부 발송. 비교는 디자이너 원본 프로토타입을 정적 서버로 띄워 캡처(`python -I -m http.server --directory <원본 폴더>`, `index.html?persist=0&timers=0&scale=1#screen=<노드 ID>`, 노드 ID는 `design/screen-map.json`). 디자인에만 있는 기능(회원가입·프로젝트·브랜드 가이드 채택·제안서·자료실·스토어 연결 등)은 만들지 않는다. 디자이너에게 물을 것: 토큰 파일의 `--ax-color-ink`·`--ax-color-muted` 이름 중복(값 둘), 메뉴 활성 `#2277ff` 위 흰 글자 대비 4.08:1(작은 글씨 기준 4.5 미달), 모바일 배치 없음.

**사용성 피드백 묶음 C(남은 시간 #53 완료 → 미디어 작업: 실제 이미지 어댑터 #55·요청형 이미지 #56 완료, 영상은 만들지 않기로 하고 방법만 README에 #58) → D(완성본·실물 모양 결과: 남음).** 설계 `docs/superpowers/specs/2026-11-27-usability-feedback-design.md`.

**재고 관리 묶음**: #40 재고 핵심 → #42 주문·자동 주문·AI 기준 추천 → #44 재고 화면 1(현황·하루 마감·품목·기준) → #45 재고 화면 2(주문·입고·보류·자동 주문, TC9). **다음**: 디자이너 와이어프레임을 받아 재고 화면 시각 디자인, 미룬 작은 것(아래 '알려진 한계'). 실제 거래처 연동·예약 실행은 설계 범위 밖.

**끝난 묶음(2026-11-04 요청, 테스트 케이스 = 자동 테스트 + `docs/TEST-CASES.xlsx`)**: #36 IR 과제(완료) → #37 테스트 케이스 문서와(완료) TC2(외부 메모리 동적 참조 = README '설계 고민 기록' 1번: 무상태 처리 + 세션 저장소 + 동시 호출 상한)·TC4(과제별 하네스, IR 포함 5개)·TC5(호출 상한 503, 세션 불변)·TC6(모드별 컨텍스트)·TC7(이어가기 오류: 404·없는 버전·미리보기 실패·빼기·비공개 유지)·TC8(결과 생성·PDF/Word/HTML) → #38 TC1(화면 전환 계산 0.5ms 이하, 완료) → #39 TC3(OpenAI vs Claude 같은 시나리오 비교, 완료). 수동 TC8-7은 2026-12-01 기록(통과, #52: Chromium 인쇄 엔진으로 저장, OS 인쇄 대화상자 버튼은 사람이 누르지 않음 — 비고에 적음).

0. **Neon 가입·`DATABASE_URL` 입력(사용자)** — `docs/DEPLOY.md` "Neon 연결". PR #33 머지 전에 렌더 Environment에 넣는다(안 넣으면 서버가 시작하지 못한다). **후순위: 로그인(다른 기기에서 내 작업)·결과물 공유 링크**(WBS 4.10·4.11).
1. **디자인 검수(디자이너)** — WBS 3.3·3.4
   - 모바일 390px 화면 확인, `/preview`를 html.to.design으로 피그마에 가져와 다듬기(`design/README.md`).
   - 수정본이 오면 `design/YYYY-MM-DD-…/`에 받은 그대로 넣고 직전 원본과 비교해 바뀐 화면만 반영한다(PR #17이 본보기).
2. **배포는 끝났다(2026-10-18)** — WBS 5.1·5.2. 버셀 https://ax-platform-5.vercel.app (main 머지마다 자동 배포), 렌더 https://ax-coaching-api.onrender.com (`render.yaml`, main 머지마다 자동 배포). 절차·한계는 `docs/DEPLOY.md`.
3. **시연 전 확인** — 몇 분 전에 앱을 열어 렌더를 깨운다(15분 무요청이면 잠들고 깨는 데 약 1분). 데이터는 Neon에 있어 다시 시작해도 남는다(Neon도 한동안 쓰지 않으면 잠들어 첫 요청이 몇 초 늦다). 오래 보관할 결과는 '문서 내려받기' — PDF·Word·HTML.
4. **실제 AI 연결** — WBS 6.1~6.3
   - LLM 어댑터는 Claude(`app/providers/claude.py`)·GPT(`app/providers/openai_chat.py`) 둘 다 준비됐고 BAZE 게이트웨이로 실제 호출을 확인했다(2026-11-03, `docs/DEPLOY.md` "BAZE"). 배포(렌더)는 대시보드 `PROVIDER`로 켜고 끈다(켜면 공개 주소의 생성마다 BAZE 과금, 테스트가 끝나면 `mock`으로). 개발자 로컬 `.env`는 BAZE로 실제 호출을 켤 수 있다. 테스트는 계속 Mock·가짜 응답(네트워크 없음)이다.
   - 인수하는 회사가 켤 때(실제 호출·모델 선택·비용은 그쪽이 정한다, 키는 커밋 금지):
     - `backend/.env`에 `PROVIDER=claude`와 `ANTHROPIC_API_KEY=…`를 넣는다(키가 없으면 서버 시작 때 실패한다). 모델·노력은 `CLAUDE_MODEL`(기본 `claude-opus-5-5`)·`CLAUDE_EFFORT`(기본 `medium`).
     - 세션 하나 확인(그쪽용 스크립트): `uv run --directory backend python ../scripts/claude_smoke.py product_planning "외국인 관광객 선물용 한글 북백"`(진단 → '아직 모르겠어요' 한 번 → 생성, 단계별 모델·토큰 출력). `generate`의 `output_tokens`가 상한 `MAX_TOKENS`(16000)에 가까우면 잘림(`ProviderOutputError`)이 나기 쉬우니 상한이나 결과 분량을 조정한다.
     - 참고 단가(1M 토큰당 입력/출력): Opus 5.5 $4/$20, Sonnet 5.5 $2/$10, Haiku 5.5 $0.10/$0.50.
   - 이미지: BAZE 어댑터 완료(#55·#56). 켜는 법(렌더 Environment·로컬 `.env`에 `IMAGE_PROVIDER=baze`·`IMAGE_API_KEY`)은 `docs/DEPLOY.md` "결과 이미지를 실제로 만들기". 영상은 만들지 않고 붙이는 방법만 README "결과 영상을 붙이는 방법"에 남겼다. 근거 자료: `BaseHarness.find_evidence`만 웹 검색으로 바꾼다.
   - 과제별 하네스 튜닝(준비도 기준·가중치·프롬프트)은 시나리오(`evals/*.yaml`)로 측정하며 정한다.
   - 실제 호출을 켜면 동시 호출 상한(`AI_MAX_CONCURRENT_CALLS`·`AI_QUEUE_WAIT_SECONDS`)을 서버 메모리와 API 사용 한도(분당 요청)에 맞춘다. 상한은 프로세스 하나 기준이다.
5. **로드맵 0단계 첫 측정 완료(2026-12-03, #58, Sonnet 5.5·BAZE, 20회 모두 성공·형식 실패·유출 0, 생성 p50 17~21초·IR 33초, 병렬은 약 20% 빠르고 비용 약 25% 늘어 끈 채로 둠) → 남은 것: 결과 품질 사람 채점, 병렬 조각 일관성, Haiku·낮은 노력 비교** — 결과 표 `docs/HARNESS-ROADMAP.md` 2-1절. 다시 잴 때: `uv run --directory backend python ../scripts/measure.py --provider claude --budget-usd 2`(측정 도구, 상한 필수)로 평가 시나리오를 돌려 `docs/HARNESS-ROADMAP.md` 0단계 표(병렬 생성 측정표 포함)를 채운 뒤, 필요할 때만 `CLAUDE_STAGE_MODELS`·`CLAUDE_STAGE_EFFORTS`나 과제 정책의 `parallel_generation`을 켠다. 병렬이 어긋나면 '미리 모아 두고 한 번에 종합'(설계 문서 7장)을 구현한다.
6. **평가·발표** — WBS 7.1·7.2 (기획서 14장 지표).
   - 시연은 `docs/DEMO.md` 순서대로(시연 10분 전 렌더 깨우기, 시크릿 창, `/preview` 예비 탭).
   - **사용성 테스트는 하지 않는다(2026-12-03 결정).** 절차는 인수 기업용으로 `docs/EVALUATION.md` 2장에 남겼다. 발표 지표는 테스트 케이스 문서·`scripts/session_stats.py`·실제 모델 측정(로드맵 0단계)으로 보인다.
   - 비교 실험(자유 프롬프트·긴 폼·적응형)은 실제 모델 비용과 긴 폼 화면이 필요하다(3장).

## 개인 계정·키·로컬 데이터 (인수 시 교체·삭제)

프로토타입 개발·시연은 개발자 개인 계정과 키로 한다. **키 값은 저장소에 절대 넣지 않는다**(각 서비스 대시보드의 환경 변수나 git에서 빠진 `backend/.env`에만 둔다). 인수할 때 아래 표를 차례로 처리한다.

| 항목 | 어디에 있나 | 지금(개발자 개인) | 인수 시 할 일 |
|---|---|---|---|
| GitHub 저장소 | `kimcheolhui9846/ax_platform_5` | 개인 계정 | 저장소 이전(Transfer)이나 인수 기업 쪽으로 복제 |
| 렌더 서비스 `ax-coaching-api` (https://ax-coaching-api.onrender.com) | render.com 개인 계정(Free) | 개인 서비스, Mock·데이터 휘발 | 인수 기업 계정에서 `render.yaml`로 새로 만들고 개인 서비스 삭제. 주소가 바뀌면 `frontend/vercel.json`의 `rewrites` 교체 |
| 버셀 프로젝트 `ax-platform-5` (https://ax-platform-5.vercel.app) | vercel.com 개인 계정(Hobby) | 개인 프로젝트 | 인수 기업 계정에서 새로 가져오고 개인 프로젝트 삭제 |
| BAZE API 키(`CLAUDE_API_KEY`·`OPENAI_API_KEY`) | 로컬 `backend/.env`(git 제외) | 개인 키(BAZE 개인 계정 과금) | BAZE에서 개인 키 폐기, 인수 기업 키로 교체 |
| Anthropic API 키 `ANTHROPIC_API_KEY` | 로컬 `backend/.env`(git 제외) 또는 렌더 환경 변수 | 개인 키(연결 확인용, 기본 `PROVIDER=mock`이라 호출되지 않음) | 콘솔에서 개인 키 폐기(revoke), 인수 기업 키로 교체 |
| 렌더·버셀 API 토큰(만들었다면) | 각 대시보드 | 개인 토큰 | 폐기 |
| `frontend/vercel.json`의 `rewrites` 주소 | 저장소 | 개인 렌더 서비스 주소 | 인수 기업 렌더 주소로 교체 |
| 로컬 DB·이미지 `backend/data/` | 개발자 PC(git 제외) | 테스트 데이터 | 삭제해도 된다(넘길 데이터 없음) |
| Neon Postgres 프로젝트 (세션·이미지, `DATABASE_URL`) | neon.tech 개인 계정(Free) | 개인 프로젝트, 테스트 데이터 | 인수 기업 계정에서 새 프로젝트로 교체하고 개인 프로젝트 삭제. 연결 문자열 폐기(Neon에서 비밀번호 재설정), 렌더 `DATABASE_URL` 교체 |
| 익명 사용자 ID | 각 브라우저 `localStorage['ax.client-id']` | 브라우저마다 | 로그인 붙일 때 `current_owner` 교체(`CLAUDE.md`) |

## 남겨 둔 것·알려진 한계

- **설명창·쉬운 문구(묶음 B)**: AI 결과의 쉬운 말은 지침(`_plain_language.md`)만 넣었고 실제 모델로 재 보지 않았다(실제 호출이라 사용자 승인 필요). 질문 도움말(`help`)과 용어 풀이는 IR 과제만 채웠다(나머지 과제는 도움말 없음 = 버튼 안 보임). 문구 초안(과제 소개·도움말·용어 풀이·쉬운 말 목록)은 팀 검토가 필요하다. 테스트 케이스 TC11-6(과제 소개 창이 첫 방문에 한 번만 열림)은 2026-12-01 실제 Chromium으로 확인해 통과로 기록했다(#52).
- **과제 단위 흐름(묶음 A)**: '고쳐 달라고 말하기'(`refine`)는 결과 전체를 다시 쓰므로 섹션을 골라도 다른 섹션이 조금 바뀔 수 있다(지시로만 막는다. 실제 모델로 확인하고 문제가 크면 그 섹션만 끼워 넣는 방식을 따로 설계). 고칠 때마다 이미지 과제는 이미지를 다시 만들고 `llm_validation`이 켜져 있으면 검토 호출도 한다(비용). 과제 고르기(`next-tasks`)는 과제마다 출처 세션을 다시 읽는다(과제 5개라 지금은 문제없음). 마무리를 다시 여는 '마무리 풀기' 버튼은 없다(보완하면 저절로 풀린다. 필요하면 `DELETE /finish`를 화면에 붙인다).
- **재고 화면의 저장하지 않은 입력 확인**: 재고 탭·왼쪽 메뉴로 옮길 때만 묻는다. 브라우저 뒤로 가기·주소 직접 입력·새로 고침은 묻지 않고 입력이 사라진다. 품목 편집에서 다른 품목을 고르면 앞 품목의 고치던 입력은 사라지지만 '저장하지 않은 입력' 표시는 남아 다음 이동 때 한 번 더 묻는다.
- **재고 주문 화면**: 재조회·보류 해결을 기다리는 동안 같은 종류의 버튼 모두에 진행 글('확인 중…'·'처리 중…')이 보인다(어느 주문·보류를 눌렀는지 상태가 기억하지 않는다). 모바일에서 재고 탭 줄이 두 줄로 넘어간다.
- **재고 화면 1 최종 리뷰에서 다음 PR로 미룬 작은 것**: 저장 중엔 그 양식이 아닌 다른 저장 버튼도 '저장 중…'으로 보인다, '숨기기'에 확인·되돌리기 화면이 없다, 거래처 한 줄을 저장하면 다른 줄의 고치던 입력도 처음 값으로 돌아간다, 검색으로 가린 품목의 입력한 수량도 마감에 함께 저장된다는 안내가 없다, '맞아요' 버튼이 상태를 `aria-pressed`와 문구로 두 번 알린다.
- **정밀 모드가 더 깊게 묻지 않는다 — '질문 더 받기'로 해결(하네스 튜닝 과제, WBS 6.2)**: 준비도 기준(`readiness_threshold` 0.7)이 상한보다 먼저 차서, 실제 질문 수(빠른/스탠다드/정밀)가 사업계획·상품기획 3/4/4, 브랜딩·마케팅 3/3/3, IR 3/5/5다. 정밀 상한 10에는 어느 과제도 닿지 않는다. 모드별로 준비도 기준을 달리 두는 등 정책을 튜닝할 때 TC6-3·TC4-3 기대값도 같이 고친다.
- **금지어 경고의 오탐(하네스 튜닝 과제, WBS 6.2)**: IR의 '근거 없는 기업가치·시장 규모' 경고(`term_rule`)가 "시장 규모 수치는 근거를 확인한 뒤 넣겠습니다"처럼 쓰지 않겠다는 문장에도 걸린다(#39 비교에서 Claude 2건·GPT 1건 모두 이 경우). 숫자와 함께 쓰인 경우만 보게 하는 등 규칙을 다듬을 때 시나리오로 확인한다. 2026-11-08 QA(PERF-021)도 사업계획의 '매출 전망' 경고가 부정문에 걸린 것으로 보고했다.
- 테스트 케이스 엑셀의 TC8-7은 Chromium 인쇄 엔진으로 저장해 확인했다. 실제 OS 인쇄 대화상자에서 사람이 'PDF로 저장'을 누르는 확인이 필요하면 그 결과로 비고를 바꾼다.
- IR 피치덱은 슬라이드 원고를 결과 카드(제안 카드에 슬라이드 순서대로)와 `full_text`에 싣도록 지침을 뒀다. 디자인된 슬라이드 파일(.pptx)은 만들지 않는다. #39 비교에서 Claude·GPT 모두 슬라이드 9~10장을 한국어 슬라이드 이름으로 카드에 실었다(`docs/PROVIDER-COMPARISON.md`, Mock은 자리표시 본문이라 '핵심 슬라이드가 빠졌습니다' 경고가 뜬다).
- 이어가기는 이전 결과의 사실·보완 정보를 새 과제의 **필드**로만 옮긴다. 새 과제의 보완 항목(`supplement_fields`)으로 옮기는 것은 하지 않았다(브랜딩처럼 겹치는 필드가 적은 과제는 가져오는 값이 적다).
- 외부 전송 보호(#24)가 막지 못하는 것:
  - 자유 문장 속 사업 비밀은 패턴이 없어 자동으로 못 가린다(고지와 비공개 표시로 안내만 한다).
  - 주입: 태그·지시가 있어도 모델이 따를 수 있다, 바꿔 쓴 유출은 못 찾는다, 꺾쇠 닮은 전각 문자(＜＞·〈〉)는 이스케이프하지 않는다, 웹 검색 자료도 `block`과 같은 검사를 거쳐야 한다(#25는 기본 방어만).
  - 서버 DB는 평문이고, 로그인 없는 익명 ID이며, 보관 기간·삭제 기능이 없다.
  - 외부 AI 업체의 데이터 보관·학습 정책 확인과 계약, 개인정보 처리방침은 인수 기업 몫이다.
  - 이어가기로 가져온 이전 결과의 제목·요약(`_context.md`)은 정규식 가림만 거친다(비공개 이름을 따로 적용하지 않는다).
  - 구분 없는 16자리(앞자리 3–6)는 모두 가린다(Luhn 검사 없이. 주문번호 오탐 허용).
  - 외부 전송 동의 기능 이전에 만든 세션은 동의 기록이 없다(무료 서버의 Neon 데이터는 개인 테스트 데이터라 프로젝트째 지워도 됨, 로컬 DB도 같다).
- trace에 요청 모델·응답 시간이 없다(측정 전에 더할 것). 캐시 토큰은 `usage`에 있다. 요청 모델은 설정에서 단계별로 읽고, 실패한 호출은 `model`이 비어 있다. 응답 시간 기록은 인수 팀이 `_call`에 더한다.
- '생성 취소'는 없다(생성은 서버가 끝까지 처리하는 요청이라 취소해도 새 버전이 생긴다).
- 생성 뒤 다른 단계가 실패하면 만든 이미지 파일이 남을 수 있다(배포 때 정리 방식을 정한다).
- 질문 단계 화면의 진행 표시는 "질문 2/5"(상한)로 둔다. 디자인의 "예시 질문 진행"은 프로토타입 문구.

## 작업 방식 (새 세션이 따를 절차)

1. main에서 `task/<번호>-<이름>` 브랜치(다음 번호는 PR 번호와 같게, 지금은 36 다음).
2. 계획: `superpowers:writing-plans`로 `docs/superpowers/plans/YYYY-MM-DD-<이름>.md`(Task마다 파일·인터페이스·테스트 코드·커밋 메시지). 커밋.
3. 실행: `superpowers:subagent-driven-development`. Task마다 구현 서브에이전트 → 리뷰 서브에이전트(스펙·품질) → 지적이 있으면 같은 구현자에게 고치게 하고 범위를 좁힌 재리뷰. 마지막에 브랜치 전체 리뷰(가장 강한 모델) → 수정 한 번 → 재리뷰.
   - **리뷰 지적은 미루지 않고 전부 고친다**(튜닝 값만 예외). 계획 코드가 틀렸으면 계획을 고쳐 따른다.
   - 진행 기록은 `.superpowers/sdd/<계획 이름>/progress.md`(git 제외). 끝나면 그 폴더를 지운다.
4. 브라우저 확인(아래 "환경 팁") → WBS 갱신(`scripts/wbs.py`) → 이 문서 갱신 → 푸시 → PR(`gh pr create`).
5. **머지는 사용자가 한다.** 자동 권한 판정이 `gh pr merge`를 막으므로 사용자에게 `! gh pr merge <번호> --squash --delete-branch`를 부탁하고, 머지 뒤 `git checkout main && git pull`.
6. 커밋·PR에 AI 공동저자·생성 표기를 넣지 않는다. git 신원 `kim cheol hui <144594976+kimcheolhui9846@users.noreply.github.com>`. `backend/.env`는 읽거나 고치지 않는다. 사용자에게는 한국어로 답한다.

## 환경 팁 (Windows)

- 백엔드 서버: `uv run --directory backend python -m uvicorn app.main:app --port 8000`(uvicorn.exe 직접 실행이 막힐 수 있다).
- 브라우저 확인용 임시 DB: `STORE=sqlite DATABASE_PATH=<스크래치>/sessions.db ASSET_DIR=<스크래치>/assets DEBUG=true`를 앞에 붙여 띄우고, 끝나면 스크래치 폴더·`.playwright-mcp/`를 지운다.
- 한글 본문으로 API를 부를 때 Git Bash `curl`은 깨진다. 짧은 Python 스크립트(`urllib.request`, `python -I`)로 부른다.
- 브라우저에서 익명 사용자 ID를 바꾸려면 `localStorage['ax.client-id']`를 넣고 **페이지를 새로고침**한다(API 클라이언트가 처음 읽은 값을 쓴다).
- 생성 중·실패 화면을 보려면 Playwright `page.route('**/generate', …)`로 지연·502를 만든다(페이지 안 `fetch` 바꿔치기는 API 클라이언트에 안 먹는다).
- `docs/WBS.xlsx`가 엑셀에 열려 있으면 `scripts/wbs.py`가 저장하지 못한다. 사용자에게 닫아 달라고 한다.
- 서브에이전트 스크립트: `C:/Users/00/.claude/plugins/cache/superpowers-marketplace/superpowers/6.2.0/skills/subagent-driven-development/scripts/`(`sdd-workspace`, `task-brief`, `review-package`).
