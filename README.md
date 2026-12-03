# AX 코칭 플랫폼

창작자가 좋은 프롬프트를 쓰지 못해도, 과제별 적응형 질문으로 아이디어를 구체화해 사업계획·상품기획·브랜딩·마케팅 콘텐츠 결과물로 바꾸도록 돕는 모바일 친화형 AI 코칭 플랫폼입니다. 학교 팀 프로젝트(개발 1명, 디자인 1명)로 만든 **프로토타입**이고, 나중에 다른 기업이 인수해 실제 운영을 정하는 것을 전제로 합니다.

## 바로 보기

| 무엇 | 주소 |
|---|---|
| 앱 | https://ax-platform-5.vercel.app |
| 화면 미리보기 갤러리(모든 화면 상태, 피그마로 가져가는 주소) | https://ax-platform-5.vercel.app/preview |
| API 문서 | https://ax-coaching-api.onrender.com/docs |

- 비용 0으로 운영합니다. AI 응답은 **Mock**(자리표시 글)이라 질문·결과 글이 `[mock] …`처럼 보입니다.
- 백엔드는 렌더 무료 플랜이라 15분 동안 요청이 없으면 잠들고, 처음 열 때 깨어나는 데 1분쯤 걸립니다. 저장한 세션은 Neon(무료 Postgres)에 있어 다시 시작해도 남습니다(Neon도 한동안 쓰지 않으면 잠들어 첫 요청이 몇 초 늦습니다). 시연 몇 분 전에 한 번 열어 두세요.
- 배포는 개발자 개인 계정입니다. 인수 시 교체할 목록은 [`docs/HANDOFF.md`](docs/HANDOFF.md)의 "개인 계정·키·로컬 데이터"에 있습니다.

## 지금까지 된 것

- 과제 5개(사업계획·상품기획·브랜딩·마케팅 콘텐츠·IR 피치덱)의 적응형 질문 흐름: 모드별 질문 수, '다른 예시 보기', '아직 모르겠어요', 답 고치기
- 결과 문서: 섹션·이미지 상자, 문구 수정, 미확인 정보 보완, 근거 자료 검토(샘플), 버전 저장·내려받기
- 생성 중·생성 실패·결과가 최신이 아님 화면
- 다음 과제로 이어가기(이전 결과의 기준 가져오기)
- 실제 Claude 연결 준비(키만 넣으면 동작, 지금은 Mock)
- 외부 AI로 보내기 전 보호(개인정보 자동 가림, 비공개 항목 제외, 외부 전송 고지·동의)
- 프롬프트 주입 기본 방어(사용자 입력 감싸기, 내부 지침 유출 차단)
- 측정 준비: 호출마다 응답 시간 기록, 명령 한 줄 측정 도구(기본 Mock·비용 0, 실제 모델은 비용 상한 필수)
- 서버 부하 보호: AI 동시 호출 상한(붐비면 잠시 기다렸다 "잠시 후 다시"), 병렬 생성 준비(기본 꺼짐, 측정 뒤 켠다)

## 남은 일 — 팀에서 상의할 것

| 할 일 | 맡을 사람 | 지금 상태 | 상의할 점 |
|---|---|---|---|
| **디자인 검수** — 모바일 390px 화면 확인, `/preview`를 html.to.design으로 피그마에 가져와 다듬기 | 디자이너 | 미리보기 주소 준비됨 | 고칠 화면과 우선순위. 수정본(HTML)을 주면 개발이 바뀐 화면만 반영한다([`design/README.md`](design/README.md)) |
| **AI 품질 튜닝** — 과제별 질문 순서·준비도 기준·프롬프트 다듬기 | 인수 기업 | Mock으로 흐름만 완성 | 실제 모델 호출 비용이 든다. 어떤 모델·노력 수준을 쓸지, 평가 시나리오(`evals/`)로 무엇을 잴지 |
| **실제 AI 호출** — Mock 대신 Claude | 인수 기업 | 어댑터 준비 완료(`PROVIDER=claude` + API 키) | 사용할 모델과 월 예산. 방법은 → 아래 '인수 기업이 알아야 할 것' |
| **결과 이미지 생성** — 기본은 회색 자리표시 이미지 | 인수 기업 | BAZE 게이트웨이 실제 어댑터 준비 완료(`IMAGE_PROVIDER=baze`, 기본 모델 `gpt-image-2.6-sunburst`, 한 장에 20~25초·webp 약 1MB). 결과 화면의 '이미지 만들기'로 요청할 때만 뒤에서 한 장 만들고 '결과에 넣기'로 붙인다(사람마다 하루 10장, `MEDIA_DAILY_LIMIT_IMAGE`) | 쓸 이미지 모델과 비용, 하루 한도. 켜는 법(키 넣기)은 → [`docs/DEPLOY.md`](docs/DEPLOY.md) "결과 이미지를 실제로 만들기" |
| **결과 영상 생성** — 아직 없음 | 인수 기업 | 설계만 있음(같은 설계 4.3·5.2·5.3). BAZE에 영상 모델 25개가 있다(예: `kling/v4`, `bytedance/seedance-2.5`, `google/gemini-omni-flash/v1.2`, 2026-12-01 목록) | 이 프로토타입에서는 만들지 않는다. 붙이는 순서(R2 저장소 → 영상 제공자 → 작업 실행기 → 결과에 넣기 → 화면)는 → 아래 '결과 영상을 붙이는 방법' |
| **근거 자료 웹 검색** — 지금은 상품기획 샘플 2건 | 인수 기업 | 바꿀 자리(`find_evidence`)만 있음 | 웹 검색 서비스 선택, 출처 표시·검증 방식. 바꾸는 법은 → 아래 '인수 기업이 알아야 할 것' |
| **데이터 보관** — 지금은 Neon 무료 Postgres(0.5GB) | 인수 기업 | 무료 플랜 | 유료 DB로 `DATABASE_URL`을 바꿀지 → 아래 '인수 기업이 알아야 할 것' |
| **보안·개인정보** | 인수 기업 | 보내기 전 거르기·고지 동의 동작(Mock) | AI 업체 계약·처리방침·암호화·보관 기간 등 무엇을 정할지 → 아래 '인수 기업이 알아야 할 것'. 이 표에서는 실제 모델로 주입 공격 평가와 자유 문장 속 비밀 처리를 상의한다 |
| **평가·발표** | 팀 | 시연 순서([`docs/DEMO.md`](docs/DEMO.md))·평가 계획([`docs/EVALUATION.md`](docs/EVALUATION.md))·지표 표 도구 준비 | 사용성 테스트는 하지 않기로 했다(2026-12-03). 발표 지표는 자동 측정(테스트 케이스 문서·`scripts/measure.py`·`scripts/session_stats.py`)으로만 보인다 |

진행 현황은 [`docs/WBS.xlsx`](docs/WBS.xlsx)에 있고, PR을 머지할 때마다 갱신합니다.

## 인수 기업이 알아야 할 것

프로토타입은 비용 0으로 만들었다. 실제로 운영하려면 아래를 정하고 바꾼다. 자세한 절차는 링크한 문서에 있다.

| 무엇 | 지금 | 바꾸는 법 | 문서 |
|---|---|---|---|
| **계정·키** | 배포(버셀·렌더)와 API 키가 개발자 개인 것 | 인수 기업 계정으로 다시 배포(GitHub 저장소 이전, `frontend/vercel.json`의 rewrites 주소를 새 렌더 주소로 교체 포함)하고 개인 키는 폐기 | [`docs/HANDOFF.md`](docs/HANDOFF.md) "개인 계정·키·로컬 데이터", [`docs/DEPLOY.md`](docs/DEPLOY.md) |
| **실제 AI 호출** | Mock(`PROVIDER=mock`) | `PROVIDER=claude` + 환경 변수 `ANTHROPIC_API_KEY`, 모델 `CLAUDE_MODEL`·노력 `CLAUDE_EFFORT`. 먼저 `scripts/claude_smoke.py`로 확인 | [`backend/.env.example`](backend/.env.example) |
| **품질부터 잰다** | 실제 모델로 잰 적 없음. 측정 도구는 준비됨(Mock으로 검증) | `scripts/measure.py --provider claude --budget-usd 2`로 평가 시나리오를 돌려 시간·실패·규칙 위반·토큰·비용 표를 낸 뒤 튜닝·아키텍처를 정한다(상한 없이는 돌지 않는다) | [`docs/HARNESS-ROADMAP.md`](docs/HARNESS-ROADMAP.md) 0단계 |
| **단계별 모델 라우팅** | 구현됨, 기본 꺼짐 | `CLAUDE_STAGE_MODELS`·`CLAUDE_STAGE_EFFORTS`(JSON). 측정 뒤 약한 단계만 올리거나 가벼운 단계를 싸게 | 로드맵 1단계 |
| **동시 호출 상한** | 동작 중(LLM·이미지 합쳐 4개, 자리를 10초 안에 못 얻으면 503) | `AI_MAX_CONCURRENT_CALLS`·`AI_QUEUE_WAIT_SECONDS`를 서버 메모리와 API 사용 한도에 맞춘다. 서버 프로세스 하나 기준 | 아래 '설계 고민 기록' |
| **병렬 생성** | 구현됨, 모든 과제에서 꺼짐 | 과제 `policy.yaml`에 `parallel_generation`(조각·`max_workers`). 켜기 전에 속도·일관성·비용을 잰다 | 로드맵 0단계·3-1절 |
| **디코딩 제약·LoRA** | 금지어 수준 디코딩 제약·LoRA는 하지 않음(출력 형식 강제는 이미 API 구조화 출력으로 함) | 오픈 가중치 모델 서버를 붙일 때 `app/providers/`에 제공자를 더한다. 조건은 로드맵에 | 로드맵 2·3단계 |
| **과제 하네스 튜닝** | 과제 폴더마다 정책·프롬프트·검증·시나리오 | `backend/app/harness/tasks/<과제>/`만 고친다. 고친 뒤 `uv run --directory backend pytest` | [`CLAUDE.md`](CLAUDE.md) "과제 하네스를 고칠 때" |
| **외부 전송 보호** | 개인정보 자동 가림, 비공개 항목, 고지 동의, 프롬프트 주입 기본 방어 | 고지문을 바꾸면 `NOTICE_VERSION`(`backend/app/harness/privacy.py`의 상수)을 올린다. AI 업체와 데이터 보관·학습 계약, 개인정보 처리방침은 인수 기업이 정한다 | HANDOFF "남겨 둔 것·알려진 한계" |
| **데이터 보관** | Neon 무료 Postgres(재시작해도 남음, 0.5GB), 평문 | 유료 DB, 저장 시 암호화(키 관리), 로그인 뒤 보관 기간·삭제 | [`docs/DEPLOY.md`](docs/DEPLOY.md) "나중에 바꿀 것" |
| **로그인** | 브라우저 익명 ID(`X-Client-Id`) | `backend/app/api/owner.py`의 `current_owner` 하나만 바꾼다 | CLAUDE.md 하네스 원칙 |
| **이미지·웹 검색** | 이미지는 자리표시(기본)와 BAZE 실제 어댑터(`IMAGE_PROVIDER=baze`), 근거 자료는 샘플 | 다른 이미지 서비스는 `ImageProvider`(`app/providers/image.py`)를 구현해 더한다. 웹 검색은 `find_evidence` 단계만 바꾼다 | CLAUDE.md, [`docs/DEPLOY.md`](docs/DEPLOY.md) |
| **비용 습관** | 테스트는 늘 Mock | 실제 호출 테스트는 따로 돌리고, `llm_validation`(생성마다 호출 하나 더)은 필요할 때만 켠다 | CLAUDE.md "비용" |

## 결과 영상을 붙이는 방법 (아직 구현하지 않음)

영상은 이 프로토타입에서 만들지 않는다. 요청형 이미지(#56)와 같은 작업 실행기 위에 올리도록 자리를 맞춰 두었으므로, 붙일 때는 아래 순서를 따른다. 설계 근거는 [`docs/superpowers/specs/2026-11-27-usability-feedback-design.md`](docs/superpowers/specs/2026-11-27-usability-feedback-design.md) 4.3·5.2·5.3절이다.

1. **파일 저장소부터(R2).** 영상은 한 편에 수~수십 MB라 지금처럼 Neon(무료 0.5GB)에 바이트로 넣을 수 없고, 버셀 프록시의 응답 크기 제한에도 걸린다. Cloudflare R2(무료 10GB, 가입에 결제 카드 필요) 같은 S3 호환 저장소에 버킷과 키(액세스 키·비밀 키·엔드포인트)를 만든다.
   - `app/core/assets.py`의 `AssetStore`(`put`·`get`·`delete`)를 구현한 `R2AssetStore`를 더하고 `build_storage`가 `ASSET_STORE=r2`로 고르게 한다. 키는 렌더 대시보드에만 둔다(`render.yaml`은 `sync: false`).
   - `new_asset_id`가 지금은 이미지 형식(`IMAGE_MIMES`)만 받으므로 `video/mp4`(필요하면 `video/webm`)를 더한다.
   - 계약 테스트 `tests/test_store_contract.py`에 R2 구현을 더한다(가짜 S3나 메모리로, 네트워크 없이).
   - 내려보내기: `GET /assets/{id}/url`이 주인 확인 뒤 짧게 유효한 서명 주소(presigned URL)를 JSON으로 준다(`Cache-Control: private, no-store`). 영상은 브라우저가 이 주소로 바로 재생한다(범위 요청). 이미지는 지금 `GET /assets/{id}`(바이트)를 그대로 두고, 프론트 `loadAsset`이 종류에 따라 길을 고른다.
2. **영상 제공자.** `app/providers/`에 `VideoProvider`를 둔다. 영상은 한 번 호출로 끝나지 않으므로 `submit(prompt) → 서비스 작업 id`와 `check(작업 id) → 진행률·완료 바이트(또는 주소)·실패` 두 메서드다. Mock은 저장소에 둔 짧은 자리표시 파일을 돌려준다. 실패는 이미지처럼 모두 `ProviderError`로 감싼다.
   - BAZE에는 영상 모델이 25개 있다(2026-12-01 `GET https://api.baze.co/v1/gateway/models/` 목록, 예: `kling/v4`, `bytedance/seedance-2.5`, `google/gemini-omni-flash/v1.2`, `minimax/h3-max`, `luma/agent/ray/v3.2`, `lightricks/ltx-2.5/pro`, `wan3.0-video`). 모델별 옵션(길이·해상도·비율)은 `GET /v1/gateway/models/<id>/`로 본다. 영상 생성·조회 주소는 아직 확인하지 않았다. 이미지가 `POST /images/generate/`인 것처럼 영상 주소와 작업 조회 방식을 BAZE 문서나 모델 설명에서 먼저 확인한다.
   - 설정은 이미지와 같은 모양으로: `VIDEO_PROVIDER`(`mock`|`baze`)·`VIDEO_BASE_URL`·`VIDEO_API_KEY`·`VIDEO_MODEL`·`VIDEO_OPTIONS`, `config.video_provider_options`(순수).
3. **작업 기록과 실행기.** `app/core/media.py`의 `MediaKind`를 `Literal["image", "video"]`로 넓힌다. 작업 기록 `MediaJob`·하루 한도 `used_today(states, kind, now)`·멈춘 작업 판단 `shown_job`은 종류와 상관없이 그대로 쓴다. 한도 설정 `MEDIA_DAILY_LIMIT_VIDEO`(이미지보다 훨씬 작게, 예: 2)를 더한다.
   - `app/api/media_runner.py`의 `_draw`는 이미지를 한 번에 받는다. 영상은 `submit` 뒤 몇 초마다 `check`를 부르며 `running` 작업에 진행률(`progress`)을 적고, 끝나면 파일을 저장소에 넣고 `done`으로 적는다. 잠금은 지금처럼 상태를 적을 때만 잡는다(기다리는 동안 잡지 않는다). 영상 작업은 오래 걸리므로 이미지와 같은 실행기 자리(`AI_MAX_CONCURRENT_MEDIA`)를 너무 오래 잡지 않게 영상용 자리 수를 따로 둘지 정한다.
   - 서버가 다시 시작되면 지금처럼 멈춘 작업으로 보인다. 서비스 작업 id를 `MediaJob`에 저장해 두면 다시 시작한 뒤 이어서 조회할 수도 있다(선택).
   - 걸린 시간은 `timings`에 `video`로 남기고 `Estimates.video`(기본 180초)를 더한다.
4. **결과에 넣기.** `app/core/results.py`에 `VideoBlock`(`type: "video"`, `asset_id`, 대체 글, 설명)을 블록 종류에 더하고, `insert_image`처럼 `insert_media`가 LLM 없는 `media` 버전을 만든다. 문구 수정은 글 블록만 바꾸고 영상 블록을 지킨다(이미지와 같다). 내려받는 문서(PDF·Word·HTML)에는 영상 대신 첫 장면 이미지와 "영상은 따로 내려받기" 안내를 넣는다.
5. **과제 정책과 화면.** 정책 `image_generation`을 `media: {image: bool, video: bool}`로 바꾸고 영상은 마케팅 과제부터 켠다. 프롬프트는 과제 폴더 `prompts/video.md`(단계 `video`, `prompting.py`의 `STAGE_CONTEXT`에 선언). 프론트는 결과 화면 이미지 패널(`components/MediaPanel.tsx`, 카드 모델 `lib/media.ts`)에 '영상 만들기'를 더하고 진행 조회를 5초마다로 한다(`mediaPollDelay`). 결과 문서의 영상 블록은 `<video controls>`로 서명 주소를 재생한다. API 계약이 바뀌므로 `CLAUDE.md` "API 계약이 바뀔 때"를 따른다.
6. **확인.** Mock 영상으로 전체 테스트 → 실제 모델로 한 편 만들어 걸린 시간·파일 크기를 재고 기본 예상 시간과 하루 한도를 정한다.

## 설계 고민 기록 — 서버를 늘릴 수 없을 때 메모리와 AI 속도

무료 서버(메모리 512MB)에서 하드웨어를 늘리지 않고 버티는 법을 개발하며 고민한 내용이다. 질문 → 결론 → 한 일 순서로 남긴다.

**1. 하네스 파이프라인을 여러 개(n중)로 모듈화해 요청마다 동적으로 붙이면, 사용자가 늘 때 메모리가 n배가 되지 않나? 지우면 이전 정보가 사라지지 않나?**

- 가중치는 우리 서버가 아니라 AI 업체 서버에 있다. 우리 서버가 가진 것은 **설정(파이프라인)** 과 **세션 상태** 둘뿐이다.
- 파이프라인(정책·프롬프트, 수 KB)은 서버가 켜질 때 과제마다 한 번만 만들고 모든 요청이 같이 쓴다(`registry.py`). 요청마다 고르는 일은 사전 조회 한 번이다. 그래서 **메모리는 파이프라인 수가 아니라 "동시에 도는 요청 수"에 비례한다.**
- 이전 정보는 메모리가 아니라 저장소(세션 상태)에 있다. AI 호출은 매번 세션 상태를 프롬프트에 다시 실어 보내므로, 요청이 끝나 메모리를 비워도 잃는 것이 없다(무상태 처리 + 바깥 상태 저장소).
- 남은 위험은 실제 AI 호출이 수십 초씩 걸려 요청이 몰릴 때다. 스레드(기본 40개)와 메모리를 오래 잡아 가벼운 조회까지 막힌다.
- **한 일(#27):** AI 동시 호출 상한. LLM·이미지 호출이 자리 4개를 나눠 쓰고, 자리를 10초 안에 못 얻으면 503 "지금 요청이 많아요"로 돌려보낸다. 세션은 그대로라(생성 실패로 표시하지 않는다) 다시 누르면 된다. 부하 상한이 사용자 수가 아니라 설정값에 묶인다. 설계: [`docs/superpowers/specs/2026-10-19-ai-call-limit-design.md`](docs/superpowers/specs/2026-10-19-ai-call-limit-design.md)

**2. 규칙을 하나로 강제하면 일반 케이스와 특수 케이스 성능이 갈리지 않나? 작업마다 필요한 파이프라인을 골라 쓰면?**

- 이미 세 겹으로 그렇게 한다. 과제마다 다른 하네스(과제 폴더), 단계마다 과제 템플릿이 공통 템플릿을 덮기, 단계마다 다른 모델·노력(라우팅).
- 더 나누고 싶으면 같은 원칙으로 한 겹을 더한다. **고르기는 순수 함수 하나, 변형은 코드 분기가 아니라 정책 데이터.** 특수 처리가 정말 나은지는 감이 아니라 평가 시나리오로 잰다.

**3. 사용자는 프롬프트 하나에 요구를 여러 개 넣는다. 우리는 과제별 코칭으로 나눠 모았지만, 마지막 생성은 모은 정보를 요구별로 나눠 병렬로 처리해야 빠르지 않나? 먼저 끝난 것은 두고 나중에 합치면?**

- 팬아웃/팬인 구조다. 결과 항목을 조각으로 나눠 동시에 부르고, 끝난 조각은 보관했다가 모두 모이면 코드로 합친다.
- 부분 결과를 어디에 둘지가 쟁점이었다. **버전이 아니라 별도 캐시**로 정했다. 버전 규칙("성공한 생성 = 버전 하나")을 지켜 결과 화면·저장·최신 여부가 흔들리지 않는다. 캐시 키는 실제로 보낸 프롬프트의 해시라, 입력이 바뀌면 저절로 무효가 되고 다시 생성하면 실패한 조각만 부른다.
- 한 사용자가 자리를 독차지하지 않게 세션당 동시 조각 수(`max_workers`)를 둔다.
- **한 일(#28):** 병렬 생성을 구현하고 **모든 과제에서 꺼 뒀다.** 빨라진다는 것은 아직 가설이다. 일관성(조각마다 쓴 사람이 다름)·비용(호출 수)이라는 대가가 있어, 실제 모델로 잰 뒤 켠다. 설계: [`docs/superpowers/specs/2026-10-19-parallel-generation-design.md`](docs/superpowers/specs/2026-10-19-parallel-generation-design.md)

**4. 병렬로 해도 빠르지 않거나 결과가 어긋나면?**

- 방식을 바꾼다. 조각이 결과를 직접 쓰는 대신 결과 생성에 필요한 **작업 컨텍스트(메모)만 미리 만들어 보내 두고**, 다 모이면 생성 한 번이 전체 결과를 종합한다(앞 조각 결과를 다음 조각에 넘기는 사슬 방식이 아니다).
- 쓰는 사람이 하나라 일관성이 높고, 조각은 작은 모델로 돌릴 수 있다. 대신 종합 호출 한 번이 더해져 속도 이득은 줄어든다. 목적은 속도보다 품질이다. 설계 문서 7장에 비교와 바꿀 곳을 남겼다(아직 구현하지 않음).

**측정 항목(켜기 전에 팀이 비용을 내 재거나 인수 기업이 잰다):** 생성 시간(한 번 호출 vs 병렬, p50·p95), 조각 사이 일관성, 토큰 비용, 카드 수 반복, 동시 사용자 k명일 때 503 비율. 표는 [`docs/HARNESS-ROADMAP.md`](docs/HARNESS-ROADMAP.md) 0단계에 있다.

## 문서

| 문서 | 내용 |
|---|---|
| [`docs/HANDOFF.md`](docs/HANDOFF.md) | 지금 상태, 다음 할 일, 작업 방식, 인수 시 교체할 계정·키 |
| [`docs/DEPLOY.md`](docs/DEPLOY.md) | 무료 배포(버셀·렌더) 절차와 한계 |
| [`docs/HARNESS-ROADMAP.md`](docs/HARNESS-ROADMAP.md) | 하네스 성능 저하 대응 로드맵(측정 → 라우팅 → 디코딩 제약 → LoRA) |
| [`docs/DEMO.md`](docs/DEMO.md) | 시연 순서(Mock), 시연 전 확인, 받을 만한 질문 |
| [`docs/EVALUATION.md`](docs/EVALUATION.md) | 평가 계획: 기획서 14장 지표를 무엇으로 재나, 사용성 테스트(하지 않기로 함, 방법만 남김), 비교 실험 |
| [`docs/WBS.xlsx`](docs/WBS.xlsx) | 작업 현황(팀 공유용) |
| [`docs/planning/`](docs/planning/) | 기획서·하네스 설계서 |
| [`docs/superpowers/specs/`](docs/superpowers/specs/), [`docs/superpowers/plans/`](docs/superpowers/plans/) | 설계와 작업별 구현 계획 |
| [`design/`](design/) | 디자이너가 보낸 HTML 원본(날짜별) |
| [`CLAUDE.md`](CLAUDE.md) | 개발 규칙·구조(개발용) |

## 로컬에서 실행

필요한 것: [uv](https://docs.astral.sh/uv/)(Python 3.12), Node.js.

```bash
# 백엔드 (http://localhost:8000/docs)
cp backend/.env.example backend/.env
uv run --directory backend python -m uvicorn app.main:app --port 8000

# 프론트 (http://localhost:5173, /preview는 백엔드 없이도 열림)
npm --prefix frontend ci
npm --prefix frontend run dev

# 테스트
uv run --directory backend pytest
npm --prefix frontend test
```

## 기술 구성

- 백엔드: FastAPI, 과제별 하네스(정책 YAML·프롬프트·검증 규칙), 교체 가능한 LLM 제공자(Mock·Claude), SQLite·Postgres(Neon)
- 프론트엔드: React + Vite + TypeScript, 디자인 토큰, 미리보기 갤러리
- 배포: 버셀(프론트) + 렌더(백엔드), 무료 플랜
