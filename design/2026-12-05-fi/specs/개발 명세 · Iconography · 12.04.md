12.05 추가 반영 · circle-help / arrow-right이번 추가절은 기존 Iconography 명세에 두 자산의 확정 역할과 이관 정보를 더합니다. 이전 원문·규격·라이선스 기록은 보존하며, 공통 개수는 아래 최신 값을 적용합니다.

1. 확정 자산과 개수
도움말 | Icon/circle-help | 컴포넌트 3060:2097 | 24×24px | 질문·도움말 안내.
다음 이동 | Icon/arrow-right | 컴포넌트 1033:193 | 24×24px | 다음 화면·단계 이동을 나타내는 오른쪽 화살표.
기존 확정 34종에 circle-help 1종을 추가하여 총 35종입니다. arrow-right는 기존 34종 안의 컴포넌트를 재사용하고 용도를 명확히 했으므로, 36종으로 중복 집계하지 않습니다.
두 자산 모두 편집 가능한 벡터 컴포넌트이며 원본 SVG path를 사용합니다. PNG·폰트 기호·이모지로 대체하지 않습니다.

2. 공통 렌더링
viewBox 0 0 24 24 / 기본 24px / stroke-width 2 / fill none / Round linecap·linejoin / 기본 색 color/ink #152238.
코드에서는 원본 path를 유지하고 stroke를 currentColor에 연결하여 부모의 의미에 맞는 색을 적용합니다. 16·20px 렌더링은 가로·세로와 선을 비례 축소하며 내부 여백을 임의로 자르지 않습니다.
도움말은 circle-help, 일반 안내·정보는 info(1033:198)를 사용합니다. 이전 이동은 arrow-left(1048:228), 다음 이동은 arrow-right를 사용합니다. 방향을 뒤집은 뒤 접근 가능한 이름은 ‘이전’으로 남겨두는 식의 불일치를 만들지 않습니다.

3. 이번 최종 화면의 적용 범위
C01 카드 15개에는 arrow-right만 추가했습니다. 해당 화살표는 기존 카드 클릭을 설명하는 장식이며 별도 단계 이동 버튼을 만들지 않습니다.
circle-help는 공통 가이드와 컴포넌트에 등록한 자산입니다. C01 물음표 배치·hover 툴팁은 최종 대화에서 취소되었으므로 구현 대상이 아닙니다.
독립 아이콘 버튼으로 사용하는 다른 화면에서는 실제 동작 이름과 접근 가능한 클릭 영역을 제공합니다. 텍스트가 있는 카드의 장식 화살표는 중복 낭독하지 않습니다.

4. 첨부 취소 X의 제한된 색상 보정
Coaching / Reference file row (1398:10588) 안의 첨부 취소(1398:10590)만 #64748B입니다. 형태·크기·선 굵기와 제거 동작을 유지합니다. 전역 Icon/x(1033:178)와 다른 닫기 버튼의 색상은 변경하지 않습니다.

5. 개발자가 읽을 대상
아이콘 가이드: 1034:35
circle-help: https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=3060-2097
arrow-right: https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1033-193
API용 명세는 이 FRAME(3048:25116)의 일반 TEXT 레이어입니다. 프레임 이름 ‘개발 명세 · Iconography · 12.04’를 유지하고 기존 SPEC_BLOCK도 보존합니다.# Iconography · 최종 개발 명세

[개발 인계 전체 색인](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=3031-10393)

**기준일: 2026.12.04 / 최종 디자인 유지**

[원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) · [원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1083-1278)

## 자산과 규격

24×24 원본·2px 선·Round cap/join을 유지합니다. 메뉴24px, 버튼/입력20px, 부가정보16px. 축소 시 비율을 유지하고 자산 내부 여백을 잘라내지 않습니다. 최종 화면의 로컬 Icon 인스턴스/SVG를 재사용합니다.

| 역할 | 자산 의미 |
|---|---|
| 홈 | house |
| 코칭 | messages-square |
| 브랜드 | book-open |
| 결과 | archive |
| 자료 | folder-open |
| 재고 | inventory-cube |

가이드상34종은 Lucide0.468.0 기반33종+재고 자체 제작1종입니다. 페이지의 비교용 AX/Icon concept 자산을 최종 공통 아이콘으로 섞지 않습니다.

## 구현

메뉴는 한글 라벨과 함께 표시합니다. 단독 아이콘 버튼은 실제 기능의 접근 가능한 이름과48×48 클릭영역을 제공합니다. 장식 아이콘은 중복 읽기를 피합니다. 닫기·삭제·취소의 결과를 구분합니다. 활성/선택 색은 부모 컴포넌트 상태와 맞춥니다.

SVG의 currentColor·strokeWidth·viewBox를 유지하고 폰트 기호/이모지로 대체하지 않습니다. 사용하는 라이브러리의 라이선스 고지를 배포물에 포함합니다.

## 검수

20/24px 선명도, 아이콘-라벨8px(버튼)/4px(메뉴), 흰 Primary 아이콘·선택 블루 아이콘, 키보드 조작과 이름을 확인합니다.

## 기준 우선순위

최종 HF의 가시 레이어·연결된 컴포넌트 실제값 → 이 문서의 실측 보완 → 공통 가이드 순서입니다. 이전 시안·문서용 복사본·숨김 레이어를 최종 UI에 추가하지 않습니다. 구현 동작과 API 정책 제안은 실제 디자인 값과 구분합니다.

## 원본 콘텐츠 대조 · 12.04

이 절은 **이 페이지에 실제 들어 있는 가이드 설명·규칙·예시·주의사항·표 값·컴포넌트 내용**을 원본과 대조하기 위한 자료입니다. 요약에서 생략됐던 원문을 포함했고 표/버튼 인스턴스 내부까지 확인했습니다. ⏎는 원본 줄바꿈입니다.

여러 시점의 원본이 공존하므로 각 원본 제목과 본문에 적힌 ‘비교안/기존/제안/미적용/후속’ 상태도 그대로 기록합니다. 기록이 있다는 이유로 과거안을 최종 화면에 덮어쓰지 않습니다. 최종 화면과 다른 항목은 위의 차이 설명을 따릅니다. 표의 규격은 해당 **가이드 문서 자체**의 글자 규격이며 실제 제품 UI에 일괄 적용하라는 뜻이 아닙니다.

### Icon/house · 원본 항목

[원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1033-137) · 24×24px · 표시 텍스트 0개

#### 원본 구성 요소

| 원본 ID | 컴포넌트/인스턴스 | 규격 px | 원본 |
|---|---|---|---|
| 1033:137 | Icon/house | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1033-137) |

### Icon/messages-square · 원본 항목

[원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1033-141) · 24×24px · 표시 텍스트 0개

#### 원본 구성 요소

| 원본 ID | 컴포넌트/인스턴스 | 규격 px | 원본 |
|---|---|---|---|
| 1033:141 | Icon/messages-square | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1033-141) |

### Icon/book-open · 원본 항목

[원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1033-145) · 24×24px · 표시 텍스트 0개

#### 원본 구성 요소

| 원본 ID | 컴포넌트/인스턴스 | 규격 px | 원본 |
|---|---|---|---|
| 1033:145 | Icon/book-open | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1033-145) |

### Icon/archive · 원본 항목

[원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1033-150) · 24×24px · 표시 텍스트 0개

#### 원본 구성 요소

| 원본 ID | 컴포넌트/인스턴스 | 규격 px | 원본 |
|---|---|---|---|
| 1033:150 | Icon/archive | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1033-150) |

### Icon/folder-open · 원본 항목

[원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1033-153) · 24×24px · 표시 텍스트 0개

#### 원본 구성 요소

| 원본 ID | 컴포넌트/인스턴스 | 규격 px | 원본 |
|---|---|---|---|
| 1033:153 | Icon/folder-open | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1033-153) |

### Icon/search · 원본 항목

[원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1033-157) · 24×24px · 표시 텍스트 0개

#### 원본 구성 요소

| 원본 ID | 컴포넌트/인스턴스 | 규격 px | 원본 |
|---|---|---|---|
| 1033:157 | Icon/search | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1033-157) |

### Icon/plus · 원본 항목

[원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1033-161) · 24×24px · 표시 텍스트 0개

#### 원본 구성 요소

| 원본 ID | 컴포넌트/인스턴스 | 규격 px | 원본 |
|---|---|---|---|
| 1033:161 | Icon/plus | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1033-161) |

### Icon/download · 원본 항목

[원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1033-166) · 24×24px · 표시 텍스트 0개

#### 원본 구성 요소

| 원본 ID | 컴포넌트/인스턴스 | 규격 px | 원본 |
|---|---|---|---|
| 1033:166 | Icon/download | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1033-166) |

### Icon/upload · 원본 항목

[원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1033-171) · 24×24px · 표시 텍스트 0개

#### 원본 구성 요소
| 원본 ID | 컴포넌트/인스턴스 | 규격 px | 원본 |
|---|---|---|---|
| 1033:171 | Icon/upload | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1033-171) |

### Icon/check · 원본 항목

[원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1033-174) · 24×24px · 표시 텍스트 0개

#### 원본 구성 요소

| 원본 ID | 컴포넌트/인스턴스 | 규격 px | 원본 |
|---|---|---|---|
| 1033:174 | Icon/check | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1033-174) |

### Icon/x · 원본 항목

[원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1033-178) · 24×24px · 표시 텍스트 0개

#### 원본 구성 요소

| 원본 ID | 컴포넌트/인스턴스 | 규격 px | 원본 |
|---|---|---|---|
| 1033:178 | Icon/x | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1033-178) |

### Icon/settings · 원본 항목

[원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1033-182) · 24×24px · 표시 텍스트 0개

#### 원본 구성 요소

| 원본 ID | 컴포넌트/인스턴스 | 규격 px | 원본 |
|---|---|---|---|
| 1033:182 | Icon/settings | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1033-182) |

### Icon/trash-2 · 원본 항목

[원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1033-189) · 24×24px · 표시 텍스트 0개

#### 원본 구성 요소

| 원본 ID | 컴포넌트/인스턴스 | 규격 px | 원본 |
|---|---|---|---|
| 1033:189 | Icon/trash-2 | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1033-189) |

### Icon/arrow-right · 원본 항목

[원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1033-193) · 24×24px · 표시 텍스트 0개

#### 원본 구성 요소

| 원본 ID | 컴포넌트/인스턴스 | 규격 px | 원본 |
|---|---|---|---|
| 1033:193 | Icon/arrow-right | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1033-193) |

### Icon/info · 원본 항목

[원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1033-198) · 24×24px · 표시 텍스트 0개

#### 원본 구성 요소

| 원본 ID | 컴포넌트/인스턴스 | 규격 px | 원본 |
|---|---|---|---|
| 1033:198 | Icon/info | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1033-198) |

### Icon/triangle-alert · 원본 항목

[원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1033-203) · 24×24px · 표시 텍스트 0개

#### 원본 구성 요소

| 원본 ID | 컴포넌트/인스턴스 | 규격 px | 원본 |
|---|---|---|---|
| 1033:203 | Icon/triangle-alert | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1033-203) |

### AX / Docs / Icon tile · 원본 항목

[원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-28) · 360×104px · 표시 텍스트 2개

| 원본 ID | 영역·레이어 | 실제 표시 내용 | 실제 글자 규격 |
|---|---|---|---|
| 1034:33 | Labels > house | house | Noto Sans KR Bold / 18px / 27px / #152238 |
| 1034:34 | Labels > 홈 | 홈 | Noto Sans KR Regular / 16px / 24px / #475569 |

#### 원본 구성 요소

| 원본 ID | 컴포넌트/인스턴스 | 규격 px | 원본 |
|---|---|---|---|
| 1034:28 | AX / Docs / Icon tile | 360×104 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-28) |
| 1034:29 | Icon | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-28) |

### Iconography · 원본 항목

[원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) · 1640×3339px · 표시 텍스트 120개

| 원본 ID | 영역·레이어 | 실제 표시 내용 | 실제 글자 규격 |
|---|---|---|---|
| 1034:38 | Header > Iconography (아이콘) | Iconography (아이콘) | Noto Sans KR Bold / 44px / 70px / #FFFFFF |
| 1034:39 | Header > 기능과 행동을 단순한 선으로 표현합니다. 아이콘의 크기·형태·명칭을 통일하고 필요한 곳에는 레이블을 함께 제공합니다. | 기능과 행동을 단순한 선으로 표현합니다. 아이콘의 크기·형태·명칭을 통일하고 필요한 곳에는 레이블을 함께 제공합니다. | Noto Sans KR Regular / 17px / 27px / #FFFFFF |
| 1048:434 | Guide body > 확정 메뉴 아이콘 > Section label > 확정 메뉴 아이콘 | 확정 메뉴 아이콘 | Noto Sans KR Bold / 24px / 37px / #152238 |
| 1048:435 | Guide body > 확정 메뉴 아이콘 > Section label > 기존 메뉴 아이콘을 유지하고, 재고 관리만 입체 상자 추가안으로 확정합니다. | 기존 메뉴 아이콘을 유지하고, 재고 관리만 입체 상자 추가안으로 확정합니다. | Noto Sans KR Regular / 14px / 22px / #475569 |
| I1048:438;1034:33 | Guide body > 확정 메뉴 아이콘 > Guide content > 최종 메뉴 구성 > AX / Docs / Icon tile > Labels > house | house | Noto Sans KR Bold / 18px / 27px / #152238 |
| I1048:438;1034:34 | Guide body > 확정 메뉴 아이콘 > Guide content > 최종 메뉴 구성 > AX / Docs / Icon tile > Labels > 홈 | 홈 | Noto Sans KR Regular / 16px / 24px / #475569 || I1048:445;1034:33 | Guide body > 확정 메뉴 아이콘 > Guide content > 최종 메뉴 구성 > AX / Docs / Icon tile > Labels > house | messages-square | Noto Sans KR Bold / 18px / 27px / #152238 |
| I1048:445;1034:34 | Guide body > 확정 메뉴 아이콘 > Guide content > 최종 메뉴 구성 > AX / Docs / Icon tile > Labels > 홈 | 코칭 작업실 | Noto Sans KR Regular / 16px / 24px / #475569 |
| I1048:452;1034:33 | Guide body > 확정 메뉴 아이콘 > Guide content > 최종 메뉴 구성 > AX / Docs / Icon tile > Labels > house | book-open | Noto Sans KR Bold / 18px / 27px / #152238 |
| I1048:452;1034:34 | Guide body > 확정 메뉴 아이콘 > Guide content > 최종 메뉴 구성 > AX / Docs / Icon tile > Labels > 홈 | 브랜드 가이드 | Noto Sans KR Regular / 16px / 24px / #475569 |
| I1048:460;1034:33 | Guide body > 확정 메뉴 아이콘 > Guide content > 최종 메뉴 구성 > AX / Docs / Icon tile > Labels > house | archive | Noto Sans KR Bold / 18px / 27px / #152238 |
| I1048:460;1034:34 | Guide body > 확정 메뉴 아이콘 > Guide content > 최종 메뉴 구성 > AX / Docs / Icon tile > Labels > 홈 | 결과 보관함 | Noto Sans KR Regular / 16px / 24px / #475569 |
| I1048:467;1034:33 | Guide body > 확정 메뉴 아이콘 > Guide content > 최종 메뉴 구성 > AX / Docs / Icon tile > Labels > house | inventory-cube | Noto Sans KR Bold / 18px / 27px / #152238 |
| I1048:467;1034:34 | Guide body > 확정 메뉴 아이콘 > Guide content > 최종 메뉴 구성 > AX / Docs / Icon tile > Labels > 홈 | 재고 관리 | Noto Sans KR Regular / 16px / 24px / #475569 |
| I1048:474;1034:33 | Guide body > 확정 메뉴 아이콘 > Guide content > 최종 메뉴 구성 > AX / Docs / Icon tile > Labels > house | folder-open | Noto Sans KR Bold / 18px / 27px / #152238 |
| I1048:474;1034:34 | Guide body > 확정 메뉴 아이콘 > Guide content > 최종 메뉴 구성 > AX / Docs / Icon tile > Labels > 홈 | 자료실 · 해당 화면에서 사용 | Noto Sans KR Regular / 16px / 24px / #475569 |
| 1048:481 | Guide body > 확정 메뉴 아이콘 > Guide content > 메뉴는 아이콘 24px + 이름을 함께 표시합니다. 자료실이 있는 화면은 폴더를 유지하며, 재고 관리와 구분합니다. | 메뉴는 아이콘 24px + 이름을 함께 표시합니다. 자료실이 있는 화면은 폴더를 유지하며, 재고 관리와 구분합니다. | Noto Sans KR Regular / 16px / 25px / #475569 |
| 1034:42 | Guide body > 제작 기준 · 크기와 선 > Section label > 제작 기준 · 크기와 선 | 제작 기준 · 크기와 선 | Noto Sans KR Bold / 24px / 38px / #152238 |
| 1034:43 | Guide body > 제작 기준 · 크기와 선 > Section label > 24 × 24px 원본 / 선 2px / Center 정렬 / Round cap·join. 참고 이미지의 48px 제작값을 그대로 가져오지 않습니다. | 24 × 24px 원본 / 선 2px / Center 정렬 / Round cap·join. 참고 이미지의 48px 제작값을 그대로 가져오지 않습니다. | Noto Sans KR Regular / 14px / 22px / #475569 |
| 1034:51 | Guide body > 제작 기준 · 크기와 선 > Guide content > Construction > Grid > 24px 원본을 8배 확대한 설명용 도식 | 24px 원본을 8배 확대한 설명용 도식 | Noto Sans KR Regular / 16px / 24px / #475569 |
| 1034:53 | Guide body > 제작 기준 · 크기와 선 > Guide content > Construction > Rules > 형태를 유지하는 4가지 규칙 | 형태를 유지하는 4가지 규칙 | Noto Sans KR Bold / 24px / 36px / #152238 |
| 1034:54 | Guide body > 제작 기준 · 크기와 선 > Guide content > Construction > Rules > 가로·세로 비율을 유지합니다. 기능별로 하나의 아이콘을 사용합니다. 원본의 여백을 임의로 잘라내지 않습니다. 선 굵기·끝모양을 아이콘마다 섞지 않습니다. | 가로·세로 비율을 유지합니다. ⏎ 기능별로 하나의 아이콘을 사용합니다. ⏎ 원본의 여백을 임의로 잘라내지 않습니다. ⏎ 선 굵기·끝모양을 아이콘마다 섞지 않습니다. | Noto Sans KR Regular / 20px / 30px / #152238 |
| 1034:56 | Guide body > 크기와 클릭 영역 > Section label > 크기와 클릭 영역 | 크기와 클릭 영역 | Noto Sans KR Bold / 24px / 38px / #152238 |
| 1034:57 | Guide body > 크기와 클릭 영역 > Section label > 20·24px를 용도별로 사용합니다. 원본을 비례 축소하고 실제 크기에서 선명도와 시각적 중심을 확인합니다. | 16·20·24px를 용도별로 사용합니다. 원본을 비례 축소하고 실제 크기에서 선명도와 시각적 중심을 확인합니다. | Noto Sans KR Regular / 14px / 22px / #475569 |
| 1034:64 | Guide body > 크기와 클릭 영역 > Guide content > Icon sizes > Size 16 > 16px | 16px | Noto Sans KR Bold / 24px / 36px / #0056FF |
| 1034:65 | Guide body > 크기와 클릭 영역 > Guide content > Icon sizes > Size 16 > 보조 정보 | 보조 정보 | Noto Sans KR Regular / 18px / 27px / #475569 |
| 1034:71 | Guide body > 크기와 클릭 영역 > Guide content > Icon sizes > Size 20 > 20px | 20px | Noto Sans KR Bold / 24px / 36px / #0056FF |
| 1034:72 | Guide body > 크기와 클릭 영역 > Guide content > Icon sizes > Size 20 > 버튼·입력 | 버튼·입력 | Noto Sans KR Regular / 18px / 27px / #475569 |
| 1034:78 | Guide body > 크기와 클릭 영역 > Guide content > Icon sizes > Size 24 > 24px | 24px | Noto Sans KR Bold / 24px / 36px / #0056FF |
| 1034:79 | Guide body > 크기와 클릭 영역 > Guide content > Icon sizes > Size 24 > 메뉴·기본 아이콘 | 메뉴·기본 아이콘 | Noto Sans KR Regular / 18px / 27px / #475569 || 1034:85 | Guide body > 크기와 클릭 영역 > Guide content > 48px target example > 24px 도형을 48 × 48px 클릭 영역의 가운데 배치 | 24px 도형을 48 × 48px 클릭 영역의 가운데 배치 | Noto Sans KR Regular / 20px / 30px / #152238 |
| 1034:87 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Section label > 공통 아이콘 · 확정 34종 | 공통 아이콘 · 확정 34종 | Noto Sans KR Bold / 24px / 38px / #152238 |
| 1034:88 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Section label > 기존 16종 + 재고 관리 1종 + 기능 보완 17종. 33종은 Lucide 0.468.0, 재고 입체 상자는 동일 스타일로 자체 제작했습니다. | 기존 16종 + 재고 관리 1종 + 기능 보완 17종. 33종은 Lucide 0.468.0, 재고 입체 상자는 동일 스타일로 자체 제작했습니다. | Noto Sans KR Regular / 14px / 22px / #475569 |
| I1034:90;1034:33 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > Icon row 1 > AX / Docs / Icon tile > Labels > house | house | Noto Sans KR Bold / 18px / 27px / #152238 |
| I1034:90;1034:34 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > Icon row 1 > AX / Docs / Icon tile > Labels > 홈 | 홈 | Noto Sans KR Regular / 16px / 24px / #475569 |
| I1034:97;1034:33 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > Icon row 1 > AX / Docs / Icon tile > Labels > house | messages-square | Noto Sans KR Bold / 18px / 27px / #152238 |
| I1034:97;1034:34 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > Icon row 1 > AX / Docs / Icon tile > Labels > 홈 | 코칭 작업실 | Noto Sans KR Regular / 16px / 24px / #475569 |
| I1034:104;1034:33 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > Icon row 1 > AX / Docs / Icon tile > Labels > house | book-open | Noto Sans KR Bold / 18px / 27px / #152238 |
| I1034:104;1034:34 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > Icon row 1 > AX / Docs / Icon tile > Labels > 홈 | 브랜드 가이드 | Noto Sans KR Regular / 16px / 24px / #475569 |
| I1034:111;1034:33 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > Icon row 1 > AX / Docs / Icon tile > Labels > house | archive | Noto Sans KR Bold / 18px / 27px / #152238 |
| I1034:111;1034:34 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > Icon row 1 > AX / Docs / Icon tile > Labels > 홈 | 결과 보관함 | Noto Sans KR Regular / 16px / 24px / #475569 |
| I1034:119;1034:33 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > Icon row 2 > AX / Docs / Icon tile > Labels > house | folder-open | Noto Sans KR Bold / 18px / 27px / #152238 |
| I1034:119;1034:34 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > Icon row 2 > AX / Docs / Icon tile > Labels > 홈 | 자료실 | Noto Sans KR Regular / 16px / 24px / #475569 |
| I1034:126;1034:33 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > Icon row 2 > AX / Docs / Icon tile > Labels > house | search | Noto Sans KR Bold / 18px / 27px / #152238 |
| I1034:126;1034:34 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > Icon row 2 > AX / Docs / Icon tile > Labels > 홈 | 검색 | Noto Sans KR Regular / 16px / 24px / #475569 |
| I1034:133;1034:33 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > Icon row 2 > AX / Docs / Icon tile > Labels > house | plus | Noto Sans KR Bold / 18px / 27px / #152238 |
| I1034:133;1034:34 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > Icon row 2 > AX / Docs / Icon tile > Labels > 홈 | 추가 | Noto Sans KR Regular / 16px / 24px / #475569 |
| I1034:140;1034:33 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > Icon row 2 > AX / Docs / Icon tile > Labels > house | download | Noto Sans KR Bold / 18px / 27px / #152238 |
| I1034:140;1034:34 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > Icon row 2 > AX / Docs / Icon tile > Labels > 홈 | 내보내기·다운로드 | Noto Sans KR Regular / 16px / 24px / #475569 |
| I1034:148;1034:33 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > Icon row 3 > AX / Docs / Icon tile > Labels > house | upload | Noto Sans KR Bold / 18px / 27px / #152238 |
| I1034:148;1034:34 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > Icon row 3 > AX / Docs / Icon tile > Labels > 홈 | 자료 업로드 | Noto Sans KR Regular / 16px / 24px / #475569 |
| I1034:155;1034:33 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > Icon row 3 > AX / Docs / Icon tile > Labels > house | check | Noto Sans KR Bold / 18px / 27px / #152238 || I1034:155;1034:34 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > Icon row 3 > AX / Docs / Icon tile > Labels > 홈 | 선택·완료 | Noto Sans KR Regular / 16px / 24px / #475569 |
| I1034:162;1034:33 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > Icon row 3 > AX / Docs / Icon tile > Labels > house | x | Noto Sans KR Bold / 18px / 27px / #152238 |
| I1034:162;1034:34 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > Icon row 3 > AX / Docs / Icon tile > Labels > 홈 | 닫기·취소 | Noto Sans KR Regular / 16px / 24px / #475569 |
| I1034:169;1034:33 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > Icon row 3 > AX / Docs / Icon tile > Labels > house | settings | Noto Sans KR Bold / 18px / 27px / #152238 |
| I1034:169;1034:34 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > Icon row 3 > AX / Docs / Icon tile > Labels > 홈 | 설정 | Noto Sans KR Regular / 16px / 24px / #475569 |
| I1034:177;1034:33 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > Icon row 4 > AX / Docs / Icon tile > Labels > house | trash-2 | Noto Sans KR Bold / 18px / 27px / #152238 |
| I1034:177;1034:34 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > Icon row 4 > AX / Docs / Icon tile > Labels > 홈 | 삭제 | Noto Sans KR Regular / 16px / 24px / #475569 |
| I1034:184;1034:33 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > Icon row 4 > AX / Docs / Icon tile > Labels > house | arrow-right | Noto Sans KR Bold / 18px / 27px / #152238 |
| I1034:184;1034:34 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > Icon row 4 > AX / Docs / Icon tile > Labels > 홈 | 다음 단계 | Noto Sans KR Regular / 16px / 24px / #475569 |
| I1034:191;1034:33 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > Icon row 4 > AX / Docs / Icon tile > Labels > house | info | Noto Sans KR Bold / 18px / 27px / #152238 |
| I1034:191;1034:34 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > Icon row 4 > AX / Docs / Icon tile > Labels > 홈 | 도움말·정보 | Noto Sans KR Regular / 16px / 24px / #475569 |
| I1034:198;1034:33 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > Icon row 4 > AX / Docs / Icon tile > Labels > house | triangle-alert | Noto Sans KR Bold / 18px / 27px / #152238 |
| I1034:198;1034:34 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > Icon row 4 > AX / Docs / Icon tile > Labels > 홈 | 확인 필요·주의 | Noto Sans KR Regular / 16px / 24px / #475569 |
| I1048:300;1034:33 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > 보완 아이콘 > AX / Docs / Icon tile > Labels > house | inventory-cube | Noto Sans KR Bold / 18px / 27px / #152238 |
| I1048:300;1034:34 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > 보완 아이콘 > AX / Docs / Icon tile > Labels > 홈 | 재고 관리 · 확정 | Noto Sans KR Regular / 16px / 24px / #475569 |
| I1048:307;1034:33 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > 보완 아이콘 > AX / Docs / Icon tile > Labels > house | copy | Noto Sans KR Bold / 18px / 27px / #152238 |
| I1048:307;1034:34 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > 보완 아이콘 > AX / Docs / Icon tile > Labels > 홈 | 결과·제안서 본문 복사 | Noto Sans KR Regular / 16px / 24px / #475569 |
| I1048:314;1034:33 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > 보완 아이콘 > AX / Docs / Icon tile > Labels > house | pencil | Noto Sans KR Bold / 18px / 27px / #152238 |
| I1048:314;1034:34 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > 보완 아이콘 > AX / Docs / Icon tile > Labels > 홈 | 답변·자료·항목 수정 | Noto Sans KR Regular / 16px / 24px / #475569 |
| I1048:321;1034:33 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > 보완 아이콘 > AX / Docs / Icon tile > Labels > house | list-filter | Noto Sans KR Bold / 18px / 27px / #152238 |
| I1048:321;1034:34 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > 보완 아이콘 > AX / Docs / Icon tile > Labels > 홈 | 보관함 검색 조건·필터 | Noto Sans KR Regular / 16px / 24px / #475569 |
| I1048:329;1034:33 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > 보완 아이콘 > AX / Docs / Icon tile > Labels > house | chevron-down | Noto Sans KR Bold / 18px / 27px / #152238 || I1048:329;1034:34 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > 보완 아이콘 > AX / Docs / Icon tile > Labels > 홈 | 모드·정렬·조정 사유 펼침 | Noto Sans KR Regular / 16px / 24px / #475569 |
| I1048:336;1034:33 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > 보완 아이콘 > AX / Docs / Icon tile > Labels > house | arrow-left | Noto Sans KR Bold / 18px / 27px / #152238 |
| I1048:336;1034:34 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > 보완 아이콘 > AX / Docs / Icon tile > Labels > 홈 | 이전 화면·보관함·설정 복귀 | Noto Sans KR Regular / 16px / 24px / #475569 |
| I1048:343;1034:33 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > 보완 아이콘 > AX / Docs / Icon tile > Labels > house | refresh-cw | Noto Sans KR Bold / 18px / 27px / #152238 |
| I1048:343;1034:34 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > 보완 아이콘 > AX / Docs / Icon tile > Labels > 홈 | 재시도·다시 불러오기 | Noto Sans KR Regular / 16px / 24px / #475569 |
| I1048:350;1034:33 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > 보완 아이콘 > AX / Docs / Icon tile > Labels > house | user-round | Noto Sans KR Bold / 18px / 27px / #152238 |
| I1048:350;1034:34 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > 보완 아이콘 > AX / Docs / Icon tile > Labels > 홈 | 프로필·계정 | Noto Sans KR Regular / 16px / 24px / #475569 |
| I1048:358;1034:33 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > 보완 아이콘 > AX / Docs / Icon tile > Labels > house | link | Noto Sans KR Bold / 18px / 27px / #152238 |
| I1048:358;1034:34 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > 보완 아이콘 > AX / Docs / Icon tile > Labels > 홈 | 스토어·자료 링크 연결 | Noto Sans KR Regular / 16px / 24px / #475569 |
| I1048:365;1034:33 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > 보완 아이콘 > AX / Docs / Icon tile > Labels > house | unlink | Noto Sans KR Bold / 18px / 27px / #152238 |
| I1048:365;1034:34 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > 보완 아이콘 > AX / Docs / Icon tile > Labels > 홈 | 스토어 연결 해제 | Noto Sans KR Regular / 16px / 24px / #475569 |
| I1048:372;1034:33 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > 보완 아이콘 > AX / Docs / Icon tile > Labels > house | minus | Noto Sans KR Bold / 18px / 27px / #152238 |
| I1048:372;1034:34 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > 보완 아이콘 > AX / Docs / Icon tile > Labels > 홈 | 재고 수량 빼기 | Noto Sans KR Regular / 16px / 24px / #475569 |
| I1048:379;1034:33 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > 보완 아이콘 > AX / Docs / Icon tile > Labels > house | bell | Noto Sans KR Bold / 18px / 27px / #152238 |
| I1048:379;1034:34 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > 보완 아이콘 > AX / Docs / Icon tile > Labels > 홈 | 제작·주문 알림 | Noto Sans KR Regular / 16px / 24px / #475569 |
| I1048:387;1034:33 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > 보완 아이콘 > AX / Docs / Icon tile > Labels > house | eye | Noto Sans KR Bold / 18px / 27px / #152238 |
| I1048:387;1034:34 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > 보완 아이콘 > AX / Docs / Icon tile > Labels > 홈 | 자료·결과 미리보기 | Noto Sans KR Regular / 16px / 24px / #475569 |
| I1048:394;1034:33 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > 보완 아이콘 > AX / Docs / Icon tile > Labels > house | image | Noto Sans KR Bold / 18px / 27px / #152238 |
| I1048:394;1034:34 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > 보완 아이콘 > AX / Docs / Icon tile > Labels > 홈 | 참고 이미지·작품 이미지 | Noto Sans KR Regular / 16px / 24px / #475569 |
| I1048:401;1034:33 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > 보완 아이콘 > AX / Docs / Icon tile > Labels > house | file-text | Noto Sans KR Bold / 18px / 27px / #152238 |
| I1048:401;1034:34 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > 보완 아이콘 > AX / Docs / Icon tile > Labels > 홈 | 자료 파일·제안서 문서 | Noto Sans KR Regular / 16px / 24px / #475569 |
| I1048:408;1034:33 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > 보완 아이콘 > AX / Docs / Icon tile > Labels > house | calendar-days | Noto Sans KR Bold / 18px / 27px / #152238 |
| I1048:408;1034:34 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > 보완 아이콘 > AX / Docs / Icon tile > Labels > 홈 | 하루 마감·일정 | Noto Sans KR Regular / 16px / 24px / #475569 || I1048:416;1034:33 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > 보완 아이콘 > AX / Docs / Icon tile > Labels > house | chart-column | Noto Sans KR Bold / 18px / 27px / #152238 |
| I1048:416;1034:34 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > 보완 아이콘 > AX / Docs / Icon tile > Labels > 홈 | 재고 현황·데이터 분석 | Noto Sans KR Regular / 16px / 24px / #475569 |
| I1048:423;1034:33 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > 보완 아이콘 > AX / Docs / Icon tile > Labels > house | store | Noto Sans KR Bold / 18px / 27px / #152238 |
| I1048:423;1034:34 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > 보완 아이콘 > AX / Docs / Icon tile > Labels > 홈 | 스토어 연결·운영 | Noto Sans KR Regular / 16px / 24px / #475569 |
| 1034:206 | Guide body > 사용 원칙 > Section label > 사용 원칙 | 사용 원칙 | Noto Sans KR Bold / 24px / 38px / #152238 |
| 1034:207 | Guide body > 사용 원칙 > Section label > 형태와 색상만으로 의미를 추측하게 하지 않습니다. 아이콘 전용 버튼에는 접근 가능한 이름과 도움말을 제공합니다. | 형태와 색상만으로 의미를 추측하게 하지 않습니다. 아이콘 전용 버튼에는 접근 가능한 이름과 도움말을 제공합니다. | Noto Sans KR Regular / 14px / 22px / #475569 |
| 1034:210 | Guide body > 사용 원칙 > Guide content > Usage rules > Do > 권장 | 권장 | Noto Sans KR Bold / 24px / 36px / #0056FF |
| 1034:211 | Guide body > 사용 원칙 > Guide content > Usage rules > Do > 메뉴에는 아이콘과 한글 레이블을 함께 표시합니다. 기본은 text/primary, 선택은 action/primary 색상을 사용합니다. 닫기·삭제·취소는 행동 결과를 문구로 구분합니다. | 메뉴에는 아이콘과 한글 레이블을 함께 표시합니다. ⏎ 기본은 text/primary, 선택은 action/primary 색상을 사용합니다. ⏎ 닫기·삭제·취소는 행동 결과를 문구로 구분합니다. | Noto Sans KR Regular / 20px / 30px / #152238 |
| 1034:213 | Guide body > 사용 원칙 > Guide content > Usage rules > Avoid > 피하기 | 피하기 | Noto Sans KR Bold / 24px / 36px / #152238 |
| 1034:214 | Guide body > 사용 원칙 > Guide content > Usage rules > Avoid > 채움형·선형·서로 다른 굵기를 섞지 않습니다. AI 기능을 장식 아이콘만으로 설명하지 않습니다. 아이콘이 작아도 클릭 영역까지 줄이지 않습니다. | 채움형·선형·서로 다른 굵기를 섞지 않습니다. ⏎ AI 기능을 장식 아이콘만으로 설명하지 않습니다. ⏎ 아이콘이 작아도 클릭 영역까지 줄이지 않습니다. | Noto Sans KR Regular / 20px / 30px / #152238 |
| 1034:215 | Guide body > 사용 원칙 > Guide content > 확정 상태: 홈·코칭·브랜드·결과는 기존안, 재고 관리는 입체 상자. 와이어프레임의 메뉴 자리표시자는 확정 아이콘으로 교체합니다. | 확정 상태: 홈·코칭·브랜드·결과는 기존안, 재고 관리는 입체 상자. 와이어프레임의 메뉴 자리표시자는 확정 아이콘으로 교체합니다. | Noto Sans KR Regular / 16px / 24px / #475569 |
| 1034:216 | Guide body > 사용 원칙 > Guide content > Source: https://github.com/lucide-icons/lucide/tree/0.468.0/icons · License: ISC / Feather portions MIT | Source: https://github.com/lucide-icons/lucide/tree/0.468.0/icons · License: ISC / Feather portions MIT | Noto Sans KR Regular / 14px / 21px / #475569 || 1034:217 | Guide body > 사용 원칙 > Guide content > ISC License Copyright (c) for portions of Lucide are held by Cole Bemis 2013-2022 as part of Feather (MIT). All other copyright (c) for Lucide are held by Lucide Contributors 2022. Permission to use, copy, modify, and/or distribute this software for any purpose with or without fee is hereby granted, provided that the above copyright notice and this permission notice appear in all copies. THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE. | ISC License ⏎  ⏎ Copyright (c) for portions of Lucide are held by Cole Bemis 2013-2022 as part of Feather (MIT). All other copyright (c) for Lucide are held by Lucide Contributors 2022. ⏎  ⏎ Permission to use, copy, modify, and/or distribute this software for any ⏎ purpose with or without fee is hereby granted, provided that the above ⏎ copyright notice and this permission notice appear in all copies. ⏎  ⏎ THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES ⏎ WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF ⏎ MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ⏎ ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES ⏎ WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ⏎ ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF ⏎ OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE. ⏎ | Noto Sans KR Regular / 12px / 18px / #475569 |
| 1048:484 | Guide body > 와이어프레임 적용 > Section label > 와이어프레임 적용 | 와이어프레임 적용 | Noto Sans KR Bold / 24px / 37px / #152238 |
| 1048:485 | Guide body > 와이어프레임 적용 > Section label > 기본 흐름·IR·재고 관리·후속 기능까지 확인했습니다. 텍스트만으로 충분한 버튼에 아이콘을 강제로 붙이지 않습니다. | 기본 흐름·IR·재고 관리·후속 기능까지 확인했습니다. 텍스트만으로 충분한 버튼에 아이콘을 강제로 붙이지 않습니다. | Noto Sans KR Regular / 14px / 22px / #475569 |
| 1048:488 | Guide body > 와이어프레임 적용 > Guide content > 화면별 매핑 > 코칭·결과·브랜드 · 대화 / 책 / 보관함 / 체크 / 복사 / 수정 / 뒤로가기 / 재시도 | 코칭·결과·브랜드 · 대화 / 책 / 보관함 / 체크 / 복사 / 수정 / 뒤로가기 / 재시도 | Noto Sans KR Regular / 18px / 28px / #152238 |
| 1048:489 | Guide body > 와이어프레임 적용 > Guide content > 화면별 매핑 > 자료·내보내기·IR · 폴더 / 파일 / 이미지 / 업로드 / 다운로드 / 미리보기 | 자료·내보내기·IR · 폴더 / 파일 / 이미지 / 업로드 / 다운로드 / 미리보기 | Noto Sans KR Regular / 18px / 28px / #152238 |
| 1048:490 | Guide body > 와이어프레임 적용 > Guide content > 화면별 매핑 > 보관함 · 검색 / 필터 / 정렬 펼침 / 복사 / 내보내기 | 보관함 · 검색 / 필터 / 정렬 펼침 / 복사 / 내보내기 | Noto Sans KR Regular / 18px / 28px / #152238 |
| 1048:491 | Guide body > 와이어프레임 적용 > Guide content > 화면별 매핑 > 재고 관리 · 입체 상자 / 더하기 / 빼기 / 알림 / 일정 / 현황 차트 | 재고 관리 · 입체 상자 / 더하기 / 빼기 / 알림 / 일정 / 현황 차트 | Noto Sans KR Regular / 18px / 28px / #152238 |
| 1048:492 | Guide body > 와이어프레임 적용 > Guide content > 화면별 매핑 > 계정·기억 관리 · 사용자 / 설정 / 삭제 / 확인 / 돌아가기 | 계정·기억 관리 · 사용자 / 설정 / 삭제 / 확인 / 돌아가기 | Noto Sans KR Regular / 18px / 28px / #152238 |
| 1048:493 | Guide body > 와이어프레임 적용 > Guide content > 화면별 매핑 > 후속 시각·활동·스토어 · 이미지 / 일정 / 차트 / 스토어 / 연결 / 연결 해제 | 후속 시각·활동·스토어 · 이미지 / 일정 / 차트 / 스토어 / 연결 / 연결 해제 | Noto Sans KR Regular / 18px / 28px / #152238 |
| 1048:494 | Guide body > 와이어프레임 적용 > Guide content > 역할 구분: 보관함은 결과 저장, 입체 상자는 재고, 폴더는 자료입니다. 스토어는 외부 판매처 연결에만 사용합니다. 알 수 없는 AI 동작을 별도 장식 아이콘으로 표현하지 않습니다. | 역할 구분: 보관함은 결과 저장, 입체 상자는 재고, 폴더는 자료입니다. 스토어는 외부 판매처 연결에만 사용합니다. 알 수 없는 AI 동작을 별도 장식 아이콘으로 표현하지 않습니다. | Noto Sans KR Regular / 16px / 25px / #475569 |
| 1048:495 | Guide body > 와이어프레임 적용 > Guide content > 확인 범위: 와이어프레임 페이지의 147개 메뉴 포함 화면과 시작·계정·P/C/G/R/A/M/J/S/U/X 흐름. 문서상의 동작을 기준으로 매핑했으며 사용성 검증은 별도로 진행합니다. | 확인 범위: 와이어프레임 페이지의 147개 메뉴 포함 화면과 시작·계정·P/C/G/R/A/M/J/S/U/X 흐름. 문서상의 동작을 기준으로 매핑했으며 사용성 검증은 별도로 진행합니다. | Noto Sans KR Regular / 14px / 22px / #475569 |

#### 원본 구성 요소

| 원본 ID | 컴포넌트/인스턴스 | 규격 px | 원본 |
|---|---|---|---|| 1048:438 | Guide body > 확정 메뉴 아이콘 > Guide content > 최종 메뉴 구성 > AX / Docs / Icon tile | 397.33×104 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) |
| I1048:438;1034:29 | Guide body > 확정 메뉴 아이콘 > Guide content > 최종 메뉴 구성 > AX / Docs / Icon tile > Icon/house | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) |
| 1048:445 | Guide body > 확정 메뉴 아이콘 > Guide content > 최종 메뉴 구성 > AX / Docs / Icon tile | 397.33×104 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) |
| I1048:445;1034:29 | Guide body > 확정 메뉴 아이콘 > Guide content > 최종 메뉴 구성 > AX / Docs / Icon tile > Icon | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) |
| 1048:452 | Guide body > 확정 메뉴 아이콘 > Guide content > 최종 메뉴 구성 > AX / Docs / Icon tile | 397.33×104 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) |
| I1048:452;1034:29 | Guide body > 확정 메뉴 아이콘 > Guide content > 최종 메뉴 구성 > AX / Docs / Icon tile > Icon | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) |
| 1048:460 | Guide body > 확정 메뉴 아이콘 > Guide content > 최종 메뉴 구성 > AX / Docs / Icon tile | 397.33×104 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) |
| I1048:460;1034:29 | Guide body > 확정 메뉴 아이콘 > Guide content > 최종 메뉴 구성 > AX / Docs / Icon tile > Icon | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) |
| 1048:467 | Guide body > 확정 메뉴 아이콘 > Guide content > 최종 메뉴 구성 > AX / Docs / Icon tile | 397.33×104 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) |
| I1048:467;1034:29 | Guide body > 확정 메뉴 아이콘 > Guide content > 최종 메뉴 구성 > AX / Docs / Icon tile > Icon | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) |
| 1048:474 | Guide body > 확정 메뉴 아이콘 > Guide content > 최종 메뉴 구성 > AX / Docs / Icon tile | 397.33×104 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) |
| I1048:474;1034:29 | Guide body > 확정 메뉴 아이콘 > Guide content > 최종 메뉴 구성 > AX / Docs / Icon tile > Icon | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) |
| 1034:47 | Guide body > 제작 기준 · 크기와 선 > Guide content > Construction > Grid > 24 × 24 grid · 8× > Download · 8× illustration | 192×192 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) |
| 1034:61 | Guide body > 크기와 클릭 영역 > Guide content > Icon sizes > Size 16 > Shape > Search / 16 | 16×16 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) |
| 1034:68 | Guide body > 크기와 클릭 영역 > Guide content > Icon sizes > Size 20 > Shape > Search / 20 | 20×20 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) |
| 1034:75 | Guide body > 크기와 클릭 영역 > Guide content > Icon sizes > Size 24 > Shape > Search / 24 | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) |
| 1034:82 | Guide body > 크기와 클릭 영역 > Guide content > 48px target example > Click area · 48 > Icon/x | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) |
| 1034:90 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > Icon row 1 > AX / Docs / Icon tile | 292×104 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) |
| I1034:90;1034:29 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > Icon row 1 > AX / Docs / Icon tile > Icon/house | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) |
| 1034:97 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > Icon row 1 > AX / Docs / Icon tile | 292×104 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) |
| I1034:97;1034:29 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > Icon row 1 > AX / Docs / Icon tile > Icon | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) |
| 1034:104 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > Icon row 1 > AX / Docs / Icon tile | 292×104 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) || I1034:104;1034:29 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > Icon row 1 > AX / Docs / Icon tile > Icon | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) |
| 1034:111 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > Icon row 1 > AX / Docs / Icon tile | 292×104 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) |
| I1034:111;1034:29 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > Icon row 1 > AX / Docs / Icon tile > Icon | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) |
| 1034:119 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > Icon row 2 > AX / Docs / Icon tile | 292×104 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) |
| I1034:119;1034:29 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > Icon row 2 > AX / Docs / Icon tile > Icon | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) |
| 1034:126 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > Icon row 2 > AX / Docs / Icon tile | 292×104 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) |
| I1034:126;1034:29 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > Icon row 2 > AX / Docs / Icon tile > Icon | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) |
| 1034:133 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > Icon row 2 > AX / Docs / Icon tile | 292×104 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) |
| I1034:133;1034:29 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > Icon row 2 > AX / Docs / Icon tile > Icon | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) |
| 1034:140 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > Icon row 2 > AX / Docs / Icon tile | 292×104 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) |
| I1034:140;1034:29 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > Icon row 2 > AX / Docs / Icon tile > Icon | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) |
| 1034:148 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > Icon row 3 > AX / Docs / Icon tile | 292×104 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) |
| I1034:148;1034:29 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > Icon row 3 > AX / Docs / Icon tile > Icon | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) |
| 1034:155 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > Icon row 3 > AX / Docs / Icon tile | 292×104 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) |
| I1034:155;1034:29 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > Icon row 3 > AX / Docs / Icon tile > Icon | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) |
| 1034:162 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > Icon row 3 > AX / Docs / Icon tile | 292×104 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) |
| I1034:162;1034:29 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > Icon row 3 > AX / Docs / Icon tile > Icon | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) |
| 1034:169 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > Icon row 3 > AX / Docs / Icon tile | 292×104 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) |
| I1034:169;1034:29 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > Icon row 3 > AX / Docs / Icon tile > Icon | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) |
| 1034:177 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > Icon row 4 > AX / Docs / Icon tile | 292×104 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) || I1034:177;1034:29 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > Icon row 4 > AX / Docs / Icon tile > Icon | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) |
| 1034:184 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > Icon row 4 > AX / Docs / Icon tile | 292×104 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) |
| I1034:184;1034:29 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > Icon row 4 > AX / Docs / Icon tile > Icon | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) |
| 1034:191 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > Icon row 4 > AX / Docs / Icon tile | 292×104 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) |
| I1034:191;1034:29 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > Icon row 4 > AX / Docs / Icon tile > Icon | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) |
| 1034:198 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > Icon row 4 > AX / Docs / Icon tile | 292×104 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) |
| I1034:198;1034:29 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > Icon row 4 > AX / Docs / Icon tile > Icon | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) |
| 1048:300 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > 보완 아이콘 > AX / Docs / Icon tile | 292×104 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) |
| I1048:300;1034:29 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > 보완 아이콘 > AX / Docs / Icon tile > Icon | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) |
| 1048:307 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > 보완 아이콘 > AX / Docs / Icon tile | 292×104 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) |
| I1048:307;1034:29 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > 보완 아이콘 > AX / Docs / Icon tile > Icon | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) |
| 1048:314 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > 보완 아이콘 > AX / Docs / Icon tile | 292×104 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) |
| I1048:314;1034:29 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > 보완 아이콘 > AX / Docs / Icon tile > Icon | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) |
| 1048:321 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > 보완 아이콘 > AX / Docs / Icon tile | 292×104 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) |
| I1048:321;1034:29 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > 보완 아이콘 > AX / Docs / Icon tile > Icon | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) |
| 1048:329 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > 보완 아이콘 > AX / Docs / Icon tile | 292×104 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) |
| I1048:329;1034:29 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > 보완 아이콘 > AX / Docs / Icon tile > Icon | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) |
| 1048:336 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > 보완 아이콘 > AX / Docs / Icon tile | 292×104 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) |
| I1048:336;1034:29 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > 보완 아이콘 > AX / Docs / Icon tile > Icon | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) |
| 1048:343 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > 보완 아이콘 > AX / Docs / Icon tile | 292×104 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) |
| I1048:343;1034:29 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > 보완 아이콘 > AX / Docs / Icon tile > Icon | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) || 1048:350 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > 보완 아이콘 > AX / Docs / Icon tile | 292×104 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) |
| I1048:350;1034:29 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > 보완 아이콘 > AX / Docs / Icon tile > Icon | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) |
| 1048:358 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > 보완 아이콘 > AX / Docs / Icon tile | 292×104 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) |
| I1048:358;1034:29 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > 보완 아이콘 > AX / Docs / Icon tile > Icon | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) |
| 1048:365 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > 보완 아이콘 > AX / Docs / Icon tile | 292×104 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) |
| I1048:365;1034:29 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > 보완 아이콘 > AX / Docs / Icon tile > Icon | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) |
| 1048:372 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > 보완 아이콘 > AX / Docs / Icon tile | 292×104 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) |
| I1048:372;1034:29 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > 보완 아이콘 > AX / Docs / Icon tile > Icon | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) |
| 1048:379 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > 보완 아이콘 > AX / Docs / Icon tile | 292×104 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) |
| I1048:379;1034:29 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > 보완 아이콘 > AX / Docs / Icon tile > Icon | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) |
| 1048:387 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > 보완 아이콘 > AX / Docs / Icon tile | 292×104 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) |
| I1048:387;1034:29 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > 보완 아이콘 > AX / Docs / Icon tile > Icon | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) |
| 1048:394 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > 보완 아이콘 > AX / Docs / Icon tile | 292×104 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) |
| I1048:394;1034:29 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > 보완 아이콘 > AX / Docs / Icon tile > Icon | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) |
| 1048:401 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > 보완 아이콘 > AX / Docs / Icon tile | 292×104 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) |
| I1048:401;1034:29 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > 보완 아이콘 > AX / Docs / Icon tile > Icon | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) |
| 1048:408 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > 보완 아이콘 > AX / Docs / Icon tile | 292×104 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) |
| I1048:408;1034:29 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > 보완 아이콘 > AX / Docs / Icon tile > Icon | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) |
| 1048:416 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > 보완 아이콘 > AX / Docs / Icon tile | 288×104 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) |
| I1048:416;1034:29 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > 보완 아이콘 > AX / Docs / Icon tile > Icon | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) |
| 1048:423 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > 보완 아이콘 > AX / Docs / Icon tile | 292×104 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) || I1048:423;1034:29 | Guide body > AX STUDIO 공통 아이콘 · 16종 > Guide content > 보완 아이콘 > AX / Docs / Icon tile > Icon | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1034-35) |

### AX / Icon concept / home-studio · 원본 항목

[원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1046-146) · 24×24px · 표시 텍스트 0개

#### 원본 구성 요소

| 원본 ID | 컴포넌트/인스턴스 | 규격 px | 원본 |
|---|---|---|---|
| 1046:146 | AX / Icon concept / home-studio | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1046-146) |

### AX / Icon concept / coaching-draft · 원본 항목

[원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1046-151) · 24×24px · 표시 텍스트 0개

#### 원본 구성 요소

| 원본 ID | 컴포넌트/인스턴스 | 규격 px | 원본 |
|---|---|---|---|
| 1046:151 | AX / Icon concept / coaching-draft | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1046-151) |

### AX / Icon concept / brand-bookmark · 원본 항목

[원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1046-155) · 24×24px · 표시 텍스트 0개

#### 원본 구성 요소

| 원본 ID | 컴포넌트/인스턴스 | 규격 px | 원본 |
|---|---|---|---|
| 1046:155 | AX / Icon concept / brand-bookmark | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1046-155) |

### AX / Icon concept / results-checked · 원본 항목

[원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1046-159) · 24×24px · 표시 텍스트 0개

#### 원본 구성 요소

| 원본 ID | 컴포넌트/인스턴스 | 규격 px | 원본 |
|---|---|---|---|
| 1046:159 | AX / Icon concept / results-checked | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1046-159) |

### Icon/inventory-cube · 원본 항목

[원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1046-163) · 24×24px · 표시 텍스트 0개

#### 원본 구성 요소

| 원본 ID | 컴포넌트/인스턴스 | 규격 px | 원본 |
|---|---|---|---|
| 1046:163 | Icon/inventory-cube | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1046-163) |

### AX / Icon concept / inventory-box · 원본 항목

[원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1046-167) · 24×24px · 표시 텍스트 0개

#### 원본 구성 요소

| 원본 ID | 컴포넌트/인스턴스 | 규격 px | 원본 |
|---|---|---|---|
| 1046:167 | AX / Icon concept / inventory-box | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1046-167) |

### AX / Concept / Menu item · 원본 항목

[원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1046-168) · 104×104px · 표시 텍스트 1개

| 원본 ID | 영역·레이어 | 실제 표시 내용 | 실제 글자 규격 |
|---|---|---|---|
| 1046:172 | 홈 | 홈 | Noto Sans KR Bold / 16px / 25px / #152238 |

#### 원본 구성 요소

| 원본 ID | 컴포넌트/인스턴스 | 규격 px | 원본 |
|---|---|---|---|
| 1046:168 | AX / Concept / Menu item | 104×104 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1046-168) |
| 1046:169 | Icon | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1046-168) |

### Icon/copy · 원본 항목

[원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1048-212) · 24×24px · 표시 텍스트 0개

#### 원본 구성 요소

| 원본 ID | 컴포넌트/인스턴스 | 규격 px | 원본 |
|---|---|---|---|
| 1048:212 | Icon/copy | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1048-212) |

### Icon/pencil · 원본 항목

[원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1048-216) · 24×24px · 표시 텍스트 0개

#### 원본 구성 요소

| 원본 ID | 컴포넌트/인스턴스 | 규격 px | 원본 |
|---|---|---|---|
| 1048:216 | Icon/pencil | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1048-216) |

### Icon/list-filter · 원본 항목

[원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1048-221) · 24×24px · 표시 텍스트 0개

#### 원본 구성 요소

| 원본 ID | 컴포넌트/인스턴스 | 규격 px | 원본 |
|---|---|---|---|
| 1048:221 | Icon/list-filter | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1048-221) |

### Icon/chevron-down · 원본 항목

[원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1048-224) · 24×24px · 표시 텍스트 0개

#### 원본 구성 요소

| 원본 ID | 컴포넌트/인스턴스 | 규격 px | 원본 |
|---|---|---|---|
| 1048:224 | Icon/chevron-down | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1048-224) |

### Icon/arrow-left · 원본 항목
[원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1048-228) · 24×24px · 표시 텍스트 0개

#### 원본 구성 요소

| 원본 ID | 컴포넌트/인스턴스 | 규격 px | 원본 |
|---|---|---|---|
| 1048:228 | Icon/arrow-left | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1048-228) |

### Icon/refresh-cw · 원본 항목

[원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1048-234) · 24×24px · 표시 텍스트 0개

#### 원본 구성 요소

| 원본 ID | 컴포넌트/인스턴스 | 규격 px | 원본 |
|---|---|---|---|
| 1048:234 | Icon/refresh-cw | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1048-234) |

### Icon/user-round · 원본 항목

[원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1048-238) · 24×24px · 표시 텍스트 0개

#### 원본 구성 요소

| 원본 ID | 컴포넌트/인스턴스 | 규격 px | 원본 |
|---|---|---|---|
| 1048:238 | Icon/user-round | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1048-238) |

### Icon/link · 원본 항목

[원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1048-242) · 24×24px · 표시 텍스트 0개

#### 원본 구성 요소

| 원본 ID | 컴포넌트/인스턴스 | 규격 px | 원본 |
|---|---|---|---|
| 1048:242 | Icon/link | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1048-242) |

### Icon/unlink · 원본 항목

[원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1048-250) · 24×24px · 표시 텍스트 0개

#### 원본 구성 요소

| 원본 ID | 컴포넌트/인스턴스 | 규격 px | 원본 |
|---|---|---|---|
| 1048:250 | Icon/unlink | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1048-250) |

### Icon/minus · 원본 항목

[원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1048-253) · 24×24px · 표시 텍스트 0개

#### 원본 구성 요소

| 원본 ID | 컴포넌트/인스턴스 | 규격 px | 원본 |
|---|---|---|---|
| 1048:253 | Icon/minus | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1048-253) |

### Icon/bell · 원본 항목

[원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1048-257) · 24×24px · 표시 텍스트 0개

#### 원본 구성 요소

| 원본 ID | 컴포넌트/인스턴스 | 규격 px | 원본 |
|---|---|---|---|
| 1048:257 | Icon/bell | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1048-257) |

### Icon/eye · 원본 항목

[원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1048-261) · 24×24px · 표시 텍스트 0개

#### 원본 구성 요소

| 원본 ID | 컴포넌트/인스턴스 | 규격 px | 원본 |
|---|---|---|---|
| 1048:261 | Icon/eye | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1048-261) |

### Icon/image · 원본 항목

[원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1048-266) · 24×24px · 표시 텍스트 0개

#### 원본 구성 요소

| 원본 ID | 컴포넌트/인스턴스 | 규격 px | 원본 |
|---|---|---|---|
| 1048:266 | Icon/image | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1048-266) |

### Icon/file-text · 원본 항목

[원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1048-273) · 24×24px · 표시 텍스트 0개

#### 원본 구성 요소

| 원본 ID | 컴포넌트/인스턴스 | 규격 px | 원본 |
|---|---|---|---|
| 1048:273 | Icon/file-text | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1048-273) |

### Icon/calendar-days · 원본 항목

[원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1048-285) · 24×24px · 표시 텍스트 0개

#### 원본 구성 요소

| 원본 ID | 컴포넌트/인스턴스 | 규격 px | 원본 |
|---|---|---|---|
| 1048:285 | Icon/calendar-days | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1048-285) |

### Icon/chart-column · 원본 항목

[원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1048-291) · 24×24px · 표시 텍스트 0개

#### 원본 구성 요소

| 원본 ID | 컴포넌트/인스턴스 | 규격 px | 원본 |
|---|---|---|---|
| 1048:291 | Icon/chart-column | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1048-291) |

### Icon/store · 원본 항목

[원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1048-298) · 24×24px · 표시 텍스트 0개

#### 원본 구성 요소

| 원본 ID | 컴포넌트/인스턴스 | 규격 px | 원본 |
|---|---|---|---|
| 1048:298 | Icon/store | 24×24 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1048-298) |

### Iconography · 개발자 전달 명세 · 기존 문서 원문

[기존 문서](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1083-1278) · 원문 ID 1083:1278
아래는 기존 문서의 원문 인용입니다. 원문에 남아 있는 이전 파일 링크·미적용 표기는 기록이며, 실제 최종 화면 링크는 이 명세의 현재 파일 링크를 사용합니다.

> **전달 기준: 2026-11-18 / 공통 아이콘34종** 레이아웃·UX 라이팅은 이번 전달에서 제외합니다.
> 
> [확정 아이콘 가이드](https://www.figma.com/design/sJkzLE7Ev3FRmZVr0gNp5Y?node-id=1034-35)
> 
> [확정 재고 아이콘](https://www.figma.com/design/sJkzLE7Ev3FRmZVr0gNp5Y?node-id=1046-163)
> 원본은 편집 가능한 벡터 컴포넌트입니다. PNG 캡처를 제품 아이콘으로 사용하지 않습니다.
> 
> 재고 관리만 입체 상자 추가안으로 확정했습니다. 코칭·브랜드·결과 메뉴는 기존안을 유지합니다. 자료실과 재고 관리는 서로 다른 기능입니다. 폴더와 상자를 교차 사용하지 않습니다.
> 
> SVG viewBox: 0 0 24 24
> 
> 기본 크기24px, 선2px, fill=none
> 
> stroke-linecap=round / stroke-linejoin=round
> 
> 가로·세로 비율을 유지합니다.
> 
> 16px: 보조 정보 / 20px: 버튼·입력 / 24px: 메뉴·기본 아이콘
> 
> 클릭 영역은 아이콘 그림과 별개로 기본48×48px을 확보합니다.
> 
> Figma SVG 내보내기 후 viewBox와 선·색상 값이 보존됐는지 확인합니다.
> 
> 임의로 선을 두껍게 하거나 채움 아이콘과 섞지 않습니다.
> 
> SVG를 컴포넌트로 가져올 때 선 색은 가능하면 currentColor로 연결하고 상태색은 부모 역할에 맞게 지정합니다.
> 
> 이 코드는 구조 예시입니다. 각 아이콘 path는 Figma 원본 또는 아래 버전의 실제 SVG를 사용하고 임의로 다시 그리지 않습니다.
> 
> 아이콘 교체 시 원본 SVG에 고정된 stroke색이 남지 않게 확인합니다. 특히 블루 버튼 안의 아이콘은 흰색이어야 합니다.
> 
> 메뉴는 한글 이름과 아이콘을 함께 표시합니다.
> 
> 이름이 있는 버튼의 장식 아이콘은 aria-hidden=true로 중복 낭독을 막습니다.
> 
> 아이콘만 있는 버튼에는 동작을 나타내는 접근 가능한 이름을 제공합니다. 예: "자료 삭제", "창 닫기".
> 
> 색·아이콘만으로 성공·오류·선택을 전달하지 않습니다.
> 
> 삭제·닫기·취소를 같은 결과로 취급하지 않습니다.
> 
> 확정34종을 SVG로 내보냅니다.
> 
> 파일명을 원본 이름과 동일하게 유지합니다. 예: house.svg, inventory-cube.svg.
> 
> 원본24px SVG 하나를 기준으로16·20·24를 렌더링합니다. 크기마다 임의 수정한 별도 path를 만들지 않습니다.
> 
> 개발 저장소에서 원본 이름과 사용 역할을 매핑하고 아이콘 컴포넌트로 재사용합니다.
> 
> 이번 문서에는 바이너리 SVG 묶음을 첨부하지 않았습니다. 실제 자산은 연결된 Figma 벡터에서 내보냅니다.
> 
> 33종은 Lucide0.468.0 원본을 사용합니다. 기존 가이드에 보존한 ISC 라이선스와 Feather 유래 MIT 표기를 함께 전달합니다. inventory-cube는 같은 선 스타일로 자체 제작한 재고 아이콘입니다. 다른 기존 시안은 확정34종에 포함하지 않습니다. Lucide 버전을 올리면 아이콘 형태가 달라질 수 있으므로 변경한 버전과 화면 영향을 기록합니다.
> 
> 이 명세 링크 + 확정 Iconography 가이드 + SVG34종(개발 착수 시 내보내기) + 라이선스 파일을 전달합니다. Button·Mode 컴포넌트의 nested icon을 임의로 이미지로 바꾸거나 분리하지 않습니다.# Iconography · 개발자 전달 명세

**전달 기준: 2026-11-18 / 공통 아이콘34종** 레이아웃·UX 라이팅은 이번 전달에서 제외합니다.

## 원본

- [확정 아이콘 가이드](https://www.figma.com/design/sJkzLE7Ev3FRmZVr0gNp5Y?node-id=1034-35)
- [확정 재고 아이콘](https://www.figma.com/design/sJkzLE7Ev3FRmZVr0gNp5Y?node-id=1046-163)
원본은 편집 가능한 벡터 컴포넌트입니다. PNG 캡처를 제품 아이콘으로 사용하지 않습니다.

## 확정 메뉴

| 메뉴 | 원본 이름 |
|---|---|
| 홈 | house |
| 코칭 작업실 | messages-square |
| 브랜드 가이드 | book-open |
| 결과 보관함 | archive |
| 재고 관리 | inventory-cube |
| 자료실 | folder-open |

재고 관리만 입체 상자 추가안으로 확정했습니다. 코칭·브랜드·결과 메뉴는 기존안을 유지합니다. 자료실과 재고 관리는 서로 다른 기능입니다. 폴더와 상자를 교차 사용하지 않습니다.

## 아이콘 목록

| 역할 | 이름 |
|---|---|
| 메뉴 | house, messages-square, book-open, archive, folder-open, inventory-cube |
| 검색·조건 | search, list-filter, chevron-down |
| 추가·제거 | plus, minus, trash-2 |
| 전송·파일 | upload, download, image, file-text |
| 결과 편집 | copy, pencil, eye |
| 연결 | link, unlink, store |
| 이동·복구 | arrow-left, arrow-right, refresh-cw |
| 상태·안내 | check, x, info, triangle-alert, bell |
| 계정·운영 | user-round, settings, calendar-days, chart-column |

## 제작·출력 규격

- SVG viewBox: 0 0 24 24
- 기본 크기24px, 선2px, fill=none
- stroke-linecap=round / stroke-linejoin=round
- 가로·세로 비율을 유지합니다.
- 16px: 보조 정보 / 20px: 버튼·입력 / 24px: 메뉴·기본 아이콘
- 클릭 영역은 아이콘 그림과 별개로 기본48×48px을 확보합니다.
- Figma SVG 내보내기 후 viewBox와 선·색상 값이 보존됐는지 확인합니다.
- 임의로 선을 두껍게 하거나 채움 아이콘과 섞지 않습니다.

## 코드에서의 색상

SVG를 컴포넌트로 가져올 때 선 색은 가능하면 currentColor로 연결하고 상태색은 부모 역할에 맞게 지정합니다.

```html
<svg viewBox="0 0 24 24" width="24" height="24"
     fill="none" stroke="currentColor" stroke-width="2"
     stroke-linecap="round" stroke-linejoin="round"
     aria-hidden="true">
  <!-- 확정 SVG의 원본 path 유지 -->
</svg>
```

이 코드는 구조 예시입니다. 각 아이콘 path는 Figma 원본 또는 아래 버전의 실제 SVG를 사용하고 임의로 다시 그리지 않습니다.

| 사용 상황 | 색 역할 |
|---|---|
| 일반 메뉴·본문 | text/primary |
| 채워진 주요 버튼 내부 | 흰색 |
| 선택·활성 강조 | action/primary/default |
| 비활성 | neutral/400 |
| 오류·완료 | 해당 상태 토큰 + 안내 문구 |

아이콘 교체 시 원본 SVG에 고정된 stroke색이 남지 않게 확인합니다. 특히 블루 버튼 안의 아이콘은 흰색이어야 합니다.

## 접근성

- 메뉴는 한글 이름과 아이콘을 함께 표시합니다.
- 이름이 있는 버튼의 장식 아이콘은 aria-hidden=true로 중복 낭독을 막습니다.
- 아이콘만 있는 버튼에는 동작을 나타내는 접근 가능한 이름을 제공합니다. 예: "자료 삭제", "창 닫기".
- 색·아이콘만으로 성공·오류·선택을 전달하지 않습니다.
- 삭제·닫기·취소를 같은 결과로 취급하지 않습니다.

## 파일 전달 형식

1. 확정34종을 SVG로 내보냅니다.
2. 파일명을 원본 이름과 동일하게 유지합니다. 예: house.svg, inventory-cube.svg.
3. 원본24px SVG 하나를 기준으로16·20·24를 렌더링합니다. 크기마다 임의 수정한 별도 path를 만들지 않습니다.
4. 개발 저장소에서 원본 이름과 사용 역할을 매핑하고 아이콘 컴포넌트로 재사용합니다.
5. 이번 문서에는 바이너리 SVG 묶음을 첨부하지 않았습니다. 실제 자산은 연결된 Figma 벡터에서 내보냅니다.

## 출처·라이선스

33종은 Lucide0.468.0 원본을 사용합니다. 기존 가이드에 보존한 ISC 라이선스와 Feather 유래 MIT 표기를 함께 전달합니다. inventory-cube는 같은 선 스타일로 자체 제작한 재고 아이콘입니다. 다른 기존 시안은 확정34종에 포함하지 않습니다. Lucide 버전을 올리면 아이콘 형태가 달라질 수 있으므로 변경한 버전과 화면 영향을 기록합니다.

## 공유할 자료

이 명세 링크 + 확정 Iconography 가이드 + SVG34종(개발 착수 시 내보내기) + 라이선스 파일을 전달합니다. Button·Mode 컴포넌트의 nested icon을 임의로 이미지로 바꾸거나 분리하지 않습니다.