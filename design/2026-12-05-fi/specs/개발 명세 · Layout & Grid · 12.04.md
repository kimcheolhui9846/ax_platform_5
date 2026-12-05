12.05 반영 · 데스크톱 1512px 개발 결정 사항1-2. 로고 아래 맥락 줄
코칭 화면에서는 로고 아래 별도 줄을 제거한다. C02 요청 화면은 흰 패널 하나로 구성하고 폼을 그 안에 직접 배치한다. 내부 테두리 카드와 별도 과제 이름 줄을 제거한다. ‘과제 선택’은 패널 하단의 보조 버튼으로 배치하고, 앱의 버튼명을 유지한다. ‘임시 저장’은 추가하지 않는다. 그 밖의 코칭 화면은 과제 이름과 ‘과제 선택’을 작업 패널 제목 영역에 함께 둔다. 단계 표시는 오른쪽 ‘이번 코칭의 흐름’ 패널에 둔다. 재고 화면에서는 상단에 경로 ‘작업실 / 재고 관리 / 재고 현황’과 제목 ‘재고 관리’를 복원한다.

1-4. 폼 버튼 순서
버튼을 한 줄에 배치할 때 왼쪽에는 보조 버튼, 맨 오른쪽에는 주 버튼을 둔다. DOM과 Tab 이동 순서도 보조 → 주 버튼으로 맞춘다.

2-2. 두 패널 사이 간격
C03은 34px이다. 왼쪽 패널 오른쪽 끝 x=1110에서 오른쪽 패널 시작 x=1144까지의 거리다. C06과 R01은 24px을 적용한다.# Layout & Grid · 최종 개발 명세

[개발 인계 전체 색인](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=3031-10393)

**기준일: 2026.12.04 / 최종 디자인 유지**

[원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1332-152)

## 데스크톱 구조

기준 화면은 **1512×982px**입니다. 1920×1080은 발표 문서 규격과 구분합니다.

| 영역 | 기준 |
|---|---|
| 전역 메뉴 | W96, L/R12·T/B24 |
| 주 작업 패널 | W936, Padding32, 내부872 |
| 보조 패널 | W300 |
| 단일 폼 | X336, 가이드 Y224 |
| 코칭 주 패널 | X174, 가이드 Y128 |
| 내부2열 | 424+24+424 |
| 긴 본문 | 최대720, 좁은 패널에서는 축소 |
| 행동 행 | H48, 버튼 간12, 입력창 오른쪽 끝과 정렬 |

## 최종값 우선 사례

실제 C03 작업 패널은 **X174/Y127/W936/H760/R24**, 보조 진행 패널 **X1144/Y127/W300/H228/R24**입니다. 가이드의 X1134/Y128이나 일괄 정렬값으로 최종 화면을 이동하지 않습니다. 해당 두 패널 사이의 실측 간격은34px입니다. C03 로고 컨테이너는 X712/Y25/W184/H68, 소개문 Y76입니다. C02의 로고 Y109·소개 Y160은 별도 단일 폼 구성입니다.

## 창 크기 변경 규칙 · 기존 가이드

보조 열림:1440에서는 작업936/보조300 유지,1280에서는 작업796/보조300,1280 미만 보조 패널 접기. 보조 닫힘:작업 최대936, 메뉴 이후 가용 공간 중앙 정렬, 바깥 여백 최소32. 모바일 상세 디자인은 없음입니다.

가이드의 `min(936, 창너비−484)`와 최종 C03 실측 간격34px을 함께 적용할 때는 충돌이 있으므로 **1512 최종 배치 유지, 그 외 너비의 세부 간격은 합의 필요**로 관리합니다. 기존936/300/24 공식을1512 최종 화면에 강제로 덮어쓰지 않습니다.

## 검수

내용 증가 시 세로 스크롤과 높이 확장을 연결합니다. 고정 화면 높이로 본문·버튼·포커스를 잘라내지 않습니다. 1512/1440/1280과200% 텍스트 확대를 확인합니다. 실제 스크롤 고정 영역·좁은 창에서의 모달 배치·모바일은 구현 합의 항목입니다.

## 기준 우선순위

최종 HF의 가시 레이어·연결된 컴포넌트 실제값 → 이 문서의 실측 보완 → 공통 가이드 순서입니다. 이전 시안·문서용 복사본·숨김 레이어를 최종 UI에 추가하지 않습니다. 구현 동작과 API 정책 제안은 실제 디자인 값과 구분합니다.

## 원본 콘텐츠 대조 · 12.04

이 절은 **이 페이지에 실제 들어 있는 가이드 설명·규칙·예시·주의사항·표 값·컴포넌트 내용**을 원본과 대조하기 위한 자료입니다. 요약에서 생략됐던 원문을 포함했고 표/버튼 인스턴스 내부까지 확인했습니다. ⏎는 원본 줄바꿈입니다.

여러 시점의 원본이 공존하므로 각 원본 제목과 본문에 적힌 ‘비교안/기존/제안/미적용/후속’ 상태도 그대로 기록합니다. 기록이 있다는 이유로 과거안을 최종 화면에 덮어쓰지 않습니다. 최종 화면과 다른 항목은 위의 차이 설명을 따릅니다. 표의 규격은 해당 **가이드 문서 자체**의 글자 규격이며 실제 제품 UI에 일괄 적용하라는 뜻이 아닙니다.

### Layout & Grid  · 원본 항목

[원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1012-120) · 1640×8394px · 표시 텍스트 192개

| 원본 ID | 영역·레이어 | 실제 표시 내용 | 실제 글자 규격 |
|---|---|---|---|
| 1012:122 | Header > Layout & Grid (레이아웃과 그리드) | Layout & Grid (레이아웃과 그리드) | Noto Sans KR Bold / 44px / 70px / #FFFFFF |
| 1012:123 | Header > AX STUDIO의 레이아웃은 창작자가 코칭과 결과물 작업에 집중할 수 있도록 구성합니다. 기존 그리드·간격·패딩 체계는 유지하고, P03 원본 기준의 작업 패널 크기와 오른쪽 패널 유무별 위치·여백을 구분합니다. | AX STUDIO의 레이아웃은 창작자가 코칭과 결과물 작업에 집중할 수 있도록 구성합니다. 기존 그리드·간격·패딩 체계는 유지하고, P03 원본 기준의 작업 패널 크기와 오른쪽 패널 유무별 위치·여백을 구분합니다. | Noto Sans KR Regular / 17px / 27px / #FFFFFF |
| 1012:127 | Guide body > App Shell > Section label > App Shell | App Shell | Noto Sans KR Bold / 24px / 38px / #152238 |
| 1012:128 | Guide body > App Shell > Section label > 화면 외곽 구조는 컬럼 비율보다 영역별 역할과 필요한 너비를 먼저 정의합니다. | 화면 외곽 구조는 컬럼 비율보다 영역별 역할과 필요한 너비를 먼저 정의합니다. | Noto Sans KR Regular / 14px / 22px / #475569 |
| 1012:131 | Guide body > App Shell > Guide content > Shell diagram > 1512px · 보조 패널 열림 | 1512px · 보조 패널 열림 | Noto Sans KR Bold / 24px / 38px / #152238 |
| I1012:133;106:857 | Guide body > App Shell > Guide content > Shell diagram > Scaled shell > LF Layout / Diagram block > Block | 메뉴 ⏎ 96 | Noto Sans KR Bold / 16px / 26px / #0056FF |
| I1012:136;106:857 | Guide body > App Shell > Guide content > Shell diagram > Scaled shell > Work area diagram > Panels > LF Layout / Diagram block > Block | 주 작업 패널 ⏎ 936px · 상한 | Noto Sans KR Bold / 16px / 26px / #0056FF |
| I1012:137;106:857 | Guide body > App Shell > Guide content > Shell diagram > Scaled shell > Work area diagram > Panels > LF Layout / Diagram block > Block | 보조 패널 ⏎ 300px | Noto Sans KR Bold / 16px / 26px / #0056FF |
| 1012:138 | Guide body > App Shell > Guide content > Shell diagram > 96 + 78 + 936 + 24 + 300 + 78 = 1512px | 96 + 78 + 936 + 24 + 300 + 78 = 1512px | Noto Sans KR Bold / 20px / 32px / #0056FF |
| 1012:139 | Guide body > App Shell > Guide content > Shell diagram > 오른쪽 패널 있음 · 작업 창 936px, 보조 300px, 사이 간격 24px. 메뉴 이후 작업 공간 안에서 좌우 78px씩 남깁니다. 도식은 비례 축소입니다. | 오른쪽 패널 있음 · 작업 창 936px, 보조 300px, 사이 간격 24px. 메뉴 이후 작업 공간 안에서 좌우 78px씩 남깁니다. 도식은 비례 축소입니다. | Noto Sans KR Regular / 14px / 22px / #475569 |
| 1062:264 | Guide body > App Shell > Guide content > Shell diagram / 오른쪽 패널 없음 > 1512px · 오른쪽 패널 없음 | 1512px · 오른쪽 패널 없음 | Noto Sans KR Bold / 24px / 38px / #152238 || I1062:266;106:857 | Guide body > App Shell > Guide content > Shell diagram / 오른쪽 패널 없음 > Scaled shell > LF Layout / Diagram block > Block | 메뉴 ⏎ 96 | Noto Sans KR Bold / 16px / 26px / #0056FF |
| I1062:269;106:857 | Guide body > App Shell > Guide content > Shell diagram / 오른쪽 패널 없음 > Scaled shell > Work area diagram > Panels > LF Layout / Diagram block > Block | 주 작업 패널 ⏎ 936px · 가운데 정렬 | Noto Sans KR Bold / 16px / 26px / #0056FF |
| 1062:271 | Guide body > App Shell > Guide content > Shell diagram / 오른쪽 패널 없음 > 96 + 240 + 936 + 240 = 1512px | 96 + 240 + 936 + 240 = 1512px | Noto Sans KR Bold / 20px / 32px / #0056FF |
| 1062:272 | Guide body > App Shell > Guide content > Shell diagram / 오른쪽 패널 없음 > 오른쪽 패널 없음 · 작업 창 X336 / Y48 / W936. 메뉴 이후 작업 공간의 가운데에 두며 좌우 여백은 각각 240px입니다. | 오른쪽 패널 없음 · 작업 창 X336 / Y48 / W936. 메뉴 이후 작업 공간의 가운데에 두며 좌우 여백은 각각 240px입니다. | Noto Sans KR Regular / 14px / 22px / #475569 |
| I1012:141;106:854 | Guide body > App Shell > Guide content > Reference coordinates > LF Layout / Spec row > 항목 | 전역 메뉴 | Noto Sans KR Bold / 16px / 26px / #152238 |
| I1012:141;106:855 | Guide body > App Shell > Guide content > Reference coordinates > LF Layout / Spec row > 값 | X 0 / Y 0 / W 96 / H 982 | Noto Sans KR Regular / 16px / 26px / #475569 |
| I1012:142;106:854 | Guide body > App Shell > Guide content > Reference coordinates > LF Layout / Spec row > 항목 | 오른쪽 패널 있음 · 작업 | Noto Sans KR Bold / 16px / 26px / #152238 |
| I1012:142;106:855 | Guide body > App Shell > Guide content > Reference coordinates > LF Layout / Spec row > 값 | X 174 / Y 48 / W 936 / 내부 시작 X206 | Noto Sans KR Regular / 16px / 26px / #475569 |
| I1012:143;106:854 | Guide body > App Shell > Guide content > Reference coordinates > LF Layout / Spec row > 항목 | 오른쪽 패널 있음 · 보조 | Noto Sans KR Bold / 16px / 26px / #152238 |
| I1012:143;106:855 | Guide body > App Shell > Guide content > Reference coordinates > LF Layout / Spec row > 값 | X 1134 / Y 48 / W 300 / 패널 사이 24 | Noto Sans KR Regular / 16px / 26px / #475569 |
| I1012:144;106:854 | Guide body > App Shell > Guide content > Reference coordinates > LF Layout / Spec row > 항목 | 하단 여백 | Noto Sans KR Bold / 16px / 26px / #152238 |
| I1012:144;106:855 | Guide body > App Shell > Guide content > Reference coordinates > LF Layout / Spec row > 값 | 32px 이상 · 982px 높이로 콘텐츠를 제한하지 않음 | Noto Sans KR Regular / 16px / 26px / #475569 |
| I1062:273;106:854 | Guide body > App Shell > Guide content > Reference coordinates > 닫힘 상태 · 위치와 여백 > 항목 | 오른쪽 패널 없음 · 작업 | Noto Sans KR Bold / 16px / 26px / #152238 |
| I1062:273;106:855 | Guide body > App Shell > Guide content > Reference coordinates > 닫힘 상태 · 위치와 여백 > 값 | X 336 / Y 48 / W 936 / 좌우 여백240 / 내부 시작X368 | Noto Sans KR Regular / 16px / 26px / #475569 |
| 1012:147 | Guide body > Content Grid > Section label > Content Grid | Content Grid | Noto Sans KR Bold / 24px / 38px / #152238 |
| 1012:148 | Guide body > Content Grid > Section label > 12컬럼은 주 작업 패널 안의 카드와 목록 정렬에 사용합니다. | 12컬럼은 주 작업 패널 안의 카드와 목록 정렬에 사용합니다. | Noto Sans KR Regular / 14px / 22px / #475569 |
| 1012:151 | Guide body > Content Grid > Guide content > Inner grid > 기준 화면 · 패널 936 → 내부 콘텐츠 872px | 기준 화면 · 패널 936 → 내부 콘텐츠 872px | Noto Sans KR Bold / 24px / 38px / #152238 |
| I1012:153;106:857 | Guide body > Content Grid > Guide content > Inner grid > 12 columns > LF Layout / Diagram block > Block | 1 | Noto Sans KR Bold / 16px / 26px / #0056FF |
| I1012:154;106:857 | Guide body > Content Grid > Guide content > Inner grid > 12 columns > LF Layout / Diagram block > Block | 2 | Noto Sans KR Bold / 16px / 26px / #0056FF |
| I1012:155;106:857 | Guide body > Content Grid > Guide content > Inner grid > 12 columns > LF Layout / Diagram block > Block | 3 | Noto Sans KR Bold / 16px / 26px / #0056FF |
| I1012:156;106:857 | Guide body > Content Grid > Guide content > Inner grid > 12 columns > LF Layout / Diagram block > Block | 4 | Noto Sans KR Bold / 16px / 26px / #0056FF |
| I1012:157;106:857 | Guide body > Content Grid > Guide content > Inner grid > 12 columns > LF Layout / Diagram block > Block | 5 | Noto Sans KR Bold / 16px / 26px / #0056FF || I1012:158;106:857 | Guide body > Content Grid > Guide content > Inner grid > 12 columns > LF Layout / Diagram block > Block | 6 | Noto Sans KR Bold / 16px / 26px / #0056FF |
| I1012:159;106:857 | Guide body > Content Grid > Guide content > Inner grid > 12 columns > LF Layout / Diagram block > Block | 7 | Noto Sans KR Bold / 16px / 26px / #0056FF |
| I1012:160;106:857 | Guide body > Content Grid > Guide content > Inner grid > 12 columns > LF Layout / Diagram block > Block | 8 | Noto Sans KR Bold / 16px / 26px / #0056FF |
| I1012:161;106:857 | Guide body > Content Grid > Guide content > Inner grid > 12 columns > LF Layout / Diagram block > Block | 9 | Noto Sans KR Bold / 16px / 26px / #0056FF |
| I1012:162;106:857 | Guide body > Content Grid > Guide content > Inner grid > 12 columns > LF Layout / Diagram block > Block | 10 | Noto Sans KR Bold / 16px / 26px / #0056FF |
| I1012:163;106:857 | Guide body > Content Grid > Guide content > Inner grid > 12 columns > LF Layout / Diagram block > Block | 11 | Noto Sans KR Bold / 16px / 26px / #0056FF |
| I1012:164;106:857 | Guide body > Content Grid > Guide content > Inner grid > 12 columns > LF Layout / Diagram block > Block | 12 | Noto Sans KR Bold / 16px / 26px / #0056FF |
| I1012:165;106:854 | Guide body > Content Grid > Guide content > Inner grid > LF Layout / Spec row > 항목 | 적용 범위 | Noto Sans KR Bold / 16px / 26px / #152238 |
| I1012:165;106:855 | Guide body > Content Grid > Guide content > Inner grid > LF Layout / Spec row > 값 | 주 작업 패널 내부 · 전역 메뉴와 보조 패널은 제외 | Noto Sans KR Regular / 16px / 26px / #475569 |
| I1012:166;106:854 | Guide body > Content Grid > Guide content > Inner grid > LF Layout / Spec row > 항목 | Grid settings | Noto Sans KR Bold / 16px / 26px / #152238 |
| I1012:166;106:855 | Guide body > Content Grid > Guide content > Inner grid > LF Layout / Spec row > 값 | 12 Columns / Stretch / Gutter 24px / Margin 0px | Noto Sans KR Regular / 16px / 26px / #475569 |
| I1012:167;106:854 | Guide body > Content Grid > Guide content > Inner grid > LF Layout / Spec row > 항목 | 기준 컬럼 너비 | Noto Sans KR Bold / 16px / 26px / #152238 |
| I1012:167;106:855 | Guide body > Content Grid > Guide content > Inner grid > LF Layout / Spec row > 값 | (872 − 11 × 24) ÷ 12 = 약 50.67px | Noto Sans KR Regular / 16px / 26px / #475569 |
| I1012:168;106:854 | Guide body > Content Grid > Guide content > Inner grid > LF Layout / Spec row > 항목 | 6 + 6 / 4 + 4 + 4 | Noto Sans KR Bold / 16px / 26px / #152238 |
| I1012:168;106:855 | Guide body > Content Grid > Guide content > Inner grid > LF Layout / Spec row > 값 | 424 + 24 + 424 / 3 × 274.67 + 2 × 24 | Noto Sans KR Regular / 16px / 26px / #475569 |
| I1012:169;106:854 | Guide body > Content Grid > Guide content > Inner grid > LF Layout / Spec row > 항목 | 카드 배치 | Noto Sans KR Bold / 16px / 26px / #152238 |
| I1012:169;106:855 | Guide body > Content Grid > Guide content > Inner grid > LF Layout / Spec row > 값 | 콘텐츠 최소 너비를 보고 3열 → 2열 → 1열로 재배치 | Noto Sans KR Regular / 16px / 26px / #475569 |
| 1012:170 | Guide body > Content Grid > Guide content > Inner grid > 도식은 설명용 확대 표현입니다. 실제 거터는 24px입니다. 전체 화면에 8+4 비율을 강제하지 않습니다. | 도식은 설명용 확대 표현입니다. 실제 거터는 24px입니다. 전체 화면에 8+4 비율을 강제하지 않습니다. | Noto Sans KR Regular / 14px / 22px / #475569 |
| 1012:173 | Guide body > Gap > Section label > Gap | Gap | Noto Sans KR Bold / 24px / 36px / #152238 |
| 1012:174 | Guide body > Gap > Section label > 서로 다른 요소 사이의 거리입니다. 회색 강조 영역이 실제 간격입니다. | 서로 다른 요소 사이의 거리입니다. 회색 강조 영역이 실제 간격입니다. | Noto Sans KR Regular / 14px / 21px / #152238 |
| 1012:176 | Guide body > Gap > Guide content > Gap · 요소 사이 간격 | Gap · 요소 사이 간격 | Noto Sans KR Bold / 24px / 36px / #152238 |
| 1012:177 | Guide body > Gap > Guide content > 각 도식의 회색 강조 영역은 표기한 px 너비로 제작했습니다. 메뉴·선택지·버튼·패널의 실제 사용처를 기준으로 선택합니다. | 각 도식의 회색 강조 영역은 표기한 px 너비로 제작했습니다. 메뉴·선택지·버튼·패널의 실제 사용처를 기준으로 선택합니다. | Noto Sans KR Regular / 16px / 24px / #152238 |
| I1012:178;121:1521 | Guide body > Gap > Guide content > Guide / Gap row > gap/24 · 24px | gap/4 · 4px | Noto Sans KR Bold / 16px / 24px / #152238 || I1012:178;121:1525 | Guide body > Gap > Guide content > Guide / Gap row > 패널·카드·주요 그룹 사이 | 메뉴 아이콘–라벨 / 짧은 정보 사이 | Noto Sans KR Regular / 14px / 21px / #152238 |
| I1012:179;121:1521 | Guide body > Gap > Guide content > Guide / Gap row > gap/24 · 24px | gap/8 · 8px | Noto Sans KR Bold / 16px / 24px / #152238 |
| I1012:179;121:1525 | Guide body > Gap > Guide content > Guide / Gap row > 패널·카드·주요 그룹 사이 | 메뉴 항목 사이 / 제목–설명 | Noto Sans KR Regular / 14px / 21px / #152238 |
| I1012:180;121:1521 | Guide body > Gap > Guide content > Guide / Gap row > gap/24 · 24px | gap/12 · 12px | Noto Sans KR Bold / 16px / 24px / #152238 |
| I1012:180;121:1525 | Guide body > Gap > Guide content > Guide / Gap row > 패널·카드·주요 그룹 사이 | 선택지 사이 / 버튼 사이 | Noto Sans KR Regular / 14px / 21px / #152238 |
| I1012:181;121:1521 | Guide body > Gap > Guide content > Guide / Gap row > gap/24 · 24px | gap/16 · 16px | Noto Sans KR Bold / 16px / 24px / #152238 |
| I1012:181;121:1525 | Guide body > Gap > Guide content > Guide / Gap row > 패널·카드·주요 그룹 사이 | 관련 정보 그룹 사이 | Noto Sans KR Regular / 14px / 21px / #152238 |
| I1012:182;121:1521 | Guide body > Gap > Guide content > Guide / Gap row > gap/24 · 24px | gap/24 · 24px | Noto Sans KR Bold / 16px / 24px / #152238 |
| I1012:182;121:1525 | Guide body > Gap > Guide content > Guide / Gap row > 패널·카드·주요 그룹 사이 | 패널·카드 사이 / 주요 입력 그룹 사이 | Noto Sans KR Regular / 14px / 21px / #152238 |
| I1012:183;121:1521 | Guide body > Gap > Guide content > Guide / Gap row > gap/24 · 24px | gap/32 · 32px | Noto Sans KR Bold / 16px / 24px / #152238 |
| I1012:183;121:1525 | Guide body > Gap > Guide content > Guide / Gap row > 패널·카드·주요 그룹 사이 | 큰 콘텐츠 그룹 사이 | Noto Sans KR Regular / 14px / 21px / #152238 |
| I1012:184;121:1521 | Guide body > Gap > Guide content > Guide / Gap row > gap/24 · 24px | gap/48 · 48px | Noto Sans KR Bold / 16px / 24px / #152238 |
| I1012:184;121:1525 | Guide body > Gap > Guide content > Guide / Gap row > 패널·카드·주요 그룹 사이 | 독립된 주요 섹션 사이 | Noto Sans KR Regular / 14px / 21px / #152238 |
| 1012:187 | Guide body > Padding > Section label > Padding | Padding | Noto Sans KR Bold / 24px / 36px / #152238 |
| 1012:188 | Guide body > Padding > Section label > 컨테이너 경계와 콘텐츠 사이의 거리입니다. 회색 강조 테두리 영역이 내부 여백입니다. | 컨테이너 경계와 콘텐츠 사이의 거리입니다. 회색 강조 테두리 영역이 내부 여백입니다. | Noto Sans KR Regular / 14px / 21px / #152238 |
| 1012:190 | Guide body > Padding > Guide content > Padding · 내부 여백 | Padding · 내부 여백 | Noto Sans KR Bold / 24px / 36px / #152238 |
| 1012:191 | Guide body > Padding > Guide content > 도식은 상하좌우 동일 값입니다. 메뉴처럼 축별 값이 다른 경우 아래의 조합을 적용합니다. | 도식은 상하좌우 동일 값입니다. 메뉴처럼 축별 값이 다른 경우 아래의 조합을 적용합니다. | Noto Sans KR Regular / 16px / 24px / #152238 |
| I1012:192;121:1527 | Guide body > Padding > Guide content > Guide / Padding row > padding/24 · 24px | padding/8 · 8px | Noto Sans KR Bold / 16px / 24px / #152238 |
| I1012:192;121:1530 | Guide body > Padding > Guide content > Guide / Padding row > 카드·보조 패널 내부 | 메뉴 항목 위·아래 | Noto Sans KR Regular / 14px / 21px / #152238 |
| I1012:193;121:1527 | Guide body > Padding > Guide content > Guide / Padding row > padding/24 · 24px | padding/12 · 12px | Noto Sans KR Bold / 16px / 24px / #152238 |
| I1012:193;121:1530 | Guide body > Padding > Guide content > Guide / Padding row > 카드·보조 패널 내부 | 메뉴 레일 좌우 | Noto Sans KR Regular / 14px / 21px / #152238 |
| I1012:194;121:1527 | Guide body > Padding > Guide content > Guide / Padding row > padding/24 · 24px | padding/16 · 16px | Noto Sans KR Bold / 16px / 24px / #152238 |
| I1012:194;121:1530 | Guide body > Padding > Guide content > Guide / Padding row > 카드·보조 패널 내부 | 답변 기록 카드 내부 | Noto Sans KR Regular / 14px / 21px / #152238 |
| I1012:195;121:1527 | Guide body > Padding > Guide content > Guide / Padding row > padding/24 · 24px | padding/24 · 24px | Noto Sans KR Bold / 16px / 24px / #152238 |
| I1012:195;121:1530 | Guide body > Padding > Guide content > Guide / Padding row > 카드·보조 패널 내부 | 보조 패널 / 입력 카드 내부 | Noto Sans KR Regular / 14px / 21px / #152238 |
| I1012:196;121:1527 | Guide body > Padding > Guide content > Guide / Padding row > padding/24 · 24px | padding/32 · 32px | Noto Sans KR Bold / 16px / 24px / #152238 || I1012:196;121:1530 | Guide body > Padding > Guide content > Guide / Padding row > 카드·보조 패널 내부 | 주 작업 패널 내부 | Noto Sans KR Regular / 14px / 21px / #152238 |
| 1012:197 | Guide body > Padding > Guide content > 축별 조합 · 메뉴 레일 L/R 12, T/B 24 / 메뉴 항목 T/B 8 / 작업 공간 L/R 32, T 48, B 최소 32 | 축별 조합 · 메뉴 레일 L/R 12, T/B 24 / 메뉴 항목 T/B 8 / 작업 공간 L/R 32, T 48, B 최소 32 | Noto Sans KR Regular / 16px / 24px / #152238 |
| 1012:198 | Guide body > Padding > Guide content > 4px는 메뉴 아이콘–라벨의 갭입니다. 사용처가 없는 2·10·20·40·64·80px 값을 추가하지 않습니다. | 4px는 메뉴 아이콘–라벨의 갭입니다. 사용처가 없는 2·10·20·40·64·80px 값을 추가하지 않습니다. | Noto Sans KR Regular / 16px / 24px / #152238 |
| 1012:201 | Guide body > Grid Examples > Section label > Screen & Rules | Screen & Rules | Noto Sans KR Bold / 24px / 38px / #152238 |
| 1012:202 | Guide body > Grid Examples > Section label > 데스크톱 기준 화면에서 외곽 여백·패널 패딩·컬럼을 구분합니다. 치수선과 좌표를 함께 확인합니다. | 데스크톱 기준 화면에서 외곽 여백·패널 패딩·컬럼을 구분합니다. 치수선과 좌표를 함께 확인합니다. | Noto Sans KR Regular / 14px / 22px / #152238 |
| 1012:205 | Guide body > Grid Examples > Guide content > Desktop · dimensioned > Desktop · 전체 화면과 패널 내부를 나누어 읽기 | Desktop · 전체 화면과 패널 내부를 나누어 읽기 | Noto Sans KR Bold / 24px / auto / #152238 |
| 1012:207 | Guide body > Grid Examples > Guide content > Desktop · dimensioned > Overall dimensions > 전체 화면에서 그리드의 위치 | 전체 화면에서 그리드의 위치 | Noto Sans KR Regular / 18px / 27px / #152238 |
| 1012:211 | Guide body > Grid Examples > Guide content > Desktop · dimensioned > Overall dimensions > 전체 화면 1512px | 전체 화면 1512px | Noto Sans KR Regular / 16px / 24px / #0056FF |
| 1012:213 | Guide body > Grid Examples > Guide content > Desktop · dimensioned > Overall dimensions > 메뉴 96px | 메뉴 ⏎ 96px | Noto Sans KR Regular / 14px / 21px / #152238 |
| 1012:215 | Guide body > Grid Examples > Guide content > Desktop · dimensioned > Overall dimensions > 주 작업 패널 936px | 주 작업 패널 936px | Noto Sans KR Regular / 20px / 30px / #152238 |
| 1012:217 | Guide body > Grid Examples > Guide content > Desktop · dimensioned > Overall dimensions > 12컬럼 적용 영역 · 872px | 12컬럼 적용 영역 · 872px | Noto Sans KR Regular / 18px / 27px / #152238 |
| 1012:219 | Guide body > Grid Examples > Guide content > Desktop · dimensioned > Overall dimensions > 보조 패널 300px | 보조 패널 ⏎ 300px | Noto Sans KR Regular / 18px / 27px / #152238 |
| 1012:223 | Guide body > Grid Examples > Guide content > Desktop · dimensioned > Overall dimensions > 78px | 78px | Noto Sans KR Regular / 16px / 24px / #0056FF |
| 1012:227 | Guide body > Grid Examples > Guide content > Desktop · dimensioned > Overall dimensions > 24px | 24px | Noto Sans KR Regular / 16px / 24px / #0056FF |
| 1012:231 | Guide body > Grid Examples > Guide content > Desktop · dimensioned > Overall dimensions > 78px | 78px | Noto Sans KR Regular / 16px / 24px / #0056FF |
| 1012:232 | Guide body > Grid Examples > Guide content > Desktop · dimensioned > Overall dimensions > 작업 공간 바깥 여백 | 작업 공간 바깥 여백 | Noto Sans KR Regular / 14px / 21px / #152238 |
| 1012:233 | Guide body > Grid Examples > Guide content > Desktop · dimensioned > Overall dimensions > 패널 사이 간격 | 패널 사이 간격 | Noto Sans KR Regular / 14px / 21px / #152238 |
| 1012:234 | Guide body > Grid Examples > Guide content > Desktop · dimensioned > Overall dimensions > 오른쪽 바깥 여백 | 오른쪽 바깥 여백 | Noto Sans KR Regular / 14px / 21px / #152238 |
| 1012:236 | Guide body > Grid Examples > Guide content > Desktop · dimensioned > Desktop grid dimensions > 주 작업 패널 확대 · 패딩과 컬럼 | 주 작업 패널 확대 · 패딩과 컬럼 | Noto Sans KR Regular / 18px / 27px / #152238 |
| 1012:253 | Guide body > Grid Examples > Guide content > Desktop · dimensioned > Desktop grid dimensions > 패널 936px | 패널 936px | Noto Sans KR Regular / 16px / 24px / #0056FF |
| 1012:257 | Guide body > Grid Examples > Guide content > Desktop · dimensioned > Desktop grid dimensions > Padding 32 | Padding 32 | Noto Sans KR Regular / 16px / 24px / #0056FF |
| 1012:261 | Guide body > Grid Examples > Guide content > Desktop · dimensioned > Desktop grid dimensions > Column 50.67 | Column 50.67 | Noto Sans KR Regular / 16px / 24px / #0056FF || 1012:265 | Guide body > Grid Examples > Guide content > Desktop · dimensioned > Desktop grid dimensions > Gutter 24 | Gutter 24 | Noto Sans KR Regular / 16px / 24px / #0056FF |
| 1012:269 | Guide body > Grid Examples > Guide content > Desktop · dimensioned > Desktop grid dimensions > Padding 32 | Padding 32 | Noto Sans KR Regular / 16px / 24px / #0056FF |
| 1012:273 | Guide body > Grid Examples > Guide content > Desktop · dimensioned > Desktop grid dimensions > 그리드 너비 872px · 12 Columns · Stretch | 그리드 너비 872px · 12 Columns · Stretch | Noto Sans KR Regular / 16px / 24px / #0056FF |
| 1012:274 | Guide body > Grid Examples > Guide content > Desktop · dimensioned > Desktop grid dimensions > 32 + 872 + 32 = 936px / 12 × 50.67 + 11 × 24 ≈ 872px | 32 + 872 + 32 = 936px     /     12 × 50.67 + 11 × 24 ≈ 872px | Noto Sans KR Regular / 16px / 24px / #152238 |
| 1012:276 | Guide body > Grid Examples > Guide content > 05 / Visual spans > 카드 배치 · 872px 내부 영역 | 카드 배치 · 872px 내부 영역 | Noto Sans KR Bold / 24px / 36px / #152238 |
| 1012:279 | Guide body > Grid Examples > Guide content > 05 / Visual spans > Card span > Card 872 > 872px | 872px | Noto Sans KR Bold / 18px / 27px / #152238 |
| 1012:282 | Guide body > Grid Examples > Guide content > 05 / Visual spans > Card span > Card 424 > 424px | 424px | Noto Sans KR Bold / 18px / 27px / #152238 |
| 1012:284 | Guide body > Grid Examples > Guide content > 05 / Visual spans > Card span > Card 424 > 424px | 424px | Noto Sans KR Bold / 18px / 27px / #152238 |
| 1012:287 | Guide body > Grid Examples > Guide content > 05 / Visual spans > Card span > Card 274.6667 > 274.67px | 274.67px | Noto Sans KR Bold / 18px / 27px / #152238 |
| 1012:289 | Guide body > Grid Examples > Guide content > 05 / Visual spans > Card span > Card 274.6667 > 274.67px | 274.67px | Noto Sans KR Bold / 18px / 27px / #152238 |
| 1012:291 | Guide body > Grid Examples > Guide content > 05 / Visual spans > Card span > Card 274.6667 > 274.67px | 274.67px | Noto Sans KR Bold / 18px / 27px / #152238 |
| 1012:294 | Guide body > Grid Examples > Guide content > 05 / Visual spans > Card span > Card 200 > 200px | 200px | Noto Sans KR Bold / 18px / 27px / #152238 |
| 1012:296 | Guide body > Grid Examples > Guide content > 05 / Visual spans > Card span > Card 200 > 200px | 200px | Noto Sans KR Bold / 18px / 27px / #152238 |
| 1012:298 | Guide body > Grid Examples > Guide content > 05 / Visual spans > Card span > Card 200 > 200px | 200px | Noto Sans KR Bold / 18px / 27px / #152238 |
| 1012:300 | Guide body > Grid Examples > Guide content > 05 / Visual spans > Card span > Card 200 > 200px | 200px | Noto Sans KR Bold / 18px / 27px / #152238 |
| 1012:301 | Guide body > Grid Examples > Guide content > 05 / Visual spans > 카드 사이 간격은 모두 24px입니다. 긴 설명은 2열, 짧은 작업·지표는 3~4열을 사용합니다. | 카드 사이 간격은 모두 24px입니다. 긴 설명은 2열, 짧은 작업·지표는 3~4열을 사용합니다. | Noto Sans KR Regular / 16px / 24px / #152238 |
| 1012:303 | Guide body > Grid Examples > Guide content > 06 / Visual panel states > 보조 패널 열림·닫힘 | 보조 패널 열림·닫힘 | Noto Sans KR Bold / 24px / 36px / #152238 |
| 1012:304 | Guide body > Grid Examples > Guide content > 06 / Visual panel states > 오른쪽 패널 있음 · X 174 / 작업 936 / 간격 24 / 보조 300 | 오른쪽 패널 있음 · X 174 / 작업 936 / 간격 24 / 보조 300 | Noto Sans KR Bold / 18px / 27px / #152238 |
| 1012:307 | Guide body > Grid Examples > Guide content > 06 / Visual panel states > State > Panel > 936px | 936px | Noto Sans KR Bold / 20px / 30px / #152238 |
| 1012:309 | Guide body > Grid Examples > Guide content > 06 / Visual panel states > State > Panel > 300px | 300px | Noto Sans KR Bold / 20px / 30px / #152238 |
| 1012:310 | Guide body > Grid Examples > Guide content > 06 / Visual panel states > 오른쪽 패널 없음 · X 336 / 작업 936 / 좌우 여백 240 | 오른쪽 패널 없음 · X 336 / 작업 936 / 좌우 여백 240 | Noto Sans KR Bold / 18px / 27px / #152238 |
| 1012:313 | Guide body > Grid Examples > Guide content > 06 / Visual panel states > State > Panel > 936px | 936px | Noto Sans KR Bold / 20px / 30px / #152238 || 1012:314 | Guide body > Grid Examples > Guide content > 06 / Visual panel states > 1512px 기준 · 오른쪽 패널 있음: 작업 X174·본문 X206 / 없음: 작업 X336·본문 X368. 작업 창 폭 936px은 유지하고 위치와 바깥 여백은 상태별로 구분합니다. | 1512px 기준 · 오른쪽 패널 있음: 작업 X174·본문 X206 / 없음: 작업 X336·본문 X368. 작업 창 폭 936px은 유지하고 위치와 바깥 여백은 상태별로 구분합니다. | Noto Sans KR Regular / 16px / 24px / #152238 |
| 1012:315 | Guide body > Grid Examples > Guide content > 참고: 스타일가이드_레이아웃의 Gap·Padding 구분과 Grid and indention의 간격·기기별 도식 구성. 수치는 AX STUDIO LF 기반 기준으로 재정의했습니다. | 참고: 스타일가이드_레이아웃의 Gap·Padding 구분과 Grid and indention의 간격·기기별 도식 구성. 수치는 AX STUDIO LF 기반 기준으로 재정의했습니다. | Noto Sans KR Regular / 14px / 22px / #152238 |
| 1012:318 | Guide body > Reading > Section label > Reading | Reading | Noto Sans KR Bold / 24px / 38px / #152238 |
| 1012:319 | Guide body > Reading > Section label > 패널 너비와 실제 읽는 본문 너비를 분리합니다. | 패널 너비와 실제 읽는 본문 너비를 분리합니다. | Noto Sans KR Regular / 14px / 22px / #475569 |
| I1012:322;106:854 | Guide body > Reading > Guide content > Reading rules > LF Layout / Spec row > 항목 | 긴 AI 본문 | Noto Sans KR Bold / 16px / 26px / #152238 |
| I1012:322;106:855 | Guide body > Reading > Guide content > Reading rules > LF Layout / Spec row > 값 | 최대 720px / 좁은 화면에서는 가용 너비에 맞춰 축소 | Noto Sans KR Regular / 16px / 26px / #475569 |
| I1012:323;106:854 | Guide body > Reading > Guide content > Reading rules > LF Layout / Spec row > 항목 | 질문·입력 영역 | Noto Sans KR Bold / 16px / 26px / #152238 |
| I1012:323;106:855 | Guide body > Reading > Guide content > Reading rules > LF Layout / Spec row > 값 | 폼·선택지는 내부 가용 폭 최대872px / 긴 AI 본문만 최대720px | Noto Sans KR Regular / 16px / 26px / #475569 |
| I1012:324;106:854 | Guide body > Reading > Guide content > Reading rules > LF Layout / Spec row > 항목 | 정렬 | Noto Sans KR Bold / 16px / 26px / #152238 |
| I1012:324;106:855 | Guide body > Reading > Guide content > Reading rules > LF Layout / Spec row > 값 | 코칭·결과물은 패널 내부 왼쪽 시작선을 공유 | Noto Sans KR Regular / 16px / 26px / #475569 |
| I1012:325;106:854 | Guide body > Reading > Guide content > Reading rules > LF Layout / Spec row > 항목 | 본문 흐름 | Noto Sans KR Bold / 16px / 26px / #152238 |
| I1012:325;106:855 | Guide body > Reading > Guide content > Reading rules > LF Layout / Spec row > 값 | 16/26px · 문단 간격 16px · 긴 본문 말줄임 금지 | Noto Sans KR Regular / 16px / 26px / #475569 |
| I1012:326;106:854 | Guide body > Reading > Guide content > Reading rules > LF Layout / Spec row > 항목 | 패널 닫힘 | Noto Sans KR Bold / 16px / 26px / #152238 |
| I1012:326;106:855 | Guide body > Reading > Guide content > Reading rules > LF Layout / Spec row > 값 | 작업 창936px 상한 유지 / 메뉴 이후 공간에서 가운데 정렬 / 1512 기준 X336 | Noto Sans KR Regular / 16px / 26px / #475569 |
| I1012:327;106:854 | Guide body > Reading > Guide content > Reading rules > LF Layout / Spec row > 항목 | 스크롤 | Noto Sans KR Bold / 16px / 26px / #152238 |
| I1012:327;106:855 | Guide body > Reading > Guide content > Reading rules > LF Layout / Spec row > 값 | 내용 높이 자동 확장 · 화면 하단의 버튼이나 고정 영역에 가리지 않음 | Noto Sans KR Regular / 16px / 26px / #475569 |
| 1012:330 | Guide body > Desktop Resize > Section label > Desktop Resize | Desktop Resize | Noto Sans KR Bold / 24px / 36px / #152238 |
| 1012:331 | Guide body > Desktop Resize > Section label > 데스크톱 창 너비에 따라 작업 패널을 조정합니다. 모바일 규격은 이번 범위에 포함하지 않습니다. | 데스크톱 창 너비에 따라 작업 패널을 조정합니다. 모바일 규격은 이번 범위에 포함하지 않습니다. | Noto Sans KR Regular / 14px / 21px / #152238 |
| 1012:334 | Guide body > Desktop Resize > Guide content > Desktop widths > 보조 패널 열림 · 고정 영역과 유동 영역 | 보조 패널 열림 · 고정 영역과 유동 영역 | Noto Sans KR Bold / 24px / 36px / #152238 |
| 1012:336 | Guide body > Desktop Resize > Guide content > Desktop widths > Specification > 1512px 기준 | 1512px 기준 | Noto Sans KR Bold / 16px / 24px / #152238 |
| 1012:337 | Guide body > Desktop Resize > Guide content > Desktop widths > Specification > 메뉴 96 + 좌우 여백 156 + 작업 936 + 간격 24 + 보조 300 | 메뉴 96 + 좌우 여백 156 + 작업 936 + 간격 24 + 보조 300 | Noto Sans KR Regular / 16px / 24px / #152238 |
| 1012:339 | Guide body > Desktop Resize > Guide content > Desktop widths > Specification > 1440px 창 | 1440px 창 | Noto Sans KR Bold / 16px / 24px / #152238 || 1012:340 | Guide body > Desktop Resize > Guide content > Desktop widths > Specification > 메뉴 96 + 좌우 여백 84 + 작업 936 + 간격 24 + 보조 300 | 메뉴 96 + 좌우 여백 84 + 작업 936 + 간격 24 + 보조 300 | Noto Sans KR Regular / 16px / 24px / #152238 |
| 1012:342 | Guide body > Desktop Resize > Guide content > Desktop widths > Specification > 1280px 창 | 1280px 창 | Noto Sans KR Bold / 16px / 24px / #152238 |
| 1012:343 | Guide body > Desktop Resize > Guide content > Desktop widths > Specification > 메뉴 96 + 좌우 여백 64 + 작업 796 + 간격 24 + 보조 300 | 메뉴 96 + 좌우 여백 64 + 작업 796 + 간격 24 + 보조 300 | Noto Sans KR Regular / 16px / 24px / #152238 |
| 1012:345 | Guide body > Desktop Resize > Guide content > Desktop widths > Specification > 1280px 미만 | 1280px 미만 | Noto Sans KR Bold / 16px / 24px / #152238 |
| 1012:346 | Guide body > Desktop Resize > Guide content > Desktop widths > Specification > 보조 패널을 접고 필요할 때 별도 패널로 표시 | 보조 패널을 접고 필요할 때 별도 패널로 표시 | Noto Sans KR Regular / 16px / 24px / #152238 |
| 1012:348 | Guide body > Desktop Resize > Guide content > Desktop widths > Specification > 계산식 | 계산식 | Noto Sans KR Bold / 16px / 24px / #152238 |
| 1012:349 | Guide body > Desktop Resize > Guide content > Desktop widths > Specification > 주 작업 너비 = min(936px, 창 너비 − 484px) · 바깥 여백 최소 32px | 주 작업 너비 = min(936px, 창 너비 − 484px) · 바깥 여백 최소 32px | Noto Sans KR Regular / 16px / 24px / #152238 |
| 1012:351 | Guide body > Desktop Resize > Guide content > Panel closed > 보조 패널 닫힘 · 작업 공간 확장 | 보조 패널 닫힘 · 작업 공간 확장 | Noto Sans KR Bold / 24px / 36px / #152238 |
| 1012:353 | Guide body > Desktop Resize > Guide content > Panel closed > Specification > 1512px 기준 | 1512px 기준 | Noto Sans KR Bold / 16px / 24px / #152238 |
| 1012:354 | Guide body > Desktop Resize > Guide content > Panel closed > Specification > 작업 936 / 내부 872 / 바깥 여백 240씩 / 작업 X336 | 작업 936 / 내부 872 / 바깥 여백 240씩 / 작업 X336 | Noto Sans KR Regular / 16px / 24px / #152238 |
| 1012:356 | Guide body > Desktop Resize > Guide content > Panel closed > Specification > 1440px 창 | 1440px 창 | Noto Sans KR Bold / 16px / 24px / #152238 |
| 1012:357 | Guide body > Desktop Resize > Guide content > Panel closed > Specification > 작업 936 / 내부 872 / 바깥 여백 204씩 / 작업 X300 | 작업 936 / 내부 872 / 바깥 여백 204씩 / 작업 X300 | Noto Sans KR Regular / 16px / 24px / #152238 |
| 1012:359 | Guide body > Desktop Resize > Guide content > Panel closed > Specification > 1280px 창 | 1280px 창 | Noto Sans KR Bold / 16px / 24px / #152238 |
| 1012:360 | Guide body > Desktop Resize > Guide content > Panel closed > Specification > 작업 936 / 내부 872 / 바깥 여백 124씩 / 작업 X220 | 작업 936 / 내부 872 / 바깥 여백 124씩 / 작업 X220 | Noto Sans KR Regular / 16px / 24px / #152238 |
| 1012:362 | Guide body > Desktop Resize > Guide content > Panel closed > Specification > 계산식 | 계산식 | Noto Sans KR Bold / 16px / 24px / #152238 |
| 1012:363 | Guide body > Desktop Resize > Guide content > Panel closed > Specification > 주 작업 너비 = min(936px, 창 너비 − 160px) · 남는 공간 가운데 정렬 | 주 작업 너비 = min(936px, 창 너비 − 160px) · 남는 공간 가운데 정렬 | Noto Sans KR Regular / 16px / 24px / #152238 |
| 1012:365 | Guide body > Desktop Resize > Guide content > Panel closed > Specification > 읽기 영역 | 읽기 영역 | Noto Sans KR Bold / 16px / 24px / #152238 |
| 1012:366 | Guide body > Desktop Resize > Guide content > Panel closed > Specification > 패널이 넓어져도 긴 본문 최대 720px은 유지 | 패널이 넓어져도 긴 본문 최대 720px은 유지 | Noto Sans KR Regular / 16px / 24px / #152238 |
| 1012:367 | Guide body > Desktop Resize > Guide content > 위 값은 데스크톱 설계 기준입니다. 창 축소·텍스트 확대 시 내용이 잘리면 패널을 접고 세로 흐름으로 조정합니다. | 위 값은 데스크톱 설계 기준입니다. 창 축소·텍스트 확대 시 내용이 잘리면 패널을 접고 세로 흐름으로 조정합니다. | Noto Sans KR Regular / 16px / 24px / #152238 |
| 1012:370 | Guide body > Figma Setup > Section label > Figma Setup | Figma Setup | Noto Sans KR Bold / 24px / 38px / #152238 |
| 1012:371 | Guide body > Figma Setup > Section label > 메뉴는 고정 너비, 작업 공간은 Fill로 두고 작업 패널은 최대936px으로 제한합니다. | 메뉴는 고정 너비, 작업 공간은 Fill로 두고 작업 패널은 최대936px으로 제한합니다. | Noto Sans KR Regular / 14px / 22px / #475569 |
| I1012:374;106:854 | Guide body > Figma Setup > Guide content > Auto layout > LF Layout / Spec row > 항목 | Desktop frame | Noto Sans KR Bold / 16px / 26px / #152238 || I1012:374;106:855 | Guide body > Figma Setup > Guide content > Auto layout > LF Layout / Spec row > 값 | 1512 × 982 / Horizontal / Gap 0 / Canvas | Noto Sans KR Regular / 16px / 26px / #475569 |
| I1012:375;106:854 | Guide body > Figma Setup > Guide content > Auto layout > LF Layout / Spec row > 항목 | Global navigation | Noto Sans KR Bold / 16px / 26px / #152238 |
| I1012:375;106:855 | Guide body > Figma Setup > Guide content > Auto layout > LF Layout / Spec row > 값 | Fixed width 96 / Fill height | Noto Sans KR Regular / 16px / 26px / #475569 |
| I1012:376;106:854 | Guide body > Figma Setup > Guide content > Auto layout > LF Layout / Spec row > 항목 | Workspace | Noto Sans KR Bold / 16px / 26px / #152238 |
| I1012:376;106:855 | Guide body > Figma Setup > Guide content > Auto layout > LF Layout / Spec row > 값 | Fill width / 오른쪽 있음: 1512 기준 L·R78 / 없음: L·R240 / 최소32 / T48 B32 | Noto Sans KR Regular / 16px / 26px / #475569 |
| I1012:377;106:854 | Guide body > Figma Setup > Guide content > Auto layout > LF Layout / Spec row > 항목 | Panel row | Noto Sans KR Bold / 16px / 26px / #152238 |
| I1012:377;106:855 | Guide body > Figma Setup > Guide content > Auto layout > LF Layout / Spec row > 값 | Horizontal / Gap 24 / 상단 정렬 | Noto Sans KR Regular / 16px / 26px / #475569 |
| I1012:378;106:854 | Guide body > Figma Setup > Guide content > Auto layout > LF Layout / Spec row > 항목 | Main work panel | Noto Sans KR Bold / 16px / 26px / #152238 |
| I1012:378;106:855 | Guide body > Figma Setup > Guide content > Auto layout > LF Layout / Spec row > 값 | 가용 폭 안에서 최대936 / Padding32 / 내용에 따라 높이 확장 | Noto Sans KR Regular / 16px / 26px / #475569 |
| I1012:379;106:854 | Guide body > Figma Setup > Guide content > Auto layout > LF Layout / Spec row > 항목 | Context panel | Noto Sans KR Bold / 16px / 26px / #152238 |
| I1012:379;106:855 | Guide body > Figma Setup > Guide content > Auto layout > LF Layout / Spec row > 값 | Fixed width 300 / Padding 24 / 열림·닫힘 상태 분리 | Noto Sans KR Regular / 16px / 26px / #475569 |
| I1012:380;106:854 | Guide body > Figma Setup > Guide content > Auto layout > LF Layout / Spec row > 항목 | Main inner grid | Noto Sans KR Bold / 16px / 26px / #152238 |
| I1012:380;106:855 | Guide body > Figma Setup > Guide content > Auto layout > LF Layout / Spec row > 값 | 12 Columns / Stretch / Gutter 24 / Margin 0 | Noto Sans KR Regular / 16px / 26px / #475569 |
| I1012:381;106:854 | Guide body > Figma Setup > Guide content > Auto layout > LF Layout / Spec row > 항목 | Start container | Noto Sans KR Bold / 16px / 26px / #152238 |
| I1012:381;106:855 | Guide body > Figma Setup > Guide content > Auto layout > LF Layout / Spec row > 값 | 최대936 / 메뉴 제외 영역 기준 가운데 정렬 / P03 원본 크기 유지 | Noto Sans KR Regular / 16px / 26px / #475569 |
| 1012:382 | Guide body > Figma Setup > Guide content > 고정 높이의 화면 프레임 안에서는 스크롤 영역을 별도로 설정합니다. Grid는 정렬 기준이며 Auto Layout은 실제 크기와 간격의 동작을 담당합니다. | 고정 높이의 화면 프레임 안에서는 스크롤 영역을 별도로 설정합니다. Grid는 정렬 기준이며 Auto Layout은 실제 크기와 간격의 동작을 담당합니다. | Noto Sans KR Regular / 16px / 26px / #475569 |
| 1012:385 | Guide body > Validation > Section label > Check | Check | Noto Sans KR Bold / 24px / 38px / #152238 |
| 1012:386 | Guide body > Validation > Section label > 기존안과 LF를 보존하고, 적용 화면을 통해 새 기준을 검증합니다. | 기존안과 LF를 보존하고, 적용 화면을 통해 새 기준을 검증합니다. | Noto Sans KR Regular / 14px / 22px / #475569 |
| 1012:389 | Guide body > Validation > Guide content > Changes and checks > 치수 점검 · 작업 창 상한936 / 내부872 / 메뉴96 / 보조300 / 오른쪽 패널 있음·없음 여백을 별도 확인 | 치수 점검 · 작업 창 상한936 / 내부872 / 메뉴96 / 보조300 / 오른쪽 패널 있음·없음 여백을 별도 확인 | Noto Sans KR Bold / 18px / 29px / #152238 |
| 1012:390 | Guide body > Validation > Guide content > Changes and checks > 일관성 점검 · 갭·패딩 사용처 일치 / 텍스트 줄바꿈 / 콘텐츠 증가 시 패널 확장 | 일관성 점검 · 갭·패딩 사용처 일치 / 텍스트 줄바꿈 / 콘텐츠 증가 시 패널 확장 | Noto Sans KR Regular / 16px / 26px / #475569 |
| 1012:391 | Guide body > Validation > Guide content > Changes and checks > 검증 대상 · 시작 화면 / 코칭 / 긴 결과물 / 데스크톱 1512·1440·1280px / 200% 텍스트 확대 / 패널 접기 / 키보드 접근 시 가림 여부 | 검증 대상 · 시작 화면 / 코칭 / 긴 결과물 / 데스크톱 1512·1440·1280px / 200% 텍스트 확대 / 패널 접기 / 키보드 접근 시 가림 여부 | Noto Sans KR Regular / 16px / 26px / #475569 || 1012:392 | Guide body > Validation > Guide content > Changes and checks > A v0.2 · LF 기반 기준안 — 실사용 및 접근성 검증 완료를 의미하지 않습니다. | A v0.2 · LF 기반 기준안 — 실사용 및 접근성 검증 완료를 의미하지 않습니다. | Noto Sans KR Bold / 14px / 22px / #0056FF |

#### 원본 구성 요소

| 원본 ID | 컴포넌트/인스턴스 | 규격 px | 원본 |
|---|---|---|---|
| 1012:133 | Guide body > App Shell > Guide content > Shell diagram > Scaled shell > LF Layout / Diagram block | 75.68×260 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1012-120) |
| 1012:136 | Guide body > App Shell > Guide content > Shell diagram > Scaled shell > Work area diagram > Panels > LF Layout / Diagram block | 737.9×260 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1012-120) |
| 1012:137 | Guide body > App Shell > Guide content > Shell diagram > Scaled shell > Work area diagram > Panels > LF Layout / Diagram block | 236.51×260 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1012-120) |
| 1062:266 | Guide body > App Shell > Guide content > Shell diagram / 오른쪽 패널 없음 > Scaled shell > LF Layout / Diagram block | 75.68×260 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1012-120) |
| 1062:269 | Guide body > App Shell > Guide content > Shell diagram / 오른쪽 패널 없음 > Scaled shell > Work area diagram > Panels > LF Layout / Diagram block | 737.9×260 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1012-120) |
| 1012:141 | Guide body > App Shell > Guide content > Reference coordinates > LF Layout / Spec row | 1192×50 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1012-120) |
| 1012:142 | Guide body > App Shell > Guide content > Reference coordinates > LF Layout / Spec row | 1192×50 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1012-120) |
| 1012:143 | Guide body > App Shell > Guide content > Reference coordinates > LF Layout / Spec row | 1192×50 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1012-120) |
| 1012:144 | Guide body > App Shell > Guide content > Reference coordinates > LF Layout / Spec row | 1192×50 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1012-120) |
| 1062:273 | Guide body > App Shell > Guide content > Reference coordinates > 닫힘 상태 · 위치와 여백 | 1192×50 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1012-120) |
| 1012:153 | Guide body > Content Grid > Guide content > Inner grid > 12 columns > LF Layout / Diagram block | 84.67×112 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1012-120) |
| 1012:154 | Guide body > Content Grid > Guide content > Inner grid > 12 columns > LF Layout / Diagram block | 84.67×112 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1012-120) |
| 1012:155 | Guide body > Content Grid > Guide content > Inner grid > 12 columns > LF Layout / Diagram block | 84.67×112 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1012-120) |
| 1012:156 | Guide body > Content Grid > Guide content > Inner grid > 12 columns > LF Layout / Diagram block | 84.67×112 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1012-120) |
| 1012:157 | Guide body > Content Grid > Guide content > Inner grid > 12 columns > LF Layout / Diagram block | 84.67×112 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1012-120) |
| 1012:158 | Guide body > Content Grid > Guide content > Inner grid > 12 columns > LF Layout / Diagram block | 84.67×112 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1012-120) |
| 1012:159 | Guide body > Content Grid > Guide content > Inner grid > 12 columns > LF Layout / Diagram block | 84.67×112 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1012-120) |
| 1012:160 | Guide body > Content Grid > Guide content > Inner grid > 12 columns > LF Layout / Diagram block | 84.67×112 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1012-120) || 1012:161 | Guide body > Content Grid > Guide content > Inner grid > 12 columns > LF Layout / Diagram block | 84.67×112 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1012-120) |
| 1012:162 | Guide body > Content Grid > Guide content > Inner grid > 12 columns > LF Layout / Diagram block | 84.67×112 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1012-120) |
| 1012:163 | Guide body > Content Grid > Guide content > Inner grid > 12 columns > LF Layout / Diagram block | 84.67×112 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1012-120) |
| 1012:164 | Guide body > Content Grid > Guide content > Inner grid > 12 columns > LF Layout / Diagram block | 84.67×112 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1012-120) |
| 1012:165 | Guide body > Content Grid > Guide content > Inner grid > LF Layout / Spec row | 1192×50 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1012-120) |
| 1012:166 | Guide body > Content Grid > Guide content > Inner grid > LF Layout / Spec row | 1192×50 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1012-120) |
| 1012:167 | Guide body > Content Grid > Guide content > Inner grid > LF Layout / Spec row | 1192×50 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1012-120) |
| 1012:168 | Guide body > Content Grid > Guide content > Inner grid > LF Layout / Spec row | 1192×50 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1012-120) |
| 1012:169 | Guide body > Content Grid > Guide content > Inner grid > LF Layout / Spec row | 1192×50 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1012-120) |
| 1012:178 | Guide body > Gap > Guide content > Guide / Gap row | 1192×100 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1012-120) |
| 1012:179 | Guide body > Gap > Guide content > Guide / Gap row | 1192×100 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1012-120) |
| 1012:180 | Guide body > Gap > Guide content > Guide / Gap row | 1192×100 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1012-120) |
| 1012:181 | Guide body > Gap > Guide content > Guide / Gap row | 1192×100 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1012-120) |
| 1012:182 | Guide body > Gap > Guide content > Guide / Gap row | 1192×100 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1012-120) |
| 1012:183 | Guide body > Gap > Guide content > Guide / Gap row | 1192×100 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1012-120) |
| 1012:184 | Guide body > Gap > Guide content > Guide / Gap row | 1192×100 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1012-120) |
| 1012:192 | Guide body > Padding > Guide content > Guide / Padding row | 1192×100 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1012-120) |
| 1012:193 | Guide body > Padding > Guide content > Guide / Padding row | 1192×100 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1012-120) |
| 1012:194 | Guide body > Padding > Guide content > Guide / Padding row | 1192×100 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1012-120) |
| 1012:195 | Guide body > Padding > Guide content > Guide / Padding row | 1192×100 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1012-120) |
| 1012:196 | Guide body > Padding > Guide content > Guide / Padding row | 1192×100 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1012-120) |
| 1012:322 | Guide body > Reading > Guide content > Reading rules > LF Layout / Spec row | 1192×50 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1012-120) |
| 1012:323 | Guide body > Reading > Guide content > Reading rules > LF Layout / Spec row | 1192×50 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1012-120) |
| 1012:324 | Guide body > Reading > Guide content > Reading rules > LF Layout / Spec row | 1192×50 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1012-120) || 1012:325 | Guide body > Reading > Guide content > Reading rules > LF Layout / Spec row | 1192×50 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1012-120) |
| 1012:326 | Guide body > Reading > Guide content > Reading rules > LF Layout / Spec row | 1192×50 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1012-120) |
| 1012:327 | Guide body > Reading > Guide content > Reading rules > LF Layout / Spec row | 1192×50 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1012-120) |
| 1012:374 | Guide body > Figma Setup > Guide content > Auto layout > LF Layout / Spec row | 1192×50 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1012-120) |
| 1012:375 | Guide body > Figma Setup > Guide content > Auto layout > LF Layout / Spec row | 1192×50 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1012-120) |
| 1012:376 | Guide body > Figma Setup > Guide content > Auto layout > LF Layout / Spec row | 1192×50 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1012-120) |
| 1012:377 | Guide body > Figma Setup > Guide content > Auto layout > LF Layout / Spec row | 1192×50 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1012-120) |
| 1012:378 | Guide body > Figma Setup > Guide content > Auto layout > LF Layout / Spec row | 1192×50 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1012-120) |
| 1012:379 | Guide body > Figma Setup > Guide content > Auto layout > LF Layout / Spec row | 1192×50 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1012-120) |
| 1012:380 | Guide body > Figma Setup > Guide content > Auto layout > LF Layout / Spec row | 1192×50 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1012-120) |
| 1012:381 | Guide body > Figma Setup > Guide content > Auto layout > LF Layout / Spec row | 1192×50 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1012-120) |

### 과정 ㅠ · 원본 항목

[원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1012-12895) · 1640×3778px · 표시 텍스트 61개

| 원본 ID | 영역·레이어 | 실제 표시 내용 | 실제 글자 규격 |
|---|---|---|---|
| 1061:149 | Header > 작업 패널 · 위치와 여백 보완 | 작업 패널 · 위치와 여백 보완 | Noto Sans KR Bold / 44px / 70px / #FFFFFF |
| 1061:150 | Header > P03 원본의 가운데 작업 창 크기를 기준으로 합니다. 작업 패널은 약 936px을 상한으로 유지하고, 넓어진 화면을 채우기 위해 가로로 늘리지 않습니다. | P03 원본의 가운데 작업 창 크기를 기준으로 합니다. 작업 패널은 약 936px을 상한으로 유지하고, 넓어진 화면을 채우기 위해 가로로 늘리지 않습니다. | Noto Sans KR Regular / 17px / 27px / #FFFFFF |
| 1012:395 | 크기별 실제 구조 예시 > 실제 크기 · Auto Layout 적용 예시 | 실제 크기 · Auto Layout 적용 예시 | Noto Sans KR Bold / 28px / 45px / #152238 |
| 1012:396 | 크기별 실제 구조 예시 > 확대·축소 도식이 아닌 원본 너비입니다. 메뉴·패널의 실제 크기와 720 상한을 비교하세요. 이 예시는 레이아웃 구조이며 저장·패널 전환을 실행하는 프로토타입은 아닙니다. | 확대·축소 도식이 아닌 원본 너비입니다. 메뉴·패널의 실제 크기와 720 상한을 비교하세요. 이 예시는 레이아웃 구조이며 저장·패널 전환을 실행하는 프로토타입은 아닙니다. | Noto Sans KR Regular / 18px / 29px / #475569 |
| 1012:397 | 크기별 실제 구조 예시 > 1512 · 오른쪽 패널 있음 / 작업936 / 내부872 / 읽기·입력720 | 1512 · 오른쪽 패널 있음 / 작업936 / 내부872 / 읽기·입력720 | Noto Sans KR Bold / 18px / 29px / #0056FF |
| 1012:400 | 크기별 실제 구조 예시 > Example / 1512 / Inline open > Global navigation · fixed 96 > 메뉴 96 | 메뉴 ⏎ 96 | Noto Sans KR Bold / 16px / 26px / #0056FF |
| 1012:404 | 크기별 실제 구조 예시 > Example / 1512 / Inline open > Workspace · Fill width > Panel row · gap 24 > Main panel · Fill width > 주 패널 936 / 내부 872 | 주 패널 936 / 내부 872 | Noto Sans KR Bold / 16px / 26px / #0056FF |
| 1012:407 | 크기별 실제 구조 예시 > Example / 1512 / Inline open > Workspace · Fill width > Panel row · gap 24 > Main panel · Fill width > Inner grid · 12 columns / gutter 24 / margin 0 > Reading group · max 720 > 질문·선택지·입력 · 최대 720 | 질문·선택지·입력 · 최대 720 | Noto Sans KR Bold / 18px / 29px / #152238 |
| 1012:408 | 크기별 실제 구조 예시 > Example / 1512 / Inline open > Workspace · Fill width > Panel row · gap 24 > Main panel · Fill width > Inner grid · 12 columns / gutter 24 / margin 0 > Reading group · max 720 > 작품을 통해 어떤 인상을 전하고 싶나요? | 작품을 통해 어떤 인상을 전하고 싶나요? | Noto Sans KR Bold / 20px / 32px / #152238 || I1012:409;106:857 | 크기별 실제 구조 예시 > Example / 1512 / Inline open > Workspace · Fill width > Panel row · gap 24 > Main panel · Fill width > Inner grid · 12 columns / gutter 24 / margin 0 > Reading group · max 720 > LF Layout / Diagram block > Block | 선택지 · 현재 가용 너비 | Noto Sans KR Bold / 16px / 26px / #0056FF |
| 1012:410 | 크기별 실제 구조 예시 > Example / 1512 / Inline open > Workspace · Fill width > Panel row · gap 24 > Main panel · Fill width > Inner grid · 12 columns / gutter 24 / margin 0 > Reading group · max 720 > 긴 본문은 말줄임 없이 줄바꿈합니다. 답변이 늘어나면 영역의 높이도 함께 늘어납니다. | 긴 본문은 말줄임 없이 줄바꿈합니다. 답변이 늘어나면 영역의 높이도 함께 늘어납니다. | Noto Sans KR Regular / 16px / 26px / #475569 |
| 1012:412 | 크기별 실제 구조 예시 > Example / 1512 / Inline open > Workspace · Fill width > Panel row · gap 24 > Context panel · fixed 300 > 보조 패널 300 | 보조 패널 300 | Noto Sans KR Bold / 20px / 32px / #152238 |
| 1012:413 | 크기별 실제 구조 예시 > Example / 1512 / Inline open > Workspace · Fill width > Panel row · gap 24 > Context panel · fixed 300 > 진행·답변 기록 내용에 따라 높이 확장 | 진행·답변 기록 ⏎ 내용에 따라 높이 확장 | Noto Sans KR Regular / 16px / 26px / #475569 |
| 1012:414 | 크기별 실제 구조 예시 > 1280 · 오른쪽 패널 있음 / 작업796 / 내부732 / 읽기·입력720 | 1280 · 오른쪽 패널 있음 / 작업796 / 내부732 / 읽기·입력720 | Noto Sans KR Bold / 18px / 29px / #0056FF |
| 1012:417 | 크기별 실제 구조 예시 > Example / 1280 / Inline open > Global navigation · fixed 96 > 메뉴 96 | 메뉴 ⏎ 96 | Noto Sans KR Bold / 16px / 26px / #0056FF |
| 1012:421 | 크기별 실제 구조 예시 > Example / 1280 / Inline open > Workspace · Fill width > Panel row · gap 24 > Main panel · Fill width > 주 패널 796 / 내부 732 | 주 패널 796 / 내부 732 | Noto Sans KR Bold / 16px / 26px / #0056FF |
| 1012:424 | 크기별 실제 구조 예시 > Example / 1280 / Inline open > Workspace · Fill width > Panel row · gap 24 > Main panel · Fill width > Inner grid · 12 columns / gutter 24 / margin 0 > Reading group · max 720 > 질문·선택지·입력 · 최대 720 | 질문·선택지·입력 · 최대 720 | Noto Sans KR Bold / 18px / 29px / #152238 |
| 1012:425 | 크기별 실제 구조 예시 > Example / 1280 / Inline open > Workspace · Fill width > Panel row · gap 24 > Main panel · Fill width > Inner grid · 12 columns / gutter 24 / margin 0 > Reading group · max 720 > 작품을 통해 어떤 인상을 전하고 싶나요? | 작품을 통해 어떤 인상을 전하고 싶나요? | Noto Sans KR Bold / 20px / 32px / #152238 |
| I1012:426;106:857 | 크기별 실제 구조 예시 > Example / 1280 / Inline open > Workspace · Fill width > Panel row · gap 24 > Main panel · Fill width > Inner grid · 12 columns / gutter 24 / margin 0 > Reading group · max 720 > LF Layout / Diagram block > Block | 선택지 · 현재 가용 너비 | Noto Sans KR Bold / 16px / 26px / #0056FF |
| 1012:427 | 크기별 실제 구조 예시 > Example / 1280 / Inline open > Workspace · Fill width > Panel row · gap 24 > Main panel · Fill width > Inner grid · 12 columns / gutter 24 / margin 0 > Reading group · max 720 > 긴 본문은 말줄임 없이 줄바꿈합니다. 답변이 늘어나면 영역의 높이도 함께 늘어납니다. | 긴 본문은 말줄임 없이 줄바꿈합니다. 답변이 늘어나면 영역의 높이도 함께 늘어납니다. | Noto Sans KR Regular / 16px / 26px / #475569 |
| 1012:429 | 크기별 실제 구조 예시 > Example / 1280 / Inline open > Workspace · Fill width > Panel row · gap 24 > Context panel · fixed 300 > 보조 패널 300 | 보조 패널 300 | Noto Sans KR Bold / 20px / 32px / #152238 |
| 1012:430 | 크기별 실제 구조 예시 > Example / 1280 / Inline open > Workspace · Fill width > Panel row · gap 24 > Context panel · fixed 300 > 진행·답변 기록 내용에 따라 높이 확장 | 진행·답변 기록 ⏎ 내용에 따라 높이 확장 | Noto Sans KR Regular / 16px / 26px / #475569 |
| 1012:431 | 크기별 실제 구조 예시 > 1024 · 인라인 보조 닫힘 / 주 패널 864 / 내부 800 / 읽기 720 | 1024 · 인라인 보조 닫힘 / 주 패널 864 / 내부 800 / 읽기 720 | Noto Sans KR Bold / 18px / 29px / #0056FF |
| 1012:434 | 크기별 실제 구조 예시 > Example / 1024 / Inline closed > Global navigation · fixed 96 > 메뉴 96 | 메뉴 ⏎ 96 | Noto Sans KR Bold / 16px / 26px / #0056FF |
| 1012:436 | 크기별 실제 구조 예시 > Example / 1024 / Inline closed > Workspace · Fill width > 기록·진행 보기 → 별도 패널 | 기록·진행 보기 → 별도 패널 | Noto Sans KR Bold / 16px / 26px / #0056FF |
| 1012:439 | 크기별 실제 구조 예시 > Example / 1024 / Inline closed > Workspace · Fill width > Panel row · gap 24 > Main panel · Fill width > 주 패널 864 / 내부 800 | 주 패널 864 / 내부 800 | Noto Sans KR Bold / 16px / 26px / #0056FF || 1012:442 | 크기별 실제 구조 예시 > Example / 1024 / Inline closed > Workspace · Fill width > Panel row · gap 24 > Main panel · Fill width > Inner grid · 12 columns / gutter 24 / margin 0 > Reading group · max 720 > 질문·선택지·입력 · 최대 720 | 질문·선택지·입력 · 최대 720 | Noto Sans KR Bold / 18px / 29px / #152238 |
| 1012:443 | 크기별 실제 구조 예시 > Example / 1024 / Inline closed > Workspace · Fill width > Panel row · gap 24 > Main panel · Fill width > Inner grid · 12 columns / gutter 24 / margin 0 > Reading group · max 720 > 작품을 통해 어떤 인상을 전하고 싶나요? | 작품을 통해 어떤 인상을 전하고 싶나요? | Noto Sans KR Bold / 20px / 32px / #152238 |
| I1012:444;106:857 | 크기별 실제 구조 예시 > Example / 1024 / Inline closed > Workspace · Fill width > Panel row · gap 24 > Main panel · Fill width > Inner grid · 12 columns / gutter 24 / margin 0 > Reading group · max 720 > LF Layout / Diagram block > Block | 선택지 · 현재 가용 너비 | Noto Sans KR Bold / 16px / 26px / #0056FF |
| 1012:445 | 크기별 실제 구조 예시 > Example / 1024 / Inline closed > Workspace · Fill width > Panel row · gap 24 > Main panel · Fill width > Inner grid · 12 columns / gutter 24 / margin 0 > Reading group · max 720 > 긴 본문은 말줄임 없이 줄바꿈합니다. 답변이 늘어나면 영역의 높이도 함께 늘어납니다. | 긴 본문은 말줄임 없이 줄바꿈합니다. 답변이 늘어나면 영역의 높이도 함께 늘어납니다. | Noto Sans KR Regular / 16px / 26px / #475569 |
| 1062:296 | 크기별 실제 구조 예시 > 1512 · 오른쪽 패널 없음 / 작업936 / 내부872 / 좌우 여백240 | 1512 · 오른쪽 패널 없음 / 작업936 / 내부872 / 좌우 여백240 | Noto Sans KR Bold / 18px / 29px / #0056FF |
| 1062:278 | 크기별 실제 구조 예시 > Example / 1512 / Inline closed > Global navigation · fixed 96 > 메뉴 96 | 메뉴 ⏎ 96 | Noto Sans KR Bold / 16px / 26px / #0056FF |
| 1062:282 | 크기별 실제 구조 예시 > Example / 1512 / Inline closed > Workspace · Fill width > Panel row · gap 24 > Main panel · Fill width > 오른쪽 패널 없음 · 주 패널936 / 내부872 | 오른쪽 패널 없음 · 주 패널936 / 내부872 | Noto Sans KR Bold / 16px / 26px / #0056FF |
| 1062:285 | 크기별 실제 구조 예시 > Example / 1512 / Inline closed > Workspace · Fill width > Panel row · gap 24 > Main panel · Fill width > Inner grid · 12 columns / gutter 24 / margin 0 > Reading group · max 720 > 질문·선택지·입력 · 최대 720 | 질문·선택지·입력 · 최대 720 | Noto Sans KR Bold / 18px / 29px / #152238 |
| 1062:286 | 크기별 실제 구조 예시 > Example / 1512 / Inline closed > Workspace · Fill width > Panel row · gap 24 > Main panel · Fill width > Inner grid · 12 columns / gutter 24 / margin 0 > Reading group · max 720 > 작품을 통해 어떤 인상을 전하고 싶나요? | 작품을 통해 어떤 인상을 전하고 싶나요? | Noto Sans KR Bold / 20px / 32px / #152238 |
| I1062:287;106:857 | 크기별 실제 구조 예시 > Example / 1512 / Inline closed > Workspace · Fill width > Panel row · gap 24 > Main panel · Fill width > Inner grid · 12 columns / gutter 24 / margin 0 > Reading group · max 720 > LF Layout / Diagram block > Block | 선택지 · 현재 가용 너비 | Noto Sans KR Bold / 16px / 26px / #0056FF |
| 1062:288 | 크기별 실제 구조 예시 > Example / 1512 / Inline closed > Workspace · Fill width > Panel row · gap 24 > Main panel · Fill width > Inner grid · 12 columns / gutter 24 / margin 0 > Reading group · max 720 > 긴 본문은 말줄임 없이 줄바꿈합니다. 답변이 늘어나면 영역의 높이도 함께 늘어납니다. | 긴 본문은 말줄임 없이 줄바꿈합니다. 답변이 늘어나면 영역의 높이도 함께 늘어납니다. | Noto Sans KR Regular / 16px / 26px / #475569 |
| 1058:149 | 작업 창의 기준 > Section label > 작업 창의 기준 | 작업 창의 기준 | Noto Sans KR Bold / 24px / 37px / #152238 |
| 1058:150 | 작업 창의 기준 > Section label > 사용자가 선택한 원본 P03의 크기를 기준으로 정리합니다. | 사용자가 선택한 원본 P03의 크기를 기준으로 정리합니다. | Noto Sans KR Regular / 14px / 22px / #475569 |
| 1058:154 | 작업 창의 기준 > Guide content > 기본 치수 > 주 작업 창 > 약 936px | 약 936px | Noto Sans KR Bold / 30px / 47px / #0056FF |
| 1058:155 | 작업 창의 기준 > Guide content > 기본 치수 > 주 작업 창 > 원본 실측 934.864px 내부 여백 약 32px · 내부 콘텐츠 약 872px | 원본 실측 934.864px ⏎ 내부 여백 약 32px · 내부 콘텐츠 약 872px | Noto Sans KR Regular / 17px / 26px / #152238 |
| 1058:157 | 작업 창의 기준 > Guide content > 기본 치수 > 보조 패널 > 약 300px | 약 300px | Noto Sans KR Bold / 30px / 47px / #0056FF |
| 1058:158 | 작업 창의 기준 > Guide content > 기본 치수 > 보조 패널 > 원본 실측 298.528px 내부 여백 24px · 필요한 화면에서만 표시 | 원본 실측 298.528px ⏎ 내부 여백 24px · 필요한 화면에서만 표시 | Noto Sans KR Regular / 17px / 26px / #152238 || 1058:159 | 작업 창의 기준 > Guide content > 원본: 209:29782 / P03 · 브랜드 프로젝트 만들기. 와이어프레임 2는 원본 실측 크기를 보존합니다. 936·300은 향후 정수 규격이며 이번 복사본의 치수를 강제로 반올림하지 않습니다. | 원본: 209:29782 / P03 · 브랜드 프로젝트 만들기. 와이어프레임 2는 원본 실측 크기를 보존합니다. 936·300은 향후 정수 규격이며 이번 복사본의 치수를 강제로 반올림하지 않습니다. | Noto Sans KR Regular / 15px / 23px / #475569 |
| 1058:162 | 가운데 정렬 > Section label > 가운데 정렬 | 가운데 정렬 | Noto Sans KR Bold / 24px / 37px / #152238 |
| 1058:163 | 가운데 정렬 > Section label > P03처럼 보조 패널이 없으면 작업 창 하나를 작업 공간의 가운데에 둡니다. | P03처럼 보조 패널이 없으면 작업 창 하나를 작업 공간의 가운데에 둡니다. | Noto Sans KR Regular / 14px / 22px / #475569 |
| 1058:166 | 가운데 정렬 > Guide content > 패널 닫힘 > 작업 창 936px 유지 | 작업 창 936px 유지 | Noto Sans KR Bold / 24px / 37px / #152238 |
| 1058:167 | 가운데 정렬 > Guide content > 패널 닫힘 > 1512px 화면 · 메뉴 96px 이후 남은 공간 1416px 좌우 여백 각각 240px → 작업 창 시작 X 336px 96 + 240 + 936 + 240 = 1512 | 1512px 화면 · 메뉴 96px 이후 남은 공간 1416px ⏎ 좌우 여백 각각 240px → 작업 창 시작 X 336px ⏎ 96 + 240 + 936 + 240 = 1512 | Noto Sans KR Regular / 18px / 28px / #152238 |
| 1058:168 | 가운데 정렬 > Guide content > 패널 닫힘 > 이전 가이드의 1352px 전체 폭 확장은 사용하지 않습니다. | 이전 가이드의 1352px 전체 폭 확장은 사용하지 않습니다. | Noto Sans KR Regular / 16px / 25px / #475569 |
| 1058:170 | 가운데 정렬 > Guide content > 패널 열림 > 작업 창 + 보조 패널을 한 묶음으로 정렬 | 작업 창 + 보조 패널을 한 묶음으로 정렬 | Noto Sans KR Bold / 24px / 37px / #152238 |
| 1058:171 | 가운데 정렬 > Guide content > 패널 열림 > 1512px 기준: 메뉴 96 + 여백 78 + 작업 936 + 간격 24 + 보조 300 + 여백 78 원본 작업 창의 폭을 유지하면서 패널 간격과 바깥 여백을 구분합니다. | 1512px 기준: 메뉴 96 + 여백 78 + 작업 936 + 간격 24 + 보조 300 + 여백 78 ⏎ 원본 작업 창의 폭을 유지하면서 패널 간격과 바깥 여백을 구분합니다. | Noto Sans KR Regular / 18px / 28px / #152238 |
| 1058:174 | 여백과 읽기 > Section label > 여백과 읽기 | 여백과 읽기 | Noto Sans KR Bold / 24px / 37px / #152238 |
| 1058:175 | 여백과 읽기 > Section label > 바깥 여백, 패널 내부 여백, 본문 폭은 서로 다른 기준입니다. | 바깥 여백, 패널 내부 여백, 본문 폭은 서로 다른 기준입니다. | Noto Sans KR Regular / 14px / 22px / #475569 |
| 1058:179 | 여백과 읽기 > Guide content > 간격 규칙 > 패널 안과 밖 > 주 작업 패널 Padding 32px 보조 패널 Padding 24px 패널 사이 Gap 24px 화면 바깥 여백 최소 32px 작업 영역 상단 48px | 주 작업 패널 Padding 32px ⏎ 보조 패널 Padding 24px ⏎ 패널 사이 Gap 24px ⏎ 화면 바깥 여백 최소 32px ⏎ 작업 영역 상단 48px | Noto Sans KR Regular / 18px / 28px / #152238 |
| 1058:181 | 여백과 읽기 > Guide content > 간격 규칙 > 본문과 입력 > 작업 패널 최대 936px 내부 콘텐츠 최대 872px 긴 AI 본문은 최대 720px 폼·선택지·표는 내부 가용 폭 사용 화면이 좁으면 콘텐츠 높이를 늘림 | 작업 패널 최대 936px ⏎ 내부 콘텐츠 최대 872px ⏎ 긴 AI 본문은 최대 720px ⏎ 폼·선택지·표는 내부 가용 폭 사용 ⏎ 화면이 좁으면 콘텐츠 높이를 늘림 | Noto Sans KR Regular / 18px / 28px / #152238 |
| 1058:182 | 여백과 읽기 > Guide content > 본문 720px 상한을 폼과 작업 창 전체 폭에 동일하게 강제하지 않습니다. P03 입력 폼은 원본처럼 작업 카드 안의 가용 폭을 사용합니다. | 본문 720px 상한을 폼과 작업 창 전체 폭에 동일하게 강제하지 않습니다. P03 입력 폼은 원본처럼 작업 카드 안의 가용 폭을 사용합니다. | Noto Sans KR Regular / 16px / 25px / #475569 |
| 1058:185 | 창 크기별 적용 > Section label > 창 크기별 적용 | 창 크기별 적용 | Noto Sans KR Bold / 24px / 37px / #152238 |
| 1058:186 | 창 크기별 적용 > Section label > 아래는 이후 레이아웃 정리 기준입니다. 현재 복사본은 원본 배치를 유지합니다. | 아래는 이후 레이아웃 정리 기준입니다. 현재 복사본은 원본 배치를 유지합니다. | Noto Sans KR Regular / 14px / 22px / #475569 |
| 1058:189 | 창 크기별 적용 > Guide content > 보조 패널이 있을 때 > 1512px · 작업 936 / 보조 300 / 바깥 여백 78씩 1440px · 작업 936 / 보조 300 / 바깥 여백 42씩 1280px · 작업 796 / 보조 300 / 바깥 여백 32씩 1280px 미만 · 보조 패널을 접고 작업 창은 가용 폭 안에서 최대 936 | 1512px · 작업 936 / 보조 300 / 바깥 여백 78씩 ⏎ 1440px · 작업 936 / 보조 300 / 바깥 여백 42씩 ⏎ 1280px · 작업 796 / 보조 300 / 바깥 여백 32씩 ⏎ 1280px 미만 · 보조 패널을 접고 작업 창은 가용 폭 안에서 최대 936 | Noto Sans KR Regular / 18px / 28px / #152238 |
| 1058:191 | 창 크기별 적용 > Guide content > 이번 적용 범위 > 와이어프레임 2 · 원본 크기·컬러·타이포·버튼 유지 + 확정 메뉴 아이콘 컬러와 나머지 디자인 시스템 적용은 사용자 재검토 후 진행합니다. | 와이어프레임 2 · 원본 크기·컬러·타이포·버튼 유지 + 확정 메뉴 아이콘 ⏎ 컬러와 나머지 디자인 시스템 적용은 사용자 재검토 후 진행합니다. | Noto Sans KR Regular / 18px / 28px / #152238 |
| 1058:192 | 창 크기별 적용 > Guide content > 이번 적용 범위 > 기존 1008px 작업 창·1352px 확장 기준은 폐기하고 원본 폭으로 되돌립니다. | 기존 1008px 작업 창·1352px 확장 기준은 폐기하고 원본 폭으로 되돌립니다. | Noto Sans KR Regular / 16px / 25px / #475569 |

#### 원본 구성 요소

| 원본 ID | 컴포넌트/인스턴스 | 규격 px | 원본 |
|---|---|---|---|| 1012:409 | 크기별 실제 구조 예시 > Example / 1512 / Inline open > Workspace · Fill width > Panel row · gap 24 > Main panel · Fill width > Inner grid · 12 columns / gutter 24 / margin 0 > Reading group · max 720 > LF Layout / Diagram block | 720×56 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1012-12895) |
| 1012:426 | 크기별 실제 구조 예시 > Example / 1280 / Inline open > Workspace · Fill width > Panel row · gap 24 > Main panel · Fill width > Inner grid · 12 columns / gutter 24 / margin 0 > Reading group · max 720 > LF Layout / Diagram block | 720×56 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1012-12895) |
| 1012:444 | 크기별 실제 구조 예시 > Example / 1024 / Inline closed > Workspace · Fill width > Panel row · gap 24 > Main panel · Fill width > Inner grid · 12 columns / gutter 24 / margin 0 > Reading group · max 720 > LF Layout / Diagram block | 720×56 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1012-12895) |
| 1062:287 | 크기별 실제 구조 예시 > Example / 1512 / Inline closed > Workspace · Fill width > Panel row · gap 24 > Main panel · Fill width > Inner grid · 12 columns / gutter 24 / margin 0 > Reading group · max 720 > LF Layout / Diagram block | 720×56 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1012-12895) |

### Layout & Grid · 로고 헤더 반영 수정안 · 원본 항목

[원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1332-152) · 1640×10077px · 표시 텍스트 211개

| 원본 ID | 영역·레이어 | 실제 표시 내용 | 실제 글자 규격 |
|---|---|---|---|
| 1332:154 | Header > Layout & Grid · 로고 헤더 기준 | Layout & Grid · 로고 헤더 기준 | Noto Sans KR Bold / 44px / 70px / #FFFFFF |
| 1332:155 | Header > 현재 디자인의 로고와 화면 구성을 유지합니다. 가로 규격 936/300/24는 유지하고, 코칭형과 단일 폼의 상단 위치 및 내부 정렬 기준을 구분합니다. 왼쪽 원본은 보존한 수정안입니다. | 현재 디자인의 로고와 화면 구성을 유지합니다. 가로 규격 936/300/24는 유지하고, 코칭형과 단일 폼의 상단 위치 및 내부 정렬 기준을 구분합니다. 왼쪽 원본은 보존한 수정안입니다. | Noto Sans KR Regular / 17px / 27px / #FFFFFF |
| 1332:159 | Guide body > App Shell > Section label > App Shell | App Shell | Noto Sans KR Bold / 24px / 38px / #152238 |
| 1332:160 | Guide body > App Shell > Section label > 화면 외곽 구조는 컬럼 비율보다 영역별 역할과 필요한 너비를 먼저 정의합니다. | 화면 외곽 구조는 컬럼 비율보다 영역별 역할과 필요한 너비를 먼저 정의합니다. | Noto Sans KR Regular / 14px / 22px / #475569 |
| 1332:163 | Guide body > App Shell > Guide content > Shell diagram > 1512px · 보조 패널 열림 | 1512px · 보조 패널 열림 | Noto Sans KR Bold / 24px / 38px / #152238 |
| I1332:165;106:857 | Guide body > App Shell > Guide content > Shell diagram > Scaled shell > LF Layout / Diagram block > Block | 메뉴 ⏎ 96 | Noto Sans KR Bold / 16px / 26px / #0056FF |
| I1332:168;106:857 | Guide body > App Shell > Guide content > Shell diagram > Scaled shell > Work area diagram > Panels > LF Layout / Diagram block > Block | 주 작업 패널 ⏎ 936px · 상한 | Noto Sans KR Bold / 16px / 26px / #0056FF |
| I1332:169;106:857 | Guide body > App Shell > Guide content > Shell diagram > Scaled shell > Work area diagram > Panels > LF Layout / Diagram block > Block | 보조 패널 ⏎ 300px | Noto Sans KR Bold / 16px / 26px / #0056FF |
| 1332:170 | Guide body > App Shell > Guide content > Shell diagram > 96 + 78 + 936 + 24 + 300 + 78 = 1512px | 96 + 78 + 936 + 24 + 300 + 78 = 1512px | Noto Sans KR Bold / 20px / 32px / #0056FF |
| 1332:171 | Guide body > App Shell > Guide content > Shell diagram > 오른쪽 패널 있음 · 작업 창 936px, 보조 300px, 사이 간격 24px. 메뉴 이후 작업 공간 안에서 좌우 78px씩 남깁니다. 도식은 비례 축소입니다. | 오른쪽 패널 있음 · 작업 창 936px, 보조 300px, 사이 간격 24px. 메뉴 이후 작업 공간 안에서 좌우 78px씩 남깁니다. 도식은 비례 축소입니다. | Noto Sans KR Regular / 14px / 22px / #475569 |
| 1332:173 | Guide body > App Shell > Guide content > Shell diagram / 오른쪽 패널 없음 > 1512px · 오른쪽 패널 없음 | 1512px · 오른쪽 패널 없음 | Noto Sans KR Bold / 24px / 38px / #152238 |
| I1332:175;106:857 | Guide body > App Shell > Guide content > Shell diagram / 오른쪽 패널 없음 > Scaled shell > LF Layout / Diagram block > Block | 메뉴 ⏎ 96 | Noto Sans KR Bold / 16px / 26px / #0056FF |
| I1332:178;106:857 | Guide body > App Shell > Guide content > Shell diagram / 오른쪽 패널 없음 > Scaled shell > Work area diagram > Panels > LF Layout / Diagram block > Block | 주 작업 패널 ⏎ 936px · 가운데 정렬 | Noto Sans KR Bold / 16px / 26px / #0056FF || 1332:179 | Guide body > App Shell > Guide content > Shell diagram / 오른쪽 패널 없음 > 96 + 240 + 936 + 240 = 1512px | 96 + 240 + 936 + 240 = 1512px | Noto Sans KR Bold / 20px / 32px / #0056FF |
| 1332:180 | Guide body > App Shell > Guide content > Shell diagram / 오른쪽 패널 없음 > 오른쪽 패널 없음 · 단일 폼 X336 / Y224 / W936. 로고 헤더 아래에 배치하고 좌우 여백은 각각 240px입니다. | 오른쪽 패널 없음 · 단일 폼 X336 / Y224 / W936. 로고 헤더 아래에 배치하고 좌우 여백은 각각 240px입니다. | Noto Sans KR Regular / 14px / 22px / #475569 |
| I1332:182;106:854 | Guide body > App Shell > Guide content > Reference coordinates > LF Layout / Spec row > 항목 | 전역 메뉴 | Noto Sans KR Bold / 16px / 26px / #152238 |
| I1332:182;106:855 | Guide body > App Shell > Guide content > Reference coordinates > LF Layout / Spec row > 값 | X 0 / Y 0 / W 96 / H 982 | Noto Sans KR Regular / 16px / 26px / #475569 |
| I1332:183;106:854 | Guide body > App Shell > Guide content > Reference coordinates > LF Layout / Spec row > 항목 | 오른쪽 패널 있음 · 작업 | Noto Sans KR Bold / 16px / 26px / #152238 |
| I1332:183;106:855 | Guide body > App Shell > Guide content > Reference coordinates > LF Layout / Spec row > 값 | X174 / Y128 / W936 / 본문 X206 | Noto Sans KR Regular / 16px / 26px / #475569 |
| I1332:184;106:854 | Guide body > App Shell > Guide content > Reference coordinates > LF Layout / Spec row > 항목 | 오른쪽 패널 있음 · 보조 | Noto Sans KR Bold / 16px / 26px / #152238 |
| I1332:184;106:855 | Guide body > App Shell > Guide content > Reference coordinates > LF Layout / Spec row > 값 | X1134 / Y128 / W300 / 간격24 | Noto Sans KR Regular / 16px / 26px / #475569 |
| I1332:185;106:854 | Guide body > App Shell > Guide content > Reference coordinates > LF Layout / Spec row > 항목 | 하단 여백 | Noto Sans KR Bold / 16px / 26px / #152238 |
| I1332:185;106:855 | Guide body > App Shell > Guide content > Reference coordinates > LF Layout / Spec row > 값 | 32px 이상 · 982px 높이로 콘텐츠를 제한하지 않음 | Noto Sans KR Regular / 16px / 26px / #475569 |
| I1332:186;106:854 | Guide body > App Shell > Guide content > Reference coordinates > 닫힘 상태 · 위치와 여백 > 항목 | 오른쪽 패널 없음 · 작업 | Noto Sans KR Bold / 16px / 26px / #152238 |
| I1332:186;106:855 | Guide body > App Shell > Guide content > Reference coordinates > 닫힘 상태 · 위치와 여백 > 값 | 단일 폼 X336 / Y224 / W936 / 본문 X368 | Noto Sans KR Regular / 16px / 26px / #475569 |
| 1335:274 | Guide body > Logo & Alignment > Frame > Logo & Alignment | Logo & Alignment | Noto Sans KR Regular / 24px / 36px / #152238 |
| 1335:275 | Guide body > Logo & Alignment > Frame > 현재 디자인을 유지한 상단 위치와 내부 정렬 규칙 | 현재 디자인을 유지한 상단 위치와 내부 정렬 규칙 | Noto Sans KR Regular / 18px / 27px / #152238 |
| 1335:277 | Guide body > Logo & Alignment > 로고 헤더 · 도식과 정렬 규칙 > 코칭형 · 로고 Y24 / 작업·보조 Y128 | 코칭형 · 로고 Y24 / 작업·보조 Y128 | Noto Sans KR Regular / 26px / 39px / #152238 |
| 1335:280 | Guide body > Logo & Alignment > 로고 헤더 · 도식과 정렬 규칙 > 상단 위치 도식 > AX studio | AX studio | Noto Sans KR Regular / 20px / 30px / #152238 |
| 1335:282 | Guide body > Logo & Alignment > 로고 헤더 · 도식과 정렬 규칙 > 상단 위치 도식 > 작업 936 · Padding32 내부 시작 X206 | 작업 936 · Padding32 ⏎ 내부 시작 X206 | Noto Sans KR Regular / 20px / 30px / #152238 |
| 1335:284 | Guide body > Logo & Alignment > 로고 헤더 · 도식과 정렬 규칙 > 상단 위치 도식 > 보조 300 같은 Y128 | 보조 300 ⏎ 같은 Y128 | Noto Sans KR Regular / 20px / 30px / #152238 |
| 1335:285 | Guide body > Logo & Alignment > 로고 헤더 · 도식과 정렬 규칙 > 로고 X712 / Y24 / W184 / H68 · 중심 X804 · 소개 Y76 · 작업과 보조 패널 Y128 | 로고 X712 / Y24 / W184 / H68 · 중심 X804 · 소개 Y76 · 작업과 보조 패널 Y128 | Noto Sans KR Regular / 20px / 30px / #152238 |
| 1335:286 | Guide body > Logo & Alignment > 로고 헤더 · 도식과 정렬 규칙 > 단일 폼 · 로고 Y108 / 작업 Y224 | 단일 폼 · 로고 Y108 / 작업 Y224 | Noto Sans KR Regular / 26px / 39px / #152238 |
| 1335:289 | Guide body > Logo & Alignment > 로고 헤더 · 도식과 정렬 규칙 > 상단 위치 도식 > AX studio | AX studio | Noto Sans KR Regular / 20px / 30px / #152238 |
| 1335:291 | Guide body > Logo & Alignment > 로고 헤더 · 도식과 정렬 규칙 > 상단 위치 도식 > 작업 936 · Padding32 내부 시작 X368 | 작업 936 · Padding32 ⏎ 내부 시작 X368 | Noto Sans KR Regular / 20px / 30px / #152238 || 1335:292 | Guide body > Logo & Alignment > 로고 헤더 · 도식과 정렬 규칙 > 로고 X712 / Y108 / W184 / H68 · 중심 X804 · 소개 Y160 · 단일 폼 Y224 | 로고 X712 / Y108 / W184 / H68 · 중심 X804 · 소개 Y160 · 단일 폼 Y224 | Noto Sans KR Regular / 20px / 30px / #152238 |
| 1335:293 | Guide body > Logo & Alignment > 로고 헤더 · 도식과 정렬 규칙 > 홈·과제 선택의 제목·소개 위치는 유지합니다. Y48을 모든 패널에 일괄 적용하지 않습니다. 도식은 0.72배 축소하여 상단만 표시했습니다. | 홈·과제 선택의 제목·소개 위치는 유지합니다. Y48을 모든 패널에 일괄 적용하지 않습니다. 도식은 0.72배 축소하여 상단만 표시했습니다. | Noto Sans KR Regular / 20px / 30px / #152238 |
| 1335:294 | Guide body > Logo & Alignment > 로고 헤더 · 도식과 정렬 규칙 > 내부 정렬 · 패널936 / 내부872 / 같은 좌우 기준선 | 내부 정렬 · 패널936 / 내부872 / 같은 좌우 기준선 | Noto Sans KR Regular / 26px / 39px / #152238 |
| 1335:298 | Guide body > Logo & Alignment > 로고 헤더 · 도식과 정렬 규칙 > 내부 정렬 실제 크기 · 936 > Frame > Frame > 카드424 | 카드424 | Noto Sans KR Regular / 20px / 30px / #152238 |
| 1335:300 | Guide body > Logo & Alignment > 로고 헤더 · 도식과 정렬 규칙 > 내부 정렬 실제 크기 · 936 > Frame > Frame > 카드424 | 카드424 | Noto Sans KR Regular / 20px / 30px / #152238 |
| 1335:302 | Guide body > Logo & Alignment > 로고 헤더 · 도식과 정렬 규칙 > 내부 정렬 실제 크기 · 936 > Frame > 입력창 · 폭872 | 입력창 · 폭872 | Noto Sans KR Regular / 20px / 30px / #152238 |
| I1335:309;1074:41 | Guide body > Logo & Alignment > 로고 헤더 · 도식과 정렬 규칙 > 내부 정렬 실제 크기 · 936 > Frame > Button / Action > Label | 프로젝트 만들기 | Noto Sans KR SemiBold / 14px / 20px / #FFFFFF |
| 1335:315 | Guide body > Logo & Alignment > 로고 헤더 · 도식과 정렬 규칙 > 카드·입력창·버튼 행: 패널 내부 X32~904. 2열 424+24+424. 버튼의 오른쪽 끝은 입력창과 일치합니다. 버튼 높이48 / 버튼 간격12 / 콘텐츠 그룹 간격24. 긴 AI 본문만 최대720px입니다. | 카드·입력창·버튼 행: 패널 내부 X32~904. 2열 424+24+424. 버튼의 오른쪽 끝은 입력창과 일치합니다. 버튼 높이48 / 버튼 간격12 / 콘텐츠 그룹 간격24. 긴 AI 본문만 최대720px입니다. | Noto Sans KR Regular / 20px / 30px / #152238 |
| 1335:316 | Guide body > Logo & Alignment > 로고 헤더 · 도식과 정렬 규칙 > 홈·과제 선택은 흰 패널 추가 없이 936px 컨테이너에 좌우32px을 확보합니다. 프로젝트 선택 모달은 864px 폭을 유지하고 중심 X804에 정렬합니다. | 홈·과제 선택은 흰 패널 추가 없이 936px 컨테이너에 좌우32px을 확보합니다. 프로젝트 선택 모달은 864px 폭을 유지하고 중심 X804에 정렬합니다. | Noto Sans KR Regular / 20px / 30px / #152238 |
| 1332:189 | Guide body > Content Grid > Section label > Content Grid | Content Grid | Noto Sans KR Bold / 24px / 38px / #152238 |
| 1332:190 | Guide body > Content Grid > Section label > 12컬럼은 주 작업 패널 안의 카드와 목록 정렬에 사용합니다. | 12컬럼은 주 작업 패널 안의 카드와 목록 정렬에 사용합니다. | Noto Sans KR Regular / 14px / 22px / #475569 |
| 1332:193 | Guide body > Content Grid > Guide content > Inner grid > 기준 화면 · 패널 936 → 내부 콘텐츠 872px | 기준 화면 · 패널 936 → 내부 콘텐츠 872px | Noto Sans KR Bold / 24px / 38px / #152238 |
| I1332:195;106:857 | Guide body > Content Grid > Guide content > Inner grid > 12 columns > LF Layout / Diagram block > Block | 1 | Noto Sans KR Bold / 16px / 26px / #0056FF |
| I1332:196;106:857 | Guide body > Content Grid > Guide content > Inner grid > 12 columns > LF Layout / Diagram block > Block | 2 | Noto Sans KR Bold / 16px / 26px / #0056FF |
| I1332:197;106:857 | Guide body > Content Grid > Guide content > Inner grid > 12 columns > LF Layout / Diagram block > Block | 3 | Noto Sans KR Bold / 16px / 26px / #0056FF |
| I1332:198;106:857 | Guide body > Content Grid > Guide content > Inner grid > 12 columns > LF Layout / Diagram block > Block | 4 | Noto Sans KR Bold / 16px / 26px / #0056FF |
| I1332:199;106:857 | Guide body > Content Grid > Guide content > Inner grid > 12 columns > LF Layout / Diagram block > Block | 5 | Noto Sans KR Bold / 16px / 26px / #0056FF |
| I1332:200;106:857 | Guide body > Content Grid > Guide content > Inner grid > 12 columns > LF Layout / Diagram block > Block | 6 | Noto Sans KR Bold / 16px / 26px / #0056FF |
| I1332:201;106:857 | Guide body > Content Grid > Guide content > Inner grid > 12 columns > LF Layout / Diagram block > Block | 7 | Noto Sans KR Bold / 16px / 26px / #0056FF |
| I1332:202;106:857 | Guide body > Content Grid > Guide content > Inner grid > 12 columns > LF Layout / Diagram block > Block | 8 | Noto Sans KR Bold / 16px / 26px / #0056FF |
| I1332:203;106:857 | Guide body > Content Grid > Guide content > Inner grid > 12 columns > LF Layout / Diagram block > Block | 9 | Noto Sans KR Bold / 16px / 26px / #0056FF || I1332:204;106:857 | Guide body > Content Grid > Guide content > Inner grid > 12 columns > LF Layout / Diagram block > Block | 10 | Noto Sans KR Bold / 16px / 26px / #0056FF |
| I1332:205;106:857 | Guide body > Content Grid > Guide content > Inner grid > 12 columns > LF Layout / Diagram block > Block | 11 | Noto Sans KR Bold / 16px / 26px / #0056FF |
| I1332:206;106:857 | Guide body > Content Grid > Guide content > Inner grid > 12 columns > LF Layout / Diagram block > Block | 12 | Noto Sans KR Bold / 16px / 26px / #0056FF |
| I1332:207;106:854 | Guide body > Content Grid > Guide content > Inner grid > LF Layout / Spec row > 항목 | 적용 범위 | Noto Sans KR Bold / 16px / 26px / #152238 |
| I1332:207;106:855 | Guide body > Content Grid > Guide content > Inner grid > LF Layout / Spec row > 값 | 주 작업 패널 내부 · 전역 메뉴와 보조 패널은 제외 | Noto Sans KR Regular / 16px / 26px / #475569 |
| I1332:208;106:854 | Guide body > Content Grid > Guide content > Inner grid > LF Layout / Spec row > 항목 | Grid settings | Noto Sans KR Bold / 16px / 26px / #152238 |
| I1332:208;106:855 | Guide body > Content Grid > Guide content > Inner grid > LF Layout / Spec row > 값 | 12 Columns / Stretch / Gutter 24px / Margin 0px | Noto Sans KR Regular / 16px / 26px / #475569 |
| I1332:209;106:854 | Guide body > Content Grid > Guide content > Inner grid > LF Layout / Spec row > 항목 | 기준 컬럼 너비 | Noto Sans KR Bold / 16px / 26px / #152238 |
| I1332:209;106:855 | Guide body > Content Grid > Guide content > Inner grid > LF Layout / Spec row > 값 | (872 − 11 × 24) ÷ 12 = 약 50.67px | Noto Sans KR Regular / 16px / 26px / #475569 |
| I1332:210;106:854 | Guide body > Content Grid > Guide content > Inner grid > LF Layout / Spec row > 항목 | 6 + 6 / 4 + 4 + 4 | Noto Sans KR Bold / 16px / 26px / #152238 |
| I1332:210;106:855 | Guide body > Content Grid > Guide content > Inner grid > LF Layout / Spec row > 값 | 424 + 24 + 424 / 3 × 274.67 + 2 × 24 | Noto Sans KR Regular / 16px / 26px / #475569 |
| I1332:211;106:854 | Guide body > Content Grid > Guide content > Inner grid > LF Layout / Spec row > 항목 | 카드 배치 | Noto Sans KR Bold / 16px / 26px / #152238 |
| I1332:211;106:855 | Guide body > Content Grid > Guide content > Inner grid > LF Layout / Spec row > 값 | 콘텐츠 최소 너비를 보고 3열 → 2열 → 1열로 재배치 | Noto Sans KR Regular / 16px / 26px / #475569 |
| 1332:212 | Guide body > Content Grid > Guide content > Inner grid > 도식은 설명용 확대 표현입니다. 실제 거터는 24px입니다. 전체 화면에 8+4 비율을 강제하지 않습니다. | 도식은 설명용 확대 표현입니다. 실제 거터는 24px입니다. 전체 화면에 8+4 비율을 강제하지 않습니다. | Noto Sans KR Regular / 14px / 22px / #475569 |
| 1332:215 | Guide body > Gap > Section label > Gap | Gap | Noto Sans KR Bold / 24px / 36px / #152238 |
| 1332:216 | Guide body > Gap > Section label > 서로 다른 요소 사이의 거리입니다. 회색 강조 영역이 실제 간격입니다. | 서로 다른 요소 사이의 거리입니다. 회색 강조 영역이 실제 간격입니다. | Noto Sans KR Regular / 14px / 21px / #152238 |
| 1332:218 | Guide body > Gap > Guide content > Gap · 요소 사이 간격 | Gap · 요소 사이 간격 | Noto Sans KR Bold / 24px / 36px / #152238 |
| 1332:219 | Guide body > Gap > Guide content > 각 도식의 회색 강조 영역은 표기한 px 너비로 제작했습니다. 메뉴·선택지·버튼·패널의 실제 사용처를 기준으로 선택합니다. | 각 도식의 회색 강조 영역은 표기한 px 너비로 제작했습니다. 메뉴·선택지·버튼·패널의 실제 사용처를 기준으로 선택합니다. | Noto Sans KR Regular / 16px / 24px / #152238 |
| I1332:220;121:1521 | Guide body > Gap > Guide content > Guide / Gap row > gap/24 · 24px | gap/4 · 4px | Noto Sans KR Bold / 16px / 24px / #152238 |
| I1332:220;121:1525 | Guide body > Gap > Guide content > Guide / Gap row > 패널·카드·주요 그룹 사이 | 메뉴 아이콘–라벨 / 짧은 정보 사이 | Noto Sans KR Regular / 14px / 21px / #152238 |
| I1332:221;121:1521 | Guide body > Gap > Guide content > Guide / Gap row > gap/24 · 24px | gap/8 · 8px | Noto Sans KR Bold / 16px / 24px / #152238 |
| I1332:221;121:1525 | Guide body > Gap > Guide content > Guide / Gap row > 패널·카드·주요 그룹 사이 | 메뉴 항목 사이 / 제목–설명 | Noto Sans KR Regular / 14px / 21px / #152238 |
| I1332:222;121:1521 | Guide body > Gap > Guide content > Guide / Gap row > gap/24 · 24px | gap/12 · 12px | Noto Sans KR Bold / 16px / 24px / #152238 |
| I1332:222;121:1525 | Guide body > Gap > Guide content > Guide / Gap row > 패널·카드·주요 그룹 사이 | 선택지 사이 / 버튼 사이 | Noto Sans KR Regular / 14px / 21px / #152238 || I1332:223;121:1521 | Guide body > Gap > Guide content > Guide / Gap row > gap/24 · 24px | gap/16 · 16px | Noto Sans KR Bold / 16px / 24px / #152238 |
| I1332:223;121:1525 | Guide body > Gap > Guide content > Guide / Gap row > 패널·카드·주요 그룹 사이 | 관련 정보 그룹 사이 | Noto Sans KR Regular / 14px / 21px / #152238 |
| I1332:224;121:1521 | Guide body > Gap > Guide content > Guide / Gap row > gap/24 · 24px | gap/24 · 24px | Noto Sans KR Bold / 16px / 24px / #152238 |
| I1332:224;121:1525 | Guide body > Gap > Guide content > Guide / Gap row > 패널·카드·주요 그룹 사이 | 패널·카드 사이 / 주요 입력 그룹 사이 | Noto Sans KR Regular / 14px / 21px / #152238 |
| I1332:225;121:1521 | Guide body > Gap > Guide content > Guide / Gap row > gap/24 · 24px | gap/32 · 32px | Noto Sans KR Bold / 16px / 24px / #152238 |
| I1332:225;121:1525 | Guide body > Gap > Guide content > Guide / Gap row > 패널·카드·주요 그룹 사이 | 큰 콘텐츠 그룹 사이 | Noto Sans KR Regular / 14px / 21px / #152238 |
| I1332:226;121:1521 | Guide body > Gap > Guide content > Guide / Gap row > gap/24 · 24px | gap/48 · 48px | Noto Sans KR Bold / 16px / 24px / #152238 |
| I1332:226;121:1525 | Guide body > Gap > Guide content > Guide / Gap row > 패널·카드·주요 그룹 사이 | 독립된 주요 섹션 사이 | Noto Sans KR Regular / 14px / 21px / #152238 |
| 1332:229 | Guide body > Padding > Section label > Padding | Padding | Noto Sans KR Bold / 24px / 36px / #152238 |
| 1332:230 | Guide body > Padding > Section label > 컨테이너 경계와 콘텐츠 사이의 거리입니다. 회색 강조 테두리 영역이 내부 여백입니다. | 컨테이너 경계와 콘텐츠 사이의 거리입니다. 회색 강조 테두리 영역이 내부 여백입니다. | Noto Sans KR Regular / 14px / 21px / #152238 |
| 1332:232 | Guide body > Padding > Guide content > Padding · 내부 여백 | Padding · 내부 여백 | Noto Sans KR Bold / 24px / 36px / #152238 |
| 1332:233 | Guide body > Padding > Guide content > 도식은 상하좌우 동일 값입니다. 메뉴처럼 축별 값이 다른 경우 아래의 조합을 적용합니다. | 도식은 상하좌우 동일 값입니다. 메뉴처럼 축별 값이 다른 경우 아래의 조합을 적용합니다. | Noto Sans KR Regular / 16px / 24px / #152238 |
| I1332:234;121:1527 | Guide body > Padding > Guide content > Guide / Padding row > padding/24 · 24px | padding/8 · 8px | Noto Sans KR Bold / 16px / 24px / #152238 |
| I1332:234;121:1530 | Guide body > Padding > Guide content > Guide / Padding row > 카드·보조 패널 내부 | 메뉴 항목 위·아래 | Noto Sans KR Regular / 14px / 21px / #152238 |
| I1332:235;121:1527 | Guide body > Padding > Guide content > Guide / Padding row > padding/24 · 24px | padding/12 · 12px | Noto Sans KR Bold / 16px / 24px / #152238 |
| I1332:235;121:1530 | Guide body > Padding > Guide content > Guide / Padding row > 카드·보조 패널 내부 | 메뉴 레일 좌우 | Noto Sans KR Regular / 14px / 21px / #152238 |
| I1332:236;121:1527 | Guide body > Padding > Guide content > Guide / Padding row > padding/24 · 24px | padding/16 · 16px | Noto Sans KR Bold / 16px / 24px / #152238 |
| I1332:236;121:1530 | Guide body > Padding > Guide content > Guide / Padding row > 카드·보조 패널 내부 | 답변 기록 카드 내부 | Noto Sans KR Regular / 14px / 21px / #152238 |
| I1332:237;121:1527 | Guide body > Padding > Guide content > Guide / Padding row > padding/24 · 24px | padding/24 · 24px | Noto Sans KR Bold / 16px / 24px / #152238 |
| I1332:237;121:1530 | Guide body > Padding > Guide content > Guide / Padding row > 카드·보조 패널 내부 | 보조 패널 / 입력 카드 내부 | Noto Sans KR Regular / 14px / 21px / #152238 |
| I1332:238;121:1527 | Guide body > Padding > Guide content > Guide / Padding row > padding/24 · 24px | padding/32 · 32px | Noto Sans KR Bold / 16px / 24px / #152238 |
| I1332:238;121:1530 | Guide body > Padding > Guide content > Guide / Padding row > 카드·보조 패널 내부 | 주 작업 패널 내부 | Noto Sans KR Regular / 14px / 21px / #152238 |
| 1332:239 | Guide body > Padding > Guide content > 메뉴 L/R12·T/B24 / 주 패널 Padding32 / 보조 Padding24 / 코칭 Y128·단일 폼 Y224 / 하단 최소32 | 메뉴 L/R12·T/B24 / 주 패널 Padding32 / 보조 Padding24 / 코칭 Y128·단일 폼 Y224 / 하단 최소32 | Noto Sans KR Regular / 16px / 24px / #152238 |
| 1332:240 | Guide body > Padding > Guide content > 4px는 메뉴 아이콘–라벨의 갭입니다. 사용처가 없는 2·10·20·40·64·80px 값을 추가하지 않습니다. | 4px는 메뉴 아이콘–라벨의 갭입니다. 사용처가 없는 2·10·20·40·64·80px 값을 추가하지 않습니다. | Noto Sans KR Regular / 16px / 24px / #152238 |
| 1332:243 | Guide body > Grid Examples > Section label > Screen & Rules | Screen & Rules | Noto Sans KR Bold / 24px / 38px / #152238 || 1332:244 | Guide body > Grid Examples > Section label > 데스크톱 기준 화면에서 외곽 여백·패널 패딩·컬럼을 구분합니다. 치수선과 좌표를 함께 확인합니다. | 데스크톱 기준 화면에서 외곽 여백·패널 패딩·컬럼을 구분합니다. 치수선과 좌표를 함께 확인합니다. | Noto Sans KR Regular / 14px / 22px / #152238 |
| 1332:247 | Guide body > Grid Examples > Guide content > Desktop · dimensioned > Desktop · 전체 화면과 패널 내부를 나누어 읽기 | Desktop · 전체 화면과 패널 내부를 나누어 읽기 | Noto Sans KR Bold / 24px / auto / #152238 |
| 1332:249 | Guide body > Grid Examples > Guide content > Desktop · dimensioned > Overall dimensions > 전체 화면에서 그리드의 위치 | 전체 화면에서 그리드의 위치 | Noto Sans KR Regular / 18px / 27px / #152238 |
| 1332:253 | Guide body > Grid Examples > Guide content > Desktop · dimensioned > Overall dimensions > 전체 화면 1512px | 전체 화면 1512px | Noto Sans KR Regular / 16px / 24px / #0056FF |
| 1332:255 | Guide body > Grid Examples > Guide content > Desktop · dimensioned > Overall dimensions > 메뉴 96px | 메뉴 ⏎ 96px | Noto Sans KR Regular / 14px / 21px / #152238 |
| 1332:257 | Guide body > Grid Examples > Guide content > Desktop · dimensioned > Overall dimensions > 주 작업 패널 936px | 주 작업 패널 936px | Noto Sans KR Regular / 20px / 30px / #152238 |
| 1332:259 | Guide body > Grid Examples > Guide content > Desktop · dimensioned > Overall dimensions > 12컬럼 적용 영역 · 872px | 12컬럼 적용 영역 · 872px | Noto Sans KR Regular / 18px / 27px / #152238 |
| 1332:261 | Guide body > Grid Examples > Guide content > Desktop · dimensioned > Overall dimensions > 보조 패널 300px | 보조 패널 ⏎ 300px | Noto Sans KR Regular / 18px / 27px / #152238 |
| 1332:265 | Guide body > Grid Examples > Guide content > Desktop · dimensioned > Overall dimensions > 78px | 78px | Noto Sans KR Regular / 16px / 24px / #0056FF |
| 1332:269 | Guide body > Grid Examples > Guide content > Desktop · dimensioned > Overall dimensions > 24px | 24px | Noto Sans KR Regular / 16px / 24px / #0056FF |
| 1332:273 | Guide body > Grid Examples > Guide content > Desktop · dimensioned > Overall dimensions > 78px | 78px | Noto Sans KR Regular / 16px / 24px / #0056FF |
| 1332:274 | Guide body > Grid Examples > Guide content > Desktop · dimensioned > Overall dimensions > 작업 공간 바깥 여백 | 작업 공간 바깥 여백 | Noto Sans KR Regular / 14px / 21px / #152238 |
| 1332:275 | Guide body > Grid Examples > Guide content > Desktop · dimensioned > Overall dimensions > 패널 사이 간격 | 패널 사이 간격 | Noto Sans KR Regular / 14px / 21px / #152238 |
| 1332:276 | Guide body > Grid Examples > Guide content > Desktop · dimensioned > Overall dimensions > 오른쪽 바깥 여백 | 오른쪽 바깥 여백 | Noto Sans KR Regular / 14px / 21px / #152238 |
| 1332:278 | Guide body > Grid Examples > Guide content > Desktop · dimensioned > Desktop grid dimensions > 주 작업 패널 확대 · 패딩과 컬럼 | 주 작업 패널 확대 · 패딩과 컬럼 | Noto Sans KR Regular / 18px / 27px / #152238 |
| 1332:295 | Guide body > Grid Examples > Guide content > Desktop · dimensioned > Desktop grid dimensions > 패널 936px | 패널 936px | Noto Sans KR Regular / 16px / 24px / #0056FF |
| 1332:299 | Guide body > Grid Examples > Guide content > Desktop · dimensioned > Desktop grid dimensions > Padding 32 | Padding 32 | Noto Sans KR Regular / 16px / 24px / #0056FF |
| 1332:303 | Guide body > Grid Examples > Guide content > Desktop · dimensioned > Desktop grid dimensions > Column 50.67 | Column 50.67 | Noto Sans KR Regular / 16px / 24px / #0056FF |
| 1332:307 | Guide body > Grid Examples > Guide content > Desktop · dimensioned > Desktop grid dimensions > Gutter 24 | Gutter 24 | Noto Sans KR Regular / 16px / 24px / #0056FF |
| 1332:311 | Guide body > Grid Examples > Guide content > Desktop · dimensioned > Desktop grid dimensions > Padding 32 | Padding 32 | Noto Sans KR Regular / 16px / 24px / #0056FF |
| 1332:315 | Guide body > Grid Examples > Guide content > Desktop · dimensioned > Desktop grid dimensions > 그리드 너비 872px · 12 Columns · Stretch | 그리드 너비 872px · 12 Columns · Stretch | Noto Sans KR Regular / 16px / 24px / #0056FF |
| 1332:316 | Guide body > Grid Examples > Guide content > Desktop · dimensioned > Desktop grid dimensions > 32 + 872 + 32 = 936px / 12 × 50.67 + 11 × 24 ≈ 872px | 32 + 872 + 32 = 936px     /     12 × 50.67 + 11 × 24 ≈ 872px | Noto Sans KR Regular / 16px / 24px / #152238 || 1332:318 | Guide body > Grid Examples > Guide content > 05 / Visual spans > 카드 배치 · 872px 내부 영역 | 카드 배치 · 872px 내부 영역 | Noto Sans KR Bold / 24px / 36px / #152238 |
| 1332:321 | Guide body > Grid Examples > Guide content > 05 / Visual spans > Card span > Card 872 > 872px | 872px | Noto Sans KR Bold / 18px / 27px / #152238 |
| 1332:324 | Guide body > Grid Examples > Guide content > 05 / Visual spans > Card span > Card 424 > 424px | 424px | Noto Sans KR Bold / 18px / 27px / #152238 |
| 1332:326 | Guide body > Grid Examples > Guide content > 05 / Visual spans > Card span > Card 424 > 424px | 424px | Noto Sans KR Bold / 18px / 27px / #152238 |
| 1332:329 | Guide body > Grid Examples > Guide content > 05 / Visual spans > Card span > Card 274.6667 > 274.67px | 274.67px | Noto Sans KR Bold / 18px / 27px / #152238 |
| 1332:331 | Guide body > Grid Examples > Guide content > 05 / Visual spans > Card span > Card 274.6667 > 274.67px | 274.67px | Noto Sans KR Bold / 18px / 27px / #152238 |
| 1332:333 | Guide body > Grid Examples > Guide content > 05 / Visual spans > Card span > Card 274.6667 > 274.67px | 274.67px | Noto Sans KR Bold / 18px / 27px / #152238 |
| 1332:336 | Guide body > Grid Examples > Guide content > 05 / Visual spans > Card span > Card 200 > 200px | 200px | Noto Sans KR Bold / 18px / 27px / #152238 |
| 1332:338 | Guide body > Grid Examples > Guide content > 05 / Visual spans > Card span > Card 200 > 200px | 200px | Noto Sans KR Bold / 18px / 27px / #152238 |
| 1332:340 | Guide body > Grid Examples > Guide content > 05 / Visual spans > Card span > Card 200 > 200px | 200px | Noto Sans KR Bold / 18px / 27px / #152238 |
| 1332:342 | Guide body > Grid Examples > Guide content > 05 / Visual spans > Card span > Card 200 > 200px | 200px | Noto Sans KR Bold / 18px / 27px / #152238 |
| 1332:343 | Guide body > Grid Examples > Guide content > 05 / Visual spans > 카드 사이 간격은 모두 24px입니다. 긴 설명은 2열, 짧은 작업·지표는 3~4열을 사용합니다. | 카드 사이 간격은 모두 24px입니다. 긴 설명은 2열, 짧은 작업·지표는 3~4열을 사용합니다. | Noto Sans KR Regular / 16px / 24px / #152238 |
| 1332:345 | Guide body > Grid Examples > Guide content > 06 / Visual panel states > 보조 패널 열림·닫힘 | 보조 패널 열림·닫힘 | Noto Sans KR Bold / 24px / 36px / #152238 |
| 1332:346 | Guide body > Grid Examples > Guide content > 06 / Visual panel states > 코칭형 · 작업 X174·Y128 / 936 / 간격24 / 보조300 | 코칭형 · 작업 X174·Y128 / 936 / 간격24 / 보조300 | Noto Sans KR Bold / 18px / 27px / #152238 |
| 1332:349 | Guide body > Grid Examples > Guide content > 06 / Visual panel states > State > Panel > 936px | 936px | Noto Sans KR Bold / 20px / 30px / #152238 |
| 1332:351 | Guide body > Grid Examples > Guide content > 06 / Visual panel states > State > Panel > 300px | 300px | Noto Sans KR Bold / 20px / 30px / #152238 |
| 1332:352 | Guide body > Grid Examples > Guide content > 06 / Visual panel states > 단일 폼 · 작업 X336·Y224 / 936 / 좌우 여백240 | 단일 폼 · 작업 X336·Y224 / 936 / 좌우 여백240 | Noto Sans KR Bold / 18px / 27px / #152238 |
| 1332:355 | Guide body > Grid Examples > Guide content > 06 / Visual panel states > State > Panel > 936px | 936px | Noto Sans KR Bold / 20px / 30px / #152238 |
| 1332:356 | Guide body > Grid Examples > Guide content > 06 / Visual panel states > 로고 헤더를 포함한 기준: 코칭은 작업·보조 패널 Y128에 나란히, 단일 폼은 Y224. 작업 폭936·내부872는 공통입니다. 홈·과제 선택은 상단 제목 영역을 유지하고 카드와 버튼만 내부 기준선에 맞춥니다. | 로고 헤더를 포함한 기준: 코칭은 작업·보조 패널 Y128에 나란히, 단일 폼은 Y224. 작업 폭936·내부872는 공통입니다. 홈·과제 선택은 상단 제목 영역을 유지하고 카드와 버튼만 내부 기준선에 맞춥니다. | Noto Sans KR Regular / 16px / 24px / #152238 |
| 1332:357 | Guide body > Grid Examples > Guide content > 참고: 스타일가이드_레이아웃의 Gap·Padding 구분과 Grid and indention의 간격·기기별 도식 구성. 수치는 AX STUDIO LF 기반 기준으로 재정의했습니다. | 참고: 스타일가이드_레이아웃의 Gap·Padding 구분과 Grid and indention의 간격·기기별 도식 구성. 수치는 AX STUDIO LF 기반 기준으로 재정의했습니다. | Noto Sans KR Regular / 14px / 22px / #152238 |
| 1332:360 | Guide body > Reading > Section label > Reading | Reading | Noto Sans KR Bold / 24px / 38px / #152238 |
| 1332:361 | Guide body > Reading > Section label > 패널 너비와 실제 읽는 본문 너비를 분리합니다. | 패널 너비와 실제 읽는 본문 너비를 분리합니다. | Noto Sans KR Regular / 14px / 22px / #475569 || I1332:364;106:854 | Guide body > Reading > Guide content > Reading rules > LF Layout / Spec row > 항목 | 긴 AI 본문 | Noto Sans KR Bold / 16px / 26px / #152238 |
| I1332:364;106:855 | Guide body > Reading > Guide content > Reading rules > LF Layout / Spec row > 값 | 최대 720px / 좁은 화면에서는 가용 너비에 맞춰 축소 | Noto Sans KR Regular / 16px / 26px / #475569 |
| I1332:365;106:854 | Guide body > Reading > Guide content > Reading rules > LF Layout / Spec row > 항목 | 질문·입력 영역 | Noto Sans KR Bold / 16px / 26px / #152238 |
| I1332:365;106:855 | Guide body > Reading > Guide content > Reading rules > LF Layout / Spec row > 값 | 폼·선택지는 내부 가용 폭 최대872px / 긴 AI 본문만 최대720px | Noto Sans KR Regular / 16px / 26px / #475569 |
| I1332:366;106:854 | Guide body > Reading > Guide content > Reading rules > LF Layout / Spec row > 항목 | 정렬 | Noto Sans KR Bold / 16px / 26px / #152238 |
| I1332:366;106:855 | Guide body > Reading > Guide content > Reading rules > LF Layout / Spec row > 값 | 코칭·결과물은 패널 내부 왼쪽 시작선을 공유 | Noto Sans KR Regular / 16px / 26px / #475569 |
| I1332:367;106:854 | Guide body > Reading > Guide content > Reading rules > LF Layout / Spec row > 항목 | 본문 흐름 | Noto Sans KR Bold / 16px / 26px / #152238 |
| I1332:367;106:855 | Guide body > Reading > Guide content > Reading rules > LF Layout / Spec row > 값 | 16/26px · 문단 간격 16px · 긴 본문 말줄임 금지 | Noto Sans KR Regular / 16px / 26px / #475569 |
| I1332:368;106:854 | Guide body > Reading > Guide content > Reading rules > LF Layout / Spec row > 항목 | 패널 닫힘 | Noto Sans KR Bold / 16px / 26px / #152238 |
| I1332:368;106:855 | Guide body > Reading > Guide content > Reading rules > LF Layout / Spec row > 값 | 작업 창936px 상한 유지 / 메뉴 이후 공간에서 가운데 정렬 / 1512 기준 X336 | Noto Sans KR Regular / 16px / 26px / #475569 |
| I1332:369;106:854 | Guide body > Reading > Guide content > Reading rules > LF Layout / Spec row > 항목 | 스크롤 | Noto Sans KR Bold / 16px / 26px / #152238 |
| I1332:369;106:855 | Guide body > Reading > Guide content > Reading rules > LF Layout / Spec row > 값 | 내용 높이 자동 확장 · 화면 하단의 버튼이나 고정 영역에 가리지 않음 | Noto Sans KR Regular / 16px / 26px / #475569 |
| 1332:372 | Guide body > Desktop Resize > Section label > Desktop Resize | Desktop Resize | Noto Sans KR Bold / 24px / 36px / #152238 |
| 1332:373 | Guide body > Desktop Resize > Section label > 데스크톱 창 너비에 따라 작업 패널을 조정합니다. 모바일 규격은 이번 범위에 포함하지 않습니다. | 데스크톱 창 너비에 따라 작업 패널을 조정합니다. 모바일 규격은 이번 범위에 포함하지 않습니다. | Noto Sans KR Regular / 14px / 21px / #152238 |
| 1332:376 | Guide body > Desktop Resize > Guide content > Desktop widths > 보조 패널 열림 · 고정 영역과 유동 영역 | 보조 패널 열림 · 고정 영역과 유동 영역 | Noto Sans KR Bold / 24px / 36px / #152238 |
| 1332:378 | Guide body > Desktop Resize > Guide content > Desktop widths > Specification > 1512px 기준 | 1512px 기준 | Noto Sans KR Bold / 16px / 24px / #152238 |
| 1332:379 | Guide body > Desktop Resize > Guide content > Desktop widths > Specification > 메뉴 96 + 좌우 여백 156 + 작업 936 + 간격 24 + 보조 300 | 메뉴 96 + 좌우 여백 156 + 작업 936 + 간격 24 + 보조 300 | Noto Sans KR Regular / 16px / 24px / #152238 |
| 1332:381 | Guide body > Desktop Resize > Guide content > Desktop widths > Specification > 1440px 창 | 1440px 창 | Noto Sans KR Bold / 16px / 24px / #152238 |
| 1332:382 | Guide body > Desktop Resize > Guide content > Desktop widths > Specification > 메뉴 96 + 좌우 여백 84 + 작업 936 + 간격 24 + 보조 300 | 메뉴 96 + 좌우 여백 84 + 작업 936 + 간격 24 + 보조 300 | Noto Sans KR Regular / 16px / 24px / #152238 |
| 1332:384 | Guide body > Desktop Resize > Guide content > Desktop widths > Specification > 1280px 창 | 1280px 창 | Noto Sans KR Bold / 16px / 24px / #152238 |
| 1332:385 | Guide body > Desktop Resize > Guide content > Desktop widths > Specification > 메뉴 96 + 좌우 여백 64 + 작업 796 + 간격 24 + 보조 300 | 메뉴 96 + 좌우 여백 64 + 작업 796 + 간격 24 + 보조 300 | Noto Sans KR Regular / 16px / 24px / #152238 |
| 1332:387 | Guide body > Desktop Resize > Guide content > Desktop widths > Specification > 1280px 미만 | 1280px 미만 | Noto Sans KR Bold / 16px / 24px / #152238 |
| 1332:388 | Guide body > Desktop Resize > Guide content > Desktop widths > Specification > 보조 패널을 접고 필요할 때 별도 패널로 표시 | 보조 패널을 접고 필요할 때 별도 패널로 표시 | Noto Sans KR Regular / 16px / 24px / #152238 || 1332:390 | Guide body > Desktop Resize > Guide content > Desktop widths > Specification > 계산식 | 계산식 | Noto Sans KR Bold / 16px / 24px / #152238 |
| 1332:391 | Guide body > Desktop Resize > Guide content > Desktop widths > Specification > 주 작업 너비 = min(936px, 창 너비 − 484px) · 바깥 여백 최소 32px | 주 작업 너비 = min(936px, 창 너비 − 484px) · 바깥 여백 최소 32px | Noto Sans KR Regular / 16px / 24px / #152238 |
| 1332:393 | Guide body > Desktop Resize > Guide content > Panel closed > 보조 패널 닫힘 · 작업 공간 확장 | 보조 패널 닫힘 · 작업 공간 확장 | Noto Sans KR Bold / 24px / 36px / #152238 |
| 1332:395 | Guide body > Desktop Resize > Guide content > Panel closed > Specification > 1512px 기준 | 1512px 기준 | Noto Sans KR Bold / 16px / 24px / #152238 |
| 1332:396 | Guide body > Desktop Resize > Guide content > Panel closed > Specification > 작업 936 / 내부 872 / 바깥 여백 240씩 / 작업 X336 | 작업 936 / 내부 872 / 바깥 여백 240씩 / 작업 X336 | Noto Sans KR Regular / 16px / 24px / #152238 |
| 1332:398 | Guide body > Desktop Resize > Guide content > Panel closed > Specification > 1440px 창 | 1440px 창 | Noto Sans KR Bold / 16px / 24px / #152238 |
| 1332:399 | Guide body > Desktop Resize > Guide content > Panel closed > Specification > 작업 936 / 내부 872 / 바깥 여백 204씩 / 작업 X300 | 작업 936 / 내부 872 / 바깥 여백 204씩 / 작업 X300 | Noto Sans KR Regular / 16px / 24px / #152238 |
| 1332:401 | Guide body > Desktop Resize > Guide content > Panel closed > Specification > 1280px 창 | 1280px 창 | Noto Sans KR Bold / 16px / 24px / #152238 |
| 1332:402 | Guide body > Desktop Resize > Guide content > Panel closed > Specification > 작업 936 / 내부 872 / 바깥 여백 124씩 / 작업 X220 | 작업 936 / 내부 872 / 바깥 여백 124씩 / 작업 X220 | Noto Sans KR Regular / 16px / 24px / #152238 |
| 1332:404 | Guide body > Desktop Resize > Guide content > Panel closed > Specification > 계산식 | 계산식 | Noto Sans KR Bold / 16px / 24px / #152238 |
| 1332:405 | Guide body > Desktop Resize > Guide content > Panel closed > Specification > 주 작업 너비 = min(936px, 창 너비 − 160px) · 남는 공간 가운데 정렬 | 주 작업 너비 = min(936px, 창 너비 − 160px) · 남는 공간 가운데 정렬 | Noto Sans KR Regular / 16px / 24px / #152238 |
| 1332:407 | Guide body > Desktop Resize > Guide content > Panel closed > Specification > 읽기 영역 | 읽기 영역 | Noto Sans KR Bold / 16px / 24px / #152238 |
| 1332:408 | Guide body > Desktop Resize > Guide content > Panel closed > Specification > 패널이 넓어져도 긴 본문 최대 720px은 유지 | 패널이 넓어져도 긴 본문 최대 720px은 유지 | Noto Sans KR Regular / 16px / 24px / #152238 |
| 1332:409 | Guide body > Desktop Resize > Guide content > 위 값은 데스크톱 설계 기준입니다. 창 축소·텍스트 확대 시 내용이 잘리면 패널을 접고 세로 흐름으로 조정합니다. | 위 값은 데스크톱 설계 기준입니다. 창 축소·텍스트 확대 시 내용이 잘리면 패널을 접고 세로 흐름으로 조정합니다. | Noto Sans KR Regular / 16px / 24px / #152238 |
| 1332:412 | Guide body > Figma Setup > Section label > Figma Setup | Figma Setup | Noto Sans KR Bold / 24px / 38px / #152238 |
| 1332:413 | Guide body > Figma Setup > Section label > 메뉴는 고정 너비, 작업 공간은 Fill로 두고 작업 패널은 최대936px으로 제한합니다. | 메뉴는 고정 너비, 작업 공간은 Fill로 두고 작업 패널은 최대936px으로 제한합니다. | Noto Sans KR Regular / 14px / 22px / #475569 |
| I1332:416;106:854 | Guide body > Figma Setup > Guide content > Auto layout > LF Layout / Spec row > 항목 | Desktop frame | Noto Sans KR Bold / 16px / 26px / #152238 |
| I1332:416;106:855 | Guide body > Figma Setup > Guide content > Auto layout > LF Layout / Spec row > 값 | 1512 × 982 / Horizontal / Gap 0 / Canvas | Noto Sans KR Regular / 16px / 26px / #475569 |
| I1332:417;106:854 | Guide body > Figma Setup > Guide content > Auto layout > LF Layout / Spec row > 항목 | Global navigation | Noto Sans KR Bold / 16px / 26px / #152238 |
| I1332:417;106:855 | Guide body > Figma Setup > Guide content > Auto layout > LF Layout / Spec row > 값 | Fixed width 96 / Fill height | Noto Sans KR Regular / 16px / 26px / #475569 |
| I1332:418;106:854 | Guide body > Figma Setup > Guide content > Auto layout > LF Layout / Spec row > 항목 | Workspace | Noto Sans KR Bold / 16px / 26px / #152238 |
| I1332:418;106:855 | Guide body > Figma Setup > Guide content > Auto layout > LF Layout / Spec row > 값 | L/R: 보조 있음78·없음240 / 코칭 Y128·단일 폼 Y224 / 하단 최소32 | Noto Sans KR Regular / 16px / 26px / #475569 || I1332:419;106:854 | Guide body > Figma Setup > Guide content > Auto layout > LF Layout / Spec row > 항목 | Panel row | Noto Sans KR Bold / 16px / 26px / #152238 |
| I1332:419;106:855 | Guide body > Figma Setup > Guide content > Auto layout > LF Layout / Spec row > 값 | Horizontal / Gap 24 / 상단 정렬 | Noto Sans KR Regular / 16px / 26px / #475569 |
| I1332:420;106:854 | Guide body > Figma Setup > Guide content > Auto layout > LF Layout / Spec row > 항목 | Main work panel | Noto Sans KR Bold / 16px / 26px / #152238 |
| I1332:420;106:855 | Guide body > Figma Setup > Guide content > Auto layout > LF Layout / Spec row > 값 | 가용 폭 안에서 최대936 / Padding32 / 내용에 따라 높이 확장 | Noto Sans KR Regular / 16px / 26px / #475569 |
| I1332:421;106:854 | Guide body > Figma Setup > Guide content > Auto layout > LF Layout / Spec row > 항목 | Context panel | Noto Sans KR Bold / 16px / 26px / #152238 |
| I1332:421;106:855 | Guide body > Figma Setup > Guide content > Auto layout > LF Layout / Spec row > 값 | Fixed width 300 / Padding 24 / 열림·닫힘 상태 분리 | Noto Sans KR Regular / 16px / 26px / #475569 |
| I1332:422;106:854 | Guide body > Figma Setup > Guide content > Auto layout > LF Layout / Spec row > 항목 | Main inner grid | Noto Sans KR Bold / 16px / 26px / #152238 |
| I1332:422;106:855 | Guide body > Figma Setup > Guide content > Auto layout > LF Layout / Spec row > 값 | 12 Columns / Stretch / Gutter 24 / Margin 0 | Noto Sans KR Regular / 16px / 26px / #475569 |
| I1332:423;106:854 | Guide body > Figma Setup > Guide content > Auto layout > LF Layout / Spec row > 항목 | Start container | Noto Sans KR Bold / 16px / 26px / #152238 |
| I1332:423;106:855 | Guide body > Figma Setup > Guide content > Auto layout > LF Layout / Spec row > 값 | 최대936 / 메뉴 제외 영역 기준 가운데 정렬 / P03 원본 크기 유지 | Noto Sans KR Regular / 16px / 26px / #475569 |
| 1332:424 | Guide body > Figma Setup > Guide content > 고정 높이의 화면 프레임 안에서는 스크롤 영역을 별도로 설정합니다. Grid는 정렬 기준이며 Auto Layout은 실제 크기와 간격의 동작을 담당합니다. | 고정 높이의 화면 프레임 안에서는 스크롤 영역을 별도로 설정합니다. Grid는 정렬 기준이며 Auto Layout은 실제 크기와 간격의 동작을 담당합니다. | Noto Sans KR Regular / 16px / 26px / #475569 |
| 1332:427 | Guide body > Validation > Section label > Check | Check | Noto Sans KR Bold / 24px / 38px / #152238 |
| 1332:428 | Guide body > Validation > Section label > 기존안과 LF를 보존하고, 적용 화면을 통해 새 기준을 검증합니다. | 기존안과 LF를 보존하고, 적용 화면을 통해 새 기준을 검증합니다. | Noto Sans KR Regular / 14px / 22px / #475569 |
| 1332:431 | Guide body > Validation > Guide content > Changes and checks > 치수: 메뉴96 / 작업936 / 보조300 / 간격24 / 내부872 / 코칭 Y128·단일 폼 Y224 | 치수: 메뉴96 / 작업936 / 보조300 / 간격24 / 내부872 / 코칭 Y128·단일 폼 Y224 | Noto Sans KR Bold / 18px / 29px / #152238 |
| 1332:432 | Guide body > Validation > Guide content > Changes and checks > 정렬: 입력·카드·행동 행의 좌우 기준선 일치 / 버튼 높이48 / 줄바꿈·내용 증가 확인 | 정렬: 입력·카드·행동 행의 좌우 기준선 일치 / 버튼 높이48 / 줄바꿈·내용 증가 확인 | Noto Sans KR Regular / 16px / 26px / #475569 |
| 1332:433 | Guide body > Validation > Guide content > Changes and checks > 검증 대상 · 시작 화면 / 코칭 / 긴 결과물 / 데스크톱 1512·1440·1280px / 200% 텍스트 확대 / 패널 접기 / 키보드 접근 시 가림 여부 | 검증 대상 · 시작 화면 / 코칭 / 긴 결과물 / 데스크톱 1512·1440·1280px / 200% 텍스트 확대 / 패널 접기 / 키보드 접근 시 가림 여부 | Noto Sans KR Regular / 16px / 26px / #475569 |
| 1332:434 | Guide body > Validation > Guide content > Changes and checks > 로고 헤더 반영 수정안 · 2026.11.29 · 원본 보존 / 실제 반응형·접근성 검증은 별도 | 로고 헤더 반영 수정안 · 2026.11.29 · 원본 보존 / 실제 반응형·접근성 검증은 별도 | Noto Sans KR Bold / 14px / 22px / #0056FF |

#### 원본 구성 요소

| 원본 ID | 컴포넌트/인스턴스 | 규격 px | 원본 |
|---|---|---|---|
| 1332:165 | Guide body > App Shell > Guide content > Shell diagram > Scaled shell > LF Layout / Diagram block | 75.68×260 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1332-152) |
| 1332:168 | Guide body > App Shell > Guide content > Shell diagram > Scaled shell > Work area diagram > Panels > LF Layout / Diagram block | 737.9×260 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1332-152) |
| 1332:169 | Guide body > App Shell > Guide content > Shell diagram > Scaled shell > Work area diagram > Panels > LF Layout / Diagram block | 236.51×260 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1332-152) || 1332:175 | Guide body > App Shell > Guide content > Shell diagram / 오른쪽 패널 없음 > Scaled shell > LF Layout / Diagram block | 75.68×260 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1332-152) |
| 1332:178 | Guide body > App Shell > Guide content > Shell diagram / 오른쪽 패널 없음 > Scaled shell > Work area diagram > Panels > LF Layout / Diagram block | 737.9×260 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1332-152) |
| 1332:182 | Guide body > App Shell > Guide content > Reference coordinates > LF Layout / Spec row | 1192×50 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1332-152) |
| 1332:183 | Guide body > App Shell > Guide content > Reference coordinates > LF Layout / Spec row | 1192×50 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1332-152) |
| 1332:184 | Guide body > App Shell > Guide content > Reference coordinates > LF Layout / Spec row | 1192×50 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1332-152) |
| 1332:185 | Guide body > App Shell > Guide content > Reference coordinates > LF Layout / Spec row | 1192×50 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1332-152) |
| 1332:186 | Guide body > App Shell > Guide content > Reference coordinates > 닫힘 상태 · 위치와 여백 | 1192×50 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1332-152) |
| 1335:309 | Guide body > Logo & Alignment > 로고 헤더 · 도식과 정렬 규칙 > 내부 정렬 실제 크기 · 936 > Frame > Button / Action | 160×48 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1332-152) |
| 1332:195 | Guide body > Content Grid > Guide content > Inner grid > 12 columns > LF Layout / Diagram block | 84.67×112 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1332-152) |
| 1332:196 | Guide body > Content Grid > Guide content > Inner grid > 12 columns > LF Layout / Diagram block | 84.67×112 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1332-152) |
| 1332:197 | Guide body > Content Grid > Guide content > Inner grid > 12 columns > LF Layout / Diagram block | 84.67×112 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1332-152) |
| 1332:198 | Guide body > Content Grid > Guide content > Inner grid > 12 columns > LF Layout / Diagram block | 84.67×112 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1332-152) |
| 1332:199 | Guide body > Content Grid > Guide content > Inner grid > 12 columns > LF Layout / Diagram block | 84.67×112 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1332-152) |
| 1332:200 | Guide body > Content Grid > Guide content > Inner grid > 12 columns > LF Layout / Diagram block | 84.67×112 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1332-152) |
| 1332:201 | Guide body > Content Grid > Guide content > Inner grid > 12 columns > LF Layout / Diagram block | 84.67×112 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1332-152) |
| 1332:202 | Guide body > Content Grid > Guide content > Inner grid > 12 columns > LF Layout / Diagram block | 84.67×112 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1332-152) |
| 1332:203 | Guide body > Content Grid > Guide content > Inner grid > 12 columns > LF Layout / Diagram block | 84.67×112 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1332-152) |
| 1332:204 | Guide body > Content Grid > Guide content > Inner grid > 12 columns > LF Layout / Diagram block | 84.67×112 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1332-152) |
| 1332:205 | Guide body > Content Grid > Guide content > Inner grid > 12 columns > LF Layout / Diagram block | 84.67×112 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1332-152) |
| 1332:206 | Guide body > Content Grid > Guide content > Inner grid > 12 columns > LF Layout / Diagram block | 84.67×112 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1332-152) || 1332:207 | Guide body > Content Grid > Guide content > Inner grid > LF Layout / Spec row | 1192×50 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1332-152) |
| 1332:208 | Guide body > Content Grid > Guide content > Inner grid > LF Layout / Spec row | 1192×50 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1332-152) |
| 1332:209 | Guide body > Content Grid > Guide content > Inner grid > LF Layout / Spec row | 1192×50 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1332-152) |
| 1332:210 | Guide body > Content Grid > Guide content > Inner grid > LF Layout / Spec row | 1192×50 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1332-152) |
| 1332:211 | Guide body > Content Grid > Guide content > Inner grid > LF Layout / Spec row | 1192×50 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1332-152) |
| 1332:220 | Guide body > Gap > Guide content > Guide / Gap row | 1192×100 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1332-152) |
| 1332:221 | Guide body > Gap > Guide content > Guide / Gap row | 1192×100 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1332-152) |
| 1332:222 | Guide body > Gap > Guide content > Guide / Gap row | 1192×100 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1332-152) |
| 1332:223 | Guide body > Gap > Guide content > Guide / Gap row | 1192×100 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1332-152) |
| 1332:224 | Guide body > Gap > Guide content > Guide / Gap row | 1192×100 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1332-152) |
| 1332:225 | Guide body > Gap > Guide content > Guide / Gap row | 1192×100 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1332-152) |
| 1332:226 | Guide body > Gap > Guide content > Guide / Gap row | 1192×100 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1332-152) |
| 1332:234 | Guide body > Padding > Guide content > Guide / Padding row | 1192×100 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1332-152) |
| 1332:235 | Guide body > Padding > Guide content > Guide / Padding row | 1192×100 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1332-152) |
| 1332:236 | Guide body > Padding > Guide content > Guide / Padding row | 1192×100 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1332-152) |
| 1332:237 | Guide body > Padding > Guide content > Guide / Padding row | 1192×100 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1332-152) |
| 1332:238 | Guide body > Padding > Guide content > Guide / Padding row | 1192×100 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1332-152) |
| 1332:364 | Guide body > Reading > Guide content > Reading rules > LF Layout / Spec row | 1192×50 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1332-152) |
| 1332:365 | Guide body > Reading > Guide content > Reading rules > LF Layout / Spec row | 1192×50 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1332-152) |
| 1332:366 | Guide body > Reading > Guide content > Reading rules > LF Layout / Spec row | 1192×50 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1332-152) |
| 1332:367 | Guide body > Reading > Guide content > Reading rules > LF Layout / Spec row | 1192×50 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1332-152) |
| 1332:368 | Guide body > Reading > Guide content > Reading rules > LF Layout / Spec row | 1192×50 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1332-152) |
| 1332:369 | Guide body > Reading > Guide content > Reading rules > LF Layout / Spec row | 1192×50 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1332-152) |
| 1332:416 | Guide body > Figma Setup > Guide content > Auto layout > LF Layout / Spec row | 1192×50 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1332-152) || 1332:417 | Guide body > Figma Setup > Guide content > Auto layout > LF Layout / Spec row | 1192×50 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1332-152) |
| 1332:418 | Guide body > Figma Setup > Guide content > Auto layout > LF Layout / Spec row | 1192×50 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1332-152) |
| 1332:419 | Guide body > Figma Setup > Guide content > Auto layout > LF Layout / Spec row | 1192×50 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1332-152) |
| 1332:420 | Guide body > Figma Setup > Guide content > Auto layout > LF Layout / Spec row | 1192×50 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1332-152) |
| 1332:421 | Guide body > Figma Setup > Guide content > Auto layout > LF Layout / Spec row | 1192×50 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1332-152) |
| 1332:422 | Guide body > Figma Setup > Guide content > Auto layout > LF Layout / Spec row | 1192×50 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1332-152) |
| 1332:423 | Guide body > Figma Setup > Guide content > Auto layout > LF Layout / Spec row | 1192×50 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1332-152) |