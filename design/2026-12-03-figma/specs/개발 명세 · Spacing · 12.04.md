# Spacing · 최종 개발 명세

[개발 인계 전체 색인](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=3031-10393)

**기준일: 2026.12.04 / 최종 디자인 유지**

[원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1033-28) · [원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1332-152)

## 간격 매핑

| px | 의미 |
|---|---|
| 4 | 메뉴 아이콘-라벨 |
| 8 | 제목-설명, 버튼 아이콘-라벨 |
| 12 | 버튼/선택지 간격 |
| 16 | 관련 정보·문단 |
| 24 | 패널/카드·2열 거터 |
| 32 | 큰 그룹·주 작업 패딩 |
| 48 | 독립 섹션 |

| Padding | 값 |
|---|---|
| 메뉴 레일 | 좌우12, 상하24 |
| 메뉴 항목 | 상하8 |
| 기록 카드 | 16 |
| 보조/입력 카드 가이드 | 24 |
| 주 작업 패널 | 32 |

## 적용

Gap과Padding을 중복 합산하지 않습니다. CSS gap·padding으로 의미를 유지하고 콘텐츠 증가 시 높이를 확장합니다. 버튼 높이48px은 gap 토큰과 별개입니다.

현재 ‘완성 아님·일괄 미적용’ 표기가 남아 있어 이 표는 공통 재사용 기준이며 **모든 최종 화면을 정수 간격으로 다시 배치하라는 지시가 아닙니다**. 최종 화면별 좌표/실측이 우선입니다. C03 주/보조 패널 사이 실측34px과 가이드24px은 차이로 기록합니다.

## 검수/합의

확대·긴 콘텐츠·좁은창에서 겹침 확인. 최종 화면에서 다른 간격이 발견되면 임의로4의 배수에 맞추지 않고 해당 수치와 사용처를 유지합니다. 반응형에서의 예외 간격은 Layout과 함께 합의합니다.

## 기준 우선순위

최종 HF의 가시 레이어·연결 컴포넌트 실제값 → 이 문서의 실측 보완 → 공통 가이드 순서입니다. 이전 시안·숨김 레이어를 최종 UI에 추가하지 않습니다.

## 원본 콘텐츠 대조 · 12.04

이 절은 **이 페이지에 실제 들어 있는 가이드 설명·규칙·예시·주의사항·표 값·컴포넌트 내용**을 원본과 대조하기 위한 자료입니다. 요약에서 생략됐던 원문을 포함했고 표/버튼 인스턴스 내부까지 확인했습니다. ⏎는 원본 줄바꿈입니다.

여러 시점의 원본이 공존하므로 각 원본 제목과 본문에 적힌 ‘비교안/기존/제안/미적용/후속’ 상태도 그대로 기록합니다. 기록이 있다는 이유로 과거안을 최종 화면에 덮어쓰지 않습니다. 최종 화면과 다른 항목은 위의 차이 설명을 따릅니다. 표의 규격은 해당 **가이드 문서 자체**의 글자 규격이며 실제 제품 UI에 일괄 적용하라는 뜻이 아닙니다.

### Spacing  (완성 아님) · 원본 항목

[원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1033-28) · 1640×1750px · 표시 텍스트 49개

| 원본 ID | 영역·레이어 | 실제 표시 내용 | 실제 글자 규격 |
|---|---|---|---|
| 1033:31 | Header > Spacing (간격과 내부 여백) | Spacing (간격과 내부 여백) | Noto Sans KR Bold / 44px / 70px / #FFFFFF |
| 1033:32 | Header > 간격은 관계를 드러냅니다. 가까운 정보는 묶고, 다른 작업은 분리하며, 기존 Layout의 수치 체계를 재사용합니다. | 간격은 관계를 드러냅니다. 가까운 정보는 묶고, 다른 작업은 분리하며, 기존 Layout의 수치 체계를 재사용합니다. | Noto Sans KR Regular / 17px / 27px / #FFFFFF |
| 1033:35 | Guide body > Spacing scale > Section label > Spacing scale | Spacing scale | Noto Sans KR Bold / 24px / 38px / #152238 |
| 1033:36 | Guide body > Spacing scale > Section label > 기본 단위는 4px입니다. 현재 사용처가 있는 7개 값만 운용합니다. 강조 막대는 실제 px 너비입니다. | 기본 단위는 4px입니다. 현재 사용처가 있는 7개 값만 운용합니다. 강조 막대는 실제 px 너비입니다. | Noto Sans KR Regular / 14px / 22px / #475569 |
| 1033:39 | Guide body > Spacing scale > Guide content > Actual spacing scale > space/4 > 4px | 4px | Noto Sans KR Bold / 28px / 42px / #0056FF |
| 1033:44 | Guide body > Spacing scale > Guide content > Actual spacing scale > space/4 > space/4 | space/4 | Noto Sans KR Bold / 16px / 24px / #152238 |
| 1033:45 | Guide body > Spacing scale > Guide content > Actual spacing scale > space/4 > 아이콘–라벨 | 아이콘–라벨 | Noto Sans KR Regular / 16px / 24px / #475569 |
| 1033:47 | Guide body > Spacing scale > Guide content > Actual spacing scale > space/8 > 8px | 8px | Noto Sans KR Bold / 28px / 42px / #0056FF |
| 1033:52 | Guide body > Spacing scale > Guide content > Actual spacing scale > space/8 > space/8 | space/8 | Noto Sans KR Bold / 16px / 24px / #152238 |
| 1033:53 | Guide body > Spacing scale > Guide content > Actual spacing scale > space/8 > 제목–설명 | 제목–설명 | Noto Sans KR Regular / 16px / 24px / #475569 |
| 1033:55 | Guide body > Spacing scale > Guide content > Actual spacing scale > space/12 > 12px | 12px | Noto Sans KR Bold / 28px / 42px / #0056FF |
| 1033:60 | Guide body > Spacing scale > Guide content > Actual spacing scale > space/12 > space/12 | space/12 | Noto Sans KR Bold / 16px / 24px / #152238 |
| 1033:61 | Guide body > Spacing scale > Guide content > Actual spacing scale > space/12 > 선택지·버튼 | 선택지·버튼 | Noto Sans KR Regular / 16px / 24px / #475569 |
| 1033:63 | Guide body > Spacing scale > Guide content > Actual spacing scale > space/16 > 16px | 16px | Noto Sans KR Bold / 28px / 42px / #0056FF |
| 1033:68 | Guide body > Spacing scale > Guide content > Actual spacing scale > space/16 > space/16 | space/16 | Noto Sans KR Bold / 16px / 24px / #152238 |
| 1033:69 | Guide body > Spacing scale > Guide content > Actual spacing scale > space/16 > 관련 정보 | 관련 정보 | Noto Sans KR Regular / 16px / 24px / #475569 || 1033:71 | Guide body > Spacing scale > Guide content > Actual spacing scale > space/24 > 24px | 24px | Noto Sans KR Bold / 28px / 42px / #0056FF |
| 1033:76 | Guide body > Spacing scale > Guide content > Actual spacing scale > space/24 > space/24 | space/24 | Noto Sans KR Bold / 16px / 24px / #152238 |
| 1033:77 | Guide body > Spacing scale > Guide content > Actual spacing scale > space/24 > 패널·카드 | 패널·카드 | Noto Sans KR Regular / 16px / 24px / #475569 |
| 1033:79 | Guide body > Spacing scale > Guide content > Actual spacing scale > space/32 > 32px | 32px | Noto Sans KR Bold / 28px / 42px / #0056FF |
| 1033:84 | Guide body > Spacing scale > Guide content > Actual spacing scale > space/32 > space/32 | space/32 | Noto Sans KR Bold / 16px / 24px / #152238 |
| 1033:85 | Guide body > Spacing scale > Guide content > Actual spacing scale > space/32 > 큰 그룹 | 큰 그룹 | Noto Sans KR Regular / 16px / 24px / #475569 |
| 1033:87 | Guide body > Spacing scale > Guide content > Actual spacing scale > space/48 > 48px | 48px | Noto Sans KR Bold / 28px / 42px / #0056FF |
| 1033:92 | Guide body > Spacing scale > Guide content > Actual spacing scale > space/48 > space/48 | space/48 | Noto Sans KR Bold / 16px / 24px / #152238 |
| 1033:93 | Guide body > Spacing scale > Guide content > Actual spacing scale > space/48 > 주요 섹션 | 주요 섹션 | Noto Sans KR Regular / 16px / 24px / #475569 |
| 1033:95 | Guide body > Gap과 Padding을 구분하기 > Section label > Gap과 Padding을 구분하기 | Gap과 Padding을 구분하기 | Noto Sans KR Bold / 24px / 38px / #152238 |
| 1033:96 | Guide body > Gap과 Padding을 구분하기 > Section label > Gap은 요소 사이의 거리, Padding은 컨테이너 안쪽의 여백입니다. 두 값을 중복해서 더하지 않습니다. | Gap은 요소 사이의 거리, Padding은 컨테이너 안쪽의 여백입니다. 두 값을 중복해서 더하지 않습니다. | Noto Sans KR Regular / 14px / 22px / #475569 |
| 1033:99 | Guide body > Gap과 Padding을 구분하기 > Guide content > Gap vs Padding > Gap example > Gap · 서로 다른 요소 사이 | Gap · 서로 다른 요소 사이 | Noto Sans KR Bold / 24px / 36px / #152238 |
| 1033:102 | Guide body > Gap과 Padding을 구분하기 > Guide content > Gap vs Padding > Gap example > 12px between controls > A > 선택지 A | 선택지 A | Noto Sans KR Bold / 18px / 27px / #152238 |
| 1033:104 | Guide body > Gap과 Padding을 구분하기 > Guide content > Gap vs Padding > Gap example > 12px between controls > B > 선택지 B | 선택지 B | Noto Sans KR Bold / 18px / 27px / #152238 |
| 1033:105 | Guide body > Gap과 Padding을 구분하기 > Guide content > Gap vs Padding > Gap example > 버튼·선택지 12 / 관련 정보 16 / 패널·카드 24 | 버튼·선택지 12 / 관련 정보 16 / 패널·카드 24 | Noto Sans KR Regular / 18px / 27px / #475569 |
| 1033:107 | Guide body > Gap과 Padding을 구분하기 > Guide content > Gap vs Padding > Padding example > Padding · 경계와 콘텐츠 사이 | Padding · 경계와 콘텐츠 사이 | Noto Sans KR Bold / 24px / 36px / #152238 |
| 1033:109 | Guide body > Gap과 Padding을 구분하기 > Guide content > Gap vs Padding > Padding example > 24px inside panel > 보조 패널의 콘텐츠 | 보조 패널의 콘텐츠 | Noto Sans KR Bold / 18px / 27px / #152238 |
| 1033:110 | Guide body > Gap과 Padding을 구분하기 > Guide content > Gap vs Padding > Padding example > 24px inside panel > 사방 24px · 내용이 늘면 높이도 확장 | 사방 24px · 내용이 늘면 높이도 확장 | Noto Sans KR Regular / 18px / 27px / #475569 |
| 1033:111 | Guide body > Gap과 Padding을 구분하기 > Guide content > Gap vs Padding > Padding example > 보조·입력 카드 24 / 주 작업 패널 32 | 보조·입력 카드 24 / 주 작업 패널 32 | Noto Sans KR Regular / 18px / 27px / #475569 |
| 1033:113 | Guide body > 사용처에 맞춰 선택하기 > Section label > 사용처에 맞춰 선택하기 | 사용처에 맞춰 선택하기 | Noto Sans KR Bold / 24px / 38px / #152238 |
| 1033:114 | Guide body > 사용처에 맞춰 선택하기 > Section label > 숫자 토큰은 크기를, 의미 토큰은 사용처를 나타냅니다. 의미 토큰은 기본 숫자에 별칭으로 연결합니다. | 숫자 토큰은 크기를, 의미 토큰은 사용처를 나타냅니다. 의미 토큰은 기본 숫자에 별칭으로 연결합니다. | Noto Sans KR Regular / 14px / 22px / #475569 |
| 1033:117 | Guide body > 사용처에 맞춰 선택하기 > Guide content > Mapping > Gap tokens > Gap 토큰 · 요소 사이 | Gap 토큰 · 요소 사이 | Noto Sans KR Bold / 24px / 36px / #152238 || 1033:118 | Guide body > 사용처에 맞춰 선택하기 > Guide content > Mapping > Gap tokens > gap/icon-label 4 메뉴 아이콘–라벨 gap/inline 8 제목–설명 gap/controls 12 버튼·선택지 gap/related 16 관련 정보·문단 gap/panels 24 패널·카드 gap/groups 32 큰 콘텐츠 그룹 gap/sections 48 독립된 주요 섹션 | gap/icon-label  4    메뉴 아이콘–라벨 ⏎ gap/inline  8           제목–설명 ⏎ gap/controls  12      버튼·선택지 ⏎ gap/related  16       관련 정보·문단 ⏎ gap/panels  24        패널·카드 ⏎ gap/groups  32       큰 콘텐츠 그룹 ⏎ gap/sections  48     독립된 주요 섹션 | Noto Sans KR Regular / 20px / 30px / #152238 |
| 1033:120 | Guide body > 사용처에 맞춰 선택하기 > Guide content > Mapping > Padding tokens > Padding 토큰 · 컨테이너 내부 | Padding 토큰 · 컨테이너 내부 | Noto Sans KR Bold / 24px / 36px / #152238 |
| 1033:121 | Guide body > 사용처에 맞춰 선택하기 > Guide content > Mapping > Padding tokens > padding/menu-item 8 메뉴 항목 상하 padding/menu-rail 12 메뉴 레일 좌우 padding/record 16 답변 기록 카드 padding/context 24 보조 패널·입력 카드 padding/main 32 주 작업 패널 padding/workspace-x 32 작업 공간 좌우 padding/workspace-top 48 작업 공간 상단 | padding/menu-item  8       메뉴 항목 상하 ⏎ padding/menu-rail  12      메뉴 레일 좌우 ⏎ padding/record  16          답변 기록 카드 ⏎ padding/context  24        보조 패널·입력 카드 ⏎ padding/main  32            주 작업 패널 ⏎ padding/workspace-x  32  작업 공간 좌우 ⏎ padding/workspace-top  48  작업 공간 상단 | Noto Sans KR Regular / 20px / 30px / #152238 |
| 1033:123 | Guide body > 적용과 검증 > Section label > 적용과 검증 | 적용과 검증 | Noto Sans KR Bold / 24px / 38px / #152238 |
| 1033:124 | Guide body > 적용과 검증 > Section label > Layout은 화면의 구조를, Spacing은 그 안의 관계와 밀도를 담당합니다. | Layout은 화면의 구조를, Spacing은 그 안의 관계와 밀도를 담당합니다. | Noto Sans KR Regular / 14px / 22px / #475569 |
| 1033:127 | Guide body > 적용과 검증 > Guide content > Rules > Do > 사용 원칙 | 사용 원칙 | Noto Sans KR Bold / 24px / 36px / #152238 |
| 1033:128 | Guide body > 적용과 검증 > Guide content > Rules > Do > 같은 역할에는 같은 간격을 적용합니다. Auto Layout의 Gap·Padding으로 지정합니다. 텍스트가 늘면 간격 대신 높이를 확장합니다. | 같은 역할에는 같은 간격을 적용합니다. ⏎ Auto Layout의 Gap·Padding으로 지정합니다. ⏎ 텍스트가 늘면 간격 대신 높이를 확장합니다. | Noto Sans KR Regular / 20px / 30px / #152238 |
| 1033:130 | Guide body > 적용과 검증 > Guide content > Rules > Check > 확인할 항목 | 확인할 항목 | Noto Sans KR Bold / 24px / 36px / #152238 |
| 1033:131 | Guide body > 적용과 검증 > Guide content > Rules > Check > 버튼 높이 48은 간격 토큰과 별개입니다. 창 축소·텍스트 확대에서 겹침을 확인합니다. 새 값은 사용처와 이유를 기록한 뒤 추가합니다. | 버튼 높이 48은 간격 토큰과 별개입니다. ⏎ 창 축소·텍스트 확대에서 겹침을 확인합니다. ⏎ 새 값은 사용처와 이유를 기록한 뒤 추가합니다. | Noto Sans KR Regular / 20px / 30px / #152238 |
| 1033:132 | Guide body > 적용과 검증 > Guide content > 연결 기준: Layout & Grid / 1012:120 · 기존 화면의 소수점 치수는 보존하고, 새 작업에는 정수 기준과 새 토큰을 적용합니다. | 연결 기준: Layout & Grid / 1012:120 · 기존 화면의 소수점 치수는 보존하고, 새 작업에는 정수 기준과 새 토큰을 적용합니다. | Noto Sans KR Regular / 16px / 24px / #475569 |
| 1033:133 | Guide body > 적용과 검증 > Guide content > 적용 상태: 가이드·변수 추가 / 기존 화면에 일괄 적용하지 않음 · CSS 토큰 이름은 구현용 제안입니다. | 적용 상태: 가이드·변수 추가 / 기존 화면에 일괄 적용하지 않음 · CSS 토큰 이름은 구현용 제안입니다. | Noto Sans KR Regular / 16px / 24px / #475569 |