12.05 반영 · 데스크톱 1512px 개발 결정 사항1-3. 재고 부족 표시
S04 상태 열의 ‘부족’과 ‘정상’은 모두 15px, #7A7A7A로 표시한다. 상태는 문구로 구분하며 부족 품목 수는 상단 요약에서 확인한다.

2-3. 제목 색
C02·C06의 큰 제목은 #292929, AX studio 로고는 #152238, S04의 ‘재고 관리’ 제목은 #303030을 사용한다.

2-4. Soft Ambient 배경
C03은 #FBFBFB 바탕에 방사형 그라데이션을 올린다. 정지점은 9.13%에서 #A9C8FF(알파 41%), 47.97%에서 #E6EEFF(알파 39%), 100%에서 #FFFFFF(알파 100%)이다. 그라데이션 채우기 전체 불투명도는 80%로 적용한다.# Color · 최종 개발 명세

[개발 인계 전체 색인](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=3031-10393)

**기준일: 2026.12.04 / 최종 디자인 유지**

[원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-3069) · [원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-2961) · [원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1083-404)

## 공통 색상 매핑

| 의미 | 기본값 |
|---|---|
| action/default | #0056FF |
| action/hover | #0048D6 |
| action/pressed | #0035A4 |
| selection/bg | #F2F7FF |
| selection/border | #0056FF |
| canvas | #F5F7FB |
| surface | #FFFFFF |
| text/primary | #152238 |
| text/secondary | #475569 |
| text/muted on white | #64748B |
| disabled/bg | #E7ECF3 |
| disabled/fg | #9AA8BA |
| complete/base・bg・text | #16845B / #E9F7F0 / #116B48 |
| error/base・bg・text | #EF2B2A / #FFF1F0 / #B42318 |

최종 HF와 컴포넌트에 연결된 색/변수를 사용합니다. 네이비 과거 비교안과 로열 블루의 역할을 섞지 않습니다. 화면별 Fill 실측은 별도 HF 명세에 기록합니다.

## 그래픽

Creative Flow: linear 90deg, #0056FF 0%→#2277FF 55%→#91BEFF 100%. Midnight Surge: #050A30 0%→#073A9C 45%→#0056FF 100%, 브랜드 그래픽. Soft Ambient: radial 중심78%/70%, X/Y반경85%, #A9C8FF→#E6EEFF(55%)→#FFFFFF. **가이드 Fill100%와 달리 확인한 최종 C02/C03 배경 Fill은80%**이므로 해당 화면은80%를 유지합니다.

## 동작/검수

포커스는 Blue 2px+흰 간격2px, 선택과 독립. Disabled는 실제 동작도 차단합니다. 오류·완료는 문구와 함께 전달하고 저장 성공을 단계 완료로 자동 해석하지 않습니다. 최종 배경·투명도에서 대비를 확인합니다. 가이드의 대비 조합 수치를 그라디언트 전체에 단일 대비율로 사용하지 않습니다.

## 기준 우선순위

최종 HF의 가시 레이어·연결된 컴포넌트 실제값 → 이 문서의 실측 보완 → 공통 가이드 순서입니다. 이전 시안·문서용 복사본·숨김 레이어를 최종 UI에 추가하지 않습니다. 구현 동작과 API 정책 제안은 실제 디자인 값과 구분합니다.

## 원본 콘텐츠 대조 · 12.04

이 절은 **이 페이지에 실제 들어 있는 가이드 설명·규칙·예시·주의사항·표 값·컴포넌트 내용**을 원본과 대조하기 위한 자료입니다. 요약에서 생략됐던 원문을 포함했고 표/버튼 인스턴스 내부까지 확인했습니다. ⏎는 원본 줄바꿈입니다.

여러 시점의 원본이 공존하므로 각 원본 제목과 본문에 적힌 ‘비교안/기존/제안/미적용/후속’ 상태도 그대로 기록합니다. 기록이 있다는 이유로 과거안을 최종 화면에 덮어쓰지 않습니다. 최종 화면과 다른 항목은 위의 차이 설명을 따릅니다. 표의 규격은 해당 **가이드 문서 자체**의 글자 규격이며 실제 제품 UI에 일괄 적용하라는 뜻이 아닙니다.

### Color Tokens  · 원본 항목

[원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-2961) · 1512×6924px · 표시 텍스트 254개

| 원본 ID | 영역·레이어 | 실제 표시 내용 | 실제 글자 규격 |
|---|---|---|---|
| 999:2963 | Guide header > Guide title | Color Tokens (컬러 토큰과 대비율) | Noto Sans KR Bold / 44px / 150% / #FFFFFF |
| 999:2964 | Guide header > Guide description | 왼쪽 Color 가이드와 함께 보는 참조표. 전체 색상값과 단계별 용도, 전경·배경 대비, 의미 토큰 연결을 관리한다. | Noto Sans KR Regular / 17px / 150% / #FFFFFF |
| 999:2966 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > AX STUDIO / FOUNDATION COLOR / A · v0.3 | AX STUDIO / FOUNDATION COLOR / A · v0.3 | Noto Sans KR Bold / 14px / 22.4px / #152238 |
| 999:2968 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 색상별 역할과 대비 기준 | 색상별 역할과 대비 기준 | Noto Sans KR Bold / 24px / 38.4px / #152238 |
| 999:2969 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 01–04에서 기본 색상과 용도를, 아래 대비 조합표에서 권장·주의 조합을, 05에서 의미 토큰 연결을 찾는다. UI 적용 원칙과 그라디언트 상세 명세는 왼쪽 Color 가이드를 기준으로 한다. | 01–04에서 기본 색상과 용도를, 아래 대비 조합표에서 권장·주의 조합을, 05에서 의미 토큰 연결을 찾는다. UI 적용 원칙과 그라디언트 상세 명세는 왼쪽 Color 가이드를 기준으로 한다. | Noto Sans KR Regular / 16px / 25.6px / #152238 |
| 999:2970 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 대비율 읽는 법 / 일반 텍스트 AA ≥ 4.5 · AAA ≥ 7 ／ 큰 텍스트 AA ≥ 3 · AAA ≥ 4.5 큰 텍스트: 24px 이상 또는 약 18.67px 이상의 굵은 글씨. 비텍스트 UI의 필요한 경계·표시는 3:1 기준으로 별도 판단합니다. 색상 자체의 합격 여부가 아니라 두 색의 조합을 평가합니다. 옅은 배경색의 낮은 수치는 배경 사용 금지를 의미하지 않습니다. | 대비율 읽는 법  /  일반 텍스트 AA ≥ 4.5 · AAA ≥ 7  ／  큰 텍스트 AA ≥ 3 · AAA ≥ 4.5 ⏎ 큰 텍스트: 24px 이상 또는 약 18.67px 이상의 굵은 글씨. 비텍스트 UI의 필요한 경계·표시는 3:1 기준으로 별도 판단합니다. ⏎ 색상 자체의 합격 여부가 아니라 두 색의 조합을 평가합니다. 옅은 배경색의 낮은 수치는 배경 사용 금지를 의미하지 않습니다. | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| 999:2972 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 01 / Primary · Electric Royal Blue > 01 / Primary · Electric Royal Blue | 01 / Primary · Electric Royal Blue | Noto Sans KR Bold / 26px / 41.6px / #152238 |
| 999:2973 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 01 / Primary · Electric Royal Blue > 브랜드의 핵심 컬러로 주요 행동, 선택, 포커스 상태에 사용합니다. Blue 600을 기준으로 밝고 어두운 단계를 구분합니다. | 브랜드의 핵심 컬러로 주요 행동, 선택, 포커스 상태에 사용합니다. Blue 600을 기준으로 밝고 어두운 단계를 구분합니다. | Noto Sans KR Regular / 16px / 25.6px / #152238 || 999:2975 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 01 / Primary · Electric Royal Blue > Table header > COLOR TOKEN | COLOR TOKEN | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| 999:2976 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 01 / Primary · Electric Royal Blue > Table header > HEX | HEX | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| 999:2977 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 01 / Primary · Electric Royal Blue > Table header > 사용 목적 · 이유 | 사용 목적 · 이유 | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| 999:2978 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 01 / Primary · Electric Royal Blue > Table header > vs WHITE #FFFFFF | vs WHITE  #FFFFFF | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| 999:2979 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 01 / Primary · Electric Royal Blue > Table header > vs TEXT #152238 | vs TEXT  #152238 | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:2980;50:141 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 01 / Primary · Electric Royal Blue > blue/50 > Token | blue/50 | Noto Sans KR Bold / 16px / 25.6px / #152238 |
| I999:2980;50:143 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 01 / Primary · Electric Royal Blue > blue/50 > Color chip > #0056FF | #F2F7FF | Noto Sans KR Bold / 14px / 22.4px / #152238 |
| I999:2980;50:144 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 01 / Primary · Electric Royal Blue > blue/50 > 사용 목적 | 선택 카드 배경. 옅은 블루로 선택 영역을 구분합니다. | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:2980;50:145 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 01 / Primary · Electric Royal Blue > blue/50 > 대비율 | 1.08:1 ⏎ 일반 미달 · 큰 글씨 미달 | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:2980;50:146 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 01 / Primary · Electric Royal Blue > blue/50 > 대비율 | 14.82:1 ⏎ 일반 AAA · 큰 글씨 AAA | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:2981;50:141 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 01 / Primary · Electric Royal Blue > blue/100 > Token | blue/100 | Noto Sans KR Bold / 16px / 25.6px / #152238 |
| I999:2981;50:143 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 01 / Primary · Electric Royal Blue > blue/100 > Color chip > #0056FF | #E7F0FF | Noto Sans KR Bold / 14px / 22.4px / #152238 |
| I999:2981;50:144 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 01 / Primary · Electric Royal Blue > blue/100 > 사용 목적 | 보조 강조 배경. 핵심 행동보다 낮은 강도로 정보를 묶습니다. | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:2981;50:145 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 01 / Primary · Electric Royal Blue > blue/100 > 대비율 | 1.15:1 ⏎ 일반 미달 · 큰 글씨 미달 | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:2981;50:146 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 01 / Primary · Electric Royal Blue > blue/100 > 대비율 | 13.89:1 ⏎ 일반 AAA · 큰 글씨 AAA | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:2982;50:141 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 01 / Primary · Electric Royal Blue > blue/200 > Token | blue/200 | Noto Sans KR Bold / 16px / 25.6px / #152238 |
| I999:2982;50:143 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 01 / Primary · Electric Royal Blue > blue/200 > Color chip > #0056FF | #CFE0FF | Noto Sans KR Bold / 14px / 22.4px / #152238 |
| I999:2982;50:144 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 01 / Primary · Electric Royal Blue > blue/200 > 사용 목적 | 연한 테두리·보조 강조. 단독으로 필수 경계를 표시하지 않습니다. | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:2982;50:145 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 01 / Primary · Electric Royal Blue > blue/200 > 대비율 | 1.33:1 ⏎ 일반 미달 · 큰 글씨 미달 | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:2982;50:146 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 01 / Primary · Electric Royal Blue > blue/200 > 대비율 | 11.96:1 ⏎ 일반 AAA · 큰 글씨 AAA | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:2983;50:141 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 01 / Primary · Electric Royal Blue > blue/300 > Token | blue/300 | Noto Sans KR Bold / 16px / 25.6px / #152238 || I999:2983;50:143 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 01 / Primary · Electric Royal Blue > blue/300 > Color chip > #0056FF | #A9C8FF | Noto Sans KR Bold / 14px / 22.4px / #152238 |
| I999:2983;50:144 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 01 / Primary · Electric Royal Blue > blue/300 > 사용 목적 | 중간 밝기의 브랜드 보조 단계. 그래픽과 강조 면에 사용합니다. | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:2983;50:145 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 01 / Primary · Electric Royal Blue > blue/300 > 대비율 | 1.69:1 ⏎ 일반 미달 · 큰 글씨 미달 | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:2983;50:146 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 01 / Primary · Electric Royal Blue > blue/300 > 대비율 | 9.40:1 ⏎ 일반 AAA · 큰 글씨 AAA | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:2984;50:141 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 01 / Primary · Electric Royal Blue > blue/400 > Token | blue/400 | Noto Sans KR Bold / 16px / 25.6px / #152238 |
| I999:2984;50:143 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 01 / Primary · Electric Royal Blue > blue/400 > Color chip > #0056FF | #75A4FF | Noto Sans KR Bold / 14px / 22.4px / #152238 |
| I999:2984;50:144 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 01 / Primary · Electric Royal Blue > blue/400 > 사용 목적 | 보조 그래픽 단계. 작은 텍스트에는 대비 확인 후 적용합니다. | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:2984;50:145 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 01 / Primary · Electric Royal Blue > blue/400 > 대비율 | 2.47:1 ⏎ 일반 미달 · 큰 글씨 미달 | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:2984;50:146 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 01 / Primary · Electric Royal Blue > blue/400 > 대비율 | 6.46:1 ⏎ 일반 AA · 큰 글씨 AAA | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:2985;50:141 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 01 / Primary · Electric Royal Blue > blue/500 > Token | blue/500 | Noto Sans KR Bold / 16px / 25.6px / #152238 |
| I999:2985;50:143 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 01 / Primary · Electric Royal Blue > blue/500 > Color chip > #0056FF | #2277FF | Noto Sans KR Bold / 14px / 22.4px / #152238 |
| I999:2985;50:144 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 01 / Primary · Electric Royal Blue > blue/500 > 사용 목적 | 보조 강조 블루. 작은 흰색 텍스트의 배경 사용을 피합니다. | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:2985;50:145 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 01 / Primary · Electric Royal Blue > blue/500 > 대비율 | 4.08:1 ⏎ 일반 미달 · 큰 글씨 AA | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:2985;50:146 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 01 / Primary · Electric Royal Blue > blue/500 > 대비율 | 3.91:1 ⏎ 일반 미달 · 큰 글씨 AA | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:2986;50:141 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 01 / Primary · Electric Royal Blue > blue/600 > Token | blue/600 | Noto Sans KR Bold / 16px / 25.6px / #152238 |
| I999:2986;50:143 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 01 / Primary · Electric Royal Blue > blue/600 > Color chip > #0056FF | #0056FF | Noto Sans KR Bold / 14px / 22.4px / #FFFFFF |
| I999:2986;50:144 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 01 / Primary · Electric Royal Blue > blue/600 > 사용 목적 | Primary 버튼 · 활성 메뉴 · 선택 테두리 · 포커스. 주요 행동을 선명하게 안내합니다. | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:2986;50:145 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 01 / Primary · Electric Royal Blue > blue/600 > 대비율 | 5.56:1 ⏎ 일반 AA · 큰 글씨 AAA | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:2986;50:146 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 01 / Primary · Electric Royal Blue > blue/600 > 대비율 | 2.86:1 ⏎ 일반 미달 · 큰 글씨 미달 | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:2987;50:141 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 01 / Primary · Electric Royal Blue > blue/700 > Token | blue/700 | Noto Sans KR Bold / 16px / 25.6px / #152238 |
| I999:2987;50:143 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 01 / Primary · Electric Royal Blue > blue/700 > Color chip > #0056FF | #0048D6 | Noto Sans KR Bold / 14px / 22.4px / #FFFFFF || I999:2987;50:144 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 01 / Primary · Electric Royal Blue > blue/700 > 사용 목적 | Primary 버튼 Hover. 기본 상태보다 진하게 반응을 전달합니다. | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:2987;50:145 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 01 / Primary · Electric Royal Blue > blue/700 > 대비율 | 7.25:1 ⏎ 일반 AAA · 큰 글씨 AAA | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:2987;50:146 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 01 / Primary · Electric Royal Blue > blue/700 > 대비율 | 2.20:1 ⏎ 일반 미달 · 큰 글씨 미달 | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:2988;50:141 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 01 / Primary · Electric Royal Blue > blue/800 > Token | blue/800 | Noto Sans KR Bold / 16px / 25.6px / #152238 |
| I999:2988;50:143 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 01 / Primary · Electric Royal Blue > blue/800 > Color chip > #0056FF | #0035A4 | Noto Sans KR Bold / 14px / 22.4px / #FFFFFF |
| I999:2988;50:144 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 01 / Primary · Electric Royal Blue > blue/800 > 사용 목적 | Primary 버튼 Pressed · 진한 선택 텍스트. 행동 상태와 선택 정보를 구분합니다. | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:2988;50:145 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 01 / Primary · Electric Royal Blue > blue/800 > 대비율 | 10.27:1 ⏎ 일반 AAA · 큰 글씨 AAA | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:2988;50:146 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 01 / Primary · Electric Royal Blue > blue/800 > 대비율 | 1.55:1 ⏎ 일반 미달 · 큰 글씨 미달 | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:2989;50:141 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 01 / Primary · Electric Royal Blue > blue/900 > Token | blue/900 | Noto Sans KR Bold / 16px / 25.6px / #152238 |
| I999:2989;50:143 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 01 / Primary · Electric Royal Blue > blue/900 > Color chip > #0056FF | #00256F | Noto Sans KR Bold / 14px / 22.4px / #FFFFFF |
| I999:2989;50:144 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 01 / Primary · Electric Royal Blue > blue/900 > 사용 목적 | 가장 어두운 블루 단계. 강한 대비가 필요한 브랜드 표현에 제한적으로 사용합니다. | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:2989;50:145 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 01 / Primary · Electric Royal Blue > blue/900 > 대비율 | 14.05:1 ⏎ 일반 AAA · 큰 글씨 AAA | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:2989;50:146 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 01 / Primary · Electric Royal Blue > blue/900 > 대비율 | 1.13:1 ⏎ 일반 미달 · 큰 글씨 미달 | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| 999:2991 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 02 / Neutral · Cool Gray > 02 / Neutral · Cool Gray | 02 / Neutral · Cool Gray | Noto Sans KR Bold / 26px / 41.6px / #152238 |
| 999:2992 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 02 / Neutral · Cool Gray > 화이트 기반 작업 공간에서 캔버스·카드·텍스트·구분선의 위계를 구분합니다. | 화이트 기반 작업 공간에서 캔버스·카드·텍스트·구분선의 위계를 구분합니다. | Noto Sans KR Regular / 16px / 25.6px / #152238 |
| 999:2994 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 02 / Neutral · Cool Gray > Table header > COLOR TOKEN | COLOR TOKEN | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| 999:2995 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 02 / Neutral · Cool Gray > Table header > HEX | HEX | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| 999:2996 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 02 / Neutral · Cool Gray > Table header > 사용 목적 · 이유 | 사용 목적 · 이유 | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| 999:2997 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 02 / Neutral · Cool Gray > Table header > vs WHITE #FFFFFF | vs WHITE  #FFFFFF | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| 999:2998 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 02 / Neutral · Cool Gray > Table header > vs TEXT #152238 | vs TEXT  #152238 | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:2999;50:141 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 02 / Neutral · Cool Gray > neutral/0 > Token | neutral/0 | Noto Sans KR Bold / 16px / 25.6px / #152238 || I999:2999;50:143 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 02 / Neutral · Cool Gray > neutral/0 > Color chip > #0056FF | #FFFFFF | Noto Sans KR Bold / 14px / 22.4px / #152238 |
| I999:2999;50:144 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 02 / Neutral · Cool Gray > neutral/0 > 사용 목적 | Surface. 카드, 입력창, 주요 콘텐츠의 기본 배경. | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:2999;50:145 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 02 / Neutral · Cool Gray > neutral/0 > 대비율 | 1.00:1 ⏎ 일반 미달 · 큰 글씨 미달 | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:2999;50:146 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 02 / Neutral · Cool Gray > neutral/0 > 대비율 | 15.94:1 ⏎ 일반 AAA · 큰 글씨 AAA | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:3000;50:141 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 02 / Neutral · Cool Gray > neutral/50 > Token | neutral/50 | Noto Sans KR Bold / 16px / 25.6px / #152238 |
| I999:3000;50:143 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 02 / Neutral · Cool Gray > neutral/50 > Color chip > #0056FF | #F9FBFE | Noto Sans KR Bold / 14px / 22.4px / #152238 |
| I999:3000;50:144 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 02 / Neutral · Cool Gray > neutral/50 > 사용 목적 | Subtle background. 보조 영역을 부드럽게 구분합니다. | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:3000;50:145 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 02 / Neutral · Cool Gray > neutral/50 > 대비율 | 1.04:1 ⏎ 일반 미달 · 큰 글씨 미달 | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:3000;50:146 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 02 / Neutral · Cool Gray > neutral/50 > 대비율 | 15.37:1 ⏎ 일반 AAA · 큰 글씨 AAA | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:3001;50:141 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 02 / Neutral · Cool Gray > neutral/100 > Token | neutral/100 | Noto Sans KR Bold / 16px / 25.6px / #152238 |
| I999:3001;50:143 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 02 / Neutral · Cool Gray > neutral/100 > Color chip > #0056FF | #F5F7FB | Noto Sans KR Bold / 14px / 22.4px / #152238 |
| I999:3001;50:144 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 02 / Neutral · Cool Gray > neutral/100 > 사용 목적 | Canvas. 전체 화면 배경으로 흰색 카드와 구분합니다. | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:3001;50:145 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 02 / Neutral · Cool Gray > neutral/100 > 대비율 | 1.07:1 ⏎ 일반 미달 · 큰 글씨 미달 | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:3001;50:146 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 02 / Neutral · Cool Gray > neutral/100 > 대비율 | 14.86:1 ⏎ 일반 AAA · 큰 글씨 AAA | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:3002;50:141 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 02 / Neutral · Cool Gray > neutral/200 > Token | neutral/200 | Noto Sans KR Bold / 16px / 25.6px / #152238 |
| I999:3002;50:143 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 02 / Neutral · Cool Gray > neutral/200 > Color chip > #0056FF | #E7ECF3 | Noto Sans KR Bold / 14px / 22.4px / #152238 |
| I999:3002;50:144 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 02 / Neutral · Cool Gray > neutral/200 > 사용 목적 | Subtle border · Disabled 배경. 낮은 강조 수준을 유지합니다. | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:3002;50:145 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 02 / Neutral · Cool Gray > neutral/200 > 대비율 | 1.19:1 ⏎ 일반 미달 · 큰 글씨 미달 | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:3002;50:146 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 02 / Neutral · Cool Gray > neutral/200 > 대비율 | 13.42:1 ⏎ 일반 AAA · 큰 글씨 AAA | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:3003;50:141 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 02 / Neutral · Cool Gray > neutral/300 > Token | neutral/300 | Noto Sans KR Bold / 16px / 25.6px / #152238 |
| I999:3003;50:143 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 02 / Neutral · Cool Gray > neutral/300 > Color chip > #0056FF | #D4DCE8 | Noto Sans KR Bold / 14px / 22.4px / #152238 || I999:3003;50:144 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 02 / Neutral · Cool Gray > neutral/300 > 사용 목적 | Default border. 영역 구분용이며 필수 입력 경계는 별도 대비를 확인합니다. | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:3003;50:145 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 02 / Neutral · Cool Gray > neutral/300 > 대비율 | 1.38:1 ⏎ 일반 미달 · 큰 글씨 미달 | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:3003;50:146 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 02 / Neutral · Cool Gray > neutral/300 > 대비율 | 11.54:1 ⏎ 일반 AAA · 큰 글씨 AAA | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:3004;50:141 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 02 / Neutral · Cool Gray > neutral/400 > Token | neutral/400 | Noto Sans KR Bold / 16px / 25.6px / #152238 |
| I999:3004;50:143 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 02 / Neutral · Cool Gray > neutral/400 > Color chip > #0056FF | #9AA8BA | Noto Sans KR Bold / 14px / 22.4px / #152238 |
| I999:3004;50:144 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 02 / Neutral · Cool Gray > neutral/400 > 사용 목적 | 낮은 강조 단계. 작은 일반 텍스트의 단독 색상으로 사용하지 않습니다. | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:3004;50:145 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 02 / Neutral · Cool Gray > neutral/400 > 대비율 | 2.42:1 ⏎ 일반 미달 · 큰 글씨 미달 | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:3004;50:146 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 02 / Neutral · Cool Gray > neutral/400 > 대비율 | 6.59:1 ⏎ 일반 AA · 큰 글씨 AAA | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:3005;50:141 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 02 / Neutral · Cool Gray > neutral/500 > Token | neutral/500 | Noto Sans KR Bold / 16px / 25.6px / #152238 |
| I999:3005;50:143 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 02 / Neutral · Cool Gray > neutral/500 > Color chip > #0056FF | #64748B | Noto Sans KR Bold / 14px / 22.4px / #FFFFFF |
| I999:3005;50:144 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 02 / Neutral · Cool Gray > neutral/500 > 사용 목적 | Muted text. 부가 안내와 낮은 우선순위 정보를 표현합니다. | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:3005;50:145 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 02 / Neutral · Cool Gray > neutral/500 > 대비율 | 4.76:1 ⏎ 일반 AA · 큰 글씨 AAA | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:3005;50:146 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 02 / Neutral · Cool Gray > neutral/500 > 대비율 | 3.35:1 ⏎ 일반 미달 · 큰 글씨 AA | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:3006;50:141 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 02 / Neutral · Cool Gray > neutral/600 > Token | neutral/600 | Noto Sans KR Bold / 16px / 25.6px / #152238 |
| I999:3006;50:143 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 02 / Neutral · Cool Gray > neutral/600 > Color chip > #0056FF | #475569 | Noto Sans KR Bold / 14px / 22.4px / #FFFFFF |
| I999:3006;50:144 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 02 / Neutral · Cool Gray > neutral/600 > 사용 목적 | Secondary text. 설명과 보조 텍스트의 기본값입니다. | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:3006;50:145 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 02 / Neutral · Cool Gray > neutral/600 > 대비율 | 7.58:1 ⏎ 일반 AAA · 큰 글씨 AAA | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:3006;50:146 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 02 / Neutral · Cool Gray > neutral/600 > 대비율 | 2.10:1 ⏎ 일반 미달 · 큰 글씨 미달 | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:3007;50:141 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 02 / Neutral · Cool Gray > neutral/700 > Token | neutral/700 | Noto Sans KR Bold / 16px / 25.6px / #152238 |
| I999:3007;50:143 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 02 / Neutral · Cool Gray > neutral/700 > Color chip > #0056FF | #334155 | Noto Sans KR Bold / 14px / 22.4px / #FFFFFF |
| I999:3007;50:144 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 02 / Neutral · Cool Gray > neutral/700 > 사용 목적 | 진한 중립색 단계. 정보 위계에 따라 제한적으로 사용합니다. | Noto Sans KR Regular / 14px / 22.4px / #152238 || I999:3007;50:145 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 02 / Neutral · Cool Gray > neutral/700 > 대비율 | 10.35:1 ⏎ 일반 AAA · 큰 글씨 AAA | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:3007;50:146 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 02 / Neutral · Cool Gray > neutral/700 > 대비율 | 1.54:1 ⏎ 일반 미달 · 큰 글씨 미달 | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:3008;50:141 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 02 / Neutral · Cool Gray > neutral/800 > Token | neutral/800 | Noto Sans KR Bold / 16px / 25.6px / #152238 |
| I999:3008;50:143 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 02 / Neutral · Cool Gray > neutral/800 > Color chip > #0056FF | #223047 | Noto Sans KR Bold / 14px / 22.4px / #FFFFFF |
| I999:3008;50:144 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 02 / Neutral · Cool Gray > neutral/800 > 사용 목적 | 고대비 중립색 단계. 브랜드 네이비와 역할을 분리합니다. | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:3008;50:145 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 02 / Neutral · Cool Gray > neutral/800 > 대비율 | 13.28:1 ⏎ 일반 AAA · 큰 글씨 AAA | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:3008;50:146 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 02 / Neutral · Cool Gray > neutral/800 > 대비율 | 1.20:1 ⏎ 일반 미달 · 큰 글씨 미달 | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:3009;50:141 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 02 / Neutral · Cool Gray > neutral/900 > Token | neutral/900 | Noto Sans KR Bold / 16px / 25.6px / #152238 |
| I999:3009;50:143 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 02 / Neutral · Cool Gray > neutral/900 > Color chip > #0056FF | #152238 | Noto Sans KR Bold / 14px / 22.4px / #FFFFFF |
| I999:3009;50:144 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 02 / Neutral · Cool Gray > neutral/900 > 사용 목적 | Primary text. 제목과 핵심 본문의 기본값입니다. | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:3009;50:145 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 02 / Neutral · Cool Gray > neutral/900 > 대비율 | 15.94:1 ⏎ 일반 AAA · 큰 글씨 AAA | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:3009;50:146 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 02 / Neutral · Cool Gray > neutral/900 > 대비율 | 1.00:1 ⏎ 일반 미달 · 큰 글씨 미달 | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:3010;50:141 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 02 / Neutral · Cool Gray > neutral/950 > Token | neutral/950 | Noto Sans KR Bold / 16px / 25.6px / #152238 |
| I999:3010;50:143 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 02 / Neutral · Cool Gray > neutral/950 > Color chip > #0056FF | #0C1628 | Noto Sans KR Bold / 14px / 22.4px / #FFFFFF |
| I999:3010;50:144 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 02 / Neutral · Cool Gray > neutral/950 > 사용 목적 | 가장 어두운 중립색 단계. 강한 명도 대비를 확보합니다. | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:3010;50:145 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 02 / Neutral · Cool Gray > neutral/950 > 대비율 | 18.09:1 ⏎ 일반 AAA · 큰 글씨 AAA | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:3010;50:146 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 02 / Neutral · Cool Gray > neutral/950 > 대비율 | 1.14:1 ⏎ 일반 미달 · 큰 글씨 미달 | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| 999:3012 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 03 / Status · Complete & Error > 03 / Status · Complete & Error | 03 / Status · Complete & Error | Noto Sans KR Bold / 26px / 41.6px / #152238 |
| 999:3013 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 03 / Status · Complete & Error > 완료와 오류를 구분합니다. 실제 범위에 없는 Warning은 추가하지 않고 문구와 색상을 함께 사용합니다. | 완료와 오류를 구분합니다. 실제 범위에 없는 Warning은 추가하지 않고 문구와 색상을 함께 사용합니다. | Noto Sans KR Regular / 16px / 25.6px / #152238 |
| 999:3015 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 03 / Status · Complete & Error > Table header > COLOR TOKEN | COLOR TOKEN | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| 999:3016 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 03 / Status · Complete & Error > Table header > HEX | HEX | Noto Sans KR Regular / 14px / 22.4px / #152238 || 999:3017 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 03 / Status · Complete & Error > Table header > 사용 목적 · 이유 | 사용 목적 · 이유 | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| 999:3018 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 03 / Status · Complete & Error > Table header > vs WHITE #FFFFFF | vs WHITE  #FFFFFF | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| 999:3019 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 03 / Status · Complete & Error > Table header > vs TEXT #152238 | vs TEXT  #152238 | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:3020;50:141 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 03 / Status · Complete & Error > complete/base > Token | complete/base | Noto Sans KR Bold / 16px / 25.6px / #152238 |
| I999:3020;50:143 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 03 / Status · Complete & Error > complete/base > Color chip > #0056FF | #16845B | Noto Sans KR Bold / 14px / 22.4px / #FFFFFF |
| I999:3020;50:144 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 03 / Status · Complete & Error > complete/base > 사용 목적 | 작업 완료 · 저장 성공 · 생성 완료의 상태 표시. | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:3020;50:145 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 03 / Status · Complete & Error > complete/base > 대비율 | 4.68:1 ⏎ 일반 AA · 큰 글씨 AAA | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:3020;50:146 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 03 / Status · Complete & Error > complete/base > 대비율 | 3.40:1 ⏎ 일반 미달 · 큰 글씨 AA | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:3021;50:141 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 03 / Status · Complete & Error > complete/background > Token | complete/background | Noto Sans KR Bold / 16px / 25.6px / #152238 |
| I999:3021;50:143 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 03 / Status · Complete & Error > complete/background > Color chip > #0056FF | #E9F7F0 | Noto Sans KR Bold / 14px / 22.4px / #152238 |
| I999:3021;50:144 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 03 / Status · Complete & Error > complete/background > 사용 목적 | 완료 메시지 배경. Complete/Text와 함께 사용합니다. | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:3021;50:145 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 03 / Status · Complete & Error > complete/background > 대비율 | 1.10:1 ⏎ 일반 미달 · 큰 글씨 미달 | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:3021;50:146 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 03 / Status · Complete & Error > complete/background > 대비율 | 14.44:1 ⏎ 일반 AAA · 큰 글씨 AAA | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:3022;50:141 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 03 / Status · Complete & Error > complete/text > Token | complete/text | Noto Sans KR Bold / 16px / 25.6px / #152238 |
| I999:3022;50:143 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 03 / Status · Complete & Error > complete/text > Color chip > #0056FF | #116B48 | Noto Sans KR Bold / 14px / 22.4px / #FFFFFF |
| I999:3022;50:144 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 03 / Status · Complete & Error > complete/text > 사용 목적 | 완료 안내 텍스트. 배경 위에서도 읽기 쉬운 진한 초록. | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:3022;50:145 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 03 / Status · Complete & Error > complete/text > 대비율 | 6.52:1 ⏎ 일반 AA · 큰 글씨 AAA | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:3022;50:146 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 03 / Status · Complete & Error > complete/text > 대비율 | 2.44:1 ⏎ 일반 미달 · 큰 글씨 미달 | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:3023;50:141 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 03 / Status · Complete & Error > error/base > Token | error/base | Noto Sans KR Bold / 16px / 25.6px / #152238 |
| I999:3023;50:143 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 03 / Status · Complete & Error > error/base > Color chip > #0056FF | #EF2B2A | Noto Sans KR Bold / 14px / 22.4px / #152238 || I999:3023;50:144 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 03 / Status · Complete & Error > error/base > 사용 목적 | 입력 오류 · 저장 실패 · 생성 실패. 작은 흰색 텍스트 배경으로 사용하지 않습니다. | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:3023;50:145 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 03 / Status · Complete & Error > error/base > 대비율 | 4.16:1 ⏎ 일반 미달 · 큰 글씨 AA | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:3023;50:146 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 03 / Status · Complete & Error > error/base > 대비율 | 3.83:1 ⏎ 일반 미달 · 큰 글씨 AA | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:3024;50:141 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 03 / Status · Complete & Error > error/background > Token | error/background | Noto Sans KR Bold / 16px / 25.6px / #152238 |
| I999:3024;50:143 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 03 / Status · Complete & Error > error/background > Color chip > #0056FF | #FFF1F0 | Noto Sans KR Bold / 14px / 22.4px / #152238 |
| I999:3024;50:144 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 03 / Status · Complete & Error > error/background > 사용 목적 | 오류 메시지 배경. Error/Text와 함께 사용합니다. | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:3024;50:145 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 03 / Status · Complete & Error > error/background > 대비율 | 1.10:1 ⏎ 일반 미달 · 큰 글씨 미달 | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:3024;50:146 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 03 / Status · Complete & Error > error/background > 대비율 | 14.49:1 ⏎ 일반 AAA · 큰 글씨 AAA | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:3025;50:141 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 03 / Status · Complete & Error > error/text > Token | error/text | Noto Sans KR Bold / 16px / 25.6px / #152238 |
| I999:3025;50:143 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 03 / Status · Complete & Error > error/text > Color chip > #0056FF | #B42318 | Noto Sans KR Bold / 14px / 22.4px / #FFFFFF |
| I999:3025;50:144 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 03 / Status · Complete & Error > error/text > 사용 목적 | 오류 안내 텍스트. 원인과 다음 행동을 문구로 함께 전달합니다. | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:3025;50:145 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 03 / Status · Complete & Error > error/text > 대비율 | 6.57:1 ⏎ 일반 AA · 큰 글씨 AAA | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:3025;50:146 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 03 / Status · Complete & Error > error/text > 대비율 | 2.42:1 ⏎ 일반 미달 · 큰 글씨 미달 | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| 999:3027 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 04 / Brand Graphic > 04 / Brand Graphic · Deep Navy | 04 / Brand Graphic · Deep Navy | Noto Sans KR Bold / 26px / auto / #152238 |
| 999:3028 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 04 / Brand Graphic > 브랜드 소개·표지와 Midnight Surge에 사용하는 그래픽 색상이다. 완료·오류 상태와 분리해 관리한다. | 브랜드 소개·표지와 Midnight Surge에 사용하는 그래픽 색상이다. 완료·오류 상태와 분리해 관리한다. | Noto Sans KR Regular / 18px / auto / #475569 |
| 999:3030 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 04 / Brand Graphic > Brand table header > COLOR TOKEN | COLOR TOKEN | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| 999:3031 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 04 / Brand Graphic > Brand table header > HEX | HEX | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| 999:3032 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 04 / Brand Graphic > Brand table header > 사용 목적 · 이유 | 사용 목적 · 이유 | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| 999:3033 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 04 / Brand Graphic > Brand table header > vs WHITE #FFFFFF | vs WHITE  #FFFFFF | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| 999:3034 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 04 / Brand Graphic > Brand table header > vs TEXT #152238 | vs TEXT  #152238 | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:3035;50:141 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 04 / Brand Graphic > brand/deep-navy > Token | brand/deep-navy | Noto Sans KR Bold / 16px / 25.6px / #152238 || I999:3035;50:143 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 04 / Brand Graphic > brand/deep-navy > Color chip > #0056FF | #050A30 | Noto Sans KR Bold / 14px / 22.4px / #FFFFFF |
| I999:3035;50:144 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 04 / Brand Graphic > brand/deep-navy > 사용 목적 | 브랜드 그래픽 전용 네이비. Neutral UI 텍스트 체계와 분리합니다. | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:3035;50:145 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 04 / Brand Graphic > brand/deep-navy > 대비율 | 19.22:1 ⏎ 일반 AAA · 큰 글씨 AAA | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| I999:3035;50:146 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 04 / Brand Graphic > brand/deep-navy > 대비율 | 1.21:1 ⏎ 일반 미달 · 큰 글씨 미달 | Noto Sans KR Regular / 14px / 22.4px / #152238 |
| 999:3036 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 대비 조합 / 권장 조합과 피해야 할 조합 | 대비 조합 / 권장 조합과 피해야 할 조합 | Noto Sans KR Bold / 26px / 41.6px / #152238 |
| 999:3037 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 전경 / 배경 대비 · 일반 텍스트 AA #152238 / #FFFFFF 15.94:1 · 충족 #475569 / #F5F7FB 7.07:1 · 충족 #64748B / #FFFFFF 4.76:1 · 충족 #FFFFFF / #0056FF 5.56:1 · 충족 #116B48 / #E9F7F0 5.91:1 · 충족 #B42318 / #FFF1F0 5.98:1 · 충족 피해야 할 조합 / 대체 #64748B / #F5F7FB · 4.44:1 → Neutral 600 #FFFFFF / #2277FF · 4.08:1 → Blue 600 배경 #FFFFFF / #EF2B2A · 4.16:1 → Error Text + Error BG | 전경 / 배경                                  대비 · 일반 텍스트 AA ⏎ #152238 / #FFFFFF                     15.94:1 · 충족 ⏎ #475569 / #F5F7FB                       7.07:1 · 충족 ⏎ #64748B / #FFFFFF                       4.76:1 · 충족 ⏎ #FFFFFF / #0056FF                       5.56:1 · 충족 ⏎ #116B48 / #E9F7F0                       5.91:1 · 충족 ⏎ #B42318 / #FFF1F0                        5.98:1 · 충족 ⏎  ⏎ 피해야 할 조합 / 대체 ⏎ #64748B / #F5F7FB · 4.44:1 → Neutral 600 ⏎ #FFFFFF / #2277FF · 4.08:1 → Blue 600 배경 ⏎ #FFFFFF / #EF2B2A · 4.16:1 → Error Text + Error BG | Noto Sans KR Regular / 16px / 25.6px / #152238 |
| 999:3038 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > Gradient / 대비 적용 규칙 | Gradient / 대비 적용 규칙 | Noto Sans KR Bold / 26px / 41.6px / #152238 |
| 999:3039 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 그라디언트의 색상 스톱·방향·중심·반경은 왼쪽 Color 가이드의 03 / Graphic을 기준으로 한다. Soft Ambient는 공간형 Radial 명세를 사용한다. 그라디언트는 단일 대비율로 평가하지 않는다. 글자가 놓이는 위치의 가장 낮은 대비를 확인하고, 긴 본문은 단색 Surface 위에 배치한다. | 그라디언트의 색상 스톱·방향·중심·반경은 왼쪽 Color 가이드의 03 / Graphic을 기준으로 한다. Soft Ambient는 공간형 Radial 명세를 사용한다. ⏎ 그라디언트는 단일 대비율로 평가하지 않는다. 글자가 놓이는 위치의 가장 낮은 대비를 확인하고, 긴 본문은 단색 Surface 위에 배치한다. | Noto Sans KR Regular / 16px / 25.6px / #152238 |
| 999:3041 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > 05 / Semantic Tokens · 역할과 기본 색상 연결 | 05 / Semantic Tokens · 역할과 기본 색상 연결 | Noto Sans KR Bold / 26px / auto / #152238 |
| 999:3042 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > 왼쪽 UI 가이드에서 사용하는 역할을 기본 색상에 연결한다. 같은 이름의 상태 색상은 Semantic 컬렉션에서 Primitive 컬렉션을 참조한다. 전체 22개 매핑. | 왼쪽 UI 가이드에서 사용하는 역할을 기본 색상에 연결한다. 같은 이름의 상태 색상은 Semantic 컬렉션에서 Primitive 컬렉션을 참조한다. 전체 22개 매핑. | Noto Sans KR Regular / 18px / auto / #475569 |
| 999:3044 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Frame > SEMANTIC · 역할 | SEMANTIC · 역할 | Noto Sans KR Bold / 18px / auto / #152238 |
| 999:3045 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Frame > PRIMITIVE · 참조 색상 | PRIMITIVE · 참조 색상 | Noto Sans KR Bold / 18px / auto / #152238 |
| 999:3046 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Frame > 사용 위치 | 사용 위치 | Noto Sans KR Bold / 18px / auto / #152238 |
| I999:3047;73:582 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row > Semantic | background/canvas | Noto Sans KR Bold / 18px / auto / #152238 |
| I999:3047;73:583 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row > Primitive | neutral/100 | Noto Sans KR Regular / 18px / auto / #475569 || I999:3047;73:584 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row > 용도 | 작업 배경 | Noto Sans KR Regular / 18px / auto / #475569 |
| I999:3048;73:582 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row > Semantic | background/surface | Noto Sans KR Bold / 18px / auto / #152238 |
| I999:3048;73:583 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row > Primitive | neutral/0 | Noto Sans KR Regular / 18px / auto / #475569 |
| I999:3048;73:584 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row > 용도 | 카드·입력창 | Noto Sans KR Regular / 18px / auto / #475569 |
| I999:3049;73:582 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row > Semantic | background/subtle | Noto Sans KR Bold / 18px / auto / #152238 |
| I999:3049;73:583 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row > Primitive | neutral/50 | Noto Sans KR Regular / 18px / auto / #475569 |
| I999:3049;73:584 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row > 용도 | 보조 배경 | Noto Sans KR Regular / 18px / auto / #475569 |
| I999:3050;73:582 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row > Semantic | text/primary | Noto Sans KR Bold / 18px / auto / #152238 |
| I999:3050;73:583 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row > Primitive | neutral/900 | Noto Sans KR Regular / 18px / auto / #475569 |
| I999:3050;73:584 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row > 용도 | 주요 본문·제목 | Noto Sans KR Regular / 18px / auto / #475569 |
| I999:3051;73:582 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row > Semantic | text/secondary | Noto Sans KR Bold / 18px / auto / #152238 |
| I999:3051;73:583 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row > Primitive | neutral/600 | Noto Sans KR Regular / 18px / auto / #475569 |
| I999:3051;73:584 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row > 용도 | 설명·Canvas 위 보조 글 | Noto Sans KR Regular / 18px / auto / #475569 |
| I999:3052;73:582 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row > Semantic | text/muted | Noto Sans KR Bold / 18px / auto / #152238 |
| I999:3052;73:583 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row > Primitive | neutral/500 | Noto Sans KR Regular / 18px / auto / #475569 |
| I999:3052;73:584 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row > 용도 | 흰 배경의 보조 글 | Noto Sans KR Regular / 18px / auto / #475569 |
| I999:3053;73:582 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row > Semantic | border/default | Noto Sans KR Bold / 18px / auto / #152238 |
| I999:3053;73:583 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row > Primitive | neutral/300 | Noto Sans KR Regular / 18px / auto / #475569 |
| I999:3053;73:584 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row > 용도 | 일반 카드 경계 | Noto Sans KR Regular / 18px / auto / #475569 |
| I999:3054;73:582 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row > Semantic | border/subtle | Noto Sans KR Bold / 18px / auto / #152238 || I999:3054;73:583 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row > Primitive | neutral/200 | Noto Sans KR Regular / 18px / auto / #475569 |
| I999:3054;73:584 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row > 용도 | 장식적 구분선 | Noto Sans KR Regular / 18px / auto / #475569 |
| I999:3055;73:582 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row > Semantic | action/primary/default | Noto Sans KR Bold / 18px / auto / #152238 |
| I999:3055;73:583 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row > Primitive | blue/600 | Noto Sans KR Regular / 18px / auto / #475569 |
| I999:3055;73:584 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row > 용도 | 기본 행동 | Noto Sans KR Regular / 18px / auto / #475569 |
| I999:3056;73:582 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row > Semantic | action/primary/hover | Noto Sans KR Bold / 18px / auto / #152238 |
| I999:3056;73:583 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row > Primitive | blue/700 | Noto Sans KR Regular / 18px / auto / #475569 |
| I999:3056;73:584 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row > 용도 | Hover | Noto Sans KR Regular / 18px / auto / #475569 |
| I999:3057;73:582 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row > Semantic | action/primary/pressed | Noto Sans KR Bold / 18px / auto / #152238 |
| I999:3057;73:583 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row > Primitive | blue/800 | Noto Sans KR Regular / 18px / auto / #475569 |
| I999:3057;73:584 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row > 용도 | Pressed | Noto Sans KR Regular / 18px / auto / #475569 |
| I999:3058;73:582 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row > Semantic | action/primary/disabled | Noto Sans KR Bold / 18px / auto / #152238 |
| I999:3058;73:583 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row > Primitive | neutral/200 | Noto Sans KR Regular / 18px / auto / #475569 |
| I999:3058;73:584 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row > 용도 | 비활성 배경 | Noto Sans KR Regular / 18px / auto / #475569 |
| I999:3059;73:582 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row > Semantic | selection/background | Noto Sans KR Bold / 18px / auto / #152238 |
| I999:3059;73:583 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row > Primitive | blue/50 | Noto Sans KR Regular / 18px / auto / #475569 |
| I999:3059;73:584 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row > 용도 | 선택 배경 | Noto Sans KR Regular / 18px / auto / #475569 |
| I999:3060;73:582 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row > Semantic | selection/border | Noto Sans KR Bold / 18px / auto / #152238 |
| I999:3060;73:583 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row > Primitive | blue/600 | Noto Sans KR Regular / 18px / auto / #475569 |
| I999:3060;73:584 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row > 용도 | 선택 경계 | Noto Sans KR Regular / 18px / auto / #475569 || I999:3061;73:582 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row > Semantic | selection/text | Noto Sans KR Bold / 18px / auto / #152238 |
| I999:3061;73:583 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row > Primitive | blue/800 | Noto Sans KR Regular / 18px / auto / #475569 |
| I999:3061;73:584 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row > 용도 | 선택 글자 | Noto Sans KR Regular / 18px / auto / #475569 |
| I999:3062;73:582 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row > Semantic | focus/ring | Noto Sans KR Bold / 18px / auto / #152238 |
| I999:3062;73:583 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row > Primitive | blue/600 | Noto Sans KR Regular / 18px / auto / #475569 |
| I999:3062;73:584 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row > 용도 | 키보드 포커스 | Noto Sans KR Regular / 18px / auto / #475569 |
| I999:3063;73:582 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row > Semantic | complete/base | Noto Sans KR Bold / 18px / auto / #152238 |
| I999:3063;73:583 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row > Primitive | complete/base | Noto Sans KR Regular / 18px / auto / #475569 |
| I999:3063;73:584 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row > 용도 | 상태 아이콘 | Noto Sans KR Regular / 18px / auto / #475569 |
| I999:3064;73:582 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row > Semantic | complete/background | Noto Sans KR Bold / 18px / auto / #152238 |
| I999:3064;73:583 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row > Primitive | complete/background | Noto Sans KR Regular / 18px / auto / #475569 |
| I999:3064;73:584 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row > 용도 | 완료 안내 배경 | Noto Sans KR Regular / 18px / auto / #475569 |
| I999:3065;73:582 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row > Semantic | complete/text | Noto Sans KR Bold / 18px / auto / #152238 |
| I999:3065;73:583 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row > Primitive | complete/text | Noto Sans KR Regular / 18px / auto / #475569 |
| I999:3065;73:584 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row > 용도 | 완료 안내 문구 | Noto Sans KR Regular / 18px / auto / #475569 |
| I999:3066;73:582 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row > Semantic | error/base | Noto Sans KR Bold / 18px / auto / #152238 |
| I999:3066;73:583 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row > Primitive | error/base | Noto Sans KR Regular / 18px / auto / #475569 |
| I999:3066;73:584 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row > 용도 | 오류 표시 | Noto Sans KR Regular / 18px / auto / #475569 |
| I999:3067;73:582 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row > Semantic | error/background | Noto Sans KR Bold / 18px / auto / #152238 |
| I999:3067;73:583 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row > Primitive | error/background | Noto Sans KR Regular / 18px / auto / #475569 || I999:3067;73:584 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row > 용도 | 오류 안내 배경 | Noto Sans KR Regular / 18px / auto / #475569 |
| I999:3068;73:582 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row > Semantic | error/text | Noto Sans KR Bold / 18px / auto / #152238 |
| I999:3068;73:583 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row > Primitive | error/text | Noto Sans KR Regular / 18px / auto / #475569 |
| I999:3068;73:584 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row > 용도 | 오류 안내 문구 | Noto Sans KR Regular / 18px / auto / #475569 |

#### 원본 구성 요소

| 원본 ID | 컴포넌트/인스턴스 | 규격 px | 원본 |
|---|---|---|---|
| 999:2980 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 01 / Primary · Electric Royal Blue > blue/50 | 1384×100 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-2961) |
| 999:2981 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 01 / Primary · Electric Royal Blue > blue/100 | 1384×100 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-2961) |
| 999:2982 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 01 / Primary · Electric Royal Blue > blue/200 | 1384×100 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-2961) |
| 999:2983 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 01 / Primary · Electric Royal Blue > blue/300 | 1384×100 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-2961) |
| 999:2984 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 01 / Primary · Electric Royal Blue > blue/400 | 1384×100 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-2961) |
| 999:2985 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 01 / Primary · Electric Royal Blue > blue/500 | 1384×100 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-2961) |
| 999:2986 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 01 / Primary · Electric Royal Blue > blue/600 | 1384×100 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-2961) |
| 999:2987 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 01 / Primary · Electric Royal Blue > blue/700 | 1384×100 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-2961) |
| 999:2988 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 01 / Primary · Electric Royal Blue > blue/800 | 1384×100 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-2961) |
| 999:2989 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 01 / Primary · Electric Royal Blue > blue/900 | 1384×100 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-2961) |
| 999:2999 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 02 / Neutral · Cool Gray > neutral/0 | 1384×100 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-2961) |
| 999:3000 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 02 / Neutral · Cool Gray > neutral/50 | 1384×100 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-2961) |
| 999:3001 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 02 / Neutral · Cool Gray > neutral/100 | 1384×100 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-2961) |
| 999:3002 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 02 / Neutral · Cool Gray > neutral/200 | 1384×100 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-2961) |
| 999:3003 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 02 / Neutral · Cool Gray > neutral/300 | 1384×100 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-2961) |
| 999:3004 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 02 / Neutral · Cool Gray > neutral/400 | 1384×100 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-2961) || 999:3005 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 02 / Neutral · Cool Gray > neutral/500 | 1384×100 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-2961) |
| 999:3006 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 02 / Neutral · Cool Gray > neutral/600 | 1384×100 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-2961) |
| 999:3007 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 02 / Neutral · Cool Gray > neutral/700 | 1384×100 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-2961) |
| 999:3008 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 02 / Neutral · Cool Gray > neutral/800 | 1384×100 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-2961) |
| 999:3009 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 02 / Neutral · Cool Gray > neutral/900 | 1384×100 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-2961) |
| 999:3010 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 02 / Neutral · Cool Gray > neutral/950 | 1384×100 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-2961) |
| 999:3020 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 03 / Status · Complete & Error > complete/base | 1384×100 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-2961) |
| 999:3021 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 03 / Status · Complete & Error > complete/background | 1384×100 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-2961) |
| 999:3022 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 03 / Status · Complete & Error > complete/text | 1384×100 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-2961) |
| 999:3023 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 03 / Status · Complete & Error > error/base | 1384×100 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-2961) |
| 999:3024 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 03 / Status · Complete & Error > error/background | 1384×100 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-2961) |
| 999:3025 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 03 / Status · Complete & Error > error/text | 1384×100 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-2961) |
| 999:3035 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 04 / Brand Graphic > brand/deep-navy | 1384×100 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-2961) |
| 999:3047 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row | 1384×54 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-2961) |
| 999:3048 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row | 1384×54 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-2961) |
| 999:3049 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row | 1384×54 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-2961) |
| 999:3050 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row | 1384×54 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-2961) |
| 999:3051 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row | 1384×54 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-2961) |
| 999:3052 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row | 1384×54 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-2961) |
| 999:3053 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row | 1384×54 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-2961) || 999:3054 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row | 1384×54 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-2961) |
| 999:3055 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row | 1384×54 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-2961) |
| 999:3056 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row | 1384×54 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-2961) |
| 999:3057 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row | 1384×54 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-2961) |
| 999:3058 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row | 1384×54 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-2961) |
| 999:3059 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row | 1384×54 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-2961) |
| 999:3060 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row | 1384×54 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-2961) |
| 999:3061 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row | 1384×54 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-2961) |
| 999:3062 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row | 1384×54 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-2961) |
| 999:3063 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row | 1384×54 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-2961) |
| 999:3064 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row | 1384×54 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-2961) |
| 999:3065 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row | 1384×54 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-2961) |
| 999:3066 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row | 1384×54 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-2961) |
| 999:3067 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row | 1384×54 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-2961) |
| 999:3068 | 02 · Color Tokens / Usage & Contrast · 이전 표 복구 > 05 / Semantic Token Map > Documentation / Semantic mapping row | 1384×54 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-2961) |

### Color System  · 원본 항목

[원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-3069) · 1016×6823px · 표시 텍스트 207개

| 원본 ID | 영역·레이어 | 실제 표시 내용 | 실제 글자 규격 |
|---|---|---|---|
| 999:3071 | Color header > Color (색상) | Color (색상) | Noto Sans KR Bold / 44px / 150% / #FFFFFF |
| 999:3072 | Color header > 선명한 블루로 주요 행동을 안내하고, 쿨 뉴트럴로 안정적인 작업 공간을 구성한다. 이 가이드는 사용 원칙과 UI 예시를 다루며, 전체 색상값·단계별 용도·토큰 연결·대비값은 오른쪽 Color Tokens에서 확인한다. | 선명한 블루로 주요 행동을 안내하고, 쿨 뉴트럴로 안정적인 작업 공간을 구성한다. 이 가이드는 사용 원칙과 UI 예시를 다루며, 전체 색상값·단계별 용도·토큰 연결·대비값은 오른쪽 Color Tokens에서 확인한다. | Noto Sans KR Regular / 17px / 150% / #FFFFFF |
| 999:3075 | Contents > 그레이 색상 (gray color) > 01 / Neutral · 그레이 색상 | 01 / Neutral · 그레이 색상 | Noto Sans KR Bold / 24px / 150% / #152238 || 999:3076 | Contents > 그레이 색상 (gray color) > Neutral은 로열 블루와 자연스럽게 어울리는 Cool Gray로 구성한다. 배경, 텍스트, 구분선의 위계를 만들고 화이트 기반 작업 공간의 가독성을 유지한다. | Neutral은 로열 블루와 자연스럽게 어울리는 Cool Gray로 구성한다. 배경, 텍스트, 구분선의 위계를 만들고 화이트 기반 작업 공간의 가독성을 유지한다. | Noto Sans KR Regular / 17px / 150% / #152238 |
| 999:3078 | Contents > 그레이 색상 (gray color) > 기본 모드 > 기본 모드 | 기본 모드 | Noto Sans KR Bold / 17px / 150% / #152238 |
| I999:3080;48:273 | Contents > 그레이 색상 (gray color) > 기본 모드 > Color scale > 0 > 600 | 0 | Noto Sans KR Bold / 15px / 150% / #152238 |
| I999:3080;48:274 | Contents > 그레이 색상 (gray color) > 기본 모드 > Color scale > 0 > #0056FF | #FFFFFF | Noto Sans KR Regular / 10px / 150% / #152238 |
| I999:3080;48:275 | Contents > 그레이 색상 (gray color) > 기본 모드 > Color scale > 0 > 5.56:1 | 15.94:1 | Noto Sans KR Regular / 12px / 150% / #152238 |
| I999:3080;48:276 | Contents > 그레이 색상 (gray color) > 기본 모드 > Color scale > 0 > AA | AAA | Noto Sans KR Regular / 13px / 150% / #152238 |
| I999:3081;48:273 | Contents > 그레이 색상 (gray color) > 기본 모드 > Color scale > 50 > 600 | 50 | Noto Sans KR Bold / 15px / 150% / #152238 |
| I999:3081;48:274 | Contents > 그레이 색상 (gray color) > 기본 모드 > Color scale > 50 > #0056FF | #F9FBFE | Noto Sans KR Regular / 10px / 150% / #152238 |
| I999:3081;48:275 | Contents > 그레이 색상 (gray color) > 기본 모드 > Color scale > 50 > 5.56:1 | 15.37:1 | Noto Sans KR Regular / 12px / 150% / #152238 |
| I999:3081;48:276 | Contents > 그레이 색상 (gray color) > 기본 모드 > Color scale > 50 > AA | AAA | Noto Sans KR Regular / 13px / 150% / #152238 |
| I999:3082;48:273 | Contents > 그레이 색상 (gray color) > 기본 모드 > Color scale > 100 > 600 | 100 | Noto Sans KR Bold / 15px / 150% / #152238 |
| I999:3082;48:274 | Contents > 그레이 색상 (gray color) > 기본 모드 > Color scale > 100 > #0056FF | #F5F7FB | Noto Sans KR Regular / 10px / 150% / #152238 |
| I999:3082;48:275 | Contents > 그레이 색상 (gray color) > 기본 모드 > Color scale > 100 > 5.56:1 | 14.86:1 | Noto Sans KR Regular / 12px / 150% / #152238 |
| I999:3082;48:276 | Contents > 그레이 색상 (gray color) > 기본 모드 > Color scale > 100 > AA | AAA | Noto Sans KR Regular / 13px / 150% / #152238 |
| I999:3083;48:273 | Contents > 그레이 색상 (gray color) > 기본 모드 > Color scale > 200 > 600 | 200 | Noto Sans KR Bold / 15px / 150% / #152238 |
| I999:3083;48:274 | Contents > 그레이 색상 (gray color) > 기본 모드 > Color scale > 200 > #0056FF | #E7ECF3 | Noto Sans KR Regular / 10px / 150% / #152238 |
| I999:3083;48:275 | Contents > 그레이 색상 (gray color) > 기본 모드 > Color scale > 200 > 5.56:1 | 13.42:1 | Noto Sans KR Regular / 12px / 150% / #152238 |
| I999:3083;48:276 | Contents > 그레이 색상 (gray color) > 기본 모드 > Color scale > 200 > AA | AAA | Noto Sans KR Regular / 13px / 150% / #152238 |
| I999:3084;48:273 | Contents > 그레이 색상 (gray color) > 기본 모드 > Color scale > 300 > 600 | 300 | Noto Sans KR Bold / 15px / 150% / #152238 |
| I999:3084;48:274 | Contents > 그레이 색상 (gray color) > 기본 모드 > Color scale > 300 > #0056FF | #D4DCE8 | Noto Sans KR Regular / 10px / 150% / #152238 |
| I999:3084;48:275 | Contents > 그레이 색상 (gray color) > 기본 모드 > Color scale > 300 > 5.56:1 | 11.54:1 | Noto Sans KR Regular / 12px / 150% / #152238 |
| I999:3084;48:276 | Contents > 그레이 색상 (gray color) > 기본 모드 > Color scale > 300 > AA | AAA | Noto Sans KR Regular / 13px / 150% / #152238 |
| I999:3085;48:273 | Contents > 그레이 색상 (gray color) > 기본 모드 > Color scale > 400 > 600 | 400 | Noto Sans KR Bold / 15px / 150% / #152238 |
| I999:3085;48:274 | Contents > 그레이 색상 (gray color) > 기본 모드 > Color scale > 400 > #0056FF | #9AA8BA | Noto Sans KR Regular / 10px / 150% / #152238 |
| I999:3085;48:275 | Contents > 그레이 색상 (gray color) > 기본 모드 > Color scale > 400 > 5.56:1 | 6.59:1 | Noto Sans KR Regular / 12px / 150% / #152238 |
| I999:3085;48:276 | Contents > 그레이 색상 (gray color) > 기본 모드 > Color scale > 400 > AA | AA | Noto Sans KR Regular / 13px / 150% / #152238 |
| I999:3086;48:273 | Contents > 그레이 색상 (gray color) > 기본 모드 > Color scale > 500 > 600 | 500 | Noto Sans KR Bold / 15px / 150% / #FFFFFF |
| I999:3086;48:274 | Contents > 그레이 색상 (gray color) > 기본 모드 > Color scale > 500 > #0056FF | #64748B | Noto Sans KR Regular / 10px / 150% / #FFFFFF || I999:3086;48:275 | Contents > 그레이 색상 (gray color) > 기본 모드 > Color scale > 500 > 5.56:1 | 4.76:1 | Noto Sans KR Regular / 12px / 150% / #FFFFFF |
| I999:3086;48:276 | Contents > 그레이 색상 (gray color) > 기본 모드 > Color scale > 500 > AA | AA | Noto Sans KR Regular / 13px / 150% / #FFFFFF |
| I999:3087;48:273 | Contents > 그레이 색상 (gray color) > 기본 모드 > Color scale > 600 > 600 | 600 | Noto Sans KR Bold / 15px / 150% / #FFFFFF |
| I999:3087;48:274 | Contents > 그레이 색상 (gray color) > 기본 모드 > Color scale > 600 > #0056FF | #475569 | Noto Sans KR Regular / 10px / 150% / #FFFFFF |
| I999:3087;48:275 | Contents > 그레이 색상 (gray color) > 기본 모드 > Color scale > 600 > 5.56:1 | 7.58:1 | Noto Sans KR Regular / 12px / 150% / #FFFFFF |
| I999:3087;48:276 | Contents > 그레이 색상 (gray color) > 기본 모드 > Color scale > 600 > AA | AAA | Noto Sans KR Regular / 13px / 150% / #FFFFFF |
| I999:3088;48:273 | Contents > 그레이 색상 (gray color) > 기본 모드 > Color scale > 700 > 600 | 700 | Noto Sans KR Bold / 15px / 150% / #FFFFFF |
| I999:3088;48:274 | Contents > 그레이 색상 (gray color) > 기본 모드 > Color scale > 700 > #0056FF | #334155 | Noto Sans KR Regular / 10px / 150% / #FFFFFF |
| I999:3088;48:275 | Contents > 그레이 색상 (gray color) > 기본 모드 > Color scale > 700 > 5.56:1 | 10.35:1 | Noto Sans KR Regular / 12px / 150% / #FFFFFF |
| I999:3088;48:276 | Contents > 그레이 색상 (gray color) > 기본 모드 > Color scale > 700 > AA | AAA | Noto Sans KR Regular / 13px / 150% / #FFFFFF |
| I999:3089;48:273 | Contents > 그레이 색상 (gray color) > 기본 모드 > Color scale > 800 > 600 | 800 | Noto Sans KR Bold / 15px / 150% / #FFFFFF |
| I999:3089;48:274 | Contents > 그레이 색상 (gray color) > 기본 모드 > Color scale > 800 > #0056FF | #223047 | Noto Sans KR Regular / 10px / 150% / #FFFFFF |
| I999:3089;48:275 | Contents > 그레이 색상 (gray color) > 기본 모드 > Color scale > 800 > 5.56:1 | 13.28:1 | Noto Sans KR Regular / 12px / 150% / #FFFFFF |
| I999:3089;48:276 | Contents > 그레이 색상 (gray color) > 기본 모드 > Color scale > 800 > AA | AAA | Noto Sans KR Regular / 13px / 150% / #FFFFFF |
| I999:3090;48:273 | Contents > 그레이 색상 (gray color) > 기본 모드 > Color scale > 900 > 600 | 900 | Noto Sans KR Bold / 15px / 150% / #FFFFFF |
| I999:3090;48:274 | Contents > 그레이 색상 (gray color) > 기본 모드 > Color scale > 900 > #0056FF | #152238 | Noto Sans KR Regular / 10px / 150% / #FFFFFF |
| I999:3090;48:275 | Contents > 그레이 색상 (gray color) > 기본 모드 > Color scale > 900 > 5.56:1 | 15.94:1 | Noto Sans KR Regular / 12px / 150% / #FFFFFF |
| I999:3090;48:276 | Contents > 그레이 색상 (gray color) > 기본 모드 > Color scale > 900 > AA | AAA | Noto Sans KR Regular / 13px / 150% / #FFFFFF |
| I999:3091;48:273 | Contents > 그레이 색상 (gray color) > 기본 모드 > Color scale > 950 > 600 | 950 | Noto Sans KR Bold / 15px / 150% / #FFFFFF |
| I999:3091;48:274 | Contents > 그레이 색상 (gray color) > 기본 모드 > Color scale > 950 > #0056FF | #0C1628 | Noto Sans KR Regular / 10px / 150% / #FFFFFF |
| I999:3091;48:275 | Contents > 그레이 색상 (gray color) > 기본 모드 > Color scale > 950 > 5.56:1 | 18.09:1 | Noto Sans KR Regular / 12px / 150% / #FFFFFF |
| I999:3091;48:276 | Contents > 그레이 색상 (gray color) > 기본 모드 > Color scale > 950 > AA | AAA | Noto Sans KR Regular / 13px / 150% / #FFFFFF |
| 999:3092 | Contents > 그레이 색상 (gray color) > 기본 모드 > Neutral 0–950 · 전체 HEX와 단계별 용도는 오른쪽 Color Tokens / 02 Neutral을 참조한다. | Neutral 0–950 · 전체 HEX와 단계별 용도는 오른쪽 Color Tokens / 02 Neutral을 참조한다. | Noto Sans KR Regular / 13px / 150% / #152238 |
| 999:3093 | Contents > 그레이 색상 (gray color) > 기본 모드 > 기본 조합: Canvas 100 / Surface 0 / 본문 900 / 설명 600 Muted 500은 흰 배경에 사용한다. 200·300만으로 필수 입력 경계를 표현하지 않는다. | 기본 조합: Canvas 100 / Surface 0 / 본문 900 / 설명 600 ⏎ Muted 500은 흰 배경에 사용한다. 200·300만으로 필수 입력 경계를 표현하지 않는다. | Noto Sans KR Regular / 15px / 150% / #152238 |
| 999:3099 | Contents > 프라이머리 색상 (primary color) > 02 / Primary · 브랜드 블루 | 02 / Primary · 브랜드 블루 | Noto Sans KR Bold / 24px / 150% / #152238 |
| 999:3100 | Contents > 프라이머리 색상 (primary color) > Electric Royal Blue는 AX STUDIO의 핵심 색상이다. 주요 행동과 활성 메뉴, 선택 상태를 강조하며 Blue 600 (#0056FF)을 기본값으로 사용한다. | Electric Royal Blue는 AX STUDIO의 핵심 색상이다. 주요 행동과 활성 메뉴, 선택 상태를 강조하며 Blue 600 (#0056FF)을 기본값으로 사용한다. | Noto Sans KR Regular / 17px / 150% / #152238 || 999:3102 | Contents > 프라이머리 색상 (primary color) > 기본 모드 > 기본 모드 | 기본 모드 | Noto Sans KR Bold / 17px / 150% / #152238 |
| I999:3104;48:273 | Contents > 프라이머리 색상 (primary color) > 기본 모드 > Color scale > 50 > 600 | 50 | Noto Sans KR Bold / 15px / 150% / #152238 |
| I999:3104;48:274 | Contents > 프라이머리 색상 (primary color) > 기본 모드 > Color scale > 50 > #0056FF | #F2F7FF | Noto Sans KR Regular / 10px / 150% / #152238 |
| I999:3104;48:275 | Contents > 프라이머리 색상 (primary color) > 기본 모드 > Color scale > 50 > 5.56:1 | 14.82:1 | Noto Sans KR Regular / 12px / 150% / #152238 |
| I999:3104;48:276 | Contents > 프라이머리 색상 (primary color) > 기본 모드 > Color scale > 50 > AA | AAA | Noto Sans KR Regular / 13px / 150% / #152238 |
| I999:3105;48:273 | Contents > 프라이머리 색상 (primary color) > 기본 모드 > Color scale > 100 > 600 | 100 | Noto Sans KR Bold / 15px / 150% / #152238 |
| I999:3105;48:274 | Contents > 프라이머리 색상 (primary color) > 기본 모드 > Color scale > 100 > #0056FF | #E7F0FF | Noto Sans KR Regular / 10px / 150% / #152238 |
| I999:3105;48:275 | Contents > 프라이머리 색상 (primary color) > 기본 모드 > Color scale > 100 > 5.56:1 | 13.89:1 | Noto Sans KR Regular / 12px / 150% / #152238 |
| I999:3105;48:276 | Contents > 프라이머리 색상 (primary color) > 기본 모드 > Color scale > 100 > AA | AAA | Noto Sans KR Regular / 13px / 150% / #152238 |
| I999:3106;48:273 | Contents > 프라이머리 색상 (primary color) > 기본 모드 > Color scale > 200 > 600 | 200 | Noto Sans KR Bold / 15px / 150% / #152238 |
| I999:3106;48:274 | Contents > 프라이머리 색상 (primary color) > 기본 모드 > Color scale > 200 > #0056FF | #CFE0FF | Noto Sans KR Regular / 10px / 150% / #152238 |
| I999:3106;48:275 | Contents > 프라이머리 색상 (primary color) > 기본 모드 > Color scale > 200 > 5.56:1 | 11.96:1 | Noto Sans KR Regular / 12px / 150% / #152238 |
| I999:3106;48:276 | Contents > 프라이머리 색상 (primary color) > 기본 모드 > Color scale > 200 > AA | AAA | Noto Sans KR Regular / 13px / 150% / #152238 |
| I999:3107;48:273 | Contents > 프라이머리 색상 (primary color) > 기본 모드 > Color scale > 300 > 600 | 300 | Noto Sans KR Bold / 15px / 150% / #152238 |
| I999:3107;48:274 | Contents > 프라이머리 색상 (primary color) > 기본 모드 > Color scale > 300 > #0056FF | #A9C8FF | Noto Sans KR Regular / 10px / 150% / #152238 |
| I999:3107;48:275 | Contents > 프라이머리 색상 (primary color) > 기본 모드 > Color scale > 300 > 5.56:1 | 9.40:1 | Noto Sans KR Regular / 12px / 150% / #152238 |
| I999:3107;48:276 | Contents > 프라이머리 색상 (primary color) > 기본 모드 > Color scale > 300 > AA | AAA | Noto Sans KR Regular / 13px / 150% / #152238 |
| I999:3108;48:273 | Contents > 프라이머리 색상 (primary color) > 기본 모드 > Color scale > 400 > 600 | 400 | Noto Sans KR Bold / 15px / 150% / #152238 |
| I999:3108;48:274 | Contents > 프라이머리 색상 (primary color) > 기본 모드 > Color scale > 400 > #0056FF | #75A4FF | Noto Sans KR Regular / 10px / 150% / #152238 |
| I999:3108;48:275 | Contents > 프라이머리 색상 (primary color) > 기본 모드 > Color scale > 400 > 5.56:1 | 6.46:1 | Noto Sans KR Regular / 12px / 150% / #152238 |
| I999:3108;48:276 | Contents > 프라이머리 색상 (primary color) > 기본 모드 > Color scale > 400 > AA | AA | Noto Sans KR Regular / 13px / 150% / #152238 |
| I999:3109;48:273 | Contents > 프라이머리 색상 (primary color) > 기본 모드 > Color scale > 500 > 600 | 500 | Noto Sans KR Bold / 15px / 150% / #FFFFFF |
| I999:3109;48:274 | Contents > 프라이머리 색상 (primary color) > 기본 모드 > Color scale > 500 > #0056FF | #2277FF | Noto Sans KR Regular / 10px / 150% / #FFFFFF |
| I999:3109;48:275 | Contents > 프라이머리 색상 (primary color) > 기본 모드 > Color scale > 500 > 5.56:1 | 4.08:1 | Noto Sans KR Regular / 12px / 150% / #FFFFFF |
| I999:3109;48:276 | Contents > 프라이머리 색상 (primary color) > 기본 모드 > Color scale > 500 > AA | 미달 | Noto Sans KR Regular / 13px / 150% / #FFFFFF |
| I999:3110;48:273 | Contents > 프라이머리 색상 (primary color) > 기본 모드 > Color scale > 600 > 600 | 600 | Noto Sans KR Bold / 15px / 150% / #FFFFFF |
| I999:3110;48:274 | Contents > 프라이머리 색상 (primary color) > 기본 모드 > Color scale > 600 > #0056FF | #0056FF | Noto Sans KR Regular / 10px / 150% / #FFFFFF |
| I999:3110;48:275 | Contents > 프라이머리 색상 (primary color) > 기본 모드 > Color scale > 600 > 5.56:1 | 5.56:1 | Noto Sans KR Regular / 12px / 150% / #FFFFFF || I999:3110;48:276 | Contents > 프라이머리 색상 (primary color) > 기본 모드 > Color scale > 600 > AA | AA | Noto Sans KR Regular / 13px / 150% / #FFFFFF |
| I999:3111;48:273 | Contents > 프라이머리 색상 (primary color) > 기본 모드 > Color scale > 700 > 600 | 700 | Noto Sans KR Bold / 15px / 150% / #FFFFFF |
| I999:3111;48:274 | Contents > 프라이머리 색상 (primary color) > 기본 모드 > Color scale > 700 > #0056FF | #0048D6 | Noto Sans KR Regular / 10px / 150% / #FFFFFF |
| I999:3111;48:275 | Contents > 프라이머리 색상 (primary color) > 기본 모드 > Color scale > 700 > 5.56:1 | 7.25:1 | Noto Sans KR Regular / 12px / 150% / #FFFFFF |
| I999:3111;48:276 | Contents > 프라이머리 색상 (primary color) > 기본 모드 > Color scale > 700 > AA | AAA | Noto Sans KR Regular / 13px / 150% / #FFFFFF |
| I999:3112;48:273 | Contents > 프라이머리 색상 (primary color) > 기본 모드 > Color scale > 800 > 600 | 800 | Noto Sans KR Bold / 15px / 150% / #FFFFFF |
| I999:3112;48:274 | Contents > 프라이머리 색상 (primary color) > 기본 모드 > Color scale > 800 > #0056FF | #0035A4 | Noto Sans KR Regular / 10px / 150% / #FFFFFF |
| I999:3112;48:275 | Contents > 프라이머리 색상 (primary color) > 기본 모드 > Color scale > 800 > 5.56:1 | 10.27:1 | Noto Sans KR Regular / 12px / 150% / #FFFFFF |
| I999:3112;48:276 | Contents > 프라이머리 색상 (primary color) > 기본 모드 > Color scale > 800 > AA | AAA | Noto Sans KR Regular / 13px / 150% / #FFFFFF |
| I999:3113;48:273 | Contents > 프라이머리 색상 (primary color) > 기본 모드 > Color scale > 900 > 600 | 900 | Noto Sans KR Bold / 15px / 150% / #FFFFFF |
| I999:3113;48:274 | Contents > 프라이머리 색상 (primary color) > 기본 모드 > Color scale > 900 > #0056FF | #00256F | Noto Sans KR Regular / 10px / 150% / #FFFFFF |
| I999:3113;48:275 | Contents > 프라이머리 색상 (primary color) > 기본 모드 > Color scale > 900 > 5.56:1 | 14.05:1 | Noto Sans KR Regular / 12px / 150% / #FFFFFF |
| I999:3113;48:276 | Contents > 프라이머리 색상 (primary color) > 기본 모드 > Color scale > 900 > AA | AAA | Noto Sans KR Regular / 13px / 150% / #FFFFFF |
| 999:3114 | Contents > 프라이머리 색상 (primary color) > 기본 모드 > Blue 50–900 · 전체 HEX와 단계별 용도는 오른쪽 Color Tokens / 01 Primary를 참조한다. | Blue 50–900 · 전체 HEX와 단계별 용도는 오른쪽 Color Tokens / 01 Primary를 참조한다. | Noto Sans KR Regular / 13px / 150% / #152238 |
| 999:3115 | Contents > 프라이머리 색상 (primary color) > 기본 모드 > 주요 행동은 600 → 700 → 800, 선택 배경은 50, 선택 경계는 600을 사용한다. 50–200은 연한 강조용이다. 선택 여부나 필수 조작 경계를 연한 색만으로 전달하지 않는다. | 주요 행동은 600 → 700 → 800, 선택 배경은 50, 선택 경계는 600을 사용한다. ⏎ 50–200은 연한 강조용이다. 선택 여부나 필수 조작 경계를 연한 색만으로 전달하지 않는다. | Noto Sans KR Regular / 15px / 150% / #152238 |
| 999:3121 | Contents > 그래픽 색상 (graphic color) > 03 / Graphic · 그라디언트 | 03 / Graphic · 그라디언트 | Noto Sans KR Bold / 24px / 150% / #152238 |
| 999:3122 | Contents > 그래픽 색상 (graphic color) > Creative Flow는 AI 협업의 시작, Soft Ambient는 편안한 탐색 공간, Midnight Surge는 브랜드의 기술적 정체성을 표현한다. 일반 작업 카드와 본문은 단색 Surface에 배치한다. | Creative Flow는 AI 협업의 시작, Soft Ambient는 편안한 탐색 공간, Midnight Surge는 브랜드의 기술적 정체성을 표현한다. 일반 작업 카드와 본문은 단색 Surface에 배치한다. | Noto Sans KR Regular / 17px / 150% / #152238 |
| 999:3124 | Contents > 그래픽 색상 (graphic color) > Creative Flow / UI Accent > Creative Flow / UI Accent | Creative Flow / UI Accent | Noto Sans KR Bold / 17px / 150% / #152238 |
| 999:3126 | Contents > 그래픽 색상 (graphic color) > Creative Flow / UI Accent > Linear / 왼쪽 → 오른쪽 / CSS 90° #0056FF 0% → #2277FF 55% → #91BEFF 100% Fill 100% · Normal · Blur 0 | Linear / 왼쪽 → 오른쪽 / CSS 90° ⏎ #0056FF 0% → #2277FF 55% → #91BEFF 100% ⏎ Fill 100% · Normal · Blur 0 | Noto Sans KR Regular / 15px / 150% / #152238 |
| 999:3127 | Contents > 그래픽 색상 (graphic color) > Creative Flow / UI Accent > AI 코칭 시작 영역과 중요 기능 배너에 제한적으로 사용한다. | AI 코칭 시작 영역과 중요 기능 배너에 제한적으로 사용한다. | Noto Sans KR Regular / 15px / 150% / #152238 |
| 999:3129 | Contents > 그래픽 색상 (graphic color) > Midnight Surge / Brand Graphic Only > Midnight Surge / Brand Graphic Only | Midnight Surge / Brand Graphic Only | Noto Sans KR Bold / 17px / 150% / #152238 || 999:3131 | Contents > 그래픽 색상 (graphic color) > Midnight Surge / Brand Graphic Only > Linear / 왼쪽 → 오른쪽 / CSS 90° #050A30 0% → #073A9C 45% → #0056FF 100% Fill 100% · Normal · Blur 0 · 브랜드 소개·표지 전용 | Linear / 왼쪽 → 오른쪽 / CSS 90° ⏎ #050A30 0% → #073A9C 45% → #0056FF 100% ⏎ Fill 100% · Normal · Blur 0 · 브랜드 소개·표지 전용 | Noto Sans KR Regular / 15px / 150% / #152238 |
| 999:3132 | Contents > 그래픽 색상 (graphic color) > Midnight Surge / Brand Graphic Only > 브랜드 전용 그래픽. 일반 카드와 버튼에는 사용하지 않는다. | 브랜드 전용 그래픽. 일반 카드와 버튼에는 사용하지 않는다. | Noto Sans KR Regular / 15px / 150% / #152238 |
| 999:3134 | Contents > 그래픽 색상 (graphic color) > Soft Ambient / Background Effect > Soft Ambient / Background Effect | Soft Ambient / Background Effect | Noto Sans KR Bold / 17px / 150% / #152238 |
| 999:3136 | Contents > 그래픽 색상 (graphic color) > Soft Ambient / Background Effect > 공간형 Radial · 중심 X 78% / Y 70% · X/Y 반경 각각 프레임의 85% #A9C8FF 0% → #E6EEFF 55% → #FFFFFF 100% Fill 100% · Normal · Blur 0. 색상은 유지하고 빛의 중심과 진행 방향을 조정한 표현안. | 공간형 Radial · 중심 X 78% / Y 70% · X/Y 반경 각각 프레임의 85% ⏎ #A9C8FF 0% → #E6EEFF 55% → #FFFFFF 100% ⏎ Fill 100% · Normal · Blur 0. 색상은 유지하고 빛의 중심과 진행 방향을 조정한 표현안. | Noto Sans KR Regular / 15px / 150% / #152238 |
| 999:3137 | Contents > 그래픽 색상 (graphic color) > Soft Ambient / Background Effect > 홈과 환영 화면 뒤에 옅게 적용해 화이트 작업 공간에 공간감을 더한다. | 홈과 환영 화면 뒤에 옅게 적용해 화이트 작업 공간에 공간감을 더한다. | Noto Sans KR Regular / 15px / 150% / #152238 |
| 999:3138 | Contents > 그래픽 색상 (graphic color) > 그라디언트 위 긴 본문은 흰색 Surface로 분리한다. 명세의 좌표는 해당 프레임의 정규화 좌표이며, 화면 크기가 달라지면 같은 비율을 유지한다. | 그라디언트 위 긴 본문은 흰색 Surface로 분리한다. 명세의 좌표는 해당 프레임의 정규화 좌표이며, 화면 크기가 달라지면 같은 비율을 유지한다. | Noto Sans KR Regular / 13px / 150% / #152238 |
| 999:3141 | Contents > System > 04 / System · 완료와 오류 | 04 / System · 완료와 오류 | Noto Sans KR Bold / 24px / 150% / #152238 |
| 999:3142 | Contents > System > 상태는 Complete와 Error 두 가지로 유지한다. 진행·선택·안내는 Blue를 사용한다. 미확인 AI 정보는 “AI 제안 · 확인 전”으로 표시하며 오류나 완료로 오해하게 만들지 않는다. | 상태는 Complete와 Error 두 가지로 유지한다. 진행·선택·안내는 Blue를 사용한다. 미확인 AI 정보는 “AI 제안 · 확인 전”으로 표시하며 오류나 완료로 오해하게 만들지 않는다. | Noto Sans KR Regular / 17px / 150% / #152238 |
| 999:3143 | Contents > System > 완료 (complete) | 완료 (complete) | Noto Sans KR Bold / 20px / 150% / #152238 |
| 999:3144 | Contents > System > 동작 성공(저장 완료)과 단계 완료(상품기획 완료)는 색을 공유하되 상태명·완료 조건을 분리한다. 저장 성공만으로 진행 단계를 완료 처리하지 않는다. | 동작 성공(저장 완료)과 단계 완료(상품기획 완료)는 색을 공유하되 상태명·완료 조건을 분리한다. 저장 성공만으로 진행 단계를 완료 처리하지 않는다. | Noto Sans KR Regular / 17px / 150% / #152238 |
| 999:3146 | Contents > System > 기본 모드 > 기본 모드 | 기본 모드 | Noto Sans KR Bold / 17px / 150% / #152238 |
| I999:3148;48:273 | Contents > System > 기본 모드 > Color scale > Base > 600 | Base | Noto Sans KR Bold / 15px / 150% / #FFFFFF |
| I999:3148;48:274 | Contents > System > 기본 모드 > Color scale > Base > #0056FF | #16845B | Noto Sans KR Regular / 10px / 150% / #FFFFFF |
| I999:3148;48:275 | Contents > System > 기본 모드 > Color scale > Base > 5.56:1 | 4.68:1 | Noto Sans KR Regular / 12px / 150% / #FFFFFF |
| I999:3148;48:276 | Contents > System > 기본 모드 > Color scale > Base > AA | AA | Noto Sans KR Regular / 13px / 150% / #FFFFFF |
| I999:3149;48:273 | Contents > System > 기본 모드 > Color scale > Background > 600 | BG | Noto Sans KR Bold / 15px / 150% / #152238 |
| I999:3149;48:274 | Contents > System > 기본 모드 > Color scale > Background > #0056FF | #E9F7F0 | Noto Sans KR Regular / 10px / 150% / #152238 |
| I999:3149;48:275 | Contents > System > 기본 모드 > Color scale > Background > 5.56:1 | 14.44:1 | Noto Sans KR Regular / 12px / 150% / #152238 |
| I999:3149;48:276 | Contents > System > 기본 모드 > Color scale > Background > AA | AAA | Noto Sans KR Regular / 13px / 150% / #152238 |
| I999:3150;48:273 | Contents > System > 기본 모드 > Color scale > Text > 600 | Text | Noto Sans KR Bold / 15px / 150% / #FFFFFF |
| I999:3150;48:274 | Contents > System > 기본 모드 > Color scale > Text > #0056FF | #116B48 | Noto Sans KR Regular / 10px / 150% / #FFFFFF |
| I999:3150;48:275 | Contents > System > 기본 모드 > Color scale > Text > 5.56:1 | 6.52:1 | Noto Sans KR Regular / 12px / 150% / #FFFFFF |
| I999:3150;48:276 | Contents > System > 기본 모드 > Color scale > Text > AA | AA | Noto Sans KR Regular / 13px / 150% / #FFFFFF || 999:3151 | Contents > System > 기본 모드 > Complete · Base #16845B / Background #E9F7F0 / Text #116B48 | Complete · Base #16845B / Background #E9F7F0 / Text #116B48 | Noto Sans KR Regular / 13px / 150% / #152238 |
| 999:3152 | Contents > System > 기본 모드 > Base는 상태 아이콘, Background는 안내 영역, Text는 안내 문구에 사용한다. | Base는 상태 아이콘, Background는 안내 영역, Text는 안내 문구에 사용한다. | Noto Sans KR Regular / 15px / 150% / #152238 |
| 999:3153 | Contents > System > 오류 (error) | 오류 (error) | Noto Sans KR Bold / 20px / 150% / #152238 |
| 999:3154 | Contents > System > 입력 오류 · 저장 실패 · 생성 실패. 오류 원인과 다음 행동을 문구로 함께 안내한다. | 입력 오류 · 저장 실패 · 생성 실패. 오류 원인과 다음 행동을 문구로 함께 안내한다. | Noto Sans KR Regular / 17px / 150% / #152238 |
| 999:3156 | Contents > System > 기본 모드 > 기본 모드 | 기본 모드 | Noto Sans KR Bold / 17px / 150% / #152238 |
| I999:3159;48:273 | Contents > System > 기본 모드 > Color scale > Background > 600 | BG | Noto Sans KR Bold / 15px / 150% / #152238 |
| I999:3159;48:274 | Contents > System > 기본 모드 > Color scale > Background > #0056FF | #FFF1F0 | Noto Sans KR Regular / 10px / 150% / #152238 |
| I999:3159;48:275 | Contents > System > 기본 모드 > Color scale > Background > 5.56:1 | 14.49:1 | Noto Sans KR Regular / 12px / 150% / #152238 |
| I999:3159;48:276 | Contents > System > 기본 모드 > Color scale > Background > AA | AAA | Noto Sans KR Regular / 13px / 150% / #152238 |
| I999:3160;48:273 | Contents > System > 기본 모드 > Color scale > Text > 600 | Text | Noto Sans KR Bold / 15px / 150% / #FFFFFF |
| I999:3160;48:274 | Contents > System > 기본 모드 > Color scale > Text > #0056FF | #B42318 | Noto Sans KR Regular / 10px / 150% / #FFFFFF |
| I999:3160;48:275 | Contents > System > 기본 모드 > Color scale > Text > 5.56:1 | 6.57:1 | Noto Sans KR Regular / 12px / 150% / #FFFFFF |
| I999:3160;48:276 | Contents > System > 기본 모드 > Color scale > Text > AA | AA | Noto Sans KR Regular / 13px / 150% / #FFFFFF |
| 999:3161 | Contents > System > 기본 모드 > Error · Base #EF2B2A / Background #FFF1F0 / Text #B42318 Base 정보는 읽기 쉬운 흰 배경에 표기한다. 세부 대비는 06에서 확인한다. | Error · Base #EF2B2A / Background #FFF1F0 / Text #B42318 ⏎ Base 정보는 읽기 쉬운 흰 배경에 표기한다. 세부 대비는 06에서 확인한다. | Noto Sans KR Regular / 13px / 150% / #152238 |
| 999:3162 | Contents > System > 기본 모드 > Base는 오류 표시, Background는 안내 배경, Text는 오류 문구에 사용한다. Error Base 위 작은 흰색 글자는 사용하지 않는다. | Base는 오류 표시, Background는 안내 배경, Text는 오류 문구에 사용한다. Error Base 위 작은 흰색 글자는 사용하지 않는다. | Noto Sans KR Regular / 15px / 150% / #152238 |
| 999:3164 | Contents > System > Status in UI > 결과와 진행 상태를 구분하는 예시 | 결과와 진행 상태를 구분하는 예시 | Noto Sans KR Bold / 20px / 155% / #152238 |
| I999:3165;70:142 | Contents > System > Status in UI > Review / Status message > 저장 완료 | 상품기획 완료 | Noto Sans KR Bold / 18px / 155% / #116B48 |
| I999:3165;70:143 | Contents > System > Status in UI > Review / Status message > 변경사항을 저장했어요. 상품기획 단계는 진행 중이에요. | 필수 내용을 확인하고 단계 완료를 선택했어요. 다음 단계로 이동할 수 있어요. | Noto Sans KR Regular / 16px / 155% / #116B48 |
| I999:3166;70:142 | Contents > System > Status in UI > Review / Status message > 저장 완료 | 결과를 생성하지 못했어요 | Noto Sans KR Bold / 18px / 155% / #B42318 |
| I999:3166;70:143 | Contents > System > Status in UI > Review / Status message > 변경사항을 저장했어요. 상품기획 단계는 진행 중이에요. | 입력한 내용은 유지돼요. 연결 상태를 확인한 후 다시 시도해 주세요. | Noto Sans KR Regular / 16px / 155% / #B42318 |
| I999:3167;69:141 | Contents > System > Status in UI > Review / Primary action > 기획 시작하기 | 다시 시도 | Noto Sans KR Bold / 16px / auto / #FFFFFF |
| 999:3168 | Contents > System > Status in UI > 입력 오류는 해당 필드 가까이에 원인과 수정 방법을 표시한다. 생성 실패·저장 실패를 이유로 입력 내용을 초기화하지 않는다. 예시는 동작 구현이 아닌 컬러·문구 적용 명세다. | 입력 오류는 해당 필드 가까이에 원인과 수정 방법을 표시한다. 생성 실패·저장 실패를 이유로 입력 내용을 초기화하지 않는다. 예시는 동작 구현이 아닌 컬러·문구 적용 명세다. | Noto Sans KR Regular / 15px / 155% / #475569 |
| 999:3174 | Contents > 05 / Application · UI 적용 > Section heading > Heading > Text / Application / UI Examples | 05 / Application · UI 적용 | Noto Sans KR Bold / 24px / 150% / #152238 |
| 999:3175 | Contents > 05 / Application · UI 적용 > Section heading > Text / 브랜드 블루는 행동을 강조하고, Neutral은 긴 | 브랜드 블루는 행동을 강조하고, Neutral은 긴 작업 화면을 편안하게 유지한다. 상태와 선택은 배경·테두리·문구를 함께 사용한다. | Noto Sans KR Regular / 15px / auto / #475569 || 999:3177 | Contents > 05 / Application · UI 적용 > Button states > Text / Primary Button / State Color | Primary Button / State Colors | Noto Sans KR Bold / 18px / auto / #152238 |
| 999:3181 | Contents > 05 / Application · UI 적용 > Button states > Buttons > Action sample / Default · Blue 600 > Button Default · Blue 600 > Text / 다음 단계 | 다음 단계 | Noto Sans KR Medium / 14px / auto / #FFFFFF |
| 999:3182 | Contents > 05 / Application · UI 적용 > Button states > Buttons > Action sample / Default · Blue 600 > Text / Default · Blue 600 | Default · Blue 600 | Noto Sans KR Regular / 12px / auto / #475569 |
| 999:3185 | Contents > 05 / Application · UI 적용 > Button states > Buttons > Action sample / Hover · Blue 700 > Button Hover · Blue 700 > Text / 다음 단계 | 다음 단계 | Noto Sans KR Medium / 14px / auto / #FFFFFF |
| 999:3186 | Contents > 05 / Application · UI 적용 > Button states > Buttons > Action sample / Hover · Blue 700 > Text / Hover · Blue 700 | Hover · Blue 700 | Noto Sans KR Regular / 12px / auto / #475569 |
| 999:3189 | Contents > 05 / Application · UI 적용 > Button states > Buttons > Action sample / Pressed · Blue 800 > Button Pressed · Blue 800 > Text / 다음 단계 | 다음 단계 | Noto Sans KR Medium / 14px / auto / #FFFFFF |
| 999:3190 | Contents > 05 / Application · UI 적용 > Button states > Buttons > Action sample / Pressed · Blue 800 > Text / Pressed · Blue 800 | Pressed · Blue 800 | Noto Sans KR Regular / 12px / auto / #475569 |
| 999:3193 | Contents > 05 / Application · UI 적용 > Button states > Buttons > Action sample / Disabled · Neutral 200 > Button Disabled · Neutral 200 > Text / 다음 단계 | 다음 단계 | Noto Sans KR Medium / 14px / auto / #9AA8BA |
| 999:3194 | Contents > 05 / Application · UI 적용 > Button states > Buttons > Action sample / Disabled · Neutral 200 > Text / Disabled · Neutral 200 | Disabled · Neutral 200 | Noto Sans KR Regular / 12px / auto / #475569 |
| 999:3197 | Contents > 05 / Application · UI 적용 > Card states > Text / Selection / Card States | Selection / Card States | Noto Sans KR Bold / 18px / auto / #152238 |
| 999:3200 | Contents > 05 / Application · UI 적용 > Card states > Cards > Select card / Default > Text / 온라인 판매 | 온라인 판매 | Noto Sans KR Bold / 15px / auto / #152238 |
| 999:3201 | Contents > 05 / Application · UI 적용 > Card states > Cards > Select card / Default > Text / Default / White + Neutral 30 | Default / White + Neutral 300 | Noto Sans KR Regular / 12px / auto / #475569 |
| 999:3203 | Contents > 05 / Application · UI 적용 > Card states > Cards > Select card / Selected > Text / 온라인 판매 | 온라인 판매 | Noto Sans KR Bold / 15px / auto / #0035A4 |
| 999:3204 | Contents > 05 / Application · UI 적용 > Card states > Cards > Select card / Selected > Text / Selected / Blue 50 + 600 | Selected / Blue 50 + 600 | Noto Sans KR Regular / 12px / auto / #0035A4 |
| 999:3206 | Contents > 05 / Application · UI 적용 > Card states > Cards > Rule / Selection > Text / Selected Background · Blue 5 | Selected Background · Blue 50 | Noto Sans KR Medium / 14px / auto / #475569 |
| 999:3207 | Contents > 05 / Application · UI 적용 > Card states > Cards > Rule / Selection > Text / Selected Border · Blue 600 | Selected Border · Blue 600 | Noto Sans KR Medium / 14px / auto / #475569 |
| 999:3208 | Contents > 05 / Application · UI 적용 > Card states > Cards > Rule / Selection > Text / Selected Text · Blue 800 | Selected Text · Blue 800 | Noto Sans KR Medium / 14px / auto / #475569 |
| 999:3211 | Contents > 05 / Application · UI 적용 > Canvas sample > Text / Canvas / Surface / Text | Canvas / Surface / Text | Noto Sans KR Bold / 18px / auto / #152238 |
| 999:3214 | Contents > 05 / Application · UI 적용 > Canvas sample > Example / One project card > White project card > Text / 한글 북파우치 프로젝트 | AX STUDIO  /  내 프로젝트 | Noto Sans KR Bold / 20px / auto / #152238 |
| 999:3215 | Contents > 05 / Application · UI 적용 > Canvas sample > Example / One project card > White project card > Text / 아이디어를 구체적인 상품으로 발전시켜보세요. | WORKSPACE · 한글 북파우치 ⏎ 아이디어를 구체적인 상품으로 발전시켜보세요. | Noto Sans KR Regular / 15px / auto / #475569 || 999:3216 | Contents > 05 / Application · UI 적용 > Canvas sample > Example / One project card > White project card > Text / 상품기획 이어서 진행하기 | 프로젝트 개요 | Noto Sans KR Medium / 14px / auto / #475569 |
| 999:3218 | Contents > 05 / Application · UI 적용 > Canvas sample > Example / One project card > 상품기획 · 작업 카드 > Text / 한글 북파우치 프로젝트 | 상품기획 | Noto Sans KR Bold / 20px / auto / #152238 |
| 999:3219 | Contents > 05 / Application · UI 적용 > Canvas sample > Example / One project card > 상품기획 · 작업 카드 > Text / 아이디어를 구체적인 상품으로 발전시켜보세요. | 사용자와 상품 가치를 구체화하고, 제작 방향을 정리합니다. | Noto Sans KR Regular / 15px / auto / #475569 |
| 999:3220 | Contents > 05 / Application · UI 적용 > Canvas sample > Example / One project card > 상품기획 · 작업 카드 > Text / 상품기획 이어서 진행하기 | 작업 시작 → | Noto Sans KR Medium / 14px / auto / #0056FF |
| 999:3222 | Contents > 05 / Application · UI 적용 > Canvas sample > Example / One project card > AI 코칭 · 안내와 주요 행동 > Text / 한글 북파우치 프로젝트 | AI 코칭 | Noto Sans KR Bold / 20px / auto / #152238 |
| 999:3223 | Contents > 05 / Application · UI 적용 > Canvas sample > Example / One project card > AI 코칭 · 안내와 주요 행동 > Text / 아이디어를 구체적인 상품으로 발전시켜보세요. | 이 상품의 주요 고객은 누구인가요? ⏎ AI의 제안은 확인 후 선택·적용합니다. | Noto Sans KR Regular / 15px / auto / #475569 |
| 999:3224 | Contents > 05 / Application · UI 적용 > Canvas sample > Example / One project card > AI 코칭 · 안내와 주요 행동 > Text / 상품기획 이어서 진행하기 | 코칭 시작하기 → | Noto Sans KR Medium / 14px / auto / #0056FF |
| 999:3225 | Contents > 05 / Application · UI 적용 > Canvas sample > 컬러 조합을 확인하기 위한 정적 UI 예시. 연한 Canvas 위에 화이트 작업 카드를 배 | 적용 예시 · Canvas 100 위에 Surface 0 카드를 배치하고 행동만 Blue 600으로 강조한다. 배경 차이는 영역 구분을 돕지만, 클릭 가능한 요소는 라벨과 충분한 경계 표현도 함께 제공한다. | Noto Sans KR Regular / 17px / 150% / #152238 |
| I999:3230;70:146 | Contents > 05 / Application · UI 적용 > Review / Selection and focus > Selected tab > 탭 · 선택 | 탭 · 선택 | Noto Sans KR Bold / 16px / 155% / #152238 |
| I999:3230;70:147 | Contents > 05 / Application · UI 적용 > Review / Selection and focus > Selected tab > 상품기획 | 상품기획 | Noto Sans KR Bold / 18px / 155% / #0035A4 |
| I999:3230;70:149 | Contents > 05 / Application · UI 적용 > Review / Selection and focus > Selected tab > 텍스트 Blue 800 하단선 Blue 600 · 3px | 텍스트 Blue 800 ⏎ 하단선 Blue 600 · 3px | Noto Sans KR Regular / 14px / 155% / #475569 |
| I999:3230;70:151 | Contents > 05 / Application · UI 적용 > Review / Selection and focus > Checked control > 체크박스 · 선택 | 체크박스 · 선택 | Noto Sans KR Bold / 16px / 155% / #152238 |
| I999:3230;70:156 | Contents > 05 / Application · UI 적용 > Review / Selection and focus > Checked control > Checkbox label > 제안 적용 | 제안 적용 | Noto Sans KR Regular / 17px / 155% / #152238 |
| I999:3230;70:157 | Contents > 05 / Application · UI 적용 > Review / Selection and focus > Checked control > 선택 채움 Blue 600 체크 표시 + 라벨을 함께 제공 | 선택 채움 Blue 600 ⏎ 체크 표시 + 라벨을 함께 제공 | Noto Sans KR Regular / 14px / 155% / #475569 |
| I999:3230;70:159 | Contents > 05 / Application · UI 적용 > Review / Selection and focus > Input focus > 입력창 · Focus | 입력창 · Focus | Noto Sans KR Bold / 16px / 155% / #152238 |
| I999:3230;70:162 | Contents > 05 / Application · UI 적용 > Review / Selection and focus > Input focus > Focus ring > White gap > 주요 고객 입력 | 주요 고객 입력 | Noto Sans KR Regular / 16px / 155% / #475569 |
| I999:3230;70:163 | Contents > 05 / Application · UI 적용 > Review / Selection and focus > Input focus > Focus는 키보드 위치 표시 선택 상태와 별도로 유지 | Focus는 키보드 위치 표시 ⏎ 선택 상태와 별도로 유지 | Noto Sans KR Regular / 14px / 155% / #475569 |
| 999:3233 | Contents > 06 / Contrast & Accessibility > 06 / Contrast · 대비와 상태 전달 | 06 / Contrast · 대비와 상태 전달 | Noto Sans KR Bold / 24px / 150% / #152238 |
| 999:3234 | Contents > 06 / Contrast & Accessibility > 색상은 실제 전경·배경 조합으로 판단한다. 아래는 화면 적용 규칙이며, 상세 대비값과 기준 수치는 오른쪽 Color Tokens의 대비 조합표에서 확인한다. | 색상은 실제 전경·배경 조합으로 판단한다. 아래는 화면 적용 규칙이며, 상세 대비값과 기준 수치는 오른쪽 Color Tokens의 대비 조합표에서 확인한다. | Noto Sans KR Regular / 17px / 150% / #152238 |
| 999:3237 | Contents > 06 / Contrast & Accessibility > 사용 범위와 판단 기준 | 사용 범위와 판단 기준 | Noto Sans KR Bold / 20px / 150% / #152238 || 999:3238 | Contents > 06 / Contrast & Accessibility > 본문과 설명은 실제 배경에 맞는 텍스트 색상을 사용한다. Neutral 500은 흰 배경에서, Canvas 위 설명은 Neutral 600을 사용한다. Neutral 200/300은 장식적인 구분과 일반 카드 경계에 사용한다. 필수 입력 경계에는 Neutral 500 등 충분한 대비 또는 별도 식별 표현을 사용한다. 선택·완료·오류는 라벨, 아이콘 또는 테두리 변화와 함께 표시한다. 링크도 색상만으로 구분하지 않는다. | 본문과 설명은 실제 배경에 맞는 텍스트 색상을 사용한다. Neutral 500은 흰 배경에서, Canvas 위 설명은 Neutral 600을 사용한다. ⏎  ⏎ Neutral 200/300은 장식적인 구분과 일반 카드 경계에 사용한다. 필수 입력 경계에는 Neutral 500 등 충분한 대비 또는 별도 식별 표현을 사용한다. ⏎  ⏎ 선택·완료·오류는 라벨, 아이콘 또는 테두리 변화와 함께 표시한다. 링크도 색상만으로 구분하지 않는다. | Noto Sans KR Regular / 17px / 150% / #152238 |
| 999:3239 | Contents > 06 / Contrast & Accessibility > 포커스 · 비활성 상태 | 포커스 · 비활성 상태 | Noto Sans KR Bold / 20px / 150% / #152238 |
| 999:3240 | Contents > 06 / Contrast & Accessibility > Focus · Blue 600 외곽선 2px + 흰색 간격 2px를 기본으로 한다. 포커스는 기존 Default·Hover·Pressed 상태 위에 함께 표시하며, 주변 요소나 컨테이너에 가려지지 않게 한다. Disabled · 배경 Neutral 200 + 글자·아이콘 Neutral 400. 실제 동작도 비활성화하고, 사용할 수 없는 이유는 읽을 수 있는 Neutral 600 안내로 별도 제공한다. 컨테이너 전체의 투명도를 낮추는 방식은 피한다. | Focus · Blue 600 외곽선 2px + 흰색 간격 2px를 기본으로 한다. 포커스는 기존 Default·Hover·Pressed 상태 위에 함께 표시하며, 주변 요소나 컨테이너에 가려지지 않게 한다. ⏎  ⏎ Disabled · 배경 Neutral 200 + 글자·아이콘 Neutral 400. 실제 동작도 비활성화하고, 사용할 수 없는 이유는 읽을 수 있는 Neutral 600 안내로 별도 제공한다. 컨테이너 전체의 투명도를 낮추는 방식은 피한다. | Noto Sans KR Regular / 17px / 150% / #152238 |
| 999:3241 | Contents > 06 / Contrast & Accessibility > 적용 범위 · 상태 구분 | 적용 범위 · 상태 구분 | Noto Sans KR Bold / 20px / 150% / #152238 |
| 999:3242 | Contents > 06 / Contrast & Accessibility > 범위: Light UI / Complete·Error. Warning, Dark UI, Secondary는 추가하지 않는다. Primitive는 원색 값, Semantic은 사용 역할이며 실제 연결은 별도 Color Tokens에서 관리한다. 선택 상태는 카드·탭·체크박스에 같은 의미로 적용하고, 입력창 Focus는 선택과 구분한다. | 범위: Light UI / Complete·Error. Warning, Dark UI, Secondary는 추가하지 않는다. Primitive는 원색 값, Semantic은 사용 역할이며 실제 연결은 별도 Color Tokens에서 관리한다. 선택 상태는 카드·탭·체크박스에 같은 의미로 적용하고, 입력창 Focus는 선택과 구분한다. | Noto Sans KR Regular / 17px / 150% / #152238 |
| 999:3248 | Contents > 07 / Usage Principles > Section heading > Heading > Text / Usage Principles / Do & Don’ | 07 / Usage · 사용 원칙 | Noto Sans KR Bold / 24px / 150% / #152238 |
| 999:3249 | Contents > 07 / Usage Principles > Section heading > Text / 사용 빈도가 높은 업무 화면에서는 화이트·쿨 뉴트럴 | 사용 빈도가 높은 업무 화면에서는 화이트·쿨 뉴트럴을 기본으로 유지하고, 강한 블루와 그라디언트는 의미 있는 순간에 제한한다. | Noto Sans KR Regular / 15px / auto / #475569 |
| 999:3252 | Contents > 07 / Usage Principles > Principle pair > DO / Intentional Blue > Text / DO  /  강조의 목적을 명확하게 | DO  /  강조의 목적을 명확하게 | Noto Sans KR Bold / 18px / auto / #0035A4 |
| 999:3253 | Contents > 07 / Usage Principles > Principle pair > DO / Intentional Blue > Text / 주요 CTA · 활성 메뉴 · 선택 상태에 Blue | 주요 CTA · 활성 메뉴 · 선택 상태에 Blue 600을 사용합니다. | Noto Sans KR Regular / 14px / auto / #152238 |
| 999:3254 | Contents > 07 / Usage Principles > Principle pair > DO / Intentional Blue > Text / 긴 본문과 결과물에는 Neutral 900/600을 | 긴 본문과 결과물에는 Neutral 900/600을 사용합니다. | Noto Sans KR Regular / 14px / auto / #475569 |
| 999:3256 | Contents > 07 / Usage Principles > Principle pair > DON’T / Color Overuse > Text / DON’T  /  여러 강조색을 경쟁시키지 않기 | DON’T  /  여러 강조색을 경쟁시키지 않기 | Noto Sans KR Bold / 18px / auto / #152238 |
| 999:3257 | Contents > 07 / Usage Principles > Principle pair > DON’T / Color Overuse > Text / 기본 UI 전체에 고채도 그라디언트를 펼치지 않습니 | 기본 UI 전체에 고채도 그라디언트를 펼치지 않습니다. | Noto Sans KR Regular / 14px / auto / #475569 |
| 999:3258 | Contents > 07 / Usage Principles > Principle pair > DON’T / Color Overuse > Text / Error(#EF2B2A)를 모든 강조 상황에 사용 | Error(#EF2B2A)를 모든 강조 상황에 사용하지 않습니다. | Noto Sans KR Regular / 14px / auto / #475569 |
| 999:3259 | Contents > 07 / Usage Principles > Text / 접근성 메모  /  일반 텍스트는 충분한 대비를 확 | 토큰·상세 대비값 → 오른쪽 Color Tokens / 실제 화면 적용 규칙 → 왼쪽 05–06 | Noto Sans KR Regular / 13px / auto / #64748B |

#### 원본 구성 요소

| 원본 ID | 컴포넌트/인스턴스 | 규격 px | 원본 |
|---|---|---|---|
| 999:3080 | Contents > 그레이 색상 (gray color) > 기본 모드 > Color scale > 0 | 67.33×124 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-3069) |
| 999:3081 | Contents > 그레이 색상 (gray color) > 기본 모드 > Color scale > 50 | 67.33×124 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-3069) || 999:3082 | Contents > 그레이 색상 (gray color) > 기본 모드 > Color scale > 100 | 67.33×124 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-3069) |
| 999:3083 | Contents > 그레이 색상 (gray color) > 기본 모드 > Color scale > 200 | 67.33×124 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-3069) |
| 999:3084 | Contents > 그레이 색상 (gray color) > 기본 모드 > Color scale > 300 | 67.33×124 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-3069) |
| 999:3085 | Contents > 그레이 색상 (gray color) > 기본 모드 > Color scale > 400 | 67.33×124 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-3069) |
| 999:3086 | Contents > 그레이 색상 (gray color) > 기본 모드 > Color scale > 500 | 67.33×124 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-3069) |
| 999:3087 | Contents > 그레이 색상 (gray color) > 기본 모드 > Color scale > 600 | 67.33×124 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-3069) |
| 999:3088 | Contents > 그레이 색상 (gray color) > 기본 모드 > Color scale > 700 | 67.33×124 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-3069) |
| 999:3089 | Contents > 그레이 색상 (gray color) > 기본 모드 > Color scale > 800 | 67.33×124 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-3069) |
| 999:3090 | Contents > 그레이 색상 (gray color) > 기본 모드 > Color scale > 900 | 67.33×124 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-3069) |
| 999:3091 | Contents > 그레이 색상 (gray color) > 기본 모드 > Color scale > 950 | 67.33×124 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-3069) |
| 999:3104 | Contents > 프라이머리 색상 (primary color) > 기본 모드 > Color scale > 50 | 80.8×124 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-3069) |
| 999:3105 | Contents > 프라이머리 색상 (primary color) > 기본 모드 > Color scale > 100 | 80.8×124 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-3069) |
| 999:3106 | Contents > 프라이머리 색상 (primary color) > 기본 모드 > Color scale > 200 | 80.8×124 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-3069) |
| 999:3107 | Contents > 프라이머리 색상 (primary color) > 기본 모드 > Color scale > 300 | 80.8×124 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-3069) |
| 999:3108 | Contents > 프라이머리 색상 (primary color) > 기본 모드 > Color scale > 400 | 80.8×124 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-3069) |
| 999:3109 | Contents > 프라이머리 색상 (primary color) > 기본 모드 > Color scale > 500 | 80.8×124 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-3069) |
| 999:3110 | Contents > 프라이머리 색상 (primary color) > 기본 모드 > Color scale > 600 | 80.8×124 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-3069) |
| 999:3111 | Contents > 프라이머리 색상 (primary color) > 기본 모드 > Color scale > 700 | 80.8×124 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-3069) |
| 999:3112 | Contents > 프라이머리 색상 (primary color) > 기본 모드 > Color scale > 800 | 80.8×124 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-3069) |
| 999:3113 | Contents > 프라이머리 색상 (primary color) > 기본 모드 > Color scale > 900 | 80.8×124 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-3069) |
| 999:3148 | Contents > System > 기본 모드 > Color scale > Base | 269.33×124 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-3069) |
| 999:3149 | Contents > System > 기본 모드 > Color scale > Background | 269.33×124 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-3069) |
| 999:3150 | Contents > System > 기본 모드 > Color scale > Text | 269.33×124 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-3069) |
| 999:3158 | Contents > System > 기본 모드 > Color scale > Base | 269.33×124 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-3069) |
| 999:3159 | Contents > System > 기본 모드 > Color scale > Background | 269.33×124 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-3069) || 999:3160 | Contents > System > 기본 모드 > Color scale > Text | 269.33×124 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-3069) |
| 999:3165 | Contents > System > Status in UI > Review / Status message | 888×101 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-3069) |
| 999:3166 | Contents > System > Status in UI > Review / Status message | 888×101 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-3069) |
| 999:3167 | Contents > System > Status in UI > Review / Primary action | 111×41 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-3069) |
| 999:3230 | Contents > 05 / Application · UI 적용 > Review / Selection and focus | 888×194 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=999-3069) |

### Frame · 원본 항목

[원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1164-422) · 736×204px · 표시 텍스트 1개

| 원본 ID | 영역·레이어 | 실제 표시 내용 | 실제 글자 규격 |
|---|---|---|---|
| 1164:425 | Frame > ax Studio | ax Studio | Sora Bold / 66px / auto / #152238 |

### Color · 개발자 전달 명세 · 기존 문서 원문

[기존 문서](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1083-404) · 원문 ID 1083:404

아래는 기존 문서의 원문 인용입니다. 원문에 남아 있는 이전 파일 링크·미적용 표기는 기록이며, 실제 최종 화면 링크는 이 명세의 현재 파일 링크를 사용합니다.

> **전달 기준: 2026-11-18 / 구현 참조 v1** 범위: 컬러만. 레이아웃과 UX 라이팅은 이번 전달에서 제외합니다.
> 
> [Color System](https://www.figma.com/design/sJkzLE7Ev3FRmZVr0gNp5Y?node-id=999-3069)
> 
> [Color Tokens](https://www.figma.com/design/sJkzLE7Ev3FRmZVr0gNp5Y?node-id=999-2961)
> 
> [최신 Button 컴포넌트](https://www.figma.com/design/sJkzLE7Ev3FRmZVr0gNp5Y?node-id=1077-41)
> 
> 현재 메인 Color System과 새 Button 컴포넌트는 Royal Blue #0056FF를 사용합니다. 파일에는 과거 네이비 #2F518F 문서도 남아 있습니다. 이번 버튼 구현에는 최신 Royal Blue 컴포넌트를 참조하고, 다른 화면의 전역 컬러를 일괄 교체하기 전에는 적용 범위를 확인합니다. 회색 와이어프레임의 색을 최종 제품 색으로 추출하지 않습니다. 화면 배치 검토와 컬러 명세를 구분합니다.
> 
> Figma의 기존 변수 이름이 다르면 역할을 기준으로 매핑합니다. 위 표의 이름은 공통 개발 참조 이름이며, 기존 프로젝트의 코드 토큰을 무조건 변경하라는 뜻은 아닙니다. 새 Button은 AX / Button 컬렉션의 button/bg/default·hover·pressed, fg/inverse 등을 실제로 참조합니다.
> 
> 예시 이름입니다. 실제 개발 저장소가 정해지면 위 역할과 저장소 토큰의 연결표를 유지합니다.
> 
> Creative Flow: linear-gradient(90deg, #0056FF 0%, #2277FF 55%, #91BEFF 100%). 코칭 시작 등 제한된 강조에 사용합니다.
> 
> Midnight Surge: linear-gradient(90deg, #050A30 0%, #073A9C 45%, #0056FF 100%). 브랜드 그래픽 전용입니다.
> 
> Soft Ambient는 원본 가이드의 공간형 Radial을 참조합니다. 긴 본문은 흰 표면 위에 배치합니다.
> 
> 선택·완료·오류는 색 외에 문구·표시를 함께 제공합니다.
> 
> 취소는 오류가 아닙니다. 일반 취소 버튼에 오류색을 적용하지 않습니다.
> 
> 포커스는 선택과 별개입니다. 기본 2px 블루 외곽선 + 흰 간격 2px을 사용합니다.
> 
> 비활성 요소 전체의 투명도를 낮추지 말고 배경·글자 역할을 따로 적용합니다.
> 
> 필수 입력 경계에는 neutral/300만으로 식별시키지 않습니다. 충분한 경계 대비를 확보합니다.
> 
> 버튼 Default/Hover/Pressed 색이 상태별로 달라지는지 확인합니다.
> 
> Disabled의 실제 실행도 막고, 사유는 읽을 수 있는 도움말로 제공합니다.
> 
> 저장 성공과 과제 완료를 같은 사건으로 처리하지 않습니다.
> 
> 실제 배경·투명도에서 글자와 경계 대비를 확인합니다.
> 
> 이 명세와 원본 가이드가 충돌하면 값·링크·수정일을 함께 확인하고 기록합니다.
> 
> 이 명세 링크 + Color System 링크 + 최신 Button 링크를 함께 전달합니다. 배포 이후 수정은 값·영향 범위·변경 이유를 변경 기록으로 남깁니다.# Color · 개발자 전달 명세

**전달 기준: 2026-11-18 / 구현 참조 v1** 범위: 컬러만. 레이아웃과 UX 라이팅은 이번 전달에서 제외합니다.

## 먼저 볼 링크

- [Color System](https://www.figma.com/design/sJkzLE7Ev3FRmZVr0gNp5Y?node-id=999-3069)
- [Color Tokens](https://www.figma.com/design/sJkzLE7Ev3FRmZVr0gNp5Y?node-id=999-2961)
- [최신 Button 컴포넌트](https://www.figma.com/design/sJkzLE7Ev3FRmZVr0gNp5Y?node-id=1077-41)

## 기준과 충돌 처리

현재 메인 Color System과 새 Button 컴포넌트는 Royal Blue #0056FF를 사용합니다. 파일에는 과거 네이비 #2F518F 문서도 남아 있습니다. 이번 버튼 구현에는 최신 Royal Blue 컴포넌트를 참조하고, 다른 화면의 전역 컬러를 일괄 교체하기 전에는 적용 범위를 확인합니다. 회색 와이어프레임의 색을 최종 제품 색으로 추출하지 않습니다. 화면 배치 검토와 컬러 명세를 구분합니다.

## 기본 팔레트

| 기본 토큰 | HEX | 역할 |
|---|---|---|
| blue/50 | #F2F7FF | 선택 배경 |
| blue/100 | #E7F0FF | 보조 강조 배경 |
| blue/200 | #CFE0FF | 장식 강조 경계 |
| blue/300 | #A9C8FF | 그래픽 보조 |
| blue/400 | #75A4FF | 그래픽 |
| blue/500 | #2277FF | 밝은 그래픽 포인트 |
| blue/600 | #0056FF | 주요 행동·선택 경계·포커스 |
| blue/700 | #0048D6 | Hover |
| blue/800 | #0035A4 | Pressed·진한 선택 텍스트 |
| blue/900 | #00256F | 진한 그래픽 |
| neutral/0 | #FFFFFF | 카드·입력 표면 |
| neutral/50 | #F9FBFE | 아주 옅은 보조 배경 |
| neutral/100 | #F5F7FB | Canvas |
| neutral/200 | #E7ECF3 | 구분선·비활성 배경 |
| neutral/300 | #D4DCE8 | 일반 카드·보조 버튼 경계 |
| neutral/400 | #9AA8BA | 비활성 글자·아이콘 |
| neutral/500 | #64748B | 흰 표면의 보조 글자·입력 경계 |
| neutral/600 | #475569 | 설명·도움말 |
| neutral/700 | #334155 | 주요 UI 라벨 |
| neutral/800 | #223047 | 강조 본문 |
| neutral/900 | #152238 | 제목·본문 |
| neutral/950 | #0C1628 | 가장 진한 강조·스크림 |

## 의미별 연결

| 역할 | 기본값 | 구현 시 사용 |
|---|---|---|
| background/canvas | neutral/100 | 화면 바탕 |
| background/surface | neutral/0 | 내용 표면 |
| text/primary | neutral/900 | 제목·본문 |
| text/secondary | neutral/600 | 도움말·출처 |
| action/primary/default | blue/600 | 주요 실행 |
| action/primary/hover | blue/700 | 마우스 반응 |
| action/primary/pressed | blue/800 | 누름 |
| selection/background | blue/50 | 선택된 항목 |
| selection/border | blue/600 | 선택 경계 |
| disabled/background | neutral/200 | 비활성 배경 |
| disabled/foreground | neutral/400 | 비활성 글자 |
| complete/background | #E9F7F0 | 저장 성공 안내 배경 |
| complete/text | #116B48 | 성공 안내 글자 |
| complete/base | #16845B | 성공 표시 |
| error/background | #FFF1F0 | 오류 안내 배경 |
| error/text | #B42318 | 원인·해결 안내 |
| error/base | #EF2B2A | 오류 표시 |

Figma의 기존 변수 이름이 다르면 역할을 기준으로 매핑합니다. 위 표의 이름은 공통 개발 참조 이름이며, 기존 프로젝트의 코드 토큰을 무조건 변경하라는 뜻은 아닙니다. 새 Button은 AX / Button 컬렉션의 button/bg/default·hover·pressed, fg/inverse 등을 실제로 참조합니다.

## CSS 연결 예

```css
:root {
  --ax-blue-600: #0056ff;
  --ax-blue-700: #0048d6;
  --ax-blue-800: #0035a4;
  --ax-surface: #fff;
  --ax-canvas: #f5f7fb;
  --ax-text-primary: #152238;
  --ax-text-secondary: #475569;
  --ax-action-primary: var(--ax-blue-600);
  --ax-action-hover: var(--ax-blue-700);
  --ax-action-pressed: var(--ax-blue-800);
  --ax-selection-bg: #f2f7ff;
  --ax-error-text: #b42318;
}
```

예시 이름입니다. 실제 개발 저장소가 정해지면 위 역할과 저장소 토큰의 연결표를 유지합니다.

## 그래픽과 상태 규칙

- Creative Flow: linear-gradient(90deg, #0056FF 0%, #2277FF 55%, #91BEFF 100%). 코칭 시작 등 제한된 강조에 사용합니다.
- Midnight Surge: linear-gradient(90deg, #050A30 0%, #073A9C 45%, #0056FF 100%). 브랜드 그래픽 전용입니다.
- Soft Ambient는 원본 가이드의 공간형 Radial을 참조합니다. 긴 본문은 흰 표면 위에 배치합니다.
- 선택·완료·오류는 색 외에 문구·표시를 함께 제공합니다.
- 취소는 오류가 아닙니다. 일반 취소 버튼에 오류색을 적용하지 않습니다.
- 포커스는 선택과 별개입니다. 기본 2px 블루 외곽선 + 흰 간격 2px을 사용합니다.
- 비활성 요소 전체의 투명도를 낮추지 말고 배경·글자 역할을 따로 적용합니다.
- 필수 입력 경계에는 neutral/300만으로 식별시키지 않습니다. 충분한 경계 대비를 확보합니다.

## 개발 확인

1. 버튼 Default/Hover/Pressed 색이 상태별로 달라지는지 확인합니다.
2. Disabled의 실제 실행도 막고, 사유는 읽을 수 있는 도움말로 제공합니다.
3. 저장 성공과 과제 완료를 같은 사건으로 처리하지 않습니다.
4. 실제 배경·투명도에서 글자와 경계 대비를 확인합니다.
5. 이 명세와 원본 가이드가 충돌하면 값·링크·수정일을 함께 확인하고 기록합니다.

## 공유할 자료

이 명세 링크 + Color System 링크 + 최신 Button 링크를 함께 전달합니다. 배포 이후 수정은 값·영향 범위·변경 이유를 변경 기록으로 남깁니다.