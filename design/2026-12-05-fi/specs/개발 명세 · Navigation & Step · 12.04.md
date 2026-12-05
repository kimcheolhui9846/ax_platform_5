12.05 추가 반영 · 제안서·IR 세로 단계 표시이번 추가절은 기존 Navigation·Step 명세에 제안서/IR의 8단계 세로 진행 표시를 추가합니다. 기존 메뉴·코칭 Step indicator 원본은 유지합니다.

1. 이관 컴포넌트
Proposal / Progress stepper | 3061:1866
가이드 | 3061:2300
원본 상태 아이콘 | Coaching / Step indicator 1348:10354
Progress = 01~08 / Error06 / Complete, 총 10개 변형입니다. 각 변형의 아이콘은 원본 Complete·Current·Upcoming·Error 컴포넌트 인스턴스이며 벡터를 복사해 끊거나 이미지로 바꾸지 않습니다.

2. 고정 순서
목적 선택 / 자료 선택 / 제안 내용 / 추가 질문 / 준비도 확인 / 요약본 / 상세 제안서 / 최종 검토.
현재보다 앞선 단계는 완료 체크, 현재는 파란 원·흰 점과 파란 Bold 라벨, 뒤의 단계는 빈 원·옅은 라벨입니다. 실패는 붉은 아이콘과 오류 문구로 표시합니다.
J06-error → Error06(요약본 생성 실패), J09·J09-IR → Complete. 다른 화면은 J01~J08 번호와 대응하는 Progress를 사용합니다. J08-pending은 08 상태이며 저장 조건을 충족했다는 뜻이 아닙니다.

3. 실측 규격
원본 Step indicator는 24×24px을 유지합니다. 이 진행 목록 안에서는 16×16px로 비례 축소하여 사용합니다. SVG viewBox=24는 유지하고 표시 크기만 16px로 설정합니다. 루트 박스만 줄이고 내부 원은 24px로 남는 구현은 피합니다.
행 높이 26px / 8행 총 208px / 아이콘-글자 간격 8px / 라벨 Noto Sans KR 14px·20px 행간 / 완료·예정 Regular / 현재·오류 Bold.
기본 라벨 color/muted, 현재 color/blue, 오류 color/error 토큰. 예정 라벨 opacity 0.6. 세로 연결선은 1px color/border입니다.
오른쪽 300px 안내 패널은 y=128px에 놓고 ‘다음 행동’ 패널은 안내 실제 높이 아래 24px 간격으로 배치합니다. 안내의 설명은 단계 목록 아래에 유지합니다. 일반 코칭이나 다른 메뉴를 새로 재배치하라는 규칙은 아닙니다.

4. 동작·검수
상태 표시와 이동 동작을 구분합니다. 이 이관 자체는 새 클릭 이동을 만들지 않으며 기존 프로토타입 연결·앱의 이동 허용 조건을 유지합니다. 현재 단계는 1개, 저장 완료는 모두 완료 상태입니다. 실패 시 입력 보존·재시도 규칙은 기존 09 명세를 따릅니다.
표시 단계와 실제 작업 데이터가 일치하는지, 라벨·아이콘으로 상태를 함께 전달하는지, 완료·예정·오류 아이콘이 기존 원본과 연결되어 있는지 확인합니다.
26개 화면의 Frame ID·Progress·안내 높이·행동 y 대응표는 API 일반 텍스트 프레임 3048:10676(09 제안서·IR)의 12.05 추가절을 읽습니다.

API용 프레임은 이 FRAME(3048:25473)이며 이름 ‘개발 명세 · Navigation & Step · 12.04’를 유지합니다. 기존 본문은 삭제하지 않았습니다.# Navigation & Step · 최종 개발 명세

[개발 인계 전체 색인](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=3031-10393)

**기준일: 2026.12.04 / 최종 디자인 유지**

[원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1277-44) · [원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1348-10364)

## 메뉴 규격

Navigation/Item은 State=Active/Inactive, Label, Icon을 사용합니다. 항목 72×82px, 아이콘 24px, Radius 12px, 항목 사이 8px입니다. 레일 W96, 좌우 Padding 12px입니다.

Inactive는 선택되지 않은 메뉴이며 클릭할 수 있습니다. Disabled와 구분합니다. 현재 주 메뉴 Active는 한 개, 내부 세부 탭 선택은 별도 상태로 관리합니다.

| 메뉴 | 최종 HF 대상 |
|---|---|
| 홈 | P01 |
| 코칭 작업실 | C01 |
| 브랜드 가이드 | 기준 있음 G01 / 없음 G01-empty |
| 결과 보관함 | 저장 있음 R01 / 없음 R01-empty |
| 자료실 | A01 |
| 재고 관리 | S04 |
| 내 계정 | U00 프로필 |

상태 분기는 실제 현재 프로젝트 데이터로 판단합니다. 프로젝트 전환 시 메뉴는 유지하고 조회 대상을 갱신합니다. 미저장 내용이 있으면 공통 M02를 연결합니다.

## 진행 상태

Coaching/Step indicator는 24×24px입니다. Complete=체크+연한 배경, Current=블루+흰 점, Upcoming=빈 원+경계입니다. 현재 단계는 하나이며 클릭 선택용 체크박스가 아닙니다. 단계바 클릭 이동 가능 범위는 현재 최종 프로토타입 연결과 개발 합의를 따릅니다.

## 검수

Active와 현재 라우트 일치, 브랜드/결과 빈 상태 분기, 키보드 이동, aria-current, 스크롤 중 메뉴 접근, 미저장 전환 확인을 검수합니다.

## 기준 우선순위

최종 HF의 가시 레이어·연결 컴포넌트 실제값 → 이 문서의 실측 보완 → 공통 가이드 순서입니다. 이전 시안·숨김 레이어를 최종 UI에 추가하지 않습니다.

## 원본 콘텐츠 대조 · 12.04

이 절은 **이 페이지에 실제 들어 있는 가이드 설명·규칙·예시·주의사항·표 값·컴포넌트 내용**을 원본과 대조하기 위한 자료입니다. 요약에서 생략됐던 원문을 포함했고 표/버튼 인스턴스 내부까지 확인했습니다. ⏎는 원본 줄바꿈입니다.

여러 시점의 원본이 공존하므로 각 원본 제목과 본문에 적힌 ‘비교안/기존/제안/미적용/후속’ 상태도 그대로 기록합니다. 기록이 있다는 이유로 과거안을 최종 화면에 덮어쓰지 않습니다. 최종 화면과 다른 항목은 위의 차이 설명을 따릅니다. 표의 규격은 해당 **가이드 문서 자체**의 글자 규격이며 실제 제품 UI에 일괄 적용하라는 뜻이 아닙니다.

### Navigation / Item · 원본 항목

[원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1277-33) · 248×146px · 표시 텍스트 2개

| 원본 ID | 영역·레이어 | 실제 표시 내용 | 실제 글자 규격 |
|---|---|---|---|
| 1277:38 | State=Inactive > Label | 홈 | Noto Sans KR Medium / 14px / 20px / #152238 |
| 1277:43 | State=Active > Label | 홈 | Noto Sans KR Medium / 14px / 20px / #FFFFFF |

#### 원본 구성 요소

| 원본 ID | 컴포넌트/인스턴스 | 규격 px | 원본 |
|---|---|---|---|
| 1277:33 | Navigation / Item | 248×146 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1277-33) |
| 1277:34 | State=Inactive | 72×82 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1277-33) |
| 1277:35 | State=Inactive > Icon | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1277-33) |
| 1277:39 | State=Active | 72×82 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1277-33) |
| 1277:40 | State=Active > Icon | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1277-33) |

### 작업 탭 · 활성화 / 비활성화 가이드 · 원본 항목

[원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1277-44) · 1050×632px · 표시 텍스트 17개

| 원본 ID | 영역·레이어 | 실제 표시 내용 | 실제 글자 규격 |
|---|---|---|---|
| 1277:45 | 작업 탭 · Navigation | 작업 탭 · Navigation | Noto Sans KR Bold / 30px / auto / #172438 |
| 1277:46 | 활성화 = 현재 선택한 메뉴 / 비활성화 = 선택되지 않은 메뉴 비활성화 상태도 누를 수 있습니다. 사용 불가(Disabled) 상태와 구분합니다. | 활성화 = 현재 선택한 메뉴 / 비활성화 = 선택되지 않은 메뉴 ⏎ 비활성화 상태도 누를 수 있습니다. 사용 불가(Disabled) 상태와 구분합니다. | Noto Sans KR Regular / 16px / 26px / #63758F |
| 1277:47 | 비활성화 · Inactive | 비활성화 · Inactive | Noto Sans KR Bold / 20px / auto / #172438 |
| I1277:49;1277:38 | Frame > Navigation / Item > Label | 홈 | Noto Sans KR Medium / 14px / 20px / #152238 |
| I1277:54;1277:38 | Frame > Navigation / Item > Label | 코칭 ⏎ 작업실 | Noto Sans KR Medium / 14px / 20px / #152238 |
| I1277:59;1277:38 | Frame > Navigation / Item > Label | 브랜드 ⏎ 가이드 | Noto Sans KR Medium / 14px / 20px / #152238 |
| I1277:64;1277:38 | Frame > Navigation / Item > Label | 결과 ⏎ 보관함 | Noto Sans KR Medium / 14px / 20px / #152238 |
| I1277:69;1277:38 | Frame > Navigation / Item > Label | 자료실 | Noto Sans KR Medium / 14px / 20px / #152238 |
| I1277:74;1277:38 | Frame > Navigation / Item > Label | 재고 ⏎ 관리 | Noto Sans KR Medium / 14px / 20px / #152238 |
| 1277:79 | 활성화 · Active | 활성화 · Active | Noto Sans KR Bold / 20px / auto / #172438 |
| I1277:81;1277:43 | Frame > Navigation / Item > Label | 홈 | Noto Sans KR Medium / 14px / 20px / #FFFFFF |
| I1277:86;1277:43 | Frame > Navigation / Item > Label | 코칭 ⏎ 작업실 | Noto Sans KR Medium / 14px / 20px / #FFFFFF || I1277:91;1277:43 | Frame > Navigation / Item > Label | 브랜드 ⏎ 가이드 | Noto Sans KR Medium / 14px / 20px / #FFFFFF |
| I1277:96;1277:43 | Frame > Navigation / Item > Label | 결과 ⏎ 보관함 | Noto Sans KR Medium / 14px / 20px / #FFFFFF |
| I1277:101;1277:43 | Frame > Navigation / Item > Label | 자료실 | Noto Sans KR Medium / 14px / 20px / #FFFFFF |
| I1277:106;1277:43 | Frame > Navigation / Item > Label | 재고 ⏎ 관리 | Noto Sans KR Medium / 14px / 20px / #FFFFFF |
| 1277:111 | 72 × 82px · 아이콘 24px · 모서리 12px · 메뉴 사이 간격 8px 사용 방법: Navigation / Item을 배치하고 State · Label · Icon을 변경하세요. 한 화면에서 Active는 하나만 사용합니다. 메뉴 간 이동은 화면별 프로토타입에 연결합니다. | 72 × 82px  ·  아이콘 24px  ·  모서리 12px  ·  메뉴 사이 간격 8px ⏎ 사용 방법: Navigation / Item을 배치하고 State · Label · Icon을 변경하세요. ⏎ 한 화면에서 Active는 하나만 사용합니다. 메뉴 간 이동은 화면별 프로토타입에 연결합니다. | Noto Sans KR Regular / 16px / 28px / #63758F |

#### 원본 구성 요소

| 원본 ID | 컴포넌트/인스턴스 | 규격 px | 원본 |
|---|---|---|---|
| 1277:49 | Frame > Navigation / Item | 72×82 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1277-44) |
| I1277:49;1277:35 | Frame > Navigation / Item > Icon/house | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1277-44) |
| 1277:54 | Frame > Navigation / Item | 72×82 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1277-44) |
| I1277:54;1277:35 | Frame > Navigation / Item > Icon | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1277-44) |
| 1277:59 | Frame > Navigation / Item | 72×82 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1277-44) |
| I1277:59;1277:35 | Frame > Navigation / Item > Icon | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1277-44) |
| 1277:64 | Frame > Navigation / Item | 72×82 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1277-44) |
| I1277:64;1277:35 | Frame > Navigation / Item > Icon | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1277-44) |
| 1277:69 | Frame > Navigation / Item | 72×82 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1277-44) |
| I1277:69;1277:35 | Frame > Navigation / Item > Icon | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1277-44) |
| 1277:74 | Frame > Navigation / Item | 72×82 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1277-44) |
| I1277:74;1277:35 | Frame > Navigation / Item > Icon | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1277-44) |
| 1277:81 | Frame > Navigation / Item | 72×82 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1277-44) |
| I1277:81;1277:40 | Frame > Navigation / Item > Icon/house | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1277-44) |
| 1277:86 | Frame > Navigation / Item | 72×82 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1277-44) |
| I1277:86;1277:40 | Frame > Navigation / Item > Icon | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1277-44) |
| 1277:91 | Frame > Navigation / Item | 72×82 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1277-44) |
| I1277:91;1277:40 | Frame > Navigation / Item > Icon | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1277-44) |
| 1277:96 | Frame > Navigation / Item | 72×82 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1277-44) |
| I1277:96;1277:40 | Frame > Navigation / Item > Icon | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1277-44) |
| 1277:101 | Frame > Navigation / Item | 72×82 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1277-44) |
| I1277:101;1277:40 | Frame > Navigation / Item > Icon | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1277-44) |
| 1277:106 | Frame > Navigation / Item | 72×82 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1277-44) |
| I1277:106;1277:40 | Frame > Navigation / Item > Icon | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1277-44) |
### Coaching / Step indicator · 원본 항목

[원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1348-10354) · 100×100px · 표시 텍스트 0개

#### 원본 구성 요소

| 원본 ID | 컴포넌트/인스턴스 | 규격 px | 원본 |
|---|---|---|---|
| 1348:10354 | Coaching / Step indicator | 100×100 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1348-10354) |
| 1348:10355 | State=Complete | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1348-10354) |
| 1348:10357 | State=Complete > Check | 14×14 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1348-10354) |
| 1348:10359 | State=Current | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1348-10354) |
| 1348:10362 | State=Upcoming | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1348-10354) |
| 1352:87 | State=Error | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1348-10354) |

### 진행 상태 표시 · 컴포넌트 가이드 · 원본 항목

[원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1348-10364) · 1050×397px · 표시 텍스트 9개

| 원본 ID | 영역·레이어 | 실제 표시 내용 | 실제 글자 규격 |
|---|---|---|---|
| 1348:10365 | Step indicator · 진행 상태 표시 | Step indicator · 진행 상태 표시 | Noto Sans KR Regular / 28px / auto / #152238 |
| 1348:10366 | 완료·현재 단계·대기를 시각적으로 구분합니다. 크기 24 × 24px. | 완료·현재 단계·대기를 시각적으로 구분합니다. 크기 24 × 24px. | Noto Sans KR Regular / 18px / auto / #152238 |
| 1348:10373 | Frame > Frame > 완료 · Complete | 완료 · Complete | Noto Sans KR Regular / 20px / auto / #152238 |
| 1348:10374 | Frame > Frame > 체크 표시 + 연한 배경 | 체크 표시 + 연한 배경 | Noto Sans KR Regular / 16px / auto / #152238 |
| 1348:10379 | Frame > Frame > 진행 중 · Current | 진행 중 · Current | Noto Sans KR Regular / 20px / auto / #152238 |
| 1348:10380 | Frame > Frame > 로열 블루 + 흰색 점 | 로열 블루 + 흰색 점 | Noto Sans KR Regular / 16px / auto / #152238 |
| 1348:10384 | Frame > Frame > 대기 · Upcoming | 대기 · Upcoming | Noto Sans KR Regular / 20px / auto / #152238 |
| 1348:10385 | Frame > Frame > 빈 원 + 테두리 | 빈 원 + 테두리 | Noto Sans KR Regular / 16px / auto / #152238 |
| 1348:10386 | 사용 규칙 진행 단계 옆에 사용하고, 현재 단계는 한 개만 강조합니다. 클릭해서 선택·해제하는 체크박스와 구분해 사용합니다. | 사용 규칙 ⏎ 진행 단계 옆에 사용하고, 현재 단계는 한 개만 강조합니다. ⏎ 클릭해서 선택·해제하는 체크박스와 구분해 사용합니다. | Noto Sans KR Regular / 18px / auto / #152238 |

#### 원본 구성 요소

| 원본 ID | 컴포넌트/인스턴스 | 규격 px | 원본 |
|---|---|---|---|
| 1348:10369 | Frame > Frame > Coaching / Step indicator | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1348-10364) |
| I1348:10369;1348:10357 | Frame > Frame > Coaching / Step indicator > Check | 14×14 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1348-10364) |
| 1348:10376 | Frame > Frame > Coaching / Step indicator | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1348-10364) |
| 1348:10382 | Frame > Frame > Coaching / Step indicator | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1348-10364) |