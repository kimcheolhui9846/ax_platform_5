# 자동 주문 방식·확인 대기·앱 안 알림 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 자동 주문에 주문 방식(알림 후 확인 / 자동 주문)과 주문 전 알림(받기 / 받지 않기)을 더하고, 확인 대기 주문과 앱 안 알림 목록을 만든다.

**Architecture:** 주문/보류 판단(`rules.plan_auto_orders`, 순수)은 그대로 두고 실행(`service.run_auto_orders`)만 방식에 따라 갈라진다. '알림 후 확인'은 거래처를 부르지 않고 `PendingAutoOrder`를 남기며, 새 경로 `confirm`이 그때 다시 검사하고 주문한다. 알림은 `InventoryAlert`로 묶음(JSON 문서)에 쌓이고 `InventoryView`로 나간다. 프론트는 생성 타입을 따라 자동 주문 편집·표·알림 목록과 주문·입고 탭의 확인 대기 카드를 그린다.

**Tech Stack:** FastAPI + Pydantic v2(pytest), React + TypeScript(vitest).

설계: `docs/superpowers/specs/2026-12-01-design-v3-features-design.md` B장(데이터 모델·흐름·문구는 거기 있는 값 그대로). 브랜치 `task/51-auto-order-method`.

## Global Constraints

- 이름: 확인 대기 `PendingAutoOrder`(상태 `PendingStatus`: pending/ordered/dismissed, id 접두 `pa`, 상태 필드 `pending_orders`), 알림 `InventoryAlert`(종류 `AlertKind`: needs_confirm/before_order/ordered/failed, id 접두 `al`, 상태 필드 `alerts`), 방식 `AutoMethod`(confirm/auto). 설정 필드 `method`(기본 confirm)·`notify_before`(기본 true).
- 알림 상한 `ALERT_LIMIT = 100`(오래된 것부터 버림). 화면 알림 목록은 최근 20개. 응답의 끝난 확인 대기는 최근 20개만.
- `failed` 알림은 보류가 **새로 생겼을 때만**(같은 미해결 보류가 있으면 남기지 않는다).
- 확인 경로 `POST /api/v1/inventory/pending-orders/{pending_id}/confirm` → `OrderView`(200), 넘기기 `POST …/{pending_id}/dismiss` → `InventoryView`(200). 404·422 문구는 `app/core/messages.py`(또는 재고 문구가 있는 같은 모듈)에 둔다.
- 확인의 `request_id = auto:{close_id}:{item_id}`, 출처 `OrderOrigin.AUTO`. 같은 request_id 주문이 있으면 그것을 쓴다.
- 라우터는 얇게: owner별 잠금 안 복사본 수정(`_update`), 상태 변경은 `service.py`, 판단은 `rules.py`(순수), 응답은 `views.py`(순수).
- 응답 모델은 `ContractModel`(모든 속성 required). 저장된 옛 문서는 기본값으로 읽힌다.
- 화면 문구(설계 B장 그대로):
  - 알림 후 확인 설명 "마감 뒤 주문할 내용을 알려 드리고, 확인하면 주문해요."
  - 자동 주문 설명 "자동 주문을 켜면 설정한 한도 안에서 별도 확인 없이 결제돼요."
  - 주문 전 알림 설명 "주문 전에 알림을 보내요. 주문 결과와 실패 알림은 계속 받아요."
  - 알림 문구: "{품목} {수량}{단위}({금액}원)를 주문할지 확인해 주세요." / "{품목} {수량}{단위}를 곧 자동 주문해요." / "{품목} {수량}{단위} 주문이 접수됐어요." / "{품목} 자동 주문을 보류했어요: {보류 사유 문구}" / 빈 목록 "아직 알림이 없어요."
  - 주문·입고 탭 묶음 제목 "확인을 기다리는 자동 주문", 버튼 "주문하기"·"넘기기", 표 열 '주문 방식' 값 "꺼짐"/"알림 후 확인"/"자동 주문", 편집 묶음 legend "주문 방식"·"주문 전 알림", 선택지 "알림 후 확인"·"자동 주문"·"받기"·"받지 않기".
- 문구는 `docs/WRITING.md`·`plain_words.yaml`을 지킨다(`tests/test_plain_words.py`가 프론트 소스 글도 검사).
- CSS 원시 값은 `tokens.css`에만. screens·components는 props만. 모바일 ≤719px 가로 넘침 없음.
- 비용 0: Mock 거래처·Mock 제공자만. 한국어 커밋, AI 공동저자·생성 표기 금지, push 금지.
- 확인: `uv run --directory backend pytest`, `npm --prefix frontend run gen:api`, `npm --prefix frontend test`, `npm --prefix frontend run build`.

---

### Task 1: 백엔드 모델·실행 갈래·알림

**Files:**
- Modify: `backend/app/inventory/models.py` (AutoMethod, AutoOrderSetting 두 필드, PendingStatus, PendingAutoOrder, AlertKind, InventoryAlert, InventoryState 두 목록)
- Modify: `backend/app/schemas/inventory.py` (`AutoOrderRequest`에 `method`·`notify_before`, `AutoOrderOutcome`에 `pending_id: str | None`)
- Modify: `backend/app/inventory/service.py` (`set_auto_order`가 두 값 저장, `_hold`가 `bool` 반환, `_alert` 추가, `run_auto_orders` 갈래)
- Test: `backend/tests/test_inventory_service.py`, `backend/tests/test_inventory_models.py`

**Interfaces:**
- Produces:
  - `def _alert(state: InventoryState, alert: InventoryAlert) -> None` — 끝에 붙이고 `ALERT_LIMIT`을 넘으면 앞에서 버린다.
  - `def _hold(...) -> bool` — 새로 만들었으면 True.
  - `def _upsert_pending(state, item_id: str, close_id: str, quantity: Decimal, unit_price: Decimal, amount: Decimal) -> PendingAutoOrder`
  - `AutoOrderOutcome.pending_id`.

- [ ] **Step 1: 실패하는 테스트** (`test_inventory_service.py`, 기존 자동 주문 테스트의 준비 도우미를 재사용한다):
  - `method=confirm`으로 켠 부족 품목: 마감 후 주문이 생기지 않고(`state.orders` 그대로, Mock 거래처 호출 없음) `pending_orders`에 pending 하나(수량 = 제안량, 금액 = `line_amount`), `alerts`에 `needs_confirm` 하나, outcome의 `pending_id`가 그 id·`order_id`·`status`는 None.
  - 같은 품목으로 마감을 한 번 더: pending은 여전히 하나이고 `close_id`가 새 마감으로 바뀐다.
  - `method=auto, notify_before=True`: 알림이 `before_order` → `ordered` 순서로 둘, 주문 하나.
  - `method=auto, notify_before=False`: `ordered`만.
  - 거래처 거절(`mock_outcome`으로 품절): `failed` 알림 하나(`hold_reason=out_of_stock`).
  - 계획 보류(배송지 없음 등)로 마감을 두 번: `failed` 알림은 하나뿐.
  - 알림 101개를 `_alert`로 넣으면 100개이고 첫 것이 빠진다.
  - `set_auto_order`가 `method`·`notify_before`를 저장한다.
  - 모델: `method`·`notify_before` 없는 옛 `AutoOrderSetting` dict, `pending_orders`·`alerts` 없는 옛 `InventoryState` dict가 기본값으로 읽힌다(`test_inventory_models.py`).
- [ ] **Step 2: 실패 확인** — `uv run --directory backend pytest tests/test_inventory_service.py tests/test_inventory_models.py -q` → FAIL.
- [ ] **Step 3: 구현** — 설계 B장의 모델 코드를 그대로 넣는다. `run_auto_orders`:

```python
for decision in plan_auto_orders(state, utcnow()):
    item = find_item(state, decision.item_id)
    if decision.action is AutoAction.HOLD:
        if _hold(state, item.item_id, decision.reason):
            _alert(state, InventoryAlert(kind=AlertKind.FAILED, item_id=item.item_id, quantity=decision.quantity, amount=decision.amount, hold_reason=decision.reason))
        outcomes.append(AutoOrderOutcome(item_id=item.item_id, order_id=None, status=None, hold_reason=decision.reason, pending_id=None))
        continue
    setting = state.auto_orders[item.item_id]
    unit_price = state.policies[item.item_id].unit_price
    if setting.method is AutoMethod.CONFIRM:
        pending = _upsert_pending(state, item.item_id, close.close_id, decision.quantity, unit_price, decision.amount)
        _alert(state, InventoryAlert(kind=AlertKind.NEEDS_CONFIRM, item_id=item.item_id, quantity=decision.quantity, amount=decision.amount, pending_id=pending.pending_id))
        outcomes.append(AutoOrderOutcome(item_id=item.item_id, order_id=None, status=None, hold_reason=None, pending_id=pending.pending_id))
        continue
    if setting.notify_before:
        _alert(state, InventoryAlert(kind=AlertKind.BEFORE_ORDER, item_id=item.item_id, quantity=decision.quantity, amount=decision.amount))
    # 이하 지금 코드(request_id, 기존 주문 찾기, _submit). 새로 _submit했을 때만 결과 알림:
    #   접수(OrderStatus가 거절·불명이 아님) → ORDERED(order_id), 보류가 새로 생김 → FAILED(order_id, hold_reason)
```

  `_hold_for_reply`가 보류를 새로 만들었는지 알 수 있게 `_hold`의 반환값을 모아 돌려주도록 한다(`-> list[HoldReason]` 새로 만든 사유 목록 등, 가장 단순한 형태). 주석은 한국어, 기존 문체.
- [ ] **Step 4: 통과 확인** — `uv run --directory backend pytest -q` 전체 PASS.
- [ ] **Step 5: 커밋** — `git commit -m "자동 주문 방식: 알림 후 확인은 확인 대기로, 앱 안 알림 기록"`

### Task 2: 확인·넘기기 경로, 응답, 인수 테스트

**Files:**
- Modify: `backend/app/inventory/rules.py` (`confirm_blocker`)
- Modify: `backend/app/inventory/service.py` (`confirm_pending`, `dismiss_pending`)
- Modify: `backend/app/inventory/views.py` (`pending_orders`·`alerts`)
- Modify: `backend/app/schemas/inventory.py` (`InventoryView` 두 필드)
- Modify: `backend/app/api/inventory.py` (두 경로)
- Modify: 재고 문구 모듈(`INVENTORY_PENDING_NOT_FOUND_MESSAGE`, `INVENTORY_PENDING_CLOSED_MESSAGE`, 막는 이유 문구들 — 기존 `INVENTORY_*_MESSAGE`가 있는 파일)
- Test: `backend/tests/test_inventory_rules.py`, `test_inventory_service.py`, `test_api_inventory.py`, `test_inventory_store_contract.py`
- Create: `backend/tests/acceptance/test_tc9_inventory.py`에 사례 추가(새 파일 대신 기존 재고 인수 테스트), `docs/test-cases.yaml` 행 추가

**Interfaces:**
- Consumes: Task 1의 모델·`_alert`·`_hold`.
- Produces:
  - `def confirm_blocker(state: InventoryState, pending: PendingAutoOrder, now: datetime) -> str | None` (순수, 막는 이유 문구 또는 None)
  - `def confirm_pending(state, pending_id: str, supplier: SupplierProvider) -> Order`
  - `def dismiss_pending(state, pending_id: str) -> PendingAutoOrder`
  - `InventoryView.pending_orders: list[PendingAutoOrder]`, `InventoryView.alerts: list[InventoryAlert]`

- [ ] **Step 1: 실패하는 테스트**
  - rules: `confirm_blocker`가 각 조건(설정 꺼짐·동의 없음, 숨긴 품목·구매 아님·거래처 없음·기준 없음, 배송지 없음, 1회 한도 초과, 월 합계 초과)마다 문구를, 모두 통과면 None.
  - service: 확인하면 주문 하나(`request_id == f"auto:{close_id}:{item_id}"`, origin auto), pending은 ordered+order_id, `ordered` 알림. 다시 확인하면 422(`InventoryError`, 닫힘). 거절이면 `failed` 알림. 같은 request_id 주문이 이미 있으면 거래처를 부르지 않고 그 주문. 막히면 `InventoryError`이고 state 그대로. 넘기기는 dismissed, 다시 넘기면 422, 없는 id는 `InventoryNotFound`.
  - views: pending 먼저(그 안 최근 먼저), 끝난 것은 최근 20개, alerts는 최근 것 먼저.
  - API: 200·404·422, 응답 모양(`OrderView`, `InventoryView`). 실패한 요청은 저장되지 않는다(422 뒤 GET이 그대로).
  - 저장소 계약: 새 두 목록이 있는 묶음을 저장했다 읽으면 같다(메모리·SQLite·Postgres 공통 계약에 사례 추가).
  - 인수(TC9 다음 번호): 알림 후 확인으로 켠 품목 → 마감 → 주문 없음·확인 대기 하나 → 주문하기 → 주문 접수·확인 대기 ordered. `docs/test-cases.yaml`에 같은 이름으로 행을 더한다(기존 TC9 행 형식 그대로, `tests:`가 이 테스트를 가리킴).
- [ ] **Step 2: 실패 확인** — 해당 테스트 FAIL.
- [ ] **Step 3: 구현** — 설계 B장 "확인"·"넘기기"·"응답" 그대로. 라우터:

```python
@router.post("/pending-orders/{pending_id}/confirm", response_model=OrderView, responses=error_responses(404, 422))
def confirm_pending(pending_id: str, store: Inventories, locks: InventoryLocks, supplier: SupplierDep, owner: Owner) -> OrderView:
    """알림 후 확인: 확인 대기를 그때 다시 검사하고 주문한다."""
    with _update(locks, store, owner) as state:
        order = service.confirm_pending(state, pending_id, supplier)
    return OrderView(order=order, inventory=to_inventory_view(state))


@router.post("/pending-orders/{pending_id}/dismiss", response_model=InventoryView, responses=error_responses(404, 422))
def dismiss_pending(pending_id: str, store: Inventories, locks: InventoryLocks, owner: Owner) -> InventoryView:
    with _update(locks, store, owner) as state:
        service.dismiss_pending(state, pending_id)
    return to_inventory_view(state)
```

  `confirm_pending`의 막힘 검사는 `confirm_blocker`가 문구를 돌려주면 `InventoryError(문구)`. 월 합계는 `rules.month_auto_spend(state.orders, item_id, local.year, local.month)`(한국 시각 `now.astimezone(KST)`).
- [ ] **Step 4: 통과 확인** — `uv run --directory backend pytest -q` 전체 PASS(`test_contract`·`test_plain_words`·`test_test_cases_doc` 포함).
- [ ] **Step 5: 커밋** — `git commit -m "확인 대기 자동 주문의 주문하기·넘기기 경로와 응답"`

### Task 3: 프론트 — 타입, 자동 주문 편집·표·알림 목록

**Files:**
- Run: `npm --prefix frontend run gen:api` (`frontend/src/api/schema.d.ts` 생성물)
- Modify: `frontend/src/api/types.ts`(새 타입 별칭이 필요하면), `frontend/src/inventory/forms.ts`·`forms.test.ts` (`AutoFields`에 `method`·`notifyBefore`, `autoOrderStart`·`autoOrderRequest`)
- Modify: `frontend/src/inventory/orderModel.ts`·`orderModel.test.ts` (`AutoRow.methodText`)
- Create: `frontend/src/inventory/alertModel.ts`·`alertModel.test.ts` (`alertRows(view): AlertRow[]`, 최근 20개, 문구)
- Modify: `frontend/src/inventory/screenModel.ts`(자동 주문 탭 모델에 `alerts: AlertRow[]`)
- Modify: `frontend/src/screens/inventory/AutoOrderScreen.tsx` (+ 렌더 테스트 `AutoOrderScreen.test.tsx`, 없으면 만든다)
- Modify: `frontend/src/preview/fixtures.ts`·`frames.tsx` (`inventory-auto-method` 프레임, 알림 픽스처)

**Interfaces:**
- Consumes: 생성 타입 `AutoMethod`, `InventoryAlert`, `AlertKind`, `InventoryView.alerts`.
- Produces: `type AlertRow = { alertId: string; text: string; at: string }`, `alertRows(view: InventoryView): AlertRow[]`, `AutoModel.alerts: AlertRow[]`(또는 자동 주문 탭 모델의 같은 이름 필드).

- [ ] **Step 1: 실패하는 테스트**
  - forms: `autoOrderStart(null)`은 `method: "confirm", notifyBefore: true`; 저장된 설정의 값을 이어받는다. `autoOrderRequest`가 `method`·`notify_before`를 싣는다.
  - orderModel: `methodText`가 설정 없음/꺼짐 → "꺼짐", 켜짐+confirm → "알림 후 확인", 켜짐+auto → "자동 주문".
  - alertModel: 종류별 문구(Global Constraints 그대로, 수량은 `lib/inventory/format.ts`의 기존 수량 글 함수·금액은 기존 금액 형식 함수를 쓴다), 최근 것 먼저 20개, 품목을 못 찾으면 품목 자리에 "지운 품목", `failed`의 보류 사유 문구는 보류 화면이 쓰는 기존 사유 문구 함수를 재사용.
  - AutoOrderScreen(`renderToString`, `initialSelected`): '주문 방식' 두 카드와 '알림 후 확인' 설명이 보이고 '주문 전 알림'은 없다. 저장된 설정이 auto인 품목이면 '주문 전 알림' 두 카드와 설명이 보인다. 표 머리에 '주문 방식'. 알림 묶음 제목 '알림'과 빈 목록 문구.
- [ ] **Step 2: 실패 확인**.
- [ ] **Step 3: 구현** — 편집 카드: 켜기 체크 아래(동의 위)에 `ChoiceCards legend="주문 방식"` + 설명 `<p className="small muted">`, `method === "auto"`일 때만 `ChoiceCards legend="주문 전 알림"`(값 "on"/"off" → `notifyBefore`) + 설명. 표 '자동 주문' 열 다음에 '주문 방식' 열(`r.methodText`). 화면 아래(두 열 아래 전체 폭) `<section className="stack8"><h2>알림</h2>…</section>`: 목록은 `<ul className="inv-alerts">`의 `<li className="list-item">`(글·시각 muted), 없으면 `<p className="muted">아직 알림이 없어요.</p>`. 기존 목록 항목 상자 클래스가 있으면 그것을 쓴다.
- [ ] **Step 4: 통과 확인** — `npm --prefix frontend test`, `npm --prefix frontend run build`.
- [ ] **Step 5: 커밋** — `git commit -m "재고 화면: 자동 주문 방식·주문 전 알림 고르기, 알림 목록"`

### Task 4: 프론트 — 주문·입고 탭의 확인 대기, 핸들러, 미리보기, 문서

**Files:**
- Modify: `frontend/src/api/inventory.ts` (`confirmPendingOrder(pendingId)`, `dismissPendingOrder(pendingId)`)
- Modify: `frontend/src/inventory/orderModel.ts`·테스트 (`pendingRows(view): PendingRow[]`, pending만, 최근 것 먼저)
- Modify: `frontend/src/inventory/state.ts`·테스트 (요청 종류 `"pending"` 추가가 필요하면; 응답은 확인 = 기존 `ordered` 액션, 넘기기 = 기존 `loaded`)
- Modify: `frontend/src/inventory/handlers.ts`·테스트 (`onConfirmPending(pendingId)`, `onDismissPending(pendingId)`)
- Modify: `frontend/src/inventory/screenModel.ts`(주문 탭 모델에 `pending: PendingRow[]`)
- Modify: `frontend/src/screens/inventory/OrdersScreen.tsx` (+ 렌더 테스트)
- Modify: `frontend/src/preview/fixtures.ts`·`frames.tsx`·`preview/handlers.ts`(NOOP) (`inventory-pending-orders` 프레임)
- Modify: `CLAUDE.md`(재고 절: 자동 주문 방식·확인 대기·알림 한두 문장), `docs/HANDOFF.md`, `docs/WBS.xlsx`(`scripts/wbs.py`)

**Interfaces:**
- Consumes: Task 3의 생성 타입, `PendingAutoOrder`, 기존 `ordered` 액션(`{ type: "ordered", seq, order, view }`)·`loaded(seq, view)`.
- Produces: `type PendingRow = { pendingId: string; name: string; quantityText: string; unitPriceText: string; amountText: string; createdText: string }`, 핸들러 `onConfirmPending`·`onDismissPending`.

- [ ] **Step 1: 실패하는 테스트**
  - orderModel `pendingRows`: pending만, 최근 것 먼저, 글자 형식.
  - handlers: `onConfirmPending("pa1")`이 `confirmPendingOrder("pa1")`를 부르고 성공 응답을 `ordered` 액션으로 보낸다. `onDismissPending`은 `dismissPendingOrder` → `loaded`. 요청 중(`busy`)이면 기존 규칙대로 부르지 않는다.
  - OrdersScreen: 대기 행이 있으면 "확인을 기다리는 자동 주문" 묶음이 보류 묶음보다 앞에 있고 행마다 "주문하기"·"넘기기" 버튼(`aria-label`에 품목 이름: "{품목} 주문하기"/"{품목} 넘기기"), 누르면 콜백(`testing/shallow.ts` 패턴). 없으면 묶음을 그리지 않는다.
- [ ] **Step 2: 실패 확인**.
- [ ] **Step 3: 구현** — 확인 성공 뒤 결과 안내는 기존 `orderResult`(주문 결과 카드) 자리를 그대로 쓴다. API 함수는 기존 `resolveHold`·`refreshOrder`와 같은 모양. 문서: CLAUDE.md 재고 절의 자동 주문 문장 뒤에 "설정의 주문 방식(`method`: 알림 후 확인 `confirm` 기본 / 자동 `auto`)에 따라 알림 후 확인은 거래처를 부르지 않고 확인 대기(`pending_orders`, 품목마다 하나)를 남기고 `POST /pending-orders/{id}/confirm`이 그때 다시 검사해 주문한다(`confirm_blocker`, 순수). 앱 안 알림(`alerts`, 100개 상한, 보류는 새로 생길 때만)은 외부로 보내지 않는다." 같은 뜻으로. HANDOFF: 기준일·main·테스트 수·"지금 상태" 표에 #51 행·옛 켜진 설정이 알림 후 확인으로 읽힌다는 주의. WBS: 행 추가(`scripts/wbs.py add`) 후 진행 중.
- [ ] **Step 4: 통과 확인** — 백엔드·프론트 전체 테스트, 빌드.
- [ ] **Step 5: 커밋** — `git commit -m "주문·입고 탭: 확인을 기다리는 자동 주문 주문하기·넘기기, 문서"`
