# 디자인 V3에만 있던 기능 추가 — 설계

기준일 2026-12-01. 디자인 V3(`design/2026-12-01-sihyeon-handoff/`)과 비교해 남긴 차이 가운데 앱에 없던 기능 세 가지를 더한다. 사용자 결정(2026-12-01): 요청 화면에서 모드를 고르고 바로 시작한다, '알림 후 확인'은 주문 대신 확인 대기 제안을 남긴다, '주문 전 알림'은 앱 안 알림 목록으로 한다.

두 PR로 나눈다.

| PR | 브랜치 | 범위 |
|---|---|---|
| A | `task/50-request-mode` | 프론트만. 요청 화면의 모드 한 줄 전환, 모드 화면 없앰 |
| B | `task/51-auto-order-method` | 백엔드 계약 + 재고 화면. 주문 방식·확인 대기·앱 안 알림 |

## A. 요청 화면에서 모드 고르기 (디자인 C02)

### 화면

요청 패널(`RequestScreen`) 안 순서: 제목·과제 이름·'이게 뭐예요?' → (이어가기 안내·가져온 기준) → 입력 라벨·입력 → '막막하다면' 예시 → **코칭 방식 한 줄 전환** → 요약 한 줄 → **코칭 시작** 버튼 → 외부 AI 전송 안내와 '확인했어요'.

- 전환: `fieldset` + `legend "코칭 방식"`(시각적으로 숨겨도 된다) 안의 진짜 라디오. 과제 양식이 주는 모드(`form.modes`) 순서대로, 이름은 `MODE_COPY[mode].name`(앱 문구 '빠른'·'스탠다드'·'정밀' 그대로, 디자인의 '빠름'은 따르지 않는다). 모양은 디자인처럼 붙은 버튼 줄(고른 것 tint 배경 + accent 테두리·글자). 모바일(≤719px)에서도 한 줄(세 칸 균등).
- 기본 선택은 `RECOMMENDED_MODE`(스탠다드). 양식에 그 모드가 없으면 첫 모드.
- 고른 값은 부품 안 상태(`useState`)다. 그 화면의 버튼이 쓰고 끝난다. 미리보기용으로 `initialMode?: CoachingMode` props를 받는다.
- 요약 줄: `{이름} · {headline}`(예: "스탠다드 · 단계별로 함께 구체화해요"). 질문 수는 쓰지 않는다.
- '코칭 시작' 버튼: 누르면 지금의 모드 카드 버튼과 같은 요청(`pickMode(task, mode)` → 세션 생성)을 보낸다. 막는 조건: 요청 글이 공백뿐, 외부 전송 안내 미확인(`acknowledged` false), 이어가기 불러오기 실패(`carryFailed`), 요청 중(`busy`). 요청 중 글자는 "코칭을 준비하는 중…".
- 구현: Composer는 그대로 쓴다. 전환과 요약 줄은 Composer `children`(예시 다음, 입력과 보내기 줄 사이)에 넣고, 보내기 버튼(`submitLabel`)이 '코칭 시작'이 된다(`canSubmit = acknowledged && !carryFailed`, `busy`는 요청 중). Composer 자체와 다른 사용처는 바꾸지 않는다.
- 설명 문장 "다음 단계에서 원하는 코칭 방식을 선택해요."는 "코칭 방식을 고르고 시작해요."로 바꾼다.

### 라우팅·상태

- 화면 `ModeScreen`, 주소 종류 `{ name: "mode" }`, 화면 모델 `kind: "mode"`, 핸들러 `submitRequest`·`editRequest`를 없앤다.
- 예전 주소 `#/{task}/mode`·`#/{task}/mode/from/{세션}/{버전}`은 `parseRoute`가 같은 과제·출처의 `request` 주소로 읽는다(저장된 링크가 깨지지 않게). `toHash`는 `mode`를 만들지 않는다.
- 이어가기 불러오기(`needsLoad`의 carry), 흐름 표시·맥락 줄(`lib/shell.ts`), 상태(`reducer`의 carry 유지 규칙)에서 `mode` 분기를 뺀다. 요청 화면이 이미 같은 규칙을 쓰므로 동작은 같다.
- 단계 표시 문구 "01 / 내 요청"은 그대로, 확인 화면 "03 / 답변 의미 확인"은 "02 / 답변 의미 확인"으로 당긴다.

### 함께 고칠 것

- 미리보기: `mode` 프레임을 빼고 `request-precise`(정밀을 고른 요청 화면) 프레임을 더한다.
- 테스트: 라우트·화면 모델·핸들러·상태·뷰·미리보기 테스트, 인수 테스트 `acceptance/tc1.test.ts`(요청 → 질문으로 바로). `docs/test-cases.yaml` TC1-1 제목의 "요청→모드→질문"을 "요청→질문"으로(테스트 이름도 같이).
- 문서: `CLAUDE.md`의 `routes.ts` 주소 목록에서 `#/{task}/mode` 설명을 "예전 주소, 요청으로 읽음"으로, HANDOFF·WBS.

### 완료 기준

요청 화면만으로 모드를 골라 세션을 시작하고, 예전 모드 주소가 요청 화면을 연다. `npm --prefix frontend test`·`build` 통과, 미리보기 데스크톱·모바일에서 가로 넘침 없음.

## B. 자동 주문 방식과 앱 안 알림 (디자인 S08·S09)

이름: 프론트에 이미 있는 주문 제안(`orderProposals`)·코칭의 외부 전송 확인(`notices`)과 헷갈리지 않게, 확인 대기는 `PendingAutoOrder`(`pending_orders`), 앱 안 알림은 `InventoryAlert`(`alerts`)라고 부른다.

### 데이터 (`app/inventory/models.py`)

```python
class AutoMethod(StrEnum):
    CONFIRM = "confirm"  # 알림 후 확인: 주문 대신 확인 대기 제안을 남긴다
    AUTO = "auto"        # 자동 주문: 한도 안에서 바로 주문한다

class AutoOrderSetting(ContractModel):
    enabled: bool = False
    consented_at: datetime | None = None
    per_order_limit: Money
    monthly_limit: Money
    method: AutoMethod = AutoMethod.CONFIRM
    notify_before: bool = True  # method=auto일 때만 쓴다

class PendingStatus(StrEnum):
    PENDING = "pending"; ORDERED = "ordered"; DISMISSED = "dismissed"

class PendingAutoOrder(ContractModel):
    pending_id: str = Field(default_factory=lambda: new_id("pa"))
    item_id: str
    close_id: str
    quantity: PositiveQuantity
    unit_price: Money
    amount: Money
    status: PendingStatus = PendingStatus.PENDING
    order_id: str | None = None
    created_at: datetime = Field(default_factory=utcnow)
    updated_at: datetime = Field(default_factory=utcnow)

class AlertKind(StrEnum):
    NEEDS_CONFIRM = "needs_confirm"  # 확인 대기 제안이 생김·바뀜
    BEFORE_ORDER = "before_order"    # 자동 주문을 넣기 직전
    ORDERED = "ordered"              # 주문이 접수됨
    FAILED = "failed"                # 보류·거절·접수 불명

class InventoryAlert(ContractModel):
    alert_id: str = Field(default_factory=lambda: new_id("al"))
    kind: AlertKind
    item_id: str
    quantity: Decimal | None = None
    amount: Money | None = None
    order_id: str | None = None
    pending_id: str | None = None
    hold_reason: HoldReason | None = None
    created_at: datetime = Field(default_factory=utcnow)
```

`InventoryState`에 `pending_orders: list[PendingAutoOrder]`, `alerts: list[InventoryAlert]`(기본 빈 목록)를 더한다. 저장된 옛 문서는 기본값으로 읽는다(계약 테스트에 옛 문서 읽기 사례를 더한다). 알림은 최근 100개만 남긴다(`ALERT_LIMIT = 100`, 더할 때 오래된 것부터 버림).

요청 `AutoOrderRequest`에 `method: AutoMethod = CONFIRM`, `notify_before: bool = True`를 더한다(옛 클라이언트도 그대로 돈다). `set_auto_order`가 그대로 저장한다.

**옛 데이터의 동작 변화:** 저장된 켜진 설정은 `method`가 없어 '알림 후 확인'으로 읽힌다. 프로토타입이라 안전한 쪽(바로 결제하지 않음)을 기본으로 둔다. HANDOFF에 적는다.

### 흐름

`plan_auto_orders`(순수, 주문/보류 판단)는 바꾸지 않는다. 주문 방식은 판단 뒤의 실행만 바꾼다. `run_auto_orders`(하루 마감 직후, 같은 잠금):

1. 결정이 보류면 지금처럼 보류를 만들고, **보류가 새로 생겼을 때만** `failed` 알림(`hold_reason`)을 남긴다(같은 미해결 보류가 이미 있으면 `_hold`가 새로 만들지 않으므로 마감마다 같은 알림이 쌓이지 않는다. `_hold`가 새로 만들었는지 `bool`을 돌려준다). 3번·확인의 거절·불명 보류도 같은 규칙이다.
2. 결정이 주문이고 `method=confirm`이면 거래처를 부르지 않는다. 그 품목의 `pending` 제안이 있으면 수량·단가·금액·`close_id`·`updated_at`을 새 값으로 바꾸고, 없으면 새로 만든다. `needs_confirm` 알림. 결과(`AutoOrderOutcome`)에는 `pending_id`를 더해 싣는다(`order_id`·`status`는 null).
3. 결정이 주문이고 `method=auto`면 `notify_before`일 때 `before_order` 알림을 먼저 남기고 지금처럼 주문한다. 접수되면 `ordered`, 보류가 생기면(거절·불명) `failed` 알림.

`plan_auto_orders`는 `pending` 제안이 있는 품목도 지금처럼 판단한다(배송 중 수량에는 제안이 들어가지 않으므로 다음 마감에도 같은 품목이 다시 나오고, 2번이 기존 제안을 새 값으로 바꾼다 — 제안이 품목마다 하나로 유지된다).

**확인(주문하기)** `POST /api/v1/inventory/pending-orders/{pending_id}/confirm` → `OrderView`(201 아님, 200):

- 없는 제안 404(`INVENTORY_PENDING_NOT_FOUND_MESSAGE`), `pending`이 아니면 422(`INVENTORY_PENDING_CLOSED_MESSAGE`).
- 다시 확인(순수 함수 `confirm_blocker(state, pending, now) -> str | None`, 막는 이유 문구): 자동 주문 설정이 켜져 있고 동의가 있음, 주문할 수 있는 품목(`_orderable`과 같은 조건), 배송지 있음, 1회 한도(`amount ≤ per_order_limit`), 이번 달(한국 시각) 그 품목 자동 주문 합계 + `amount ≤ monthly_limit`. 걸리면 422(문구는 `messages.py`).
- 통과하면 `request_id = auto:{close_id}:{item_id}`, 출처 `auto`, 줄 하나(제안의 수량·단가)로 `_submit`. 같은 `request_id`의 주문이 이미 있으면 그 주문을 쓴다(멱등). 제안은 `ordered` + `order_id`. 알림: 접수면 `ordered`, 보류가 생기면 `failed`.
- 거래처 통신은 기존 주문과 같다(예외도 접수 불명으로 남는다).

**넘기기** `POST /api/v1/inventory/pending-orders/{pending_id}/dismiss` → `InventoryView`: 없으면 404, `pending`이 아니면 422, 아니면 `dismissed`. 알림은 남기지 않는다.

두 경로 모두 owner별 재고 잠금 안에서 복사본을 고치고 성공해야 저장한다(기존 라우터 규칙).

### 응답

`InventoryView`에 `pending_orders: list[PendingAutoOrder]`(대기 중 먼저, 그 안에서 최근 것 먼저. 끝난 것은 최근 20개만), `alerts: list[InventoryAlert]`(최근 것 먼저, 전부 — 이미 100개 상한)를 더한다. `ItemView.auto_order`는 새 필드를 그대로 싣는다. 모두 required(`ContractModel`). 프론트 타입은 `gen:api`로 다시 만든다.

### 화면

- **자동 주문 편집 패널**(`AutoOrderScreen`, 오른쪽 패널): 켜기·동의·한도 위에 '주문 방식' `ChoiceCards`(알림 후 확인 / 자동 주문). 설명 줄 — 알림 후 확인: "마감 뒤 주문할 내용을 알려 드리고, 확인하면 주문해요." / 자동 주문: "자동 주문을 켜면 설정한 한도 안에서 별도 확인 없이 결제돼요." 자동 주문을 고르면 '주문 전 알림' `ChoiceCards`(받기 / 받지 않기)와 설명 "주문 전에 알림을 보내요. 주문 결과와 실패 알림은 계속 받아요."가 보인다. 양식 판단은 `forms.ts`의 `autoOrderRequest`가 두 값을 함께 만든다.
- **자동 주문 표**: '주문 방식' 열 — 꺼짐 / 알림 후 확인 / 자동 주문(설정이 없거나 꺼져 있으면 꺼짐).
- **자동 주문 탭 아래 '알림'**: 최근 20개 목록(목록 항목 상자). 문구는 `orderModel.ts`(또는 새 순수 모듈 `alertModel.ts`)가 종류·품목 이름·수량·금액으로 만든다. 예: "지퍼 20cm 10개(12,000원)를 주문할지 확인해 주세요." / "지퍼 20cm 10개를 곧 자동 주문해요." / "지퍼 20cm 10개 주문이 접수됐어요." / "지퍼 20cm 자동 주문을 보류했어요: {보류 사유 문구}". 없으면 "아직 알림이 없어요."
- **주문·입고 탭 '확인을 기다리는 자동 주문'**: 보류 위에 대기 제안 카드(품목·수량·단가·금액·만든 때) + [주문하기] [넘기기]. 주문하기 결과는 기존 주문 결과 안내(`orderResult`)와 같은 자리에 보인다. 요청 중에는 두 버튼을 막는다(reducer의 요청 번호 규칙, 기존 패턴).
- 문구는 `docs/WRITING.md`·`plain_words.yaml` 검사를 지킨다.
- 미리보기: `inventory-auto-method`(자동 주문 + 주문 전 알림을 연 편집), `inventory-pending-orders`(주문·입고 탭의 대기 제안), 알림 목록은 기존 자동 주문 프레임 픽스처에 몇 개 더한다.

### 테스트

- 백엔드: `run_auto_orders`의 세 갈래(보류·확인 대기·자동)와 알림, 기존 제안 갱신, 확인의 각 막는 이유·멱등·접수/거절 알림, 넘기기, 알림 100개 상한, 옛 문서 읽기(저장소 계약), API 경로(404·422·200), `test_contract`·`test_plain_words`.
- 프론트: `autoOrderRequest`, 알림·제안 화면 모델, reducer(확인·넘기기 응답), 화면 렌더(ChoiceCards 표시 조건, 버튼 → 콜백), 미리보기 프레임.
- 인수 테스트 TC 한 줄: "알림 후 확인으로 둔 품목은 마감 뒤 주문하지 않고 확인 대기를 남기고, 주문하기로 주문한다"(백엔드 `tests/acceptance/`, `docs/test-cases.yaml`에 행 추가).

### 하지 않는 것

이메일·푸시 발송, 읽음 표시, 알림 지우기, 제안 수량 고치기(수량을 바꾸려면 넘기고 직접 주문한다), 디자인의 '거래처·최대 주문 수량' 칸(앱에는 거래처가 품목에 묶여 있고 수량은 기준이 정한다).

### 완료 기준

`uv run --directory backend pytest`, `npm --prefix frontend test`·`build` 통과. 미리보기에서 두 새 프레임이 데스크톱·모바일 가로 넘침 없이 보인다. HANDOFF·WBS·CLAUDE.md(재고 절의 자동 주문·알림 설명) 갱신.
