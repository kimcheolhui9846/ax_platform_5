# Logo · BI · 최종 개발 명세

[개발 인계 전체 색인](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=3031-10393)

**기준일: 2026.12.04 / 최종 디자인 유지**

[원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1166-28)

## 구현 기준

최종 표기는 **AX studio**입니다. AX 대문자와 studio 소문자를 유지합니다. 로고는 Sora Bold 700 기반이며 일반 UI 글자는 Noto Sans KR입니다.

| 항목 | 명세 |
|---|---|
| 기본 색 | Navy #152238 |
| 반전 색 | #FFFFFF |
| 비율 | 원본 종횡비 유지, 가로/세로 독립 변형 금지 |
| 보호 여백 | 실제 로고 높이 H 기준 사방 H/2 이상이라는 가이드 참조 |
| 권장 최소 폭 | 가이드의 120px; 최종 화면 로고는 화면별 실측 우선 |
| 전달 자산 | 윤곽선 SVG 권장, 투명 PNG 보조 |

웹에서는 img 또는 동일 SVG 자산을 재사용하고 접근 가능한 이름 AX studio를 제공합니다. 링크인 경우 홈 이동 역할도 함께 식별합니다. 원본 로고 안에 임의 그라디언트·자간 변경을 적용하지 않습니다.

## 최종 화면 적용

C02/C03의 로고 컨테이너는 W184×H68이며 로고 글자는 Sora Bold 30px입니다. 컨테이너 크기를 SVG의 실제 윤곽 치수로 오해하지 않습니다. O01과 공통 모달의 작은 로고는 각 화면값을 따릅니다.

## 합의 필요

가이드에도 배포 SVG·PNG는 별도 확정으로 남아 있습니다. 최종 자산 경로·고해상도 대응·작은 크기 견본을 인계 때 확정합니다.

## 기준 우선순위

최종 HF의 가시 레이어·연결된 컴포넌트 실제값 → 이 문서의 실측 보완 → 공통 가이드 순서입니다. 이전 시안·문서용 복사본·숨김 레이어를 최종 UI에 추가하지 않습니다. 구현 동작과 API 정책 제안은 실제 디자인 값과 구분합니다.

## 원본 콘텐츠 대조 · 12.04

이 절은 **이 페이지에 실제 들어 있는 가이드 설명·규칙·예시·주의사항·표 값·컴포넌트 내용**을 원본과 대조하기 위한 자료입니다. 요약에서 생략됐던 원문을 포함했고 표/버튼 인스턴스 내부까지 확인했습니다. ⏎는 원본 줄바꿈입니다.

여러 시점의 원본이 공존하므로 각 원본 제목과 본문에 적힌 ‘비교안/기존/제안/미적용/후속’ 상태도 그대로 기록합니다. 기록이 있다는 이유로 과거안을 최종 화면에 덮어쓰지 않습니다. 최종 화면과 다른 항목은 위의 차이 설명을 따릅니다. 표의 규격은 해당 **가이드 문서 자체**의 글자 규격이며 실제 제품 UI에 일괄 적용하라는 뜻이 아닙니다.

### ax Studio · Logo & BI 가이드 · 원본 항목

[원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1166-28) · 1640×3374px · 표시 텍스트 66개

| 원본 ID | 영역·레이어 | 실제 표시 내용 | 실제 글자 규격 |
|---|---|---|---|
| 1166:30 | Frame > Logo & BI (로고 가이드) | Logo & BI (로고 가이드) | Noto Sans KR Bold / 44px / 70px / #FFFFFF |
| 1166:31 | Frame > AX studio의 선택된 워드마크를 일관되게 사용하기 위한 기본 기준입니다. 확정된 로고 형태를 중심으로, 여백·크기·색상·배포 방식의 권장 기준을 정리합니다. | AX studio의 선택된 워드마크를 일관되게 사용하기 위한 기본 기준입니다. ⏎ 확정된 로고 형태를 중심으로, 여백·크기·색상·배포 방식의 권장 기준을 정리합니다. | Noto Sans KR Regular / 17px / 27px / #FFFFFF |
| 1166:35 | Frame > Frame > Frame > 브랜드 로고 | 브랜드 로고 | Noto Sans KR Bold / 24px / 38px / #152238 |
| 1166:36 | Frame > Frame > Frame > 선택하신 A2 워드마크를 기본 로고로 사용합니다. | 선택하신 A2 워드마크를 ⏎ 기본 로고로 사용합니다. | Noto Sans KR Regular / 14px / 22px / #475569 |
| 1166:38 | Frame > Frame > Frame > Primary wordmark | Primary wordmark | Noto Sans KR Bold / 18px / 29px / #152238 |
| 1166:40 | Frame > Frame > Frame > Frame > AX studio | AX studio | Sora Bold / 66px / auto / #152238 |
| 1166:41 | Frame > Frame > Frame > Sora Bold / 700 · 최종 표기: AX studio | Sora Bold / 700 · 최종 표기: AX studio | Noto Sans KR Regular / 16px / 26px / #152238 |
| 1166:44 | Frame > Frame > Frame > 형태와 표기 | 형태와 표기 | Noto Sans KR Bold / 24px / 38px / #152238 |
| 1166:45 | Frame > Frame > Frame > 글자 모양과 대소문자를 하나의 로고로 유지합니다. | 글자 모양과 대소문자를 ⏎ 하나의 로고로 유지합니다. | Noto Sans KR Regular / 14px / 22px / #475569 |
| 1166:47 | Frame > Frame > Frame > AX는 대문자 · studio는 소문자 | AX는 대문자 · studio는 소문자 | Noto Sans KR Bold / 22px / 35px / #152238 |
| 1166:48 | Frame > Frame > Frame > Sora Bold를 기반으로 한 가로형 워드마크입니다. 자간·단어 사이 간격·가로세로 비율을 유지하고, 전체를 비례 확대·축소합니다. 제품 제목용 텍스트와 구분하여 승인된 로고 원본을 배치합니다. | Sora Bold를 기반으로 한 가로형 워드마크입니다. ⏎ 자간·단어 사이 간격·가로세로 비율을 유지하고, 전체를 비례 확대·축소합니다. ⏎ 제품 제목용 텍스트와 구분하여 승인된 로고 원본을 배치합니다. | Noto Sans KR Regular / 16px / 26px / #152238 |
| 1166:49 | Frame > Frame > Frame > AX studio는 기술적 정체성과 창작 공간의 부드러움을 함께 담습니다. ax studio보다 AX가 또렷하고, AX STUDIO보다 전체 인상이 부드럽습니다. | AX studio는 기술적 정체성과 창작 공간의 부드러움을 함께 담습니다. ⏎ ax studio보다 AX가 또렷하고, AX STUDIO보다 전체 인상이 부드럽습니다. | Noto Sans KR Regular / 14px / 22px / #475569 |
| 1166:52 | Frame > Frame > Frame > 보호 여백 | 보호 여백 | Noto Sans KR Bold / 24px / 38px / #152238 |
| 1166:53 | Frame > Frame > Frame > 다른 요소가 로고에 붙지 않도록 주변 공간을 확보합니다. | 다른 요소가 로고에 붙지 않도록 ⏎ 주변 공간을 확보합니다. | Noto Sans KR Regular / 14px / 22px / #475569 |
| 1166:55 | Frame > Frame > Frame > 권장 기준 · 로고 높이 H의 1/2 | 권장 기준 · 로고 높이 H의 1/2 | Noto Sans KR Bold / 22px / 35px / #152238 |
| 1169:86 | Frame > Frame > Frame > 보호 여백 격자 개념도 > AX studio | AX studio | Sora Bold / 40px / auto / #152238 |
| 1169:87 | Frame > Frame > Frame > 보호 여백 격자 개념도 > H | H | Noto Sans KR Regular / 16px / auto / #0056FF || 1169:88 | Frame > Frame > Frame > 보호 여백 격자 개념도 > H/2 이상 | H/2 이상 | Noto Sans KR Regular / 16px / auto / #0056FF |
| 1169:89 | Frame > Frame > Frame > 보호 여백 격자 개념도 > 점선: 보호 영역 · 실선: 로고 영역 | 점선: 보호 영역 · 실선: 로고 영역 | Noto Sans KR Regular / 14px / auto / #152238 |
| 1166:58 | Frame > Frame > Frame > 격자는 보호 여백을 설명하는 개념도이며, 실제 비율의 제작 도면은 아닙니다. 최종 윤곽선 로고의 실제 높이를 H로 측정하고, 사방에 H/2 이상 여백을 확보합니다. | 격자는 보호 여백을 설명하는 개념도이며, 실제 비율의 제작 도면은 아닙니다. ⏎ 최종 윤곽선 로고의 실제 높이를 H로 측정하고, 사방에 H/2 이상 여백을 확보합니다. | Noto Sans KR Regular / 16px / 26px / #152238 |
| 1166:59 | Frame > Frame > Frame > 보호 여백은 이번 가이드에서 제안하는 운영 기준입니다. | 보호 여백은 이번 가이드에서 제안하는 운영 기준입니다. | Noto Sans KR Regular / 14px / 22px / #475569 |
| 1166:62 | Frame > Frame > Frame > 최소 크기 | 최소 크기 | Noto Sans KR Bold / 24px / 38px / #152238 |
| 1166:63 | Frame > Frame > Frame > 작은 화면에서도 studio까지 또렷하게 읽혀야 합니다. | 작은 화면에서도 studio까지 ⏎ 또렷하게 읽혀야 합니다. | Noto Sans KR Regular / 14px / 22px / #475569 |
| 1166:65 | Frame > Frame > Frame > 디지털 권장 최소 폭 · 120px | 디지털 권장 최소 폭 · 120px | Noto Sans KR Bold / 22px / 35px / #152238 |
| 1166:66 | Frame > Frame > Frame > AX studio | AX studio | Sora Bold / 24px / auto / #152238 |
| 1166:67 | Frame > Frame > Frame > 폭 120px를 시작 기준으로 사용하고, 실제 표시 환경에서 가독성을 확인합니다. 좁은 공간에 맞추려고 가로폭만 압축하거나 ax만 잘라 쓰지 않습니다. 더 작은 사용처는 별도 소형 로고를 검토합니다. | 폭 120px를 시작 기준으로 사용하고, 실제 표시 환경에서 가독성을 확인합니다. ⏎ 좁은 공간에 맞추려고 가로폭만 압축하거나 ax만 잘라 쓰지 않습니다. ⏎ 더 작은 사용처는 별도 소형 로고를 검토합니다. | Noto Sans KR Regular / 16px / 26px / #152238 |
| 1166:68 | Frame > Frame > Frame > 24px 글자 크기의 미리보기입니다. 최종 최소 크기는 실제 화면 검증 후 확정합니다. | 24px 글자 크기의 미리보기입니다. 최종 최소 크기는 실제 화면 검증 후 확정합니다. | Noto Sans KR Regular / 14px / 22px / #475569 |
| 1166:71 | Frame > Frame > Frame > 색상과 배경 | 색상과 배경 | Noto Sans KR Bold / 24px / 38px / #152238 |
| 1166:72 | Frame > Frame > Frame > 기본은 네이비 단색입니다. 배경에 따라 명도를 구분합니다. | 기본은 네이비 단색입니다. ⏎ 배경에 따라 명도를 구분합니다. | Noto Sans KR Regular / 14px / 22px / #475569 |
| 1166:75 | Frame > Frame > Frame > Frame > AX studio | AX studio | Sora Bold / 40px / auto / #152238 |
| 1166:76 | Frame > Frame > Frame > Frame > 기본 · Navy #152238 | 기본 · Navy #152238 | Noto Sans KR Bold / 18px / 29px / #152238 |
| 1166:77 | Frame > Frame > Frame > Frame > 흰색 또는 밝은 단색 배경에 사용합니다. | 흰색 또는 밝은 단색 배경에 사용합니다. | Noto Sans KR Regular / 15px / 24px / #152238 |
| 1166:79 | Frame > Frame > Frame > Frame > AX studio | AX studio | Sora Bold / 40px / auto / #FFFFFF |
| 1166:80 | Frame > Frame > Frame > Frame > 반전 · White #FFFFFF | 반전 · White #FFFFFF | Noto Sans KR Bold / 18px / 29px / #FFFFFF |
| 1166:81 | Frame > Frame > Frame > Frame > 짙은 네이비 배경에 사용합니다. | 짙은 네이비 배경에 사용합니다. | Noto Sans KR Regular / 15px / 24px / #FFFFFF |
| 1166:84 | Frame > Frame > Frame > 사용 시 주의 | 사용 시 주의 | Noto Sans KR Bold / 24px / 38px / #152238 |
| 1166:85 | Frame > Frame > Frame > 로고 자체의 형태와 색을 임의로 장식하지 않습니다. | 로고 자체의 형태와 색을 ⏎ 임의로 장식하지 않습니다. | Noto Sans KR Regular / 14px / 22px / #475569 |
| 1169:93 | Frame > Frame > Frame > Frame > Frame > Do · 원본 표기 | Do · 원본 표기 | Noto Sans KR Regular / 17px / auto / #0056FF |
| 1169:95 | Frame > Frame > Frame > Frame > Frame > Frame > AX studio | AX studio | Sora Bold / 40px / auto / #152238 |
| 1169:96 | Frame > Frame > Frame > Frame > Frame > 대소문자와 폰트를 유지해요. | 대소문자와 폰트를 유지해요. | Noto Sans KR Regular / 14px / auto / #152238 |
| 1169:98 | Frame > Frame > Frame > Frame > Frame > Don’t · 표기 변경 | Don’t · 표기 변경 | Noto Sans KR Regular / 17px / auto / #B33D35 |
| 1169:100 | Frame > Frame > Frame > Frame > Frame > Frame > AX STUDIO | AX STUDIO | Sora Bold / 40px / auto / #152238 |
| 1169:101 | Frame > Frame > Frame > Frame > Frame > 전체를 대문자로 바꾸지 않아요. | 전체를 대문자로 바꾸지 않아요. | Noto Sans KR Regular / 14px / auto / #152238 |
| 1169:104 | Frame > Frame > Frame > Frame > Frame > Do · 원본 자간 | Do · 원본 자간 | Noto Sans KR Regular / 17px / auto / #0056FF |
| 1169:106 | Frame > Frame > Frame > Frame > Frame > Frame > AX studio | AX studio | Sora Bold / 40px / auto / #152238 |
| 1169:107 | Frame > Frame > Frame > Frame > Frame > 글자 사이 간격을 유지해요. | 글자 사이 간격을 유지해요. | Noto Sans KR Regular / 14px / auto / #152238 |
| 1169:109 | Frame > Frame > Frame > Frame > Frame > Don’t · 자간 변경 | Don’t · 자간 변경 | Noto Sans KR Regular / 17px / auto / #B33D35 || 1169:111 | Frame > Frame > Frame > Frame > Frame > Frame > AX studio | AX studio | Sora Bold / 40px / auto / #152238 |
| 1169:112 | Frame > Frame > Frame > Frame > Frame > 글자 사이를 임의로 벌리지 않아요. | 글자 사이를 임의로 벌리지 않아요. | Noto Sans KR Regular / 14px / auto / #152238 |
| 1169:115 | Frame > Frame > Frame > Frame > Frame > Do · 반전 사용 | Do · 반전 사용 | Noto Sans KR Regular / 17px / auto / #0056FF |
| 1169:117 | Frame > Frame > Frame > Frame > Frame > Frame > AX studio | AX studio | Sora Bold / 40px / auto / #FFFFFF |
| 1169:118 | Frame > Frame > Frame > Frame > Frame > 짙은 배경에는 흰색을 사용해요. | 짙은 배경에는 흰색을 사용해요. | Noto Sans KR Regular / 14px / auto / #152238 |
| 1169:120 | Frame > Frame > Frame > Frame > Frame > Don’t · 부족한 대비 | Don’t · 부족한 대비 | Noto Sans KR Regular / 17px / auto / #B33D35 |
| 1169:122 | Frame > Frame > Frame > Frame > Frame > Frame > AX studio | AX studio | Sora Bold / 40px / auto / #D4DCE8 |
| 1169:123 | Frame > Frame > Frame > Frame > Frame > 밝은 배경에 흐린 로고를 쓰지 않아요. | 밝은 배경에 흐린 로고를 쓰지 않아요. | Noto Sans KR Regular / 14px / auto / #152238 |
| 1169:126 | Frame > Frame > Frame > Frame > Frame > Do · 단색 사용 | Do · 단색 사용 | Noto Sans KR Regular / 17px / auto / #0056FF |
| 1169:128 | Frame > Frame > Frame > Frame > Frame > Frame > AX studio | AX studio | Sora Bold / 40px / auto / #152238 |
| 1169:129 | Frame > Frame > Frame > Frame > Frame > 네이비 단색을 사용해요. | 네이비 단색을 사용해요. | Noto Sans KR Regular / 14px / auto / #152238 |
| 1169:131 | Frame > Frame > Frame > Frame > Frame > Don’t · 색상 장식 | Don’t · 색상 장식 | Noto Sans KR Regular / 17px / auto / #B33D35 |
| 1169:133 | Frame > Frame > Frame > Frame > Frame > Frame > AX studio | AX studio | Sora Bold / 40px / auto / GRADIENT_LINEAR |
| 1169:134 | Frame > Frame > Frame > Frame > Frame > 로고 안에 임의의 그라데이션을 넣지 않아요. | 로고 안에 임의의 그라데이션을 넣지 않아요. | Noto Sans KR Regular / 14px / auto / #152238 |
| 1166:95 | Frame > Frame > Frame > 원본과 전달 | 원본과 전달 | Noto Sans KR Bold / 24px / 38px / #152238 |
| 1166:96 | Frame > Frame > Frame > 재사용할 때는 같은 원본으로 일관되게 배치합니다. | 재사용할 때는 같은 원본으로 ⏎ 일관되게 배치합니다. | Noto Sans KR Regular / 14px / 22px / #475569 |
| 1166:98 | Frame > Frame > Frame > 편집 원본과 배포 파일을 구분합니다. | 편집 원본과 배포 파일을 구분합니다. | Noto Sans KR Bold / 22px / 35px / #152238 |
| 1166:99 | Frame > Frame > Frame > 편집: Sora Bold 텍스트 원본을 보관합니다. 개발 전달: 글자를 윤곽선으로 변환한 SVG를 권장합니다. 문서·이미지: 투명 배경 PNG를 사용합니다. 파일명 예: ax-studio-logo-navy.svg / ax-studio-logo-white.svg | 편집: Sora Bold 텍스트 원본을 보관합니다. ⏎ 개발 전달: 글자를 윤곽선으로 변환한 SVG를 권장합니다. ⏎ 문서·이미지: 투명 배경 PNG를 사용합니다. ⏎ 파일명 예: ax-studio-logo-navy.svg / ax-studio-logo-white.svg | Noto Sans KR Regular / 16px / 26px / #152238 |
| 1166:100 | Frame > Frame > Frame > 이 페이지는 로고 사용 가이드입니다. SVG·PNG 배포 파일은 최종 크기 검증 후 별도로 확정합니다. | 이 페이지는 로고 사용 가이드입니다. SVG·PNG 배포 파일은 최종 크기 검증 후 별도로 확정합니다. | Noto Sans KR Regular / 14px / 22px / #475569 |