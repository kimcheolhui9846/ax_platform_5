12.05 반영 · 데스크톱 1512px 개발 결정 사항2-5. 버튼 글자 크기
공통 액션 버튼 라벨은 글자 크기 14px, 행간 20px, 굵기 Medium(500)을 적용한다.# Typography · 최종 개발 명세

[개발 인계 전체 색인](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=3031-10393)

**기준일: 2026.12.04 / 최종 디자인 유지**

[원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1007-5909) · [원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1001-3810) · [원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1083-851)

## 공통 글자 기준

| 역할 | 크기/행간 px | 굵기 | 자간 |
|---|---|---|---|
| Display | 32/44 | 700 | -1% |
| H1 | 28/40 | 700 | -1% |
| H2 | 24/36 | 700 | -1% |
| H3 | 20/30 | 500 | -0.5% |
| Card | 18/28 | 500 | 0 |
| Body | 16/26 | 400 | 0 |
| Body Small | 14/22 | 400 | 0 |
| UI Label | 14/20 | 500 | 0 |
| Caption | 13/20 | 400 | 0 |

기본 서체는 Noto Sans KR, 로고는 Sora Bold입니다. 600은 과거 목표값으로 남아 있으며 임의로 500을 600으로 대체하지 않습니다. 버튼은 14/20 Medium입니다. 과거 16/24 예시를 최종 버튼에 덮어쓰지 않습니다.

## 최종 화면과의 관계

최종 HF의 C03 질문은 **20/30 Medium, -0.5%**입니다. 질문이라는 역할만 보고 H2 24/36으로 키우지 않습니다. 소수점 13.748/15.712 등의 기존값이 있는 화면은 해당 화면의 글자 실측 표를 우선합니다.

CSS 자간 -1%는 -0.01em, -0.5%는 -0.005em입니다. px 표는 디자인 실측이며 구현은 사용자 확대를 지원하는 rem 등으로 매핑할 수 있습니다. HTML 제목 계층은 시각 스타일 이름과 독립적으로 구성합니다.

## 콘텐츠/검수

본문은 줄바꿈·높이 확장, 긴 AI 결과는 전체 열람, 문단 간 16px·소제목과 본문 12px 참조. 최신 Layout의 긴 읽기 영역 최대720px을 우선하고 패널 전체872px과 구분합니다. 좁은 영역에서720px을 최소 폭으로 강제하지 않습니다. 200% 글자 확대, 긴 제목·파일명·URL, 서체 로딩 실패를 확인합니다.

## 합의 필요

웹폰트 파일 출처·버전·로딩, 600 지원 여부. 합의 전 현재 최종 화면의 굵기를 유지합니다.

## 기준 우선순위

최종 HF의 가시 레이어·연결된 컴포넌트 실제값 → 이 문서의 실측 보완 → 공통 가이드 순서입니다. 이전 시안·문서용 복사본·숨김 레이어를 최종 UI에 추가하지 않습니다. 구현 동작과 API 정책 제안은 실제 디자인 값과 구분합니다.

## 원본 콘텐츠 대조 · 12.04

이 절은 **이 페이지에 실제 들어 있는 가이드 설명·규칙·예시·주의사항·표 값·컴포넌트 내용**을 원본과 대조하기 위한 자료입니다. 요약에서 생략됐던 원문을 포함했고 표/버튼 인스턴스 내부까지 확인했습니다. ⏎는 원본 줄바꿈입니다.

여러 시점의 원본이 공존하므로 각 원본 제목과 본문에 적힌 ‘비교안/기존/제안/미적용/후속’ 상태도 그대로 기록합니다. 기록이 있다는 이유로 과거안을 최종 화면에 덮어쓰지 않습니다. 최종 화면과 다른 항목은 위의 차이 설명을 따릅니다. 표의 규격은 해당 **가이드 문서 자체**의 글자 규격이며 실제 제품 UI에 일괄 적용하라는 뜻이 아닙니다.

### Type Scale · 원본 항목

[원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1001-3810) · 1512×1093px · 표시 텍스트 62개

| 원본 ID | 영역·레이어 | 실제 표시 내용 | 실제 글자 규격 |
|---|---|---|---|
| 1001:3812 | Header > Type Scale (타입 스케일) | Type Scale (타입 스케일) | Noto Sans KR Bold / 40px / 60px / #FFFFFF |
| 1001:3813 | Header > AX STUDIO의 타입 스케일은 기본 본문 크기 16px을 기준으로 텍스트의 역할과 정보 위계를 정리한다. 제목·본문·레이블의 크기, 굵기, 행간과 자간을 일관되게 적용하며, rem은 루트 글꼴 크기 16px을 기준으로 환산한다. | AX STUDIO의 타입 스케일은 기본 본문 크기 16px을 기준으로 텍스트의 역할과 정보 위계를 정리한다. 제목·본문·레이블의 크기, ⏎  굵기, 행간과 자간을 일관되게 적용하며, rem은 루트 글꼴 크기 16px을 기준으로 환산한다. | Noto Sans KR Regular / 16px / 24px / #FFFFFF |
| 1001:3817 | Type Scale Content > Scale Table > Column Headers > Style | Style | Noto Sans KR Bold / 16px / 24px / #152238 |
| 1001:3818 | Type Scale Content > Scale Table > Column Headers > Size / Rem | Size / Rem | Noto Sans KR Bold / 16px / 24px / #152238 |
| 1001:3819 | Type Scale Content > Scale Table > Column Headers > Weight | Weight | Noto Sans KR Bold / 16px / 24px / #152238 |
| 1001:3820 | Type Scale Content > Scale Table > Column Headers > Line height | Line height | Noto Sans KR Bold / 16px / 24px / #152238 |
| 1001:3821 | Type Scale Content > Scale Table > Column Headers > Spacing | Spacing | Noto Sans KR Bold / 16px / 24px / #152238 |
| 1001:3822 | Type Scale Content > Scale Table > Column Headers > Usage | Usage | Noto Sans KR Bold / 16px / 24px / #152238 |
| I1001:3823;86:326 | Type Scale Content > Scale Table > Documentation / Type Scale table row > Cells > Style | Display | Noto Sans KR Bold / 16px / 24px / #152238 |
| I1001:3823;86:327 | Type Scale Content > Scale Table > Documentation / Type Scale table row > Cells > Size / Rem | 32px / 2rem | Noto Sans KR Regular / 16px / 24px / #152238 |
| I1001:3823;86:328 | Type Scale Content > Scale Table > Documentation / Type Scale table row > Cells > Weight | Bold / 700 | Noto Sans KR Regular / 16px / 24px / #152238 |
| I1001:3823;86:329 | Type Scale Content > Scale Table > Documentation / Type Scale table row > Cells > Line height | 44px | Noto Sans KR Regular / 16px / 24px / #152238 |
| I1001:3823;86:330 | Type Scale Content > Scale Table > Documentation / Type Scale table row > Cells > Spacing | -1% | Noto Sans KR Regular / 16px / 24px / #152238 || I1001:3823;86:331 | Type Scale Content > Scale Table > Documentation / Type Scale table row > Cells > Usage | 화면 핵심 메시지 | Noto Sans KR Regular / 16px / 24px / #152238 |
| I1001:3824;86:326 | Type Scale Content > Scale Table > Documentation / Type Scale table row > Cells > Style | Heading 01 | Noto Sans KR Bold / 16px / 24px / #152238 |
| I1001:3824;86:327 | Type Scale Content > Scale Table > Documentation / Type Scale table row > Cells > Size / Rem | 28px / 1.75rem | Noto Sans KR Regular / 16px / 24px / #152238 |
| I1001:3824;86:328 | Type Scale Content > Scale Table > Documentation / Type Scale table row > Cells > Weight | Bold / 700 | Noto Sans KR Regular / 16px / 24px / #152238 |
| I1001:3824;86:329 | Type Scale Content > Scale Table > Documentation / Type Scale table row > Cells > Line height | 40px | Noto Sans KR Regular / 16px / 24px / #152238 |
| I1001:3824;86:330 | Type Scale Content > Scale Table > Documentation / Type Scale table row > Cells > Spacing | -1% | Noto Sans KR Regular / 16px / 24px / #152238 |
| I1001:3824;86:331 | Type Scale Content > Scale Table > Documentation / Type Scale table row > Cells > Usage | 프로젝트·화면 제목 | Noto Sans KR Regular / 16px / 24px / #152238 |
| I1001:3825;86:326 | Type Scale Content > Scale Table > Documentation / Type Scale table row > Cells > Style | Heading 02 | Noto Sans KR Bold / 16px / 24px / #152238 |
| I1001:3825;86:327 | Type Scale Content > Scale Table > Documentation / Type Scale table row > Cells > Size / Rem | 24px / 1.5rem | Noto Sans KR Regular / 16px / 24px / #152238 |
| I1001:3825;86:328 | Type Scale Content > Scale Table > Documentation / Type Scale table row > Cells > Weight | Bold / 700 | Noto Sans KR Regular / 16px / 24px / #152238 |
| I1001:3825;86:329 | Type Scale Content > Scale Table > Documentation / Type Scale table row > Cells > Line height | 36px | Noto Sans KR Regular / 16px / 24px / #152238 |
| I1001:3825;86:330 | Type Scale Content > Scale Table > Documentation / Type Scale table row > Cells > Spacing | -1% | Noto Sans KR Regular / 16px / 24px / #152238 |
| I1001:3825;86:331 | Type Scale Content > Scale Table > Documentation / Type Scale table row > Cells > Usage | 주요 영역·코칭 질문 | Noto Sans KR Regular / 16px / 24px / #152238 |
| I1001:3826;86:326 | Type Scale Content > Scale Table > Documentation / Type Scale table row > Cells > Style | Heading 03 | Noto Sans KR Bold / 16px / 24px / #152238 |
| I1001:3826;86:327 | Type Scale Content > Scale Table > Documentation / Type Scale table row > Cells > Size / Rem | 20px / 1.25rem | Noto Sans KR Regular / 16px / 24px / #152238 |
| I1001:3826;86:328 | Type Scale Content > Scale Table > Documentation / Type Scale table row > Cells > Weight | SemiBold / 600* | Noto Sans KR Regular / 16px / 24px / #152238 |
| I1001:3826;86:329 | Type Scale Content > Scale Table > Documentation / Type Scale table row > Cells > Line height | 30px | Noto Sans KR Regular / 16px / 24px / #152238 |
| I1001:3826;86:330 | Type Scale Content > Scale Table > Documentation / Type Scale table row > Cells > Spacing | -0.5% | Noto Sans KR Regular / 16px / 24px / #152238 |
| I1001:3826;86:331 | Type Scale Content > Scale Table > Documentation / Type Scale table row > Cells > Usage | 내부 섹션 제목 | Noto Sans KR Regular / 16px / 24px / #152238 |
| I1001:3827;86:326 | Type Scale Content > Scale Table > Documentation / Type Scale table row > Cells > Style | Card Title | Noto Sans KR Bold / 16px / 24px / #152238 |
| I1001:3827;86:327 | Type Scale Content > Scale Table > Documentation / Type Scale table row > Cells > Size / Rem | 18px / 1.125rem | Noto Sans KR Regular / 16px / 24px / #152238 |
| I1001:3827;86:328 | Type Scale Content > Scale Table > Documentation / Type Scale table row > Cells > Weight | SemiBold / 600* | Noto Sans KR Regular / 16px / 24px / #152238 |
| I1001:3827;86:329 | Type Scale Content > Scale Table > Documentation / Type Scale table row > Cells > Line height | 28px | Noto Sans KR Regular / 16px / 24px / #152238 |
| I1001:3827;86:330 | Type Scale Content > Scale Table > Documentation / Type Scale table row > Cells > Spacing | 0% | Noto Sans KR Regular / 16px / 24px / #152238 || I1001:3827;86:331 | Type Scale Content > Scale Table > Documentation / Type Scale table row > Cells > Usage | 카드 제목 | Noto Sans KR Regular / 16px / 24px / #152238 |
| I1001:3828;86:326 | Type Scale Content > Scale Table > Documentation / Type Scale table row > Cells > Style | Body | Noto Sans KR Bold / 16px / 24px / #152238 |
| I1001:3828;86:327 | Type Scale Content > Scale Table > Documentation / Type Scale table row > Cells > Size / Rem | 16px / 1rem | Noto Sans KR Regular / 16px / 24px / #152238 |
| I1001:3828;86:328 | Type Scale Content > Scale Table > Documentation / Type Scale table row > Cells > Weight | Regular / 400 | Noto Sans KR Regular / 16px / 24px / #152238 |
| I1001:3828;86:329 | Type Scale Content > Scale Table > Documentation / Type Scale table row > Cells > Line height | 26px | Noto Sans KR Regular / 16px / 24px / #152238 |
| I1001:3828;86:330 | Type Scale Content > Scale Table > Documentation / Type Scale table row > Cells > Spacing | 0% | Noto Sans KR Regular / 16px / 24px / #152238 |
| I1001:3828;86:331 | Type Scale Content > Scale Table > Documentation / Type Scale table row > Cells > Usage | 본문·긴 AI 응답 | Noto Sans KR Regular / 16px / 24px / #152238 |
| I1001:3829;86:326 | Type Scale Content > Scale Table > Documentation / Type Scale table row > Cells > Style | Body Small | Noto Sans KR Bold / 16px / 24px / #152238 |
| I1001:3829;86:327 | Type Scale Content > Scale Table > Documentation / Type Scale table row > Cells > Size / Rem | 14px / 0.875rem | Noto Sans KR Regular / 16px / 24px / #152238 |
| I1001:3829;86:328 | Type Scale Content > Scale Table > Documentation / Type Scale table row > Cells > Weight | Regular / 400 | Noto Sans KR Regular / 16px / 24px / #152238 |
| I1001:3829;86:329 | Type Scale Content > Scale Table > Documentation / Type Scale table row > Cells > Line height | 22px | Noto Sans KR Regular / 16px / 24px / #152238 |
| I1001:3829;86:330 | Type Scale Content > Scale Table > Documentation / Type Scale table row > Cells > Spacing | 0% | Noto Sans KR Regular / 16px / 24px / #152238 |
| I1001:3829;86:331 | Type Scale Content > Scale Table > Documentation / Type Scale table row > Cells > Usage | 보조 설명 | Noto Sans KR Regular / 16px / 24px / #152238 |
| I1001:3830;86:326 | Type Scale Content > Scale Table > Documentation / Type Scale table row > Cells > Style | UI Label | Noto Sans KR Bold / 16px / 24px / #152238 |
| I1001:3830;86:327 | Type Scale Content > Scale Table > Documentation / Type Scale table row > Cells > Size / Rem | 14px / 0.875rem | Noto Sans KR Regular / 16px / 24px / #152238 |
| I1001:3830;86:328 | Type Scale Content > Scale Table > Documentation / Type Scale table row > Cells > Weight | Medium / 500 | Noto Sans KR Regular / 16px / 24px / #152238 |
| I1001:3830;86:329 | Type Scale Content > Scale Table > Documentation / Type Scale table row > Cells > Line height | 20px | Noto Sans KR Regular / 16px / 24px / #152238 |
| I1001:3830;86:330 | Type Scale Content > Scale Table > Documentation / Type Scale table row > Cells > Spacing | 0% | Noto Sans KR Regular / 16px / 24px / #152238 |
| I1001:3830;86:331 | Type Scale Content > Scale Table > Documentation / Type Scale table row > Cells > Usage | 메뉴·탭·입력 레이블 | Noto Sans KR Regular / 16px / 24px / #152238 |
| I1001:3831;86:326 | Type Scale Content > Scale Table > Documentation / Type Scale table row > Cells > Style | Caption | Noto Sans KR Bold / 16px / 24px / #152238 |
| I1001:3831;86:327 | Type Scale Content > Scale Table > Documentation / Type Scale table row > Cells > Size / Rem | 13px / 0.8125rem | Noto Sans KR Regular / 16px / 24px / #152238 |
| I1001:3831;86:328 | Type Scale Content > Scale Table > Documentation / Type Scale table row > Cells > Weight | Regular / 400 | Noto Sans KR Regular / 16px / 24px / #152238 |
| I1001:3831;86:329 | Type Scale Content > Scale Table > Documentation / Type Scale table row > Cells > Line height | 20px | Noto Sans KR Regular / 16px / 24px / #152238 |
| I1001:3831;86:330 | Type Scale Content > Scale Table > Documentation / Type Scale table row > Cells > Spacing | 0% | Noto Sans KR Regular / 16px / 24px / #152238 || I1001:3831;86:331 | Type Scale Content > Scale Table > Documentation / Type Scale table row > Cells > Usage | 단계 정보·출처 | Noto Sans KR Regular / 16px / 24px / #152238 |

#### 원본 구성 요소

| 원본 ID | 컴포넌트/인스턴스 | 규격 px | 원본 |
|---|---|---|---|
| 1001:3823 | Type Scale Content > Scale Table > Documentation / Type Scale table row | 1384×81 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1001-3810) |
| 1001:3824 | Type Scale Content > Scale Table > Documentation / Type Scale table row | 1384×81 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1001-3810) |
| 1001:3825 | Type Scale Content > Scale Table > Documentation / Type Scale table row | 1384×81 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1001-3810) |
| 1001:3826 | Type Scale Content > Scale Table > Documentation / Type Scale table row | 1384×81 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1001-3810) |
| 1001:3827 | Type Scale Content > Scale Table > Documentation / Type Scale table row | 1384×81 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1001-3810) |
| 1001:3828 | Type Scale Content > Scale Table > Documentation / Type Scale table row | 1384×81 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1001-3810) |
| 1001:3829 | Type Scale Content > Scale Table > Documentation / Type Scale table row | 1384×81 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1001-3810) |
| 1001:3830 | Type Scale Content > Scale Table > Documentation / Type Scale table row | 1384×81 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1001-3810) |
| 1001:3831 | Type Scale Content > Scale Table > Documentation / Type Scale table row | 1384×81 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1001-3810) |

### Typography  · 원본 항목

[원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1007-5909) · 1640×6048px · 표시 텍스트 198개

| 원본 ID | 영역·레이어 | 실제 표시 내용 | 실제 글자 규격 |
|---|---|---|---|
| 1007:5911 | Header > Typography (타이포그래피) | Typography (타이포그래피) | Noto Sans KR Bold / 44px / 150% / #FFFFFF |
| 1007:5912 | Header > Typography 소개 · 서체 선정 이유와 사용 원칙 | AX STUDIO의 타이포그래피는 한글 중심의 작업 환경에서 정보를 편안하게 읽고 이해할 수 있도록 Noto Sans KR을 사용한다. 크기와 굵기로 제목·본문·조작 요소의 위계를 구분하고, 충분한 행간과 절제된 강조로 긴 AI 응답과 기획 결과물의 가독성을 높인다. | Noto Sans KR Regular / 17px / 150% / #FFFFFF |
| 1007:5916 | Typography Guide > 01 Font > 분류 > Font | Font | Noto Sans KR Bold / 24px / 36px / #152238 |
| 1007:5917 | Typography Guide > 01 Font > 분류 > Clean · Legible Structured | Clean · Legible ⏎ Structured | Noto Sans KR Regular / 14px / 22px / #475569 |
| 1007:5919 | Typography Guide > 01 Font > 서체 > 가 Aa | 가 Aa | Noto Sans KR Bold / 96px / 144px / #0056FF |
| 1007:5920 | Typography Guide > 01 Font > 서체 > Noto Sans KR | Noto Sans KR | Noto Sans KR Bold / 32px / 48px / #152238 |
| 1007:5921 | Typography Guide > 01 Font > 서체 > 가나다라마바사 ABCDEFGHIJKLM abcdefghijklm 0123456789 | 가나다라마바사  ABCDEFGHIJKLM ⏎ abcdefghijklm  0123456789 | Noto Sans KR Regular / 16px / 24px / #475569 |
| 1007:5923 | Typography Guide > 01 Font > 서체 사용 원칙 > 창작자의 아이디어를 가능성으로 연결하다. | 창작자의 아이디어를 ⏎ 가능성으로 연결하다. | Noto Sans KR Bold / 28px / 42px / #152238 |
| 1007:5924 | Typography Guide > 01 Font > 서체 사용 원칙 > 400 Regular · 본문과 AI 응답 500 Medium · 메뉴와 레이블 600 SemiBold* · 카드와 소제목 700 Bold · 화면의 큰 제목 | 400 Regular  ·  본문과 AI 응답 ⏎ 500 Medium  ·  메뉴와 레이블 ⏎ 600 SemiBold*  ·  카드와 소제목 ⏎ 700 Bold  ·  화면의 큰 제목 | Noto Sans KR Regular / 16px / 24px / #152238 |
| 1007:5925 | Typography Guide > 01 Font > 서체 사용 원칙 > * 현재 연결 환경에 600 서체가 없어 H3·Card는 500으로 임시 표시합니다. 목표 규격 600은 유지하며 해당 스타일은 Draft로 구분합니다. | * 현재 연결 환경에 600 서체가 없어 H3·Card는 500으로 임시 표시합니다. 목표 규격 600은 유지하며 해당 스타일은 Draft로 구분합니다. | Noto Sans KR Regular / 14px / 21px / #475569 |
| 1007:5929 | Typography Guide > 02 / Display > 분류 > Display | Display | Noto Sans KR Bold / 24px / 36px / #152238 |
| 1007:5930 | Typography Guide > 02 / Display > 분류 > 첫 시작 화면의 핵심 메시지에만 사용한다. 일반 작업 화면의 제목은 Heading/H1을 사용한다. | 첫 시작 화면의 핵심 메시지에만 사용한다. 일반 작업 화면의 제목은 Heading/H1을 사용한다. | Noto Sans KR Regular / 14px / 22px / #475569 || 1007:5935 | Typography Guide > 02 / Display > 샘플과 명세 > Specimens > 실제 크기 예시 > Display/01 > Display/01 | Display/01 | Noto Sans KR Regular / 13px / 20px / #475569 |
| 1007:5936 | Typography Guide > 02 / Display > 샘플과 명세 > Specimens > 실제 크기 예시 > Display/01 > 오늘 어떤 작업을 시작할까요? | 오늘 어떤 작업을 시작할까요? | Noto Sans KR Bold / 32px / 44px / #152238 |
| 1007:5939 | Typography Guide > 02 / Display > 샘플과 명세 > 명세표 > 표 제목 > Style | Style | Noto Sans KR Bold / 13px / 20px / #0056FF |
| 1007:5940 | Typography Guide > 02 / Display > 샘플과 명세 > 명세표 > 표 제목 > Size px | Size px | Noto Sans KR Bold / 13px / 20px / #0056FF |
| 1007:5941 | Typography Guide > 02 / Display > 샘플과 명세 > 명세표 > 표 제목 > Line px | Line px | Noto Sans KR Bold / 13px / 20px / #0056FF |
| 1007:5942 | Typography Guide > 02 / Display > 샘플과 명세 > 명세표 > 표 제목 > Weight | Weight | Noto Sans KR Bold / 13px / 20px / #0056FF |
| 1007:5943 | Typography Guide > 02 / Display > 샘플과 명세 > 명세표 > 표 제목 > Tracking | Tracking | Noto Sans KR Bold / 13px / 20px / #0056FF |
| 1007:5944 | Typography Guide > 02 / Display > 샘플과 명세 > 명세표 > 표 제목 > 사용 역할 | 사용 역할 | Noto Sans KR Bold / 13px / 20px / #0056FF |
| I1007:5945;83:271 | Typography Guide > 02 / Display > 샘플과 명세 > 명세표 > Documentation / Typography spec row > Style | Display/01 | Noto Sans KR Regular / 14px / 21px / #152238 |
| I1007:5945;83:272 | Typography Guide > 02 / Display > 샘플과 명세 > 명세표 > Documentation / Typography spec row > Size | 32 | Noto Sans KR Regular / 14px / 21px / #152238 |
| I1007:5945;83:273 | Typography Guide > 02 / Display > 샘플과 명세 > 명세표 > Documentation / Typography spec row > Line | 44 | Noto Sans KR Regular / 14px / 21px / #152238 |
| I1007:5945;83:274 | Typography Guide > 02 / Display > 샘플과 명세 > 명세표 > Documentation / Typography spec row > Weight | 700 | Noto Sans KR Regular / 14px / 21px / #152238 |
| I1007:5945;83:275 | Typography Guide > 02 / Display > 샘플과 명세 > 명세표 > Documentation / Typography spec row > Spacing | -1% | Noto Sans KR Regular / 14px / 21px / #152238 |
| I1007:5945;83:276 | Typography Guide > 02 / Display > 샘플과 명세 > 명세표 > Documentation / Typography spec row > Role | 화면의 핵심 메시지 | Noto Sans KR Regular / 14px / 21px / #152238 |
| 1007:5949 | Typography Guide > 03 / Heading > 분류 > Heading | Heading | Noto Sans KR Bold / 24px / 36px / #152238 |
| 1007:5950 | Typography Guide > 03 / Heading > 분류 > 제목의 크기와 굵기로 정보의 중요도를 구분합니다. | 제목의 크기와 굵기로 정보의 중요도를 구분합니다. | Noto Sans KR Regular / 14px / 22px / #475569 |
| 1007:5955 | Typography Guide > 03 / Heading > 샘플과 명세 > Specimens > 실제 크기 예시 > Heading/H1 > Heading/H1 | Heading/H1 | Noto Sans KR Regular / 13px / 20px / #475569 |
| 1007:5956 | Typography Guide > 03 / Heading > 샘플과 명세 > Specimens > 실제 크기 예시 > Heading/H1 > 한글 북파우치 프로젝트 | 한글 북파우치 프로젝트 | Noto Sans KR Bold / 28px / 40px / #152238 |
| 1007:5958 | Typography Guide > 03 / Heading > 샘플과 명세 > Specimens > 실제 크기 예시 > Heading/H2 > Heading/H2 | Heading/H2 | Noto Sans KR Regular / 13px / 20px / #475569 |
| 1007:5959 | Typography Guide > 03 / Heading > 샘플과 명세 > Specimens > 실제 크기 예시 > Heading/H2 > 상품기획 결과물 | 상품기획 결과물 | Noto Sans KR Bold / 24px / 36px / #152238 |
| 1007:5961 | Typography Guide > 03 / Heading > 샘플과 명세 > Specimens > 실제 크기 예시 > Draft/Heading/H3 > Heading/H3 | Heading/H3 | Noto Sans KR Regular / 13px / 20px / #475569 |
| 1007:5962 | Typography Guide > 03 / Heading > 샘플과 명세 > Specimens > 실제 크기 예시 > Draft/Heading/H3 > 핵심 고객 및 상품 가치 | 핵심 고객 및 상품 가치 | Noto Sans KR Medium / 20px / 30px / #152238 |
| 1007:5964 | Typography Guide > 03 / Heading > 샘플과 명세 > Specimens > 실제 크기 예시 > Draft/Title/Card > Title/Card | Title/Card | Noto Sans KR Regular / 13px / 20px / #475569 |
| 1007:5965 | Typography Guide > 03 / Heading > 샘플과 명세 > Specimens > 실제 크기 예시 > Draft/Title/Card > 한글 북파우치 상품기획 | 한글 북파우치 상품기획 | Noto Sans KR Medium / 18px / 28px / #152238 |
| 1007:5968 | Typography Guide > 03 / Heading > 샘플과 명세 > 명세표 > 표 제목 > Style | Style | Noto Sans KR Bold / 13px / 20px / #0056FF |
| 1007:5969 | Typography Guide > 03 / Heading > 샘플과 명세 > 명세표 > 표 제목 > Size px | Size px | Noto Sans KR Bold / 13px / 20px / #0056FF |
| 1007:5970 | Typography Guide > 03 / Heading > 샘플과 명세 > 명세표 > 표 제목 > Line px | Line px | Noto Sans KR Bold / 13px / 20px / #0056FF || 1007:5971 | Typography Guide > 03 / Heading > 샘플과 명세 > 명세표 > 표 제목 > Weight | Weight | Noto Sans KR Bold / 13px / 20px / #0056FF |
| 1007:5972 | Typography Guide > 03 / Heading > 샘플과 명세 > 명세표 > 표 제목 > Tracking | Tracking | Noto Sans KR Bold / 13px / 20px / #0056FF |
| 1007:5973 | Typography Guide > 03 / Heading > 샘플과 명세 > 명세표 > 표 제목 > 사용 역할 | 사용 역할 | Noto Sans KR Bold / 13px / 20px / #0056FF |
| I1007:5974;83:271 | Typography Guide > 03 / Heading > 샘플과 명세 > 명세표 > Documentation / Typography spec row > Style | Heading/H1 | Noto Sans KR Regular / 14px / 21px / #152238 |
| I1007:5974;83:272 | Typography Guide > 03 / Heading > 샘플과 명세 > 명세표 > Documentation / Typography spec row > Size | 28 | Noto Sans KR Regular / 14px / 21px / #152238 |
| I1007:5974;83:273 | Typography Guide > 03 / Heading > 샘플과 명세 > 명세표 > Documentation / Typography spec row > Line | 40 | Noto Sans KR Regular / 14px / 21px / #152238 |
| I1007:5974;83:274 | Typography Guide > 03 / Heading > 샘플과 명세 > 명세표 > Documentation / Typography spec row > Weight | 700 | Noto Sans KR Regular / 14px / 21px / #152238 |
| I1007:5974;83:275 | Typography Guide > 03 / Heading > 샘플과 명세 > 명세표 > Documentation / Typography spec row > Spacing | -1% | Noto Sans KR Regular / 14px / 21px / #152238 |
| I1007:5974;83:276 | Typography Guide > 03 / Heading > 샘플과 명세 > 명세표 > Documentation / Typography spec row > Role | 프로젝트·화면 제목 | Noto Sans KR Regular / 14px / 21px / #152238 |
| I1007:5975;83:271 | Typography Guide > 03 / Heading > 샘플과 명세 > 명세표 > Documentation / Typography spec row > Style | Heading/H2 | Noto Sans KR Regular / 14px / 21px / #152238 |
| I1007:5975;83:272 | Typography Guide > 03 / Heading > 샘플과 명세 > 명세표 > Documentation / Typography spec row > Size | 24 | Noto Sans KR Regular / 14px / 21px / #152238 |
| I1007:5975;83:273 | Typography Guide > 03 / Heading > 샘플과 명세 > 명세표 > Documentation / Typography spec row > Line | 36 | Noto Sans KR Regular / 14px / 21px / #152238 |
| I1007:5975;83:274 | Typography Guide > 03 / Heading > 샘플과 명세 > 명세표 > Documentation / Typography spec row > Weight | 700 | Noto Sans KR Regular / 14px / 21px / #152238 |
| I1007:5975;83:275 | Typography Guide > 03 / Heading > 샘플과 명세 > 명세표 > Documentation / Typography spec row > Spacing | -1% | Noto Sans KR Regular / 14px / 21px / #152238 |
| I1007:5975;83:276 | Typography Guide > 03 / Heading > 샘플과 명세 > 명세표 > Documentation / Typography spec row > Role | 주요 영역·코칭 질문 | Noto Sans KR Regular / 14px / 21px / #152238 |
| I1007:5976;83:271 | Typography Guide > 03 / Heading > 샘플과 명세 > 명세표 > Documentation / Typography spec row > Style | Heading/H3 | Noto Sans KR Regular / 14px / 21px / #152238 |
| I1007:5976;83:272 | Typography Guide > 03 / Heading > 샘플과 명세 > 명세표 > Documentation / Typography spec row > Size | 20 | Noto Sans KR Regular / 14px / 21px / #152238 |
| I1007:5976;83:273 | Typography Guide > 03 / Heading > 샘플과 명세 > 명세표 > Documentation / Typography spec row > Line | 30 | Noto Sans KR Regular / 14px / 21px / #152238 |
| I1007:5976;83:274 | Typography Guide > 03 / Heading > 샘플과 명세 > 명세표 > Documentation / Typography spec row > Weight | 600* / 임시 500 | Noto Sans KR Regular / 14px / 21px / #152238 |
| I1007:5976;83:275 | Typography Guide > 03 / Heading > 샘플과 명세 > 명세표 > Documentation / Typography spec row > Spacing | -0.5% | Noto Sans KR Regular / 14px / 21px / #152238 |
| I1007:5976;83:276 | Typography Guide > 03 / Heading > 샘플과 명세 > 명세표 > Documentation / Typography spec row > Role | 내부 섹션 제목 | Noto Sans KR Regular / 14px / 21px / #152238 |
| I1007:5977;83:271 | Typography Guide > 03 / Heading > 샘플과 명세 > 명세표 > Documentation / Typography spec row > Style | Title/Card | Noto Sans KR Regular / 14px / 21px / #152238 |
| I1007:5977;83:272 | Typography Guide > 03 / Heading > 샘플과 명세 > 명세표 > Documentation / Typography spec row > Size | 18 | Noto Sans KR Regular / 14px / 21px / #152238 |
| I1007:5977;83:273 | Typography Guide > 03 / Heading > 샘플과 명세 > 명세표 > Documentation / Typography spec row > Line | 28 | Noto Sans KR Regular / 14px / 21px / #152238 |
| I1007:5977;83:274 | Typography Guide > 03 / Heading > 샘플과 명세 > 명세표 > Documentation / Typography spec row > Weight | 600* / 임시 500 | Noto Sans KR Regular / 14px / 21px / #152238 || I1007:5977;83:275 | Typography Guide > 03 / Heading > 샘플과 명세 > 명세표 > Documentation / Typography spec row > Spacing | 0% | Noto Sans KR Regular / 14px / 21px / #152238 |
| I1007:5977;83:276 | Typography Guide > 03 / Heading > 샘플과 명세 > 명세표 > Documentation / Typography spec row > Role | 카드 제목 | Noto Sans KR Regular / 14px / 21px / #152238 |
| 1007:5981 | Typography Guide > 04 / Body > 분류 > Body | Body | Noto Sans KR Bold / 24px / 36px / #152238 |
| 1007:5982 | Typography Guide > 04 / Body > 분류 > 일반 설명과 긴 AI 응답에 사용합니다. | 일반 설명과 긴 AI 응답에 사용합니다. | Noto Sans KR Regular / 14px / 22px / #475569 |
| 1007:5987 | Typography Guide > 04 / Body > 샘플과 명세 > Specimens > 실제 크기 예시 > Body/Default > Body/Default | Body/Default | Noto Sans KR Regular / 13px / 20px / #475569 |
| 1007:5988 | Typography Guide > 04 / Body > 샘플과 명세 > Specimens > 실제 크기 예시 > Body/Default > AI 코칭을 통해 핵심 고객과 상품의 차별점을 구체화해 보세요. | AI 코칭을 통해 핵심 고객과 상품의 차별점을 구체화해 보세요. | Noto Sans KR Regular / 16px / 26px / #152238 |
| 1007:5990 | Typography Guide > 04 / Body > 샘플과 명세 > Specimens > 실제 크기 예시 > Body/Small > Body/Small | Body/Small | Noto Sans KR Regular / 13px / 20px / #475569 |
| 1007:5991 | Typography Guide > 04 / Body > 샘플과 명세 > Specimens > 실제 크기 예시 > Body/Small > 이전에 작성한 내용을 바탕으로 다음 단계가 진행됩니다. | 이전에 작성한 내용을 바탕으로 다음 단계가 진행됩니다. | Noto Sans KR Regular / 14px / 22px / #152238 |
| 1007:5994 | Typography Guide > 04 / Body > 샘플과 명세 > 명세표 > 표 제목 > Style | Style | Noto Sans KR Bold / 13px / 20px / #0056FF |
| 1007:5995 | Typography Guide > 04 / Body > 샘플과 명세 > 명세표 > 표 제목 > Size px | Size px | Noto Sans KR Bold / 13px / 20px / #0056FF |
| 1007:5996 | Typography Guide > 04 / Body > 샘플과 명세 > 명세표 > 표 제목 > Line px | Line px | Noto Sans KR Bold / 13px / 20px / #0056FF |
| 1007:5997 | Typography Guide > 04 / Body > 샘플과 명세 > 명세표 > 표 제목 > Weight | Weight | Noto Sans KR Bold / 13px / 20px / #0056FF |
| 1007:5998 | Typography Guide > 04 / Body > 샘플과 명세 > 명세표 > 표 제목 > Tracking | Tracking | Noto Sans KR Bold / 13px / 20px / #0056FF |
| 1007:5999 | Typography Guide > 04 / Body > 샘플과 명세 > 명세표 > 표 제목 > 사용 역할 | 사용 역할 | Noto Sans KR Bold / 13px / 20px / #0056FF |
| I1007:6000;83:271 | Typography Guide > 04 / Body > 샘플과 명세 > 명세표 > Documentation / Typography spec row > Style | Body/Default | Noto Sans KR Regular / 14px / 21px / #152238 |
| I1007:6000;83:272 | Typography Guide > 04 / Body > 샘플과 명세 > 명세표 > Documentation / Typography spec row > Size | 16 | Noto Sans KR Regular / 14px / 21px / #152238 |
| I1007:6000;83:273 | Typography Guide > 04 / Body > 샘플과 명세 > 명세표 > Documentation / Typography spec row > Line | 26 | Noto Sans KR Regular / 14px / 21px / #152238 |
| I1007:6000;83:274 | Typography Guide > 04 / Body > 샘플과 명세 > 명세표 > Documentation / Typography spec row > Weight | 400 | Noto Sans KR Regular / 14px / 21px / #152238 |
| I1007:6000;83:275 | Typography Guide > 04 / Body > 샘플과 명세 > 명세표 > Documentation / Typography spec row > Spacing | 0% | Noto Sans KR Regular / 14px / 21px / #152238 |
| I1007:6000;83:276 | Typography Guide > 04 / Body > 샘플과 명세 > 명세표 > Documentation / Typography spec row > Role | 본문·AI 응답 | Noto Sans KR Regular / 14px / 21px / #152238 |
| I1007:6001;83:271 | Typography Guide > 04 / Body > 샘플과 명세 > 명세표 > Documentation / Typography spec row > Style | Body/Small | Noto Sans KR Regular / 14px / 21px / #152238 |
| I1007:6001;83:272 | Typography Guide > 04 / Body > 샘플과 명세 > 명세표 > Documentation / Typography spec row > Size | 14 | Noto Sans KR Regular / 14px / 21px / #152238 |
| I1007:6001;83:273 | Typography Guide > 04 / Body > 샘플과 명세 > 명세표 > Documentation / Typography spec row > Line | 22 | Noto Sans KR Regular / 14px / 21px / #152238 |
| I1007:6001;83:274 | Typography Guide > 04 / Body > 샘플과 명세 > 명세표 > Documentation / Typography spec row > Weight | 400 | Noto Sans KR Regular / 14px / 21px / #152238 |
| I1007:6001;83:275 | Typography Guide > 04 / Body > 샘플과 명세 > 명세표 > Documentation / Typography spec row > Spacing | 0% | Noto Sans KR Regular / 14px / 21px / #152238 |
| I1007:6001;83:276 | Typography Guide > 04 / Body > 샘플과 명세 > 명세표 > Documentation / Typography spec row > Role | 보조 설명 | Noto Sans KR Regular / 14px / 21px / #152238 || 1007:6005 | Typography Guide > 05 / UI & Caption > 분류 > UI & Caption | UI & Caption | Noto Sans KR Bold / 24px / 36px / #152238 |
| 1007:6006 | Typography Guide > 05 / UI & Caption > 분류 > Caption은 날짜·출처 등 부가 정보에 한정한다. 확인·오류·행동 요청은 Body/Small 또는 Label/UI 이상을 사용한다. | Caption은 날짜·출처 등 부가 정보에 한정한다. 확인·오류·행동 요청은 Body/Small 또는 Label/UI 이상을 사용한다. | Noto Sans KR Regular / 14px / 22px / #475569 |
| 1007:6011 | Typography Guide > 05 / UI & Caption > 샘플과 명세 > Specimens > 실제 크기 예시 > Label/UI > Label/UI | Label/UI | Noto Sans KR Regular / 13px / 20px / #475569 |
| 1007:6012 | Typography Guide > 05 / UI & Caption > 샘플과 명세 > Specimens > 실제 크기 예시 > Label/UI > 상품기획 진행하기 | 상품기획 진행하기 | Noto Sans KR Medium / 14px / 20px / #152238 |
| 1007:6014 | Typography Guide > 05 / UI & Caption > 샘플과 명세 > Specimens > 실제 크기 예시 > Caption/Default > Caption/Default | Caption/Default | Noto Sans KR Regular / 13px / 20px / #475569 |
| 1007:6015 | Typography Guide > 05 / UI & Caption > 샘플과 명세 > Specimens > 실제 크기 예시 > Caption/Default > 최근 수정 2026.11.18 · 상품기획 | 최근 수정 2026.11.18 · 상품기획 | Noto Sans KR Regular / 13px / 20px / #152238 |
| 1007:6018 | Typography Guide > 05 / UI & Caption > 샘플과 명세 > 명세표 > 표 제목 > Style | Style | Noto Sans KR Bold / 13px / 20px / #0056FF |
| 1007:6019 | Typography Guide > 05 / UI & Caption > 샘플과 명세 > 명세표 > 표 제목 > Size px | Size px | Noto Sans KR Bold / 13px / 20px / #0056FF |
| 1007:6020 | Typography Guide > 05 / UI & Caption > 샘플과 명세 > 명세표 > 표 제목 > Line px | Line px | Noto Sans KR Bold / 13px / 20px / #0056FF |
| 1007:6021 | Typography Guide > 05 / UI & Caption > 샘플과 명세 > 명세표 > 표 제목 > Weight | Weight | Noto Sans KR Bold / 13px / 20px / #0056FF |
| 1007:6022 | Typography Guide > 05 / UI & Caption > 샘플과 명세 > 명세표 > 표 제목 > Tracking | Tracking | Noto Sans KR Bold / 13px / 20px / #0056FF |
| 1007:6023 | Typography Guide > 05 / UI & Caption > 샘플과 명세 > 명세표 > 표 제목 > 사용 역할 | 사용 역할 | Noto Sans KR Bold / 13px / 20px / #0056FF |
| I1007:6024;83:271 | Typography Guide > 05 / UI & Caption > 샘플과 명세 > 명세표 > Documentation / Typography spec row > Style | Label/UI | Noto Sans KR Regular / 14px / 21px / #152238 |
| I1007:6024;83:272 | Typography Guide > 05 / UI & Caption > 샘플과 명세 > 명세표 > Documentation / Typography spec row > Size | 14 | Noto Sans KR Regular / 14px / 21px / #152238 |
| I1007:6024;83:273 | Typography Guide > 05 / UI & Caption > 샘플과 명세 > 명세표 > Documentation / Typography spec row > Line | 20 | Noto Sans KR Regular / 14px / 21px / #152238 |
| I1007:6024;83:274 | Typography Guide > 05 / UI & Caption > 샘플과 명세 > 명세표 > Documentation / Typography spec row > Weight | 500 | Noto Sans KR Regular / 14px / 21px / #152238 |
| I1007:6024;83:275 | Typography Guide > 05 / UI & Caption > 샘플과 명세 > 명세표 > Documentation / Typography spec row > Spacing | 0% | Noto Sans KR Regular / 14px / 21px / #152238 |
| I1007:6024;83:276 | Typography Guide > 05 / UI & Caption > 샘플과 명세 > 명세표 > Documentation / Typography spec row > Role | 메뉴·탭·입력 레이블 | Noto Sans KR Regular / 14px / 21px / #152238 |
| I1007:6025;83:271 | Typography Guide > 05 / UI & Caption > 샘플과 명세 > 명세표 > Documentation / Typography spec row > Style | Caption/Default | Noto Sans KR Regular / 14px / 21px / #152238 |
| I1007:6025;83:272 | Typography Guide > 05 / UI & Caption > 샘플과 명세 > 명세표 > Documentation / Typography spec row > Size | 13 | Noto Sans KR Regular / 14px / 21px / #152238 |
| I1007:6025;83:273 | Typography Guide > 05 / UI & Caption > 샘플과 명세 > 명세표 > Documentation / Typography spec row > Line | 20 | Noto Sans KR Regular / 14px / 21px / #152238 |
| I1007:6025;83:274 | Typography Guide > 05 / UI & Caption > 샘플과 명세 > 명세표 > Documentation / Typography spec row > Weight | 400 | Noto Sans KR Regular / 14px / 21px / #152238 |
| I1007:6025;83:275 | Typography Guide > 05 / UI & Caption > 샘플과 명세 > 명세표 > Documentation / Typography spec row > Spacing | 0% | Noto Sans KR Regular / 14px / 21px / #152238 |
| I1007:6025;83:276 | Typography Guide > 05 / UI & Caption > 샘플과 명세 > 명세표 > Documentation / Typography spec row > Role | 단계 정보·출처 | Noto Sans KR Regular / 14px / 21px / #152238 |
| 1007:6029 | Typography Guide > 06 Reading > 분류 > Reading | Reading | Noto Sans KR Bold / 24px / 36px / #152238 || 1007:6030 | Typography Guide > 06 Reading > 분류 > 긴 결과물의 가독성 | 긴 결과물의 가독성 | Noto Sans KR Regular / 14px / 22px / #475569 |
| 1007:6032 | Typography Guide > 06 Reading > 읽기 예시 > 제품 콘셉트 | 제품 콘셉트 | Noto Sans KR Bold / 20px / 30px / #152238 |
| 1007:6033 | Typography Guide > 06 Reading > 읽기 예시 > 한글을 시각적 모티브로 활용한 북파우치의 상품 방향을 구체화합니다. 제품의 사용 경험과 디자인 가치를 함께 고려합니다. | 한글을 시각적 모티브로 활용한 북파우치의 상품 방향을 구체화합니다. 제품의 사용 경험과 디자인 가치를 함께 고려합니다. | Noto Sans KR Regular / 16px / 24px / #152238 |
| 1007:6034 | Typography Guide > 06 Reading > 읽기 예시 > AI가 제안한 내용은 초안입니다. 작가님의 의도와 실제 제작 조건을 확인한 뒤 선택하고 적용해 주세요. | AI가 제안한 내용은 초안입니다. 작가님의 의도와 실제 제작 조건을 확인한 뒤 선택하고 적용해 주세요. | Noto Sans KR Regular / 16px / 24px / #152238 |
| 1007:6036 | Typography Guide > 06 Reading > 읽기 규칙 > 본문 16 / 26 문단 너비 680–760px 권장 문단 간격 16px 소제목–본문 12px 왼쪽 정렬 · 본문 자간 0% | 본문 16 / 26 ⏎ 문단 너비 680–760px 권장 ⏎ 문단 간격 16px ⏎ 소제목–본문 12px ⏎ 왼쪽 정렬 · 본문 자간 0% | Noto Sans KR Regular / 16px / 24px / #152238 |
| 1007:6037 | Typography Guide > 06 Reading > 읽기 규칙 > 좁은 패널에서는 가용 너비에 맞춥니다. 긴 본문은 말줄임하지 않고 영역이 늘어나도록 구성합니다. | 좁은 패널에서는 가용 너비에 맞춥니다. 긴 본문은 말줄임하지 않고 영역이 늘어나도록 구성합니다. | Noto Sans KR Regular / 14px / 21px / #475569 |
| 1007:6041 | Typography Guide > 07 Usage > 분류 > Usage | Usage | Noto Sans KR Bold / 24px / 36px / #152238 |
| 1007:6042 | Typography Guide > 07 Usage > 분류 > 화면 적용과 연결 | 화면 적용과 연결 | Noto Sans KR Regular / 14px / 22px / #475569 |
| 1007:6044 | Typography Guide > 07 Usage > 화면별 적용 > Home | Home | Noto Sans KR Bold / 18px / 27px / #152238 |
| 1007:6045 | Typography Guide > 07 Usage > 화면별 적용 > H1 프로젝트 제목 → Body 설명 Card Title 카드 제목 → Body Small 보조 설명 | H1 프로젝트 제목 → Body 설명 ⏎ Card Title 카드 제목 → Body Small 보조 설명 | Noto Sans KR Regular / 16px / 24px / #152238 |
| 1007:6046 | Typography Guide > 07 Usage > 화면별 적용 > AI Coaching / Output | AI Coaching / Output | Noto Sans KR Bold / 18px / 27px / #152238 |
| 1007:6047 | Typography Guide > 07 Usage > 화면별 적용 > H2 질문·결과물 제목 → H3 내부 섹션 Body 긴 응답 → Caption 출처·단계 정보 | H2 질문·결과물 제목 → H3 내부 섹션 ⏎ Body 긴 응답 → Caption 출처·단계 정보 | Noto Sans KR Regular / 16px / 24px / #152238 |
| 1007:6049 | Typography Guide > 07 Usage > 사용 규칙 > 텍스트 스타일 + 컬러 토큰 | 텍스트 스타일 + 컬러 토큰 | Noto Sans KR Bold / 18px / 27px / #152238 |
| 1007:6050 | Typography Guide > 07 Usage > 사용 규칙 > 기본 Text/Primary · 설명 Text/Secondary 텍스트 링크 Action/Primary/Default 완료 Complete/Text · 오류 Error/Text | 기본 Text/Primary · 설명 Text/Secondary ⏎ 텍스트 링크 Action/Primary/Default ⏎ 완료 Complete/Text · 오류 Error/Text | Noto Sans KR Regular / 16px / 24px / #152238 |
| 1007:6051 | Typography Guide > 07 Usage > 사용 규칙 > 링크에는 밑줄 등 식별 단서를 함께 사용합니다. 채워진 Primary 버튼의 글자는 흰색을 사용합니다. | 링크에는 밑줄 등 식별 단서를 함께 사용합니다. 채워진 Primary 버튼의 글자는 흰색을 사용합니다. | Noto Sans KR Regular / 14px / 21px / #475569 |
| 1007:6052 | Typography Guide > 07 Usage > 사용 규칙 > 수치의 기준은 Type Scale이다. 견본 아래 명세표는 같은 기준값을 함께 보여주며, 변경 시 두 문서를 함께 갱신한다. 컬러는 Color Tokens를 참조한다. | 수치의 기준은 Type Scale이다. 견본 아래 명세표는 같은 기준값을 함께 보여주며, 변경 시 두 문서를 함께 갱신한다. 컬러는 Color Tokens를 참조한다. | Noto Sans KR Regular / 14px / 21px / #475569 |
| 1007:6053 | Typography Guide > 범위: Desktop 1512 × 982 기준 · 모바일 스케일은 추후 정의 검증 항목: 실제 화면에서 줄바꿈·제목 자간·600 굵기 확인 / 구현 시 200% 텍스트 확대 및 간격 변경에도 잘림·겹침이 없는지 확인 | 범위: Desktop 1512 × 982 기준 · 모바일 스케일은 추후 정의 ⏎ 검증 항목: 실제 화면에서 줄바꿈·제목 자간·600 굵기 확인 / 구현 시 200% 텍스트 확대 및 간격 변경에도 잘림·겹침이 없는지 확인 | Noto Sans KR Regular / 13px / 20px / #475569 |
| 1007:6057 | Typography Guide > 08 / Tracking > 분류 > Tracking | Tracking | Noto Sans KR Bold / 24px / 36px / #152238 |
| 1007:6058 | Typography Guide > 08 / Tracking > 분류 > 한글 두 줄 제목 비교 · 판단용 견본 | 한글 두 줄 제목 비교 · 판단용 견본 | Noto Sans KR Regular / 14px / 22px / #475569 |
| 1007:6062 | Typography Guide > 08 / Tracking > 내용 > Frame > 자간 0% > 0% · 비교안 | 0% · 비교안 | Noto Sans KR Regular / 14px / 21px / #152238 |
| 1007:6063 | Typography Guide > 08 / Tracking > 내용 > Frame > 자간 0% > 한글 북파우치의 핵심 고객을 구체화해볼까요? | 한글 북파우치의 핵심 고객을 구체화해볼까요? | Noto Sans KR Bold / 28px / 42px / #152238 |
| 1007:6065 | Typography Guide > 08 / Tracking > 내용 > Frame > 자간 -1% > -1% · 현재 기준 | -1% · 현재 기준 | Noto Sans KR Regular / 14px / 21px / #152238 || 1007:6066 | Typography Guide > 08 / Tracking > 내용 > Frame > 자간 -1% > 한글 북파우치의 핵심 고객을 구체화해볼까요? | 한글 북파우치의 핵심 고객을 구체화해볼까요? | Noto Sans KR Bold / 28px / 42px / #152238 |
| 1007:6067 | Typography Guide > 08 / Tracking > 내용 > 현재 제목 자간은 유지한다. 두 줄 이상 한글 질문의 밀도와 줄바꿈을 실제 화면에서 비교한 뒤 확정한다. 이 견본은 사용자 가독성 검증 완료를 의미하지 않는다. | 현재 제목 자간은 유지한다. 두 줄 이상 한글 질문의 밀도와 줄바꿈을 실제 화면에서 비교한 뒤 확정한다. 이 견본은 사용자 가독성 검증 완료를 의미하지 않는다. | Noto Sans KR Regular / 16px / 26px / #152238 |
| 1007:6071 | Typography Guide > 09 / Validation > 분류 > Validation | Validation | Noto Sans KR Bold / 24px / 36px / #152238 |
| 1007:6072 | Typography Guide > 09 / Validation > 분류 > 기준과 검증 결과를 구분한다. | 기준과 검증 결과를 구분한다. | Noto Sans KR Regular / 14px / 22px / #475569 |
| 1007:6074 | Typography Guide > 09 / Validation > 내용 > 적용됨 · 9개 크기·행간 체계 / 스타일 참조 / 수치표 단일화 | 적용됨  ·  9개 크기·행간 체계 / 스타일 참조 / 수치표 단일화 | Noto Sans KR Bold / 18px / 27px / #152238 |
| 1007:6075 | Typography Guide > 09 / Validation > 내용 > 미완료 · 600 실제 렌더링 / 한글 자간 선택 / 구현 화면의 확대·간격 변경 검증 | 미완료  ·  600 실제 렌더링 / 한글 자간 선택 / 구현 화면의 확대·간격 변경 검증 | Noto Sans KR Regular / 16px / 26px / #152238 |
| 1007:6076 | Typography Guide > 09 / Validation > 내용 > 구현 후 확인: 텍스트 200% 확대, 사용자 행간·문단·자간 변경 시 정보와 기능 유지, 좁은 화면에서 잘림·겹침 확인. 현재 Figma 견본만으로 접근성 통과를 선언하지 않는다. | 구현 후 확인: 텍스트 200% 확대, 사용자 행간·문단·자간 변경 시 정보와 기능 유지, 좁은 화면에서 잘림·겹침 확인. 현재 Figma 견본만으로 접근성 통과를 선언하지 않는다. | Noto Sans KR Regular / 16px / 26px / #152238 |
| 1007:6080 | Typography Guide > 10 / Weight > 분류 > Weight | Weight | Noto Sans KR Bold / 24px / 36px / #152238 |
| 1007:6081 | Typography Guide > 10 / Weight > 분류 > 동일 문장으로 굵기의 역할을 비교한다. | 동일 문장으로 굵기의 역할을 비교한다. | Noto Sans KR Regular / 14px / 22px / #475569 |
| 1007:6083 | Typography Guide > 10 / Weight > 내용 > 400 · Regular / 본문 | 400 · Regular / 본문 | Noto Sans KR Regular / 14px / 21px / #152238 |
| 1007:6084 | Typography Guide > 10 / Weight > 내용 > 창작자의 아이디어를 구체적인 상품으로 연결합니다. | 창작자의 아이디어를 구체적인 상품으로 연결합니다. | Noto Sans KR Regular / 24px / 36px / #152238 |
| 1007:6085 | Typography Guide > 10 / Weight > 내용 > 500 · Medium / UI 레이블 | 500 · Medium / UI 레이블 | Noto Sans KR Regular / 14px / 21px / #152238 |
| 1007:6086 | Typography Guide > 10 / Weight > 내용 > 창작자의 아이디어를 구체적인 상품으로 연결합니다. | 창작자의 아이디어를 구체적인 상품으로 연결합니다. | Noto Sans KR Medium / 24px / 36px / #152238 |
| 1007:6087 | Typography Guide > 10 / Weight > 내용 > 600 · SemiBold / 목표 · 현재 사용 불가 | 600 · SemiBold / 목표 · 현재 사용 불가 | Noto Sans KR Regular / 14px / 21px / #152238 |
| 1007:6088 | Typography Guide > 10 / Weight > 내용 > 600 견본은 실제 서체를 적용한 뒤 추가한다. 500을 600 견본으로 표시하지 않는다. | 600 견본은 실제 서체를 적용한 뒤 추가한다. 500을 600 견본으로 표시하지 않는다. | Noto Sans KR Regular / 16px / 26px / #152238 |
| 1007:6089 | Typography Guide > 10 / Weight > 내용 > 700 · Bold / 화면 제목 | 700 · Bold / 화면 제목 | Noto Sans KR Regular / 14px / 21px / #152238 |
| 1007:6090 | Typography Guide > 10 / Weight > 내용 > 창작자의 아이디어를 구체적인 상품으로 연결합니다. | 창작자의 아이디어를 구체적인 상품으로 연결합니다. | Noto Sans KR Bold / 24px / 36px / #152238 |
| 1007:6094 | Typography Guide > 11 / Context > 분류 > Context | Context | Noto Sans KR Bold / 24px / 36px / #152238 |
| 1007:6095 | Typography Guide > 11 / Context > 분류 > Display와 H1은 화면의 역할로 구분한다. | Display와 H1은 화면의 역할로 구분한다. | Noto Sans KR Regular / 14px / 22px / #475569 |
| 1007:6098 | Typography Guide > 11 / Context > 내용 > 첫 시작 화면 > Display/01 · 첫 시작 경험 | Display/01 · 첫 시작 경험 | Noto Sans KR Regular / 14px / 21px / #152238 |
| 1007:6099 | Typography Guide > 11 / Context > 내용 > 첫 시작 화면 > 오늘 어떤 작업을 시작할까요? | 오늘 어떤 작업을 시작할까요? | Noto Sans KR Bold / 32px / 48px / #152238 |
| 1007:6100 | Typography Guide > 11 / Context > 내용 > 첫 시작 화면 > 아이디어부터 판매 준비까지, 함께 구체화해요. | 아이디어부터 판매 준비까지, 함께 구체화해요. | Noto Sans KR Regular / 16px / 26px / #152238 |
| 1007:6102 | Typography Guide > 11 / Context > 내용 > 일반 작업 화면 > Heading/H1 · 프로젝트 작업 | Heading/H1 · 프로젝트 작업 | Noto Sans KR Regular / 14px / 21px / #152238 |
| 1007:6103 | Typography Guide > 11 / Context > 내용 > 일반 작업 화면 > 한글 북파우치 | 한글 북파우치 | Noto Sans KR Bold / 28px / 42px / #152238 |
| 1007:6104 | Typography Guide > 11 / Context > 내용 > 일반 작업 화면 > 진행 중인 상품기획과 결과물을 확인하세요. | 진행 중인 상품기획과 결과물을 확인하세요. | Noto Sans KR Regular / 16px / 26px / #152238 || 1007:6105 | Typography Guide > 11 / Context > 내용 > H3는 결과물 내부 섹션, Card Title은 독립 카드 제목에 사용한다. 한 카드의 같은 계층에 두 스타일을 함께 배치하지 않는다. | H3는 결과물 내부 섹션, Card Title은 독립 카드 제목에 사용한다. 한 카드의 같은 계층에 두 스타일을 함께 배치하지 않는다. | Noto Sans KR Regular / 16px / 26px / #152238 |
| 1007:6109 | Typography Guide > 12 / Long Read > 분류 > Long Read | Long Read | Noto Sans KR Bold / 24px / 36px / #152238 |
| 1007:6110 | Typography Guide > 12 / Long Read > 분류 > 5문단의 AI 결과물 · 가상 콘텐츠 견본 | 5문단의 AI 결과물 · 가상 콘텐츠 견본 | Noto Sans KR Regular / 14px / 22px / #152238 |
| 1007:6113 | Typography Guide > 12 / Long Read > 내용 > 읽기 견본 / 720px 본문 > 상품기획 결과물 | 상품기획 결과물 | Noto Sans KR Bold / 24px / 36px / #152238 |
| 1007:6114 | Typography Guide > 12 / Long Read > 내용 > 읽기 견본 / 720px 본문 > 제품 콘셉트와 검토 방향 | 제품 콘셉트와 검토 방향 | Noto Sans KR Medium / 20px / 30px / #152238 |
| 1007:6115 | Typography Guide > 12 / Long Read > 내용 > 읽기 견본 / 720px 본문 > 한글 북파우치는 책을 보호하고 휴대하는 기능에 한글의 조형적 특징을 더한 상품이다. 먼저 사용자가 책을 가지고 이동하는 상황과 수납하는 물건을 구체적으로 확인한다. | 한글 북파우치는 책을 보호하고 휴대하는 기능에 한글의 조형적 특징을 더한 상품이다. 먼저 사용자가 책을 가지고 이동하는 상황과 수납하는 물건을 구체적으로 확인한다. | Noto Sans KR Regular / 16px / 26px / #152238 |
| 1007:6116 | Typography Guide > 12 / Long Read > 내용 > 읽기 견본 / 720px 본문 > 첫 고객은 통학이나 출퇴근 중 종이책을 읽는 사람으로 가정한다. 가방 속에서 책 모서리가 손상되거나 작은 소지품이 흩어지는 불편이 있는지 인터뷰로 확인한다. | 첫 고객은 통학이나 출퇴근 중 종이책을 읽는 사람으로 가정한다. 가방 속에서 책 모서리가 손상되거나 작은 소지품이 흩어지는 불편이 있는지 인터뷰로 확인한다. | Noto Sans KR Regular / 16px / 26px / #152238 |
| 1007:6117 | Typography Guide > 12 / Long Read > 내용 > 읽기 견본 / 720px 본문 > 주요 가치는 보호와 정리다. 책의 크기에 맞는 내부 공간과 간단한 수납 구조를 제안하되, 실제 제작 가능 여부와 사용 편의는 샘플을 통해 검토한다. | 주요 가치는 보호와 정리다. 책의 크기에 맞는 내부 공간과 간단한 수납 구조를 제안하되, 실제 제작 가능 여부와 사용 편의는 샘플을 통해 검토한다. | Noto Sans KR Regular / 16px / 26px / #152238 |
| 1007:6118 | Typography Guide > 12 / Long Read > 내용 > 읽기 견본 / 720px 본문 > 시각 표현은 한글의 획과 여백을 활용한다. 장식이 사용성을 방해하지 않도록 형태와 배치를 조절하고, 서로 다른 문양을 비교해 작가님의 의도에 맞는 방향을 선택한다. | 시각 표현은 한글의 획과 여백을 활용한다. 장식이 사용성을 방해하지 않도록 형태와 배치를 조절하고, 서로 다른 문양을 비교해 작가님의 의도에 맞는 방향을 선택한다. | Noto Sans KR Regular / 16px / 26px / #152238 |
| 1007:6119 | Typography Guide > 12 / Long Read > 내용 > 읽기 견본 / 720px 본문 > 다음 단계에서는 예상 재료비와 제작 시간을 기록한다. 판매 가격과 생산 수량은 아직 확정하지 않으며, 견적과 고객 반응을 확인한 뒤 기획에 반영한다. | 다음 단계에서는 예상 재료비와 제작 시간을 기록한다. 판매 가격과 생산 수량은 아직 확정하지 않으며, 견적과 고객 반응을 확인한 뒤 기획에 반영한다. | Noto Sans KR Regular / 16px / 26px / #152238 |
| 1007:6120 | Typography Guide > 12 / Long Read > 내용 > 읽기 견본 / 720px 본문 > AI 제안 초안입니다. 제작 조건과 고객 가설을 확인한 뒤 적용해 주세요. | AI 제안 초안입니다. 제작 조건과 고객 가설을 확인한 뒤 적용해 주세요. | Noto Sans KR Medium / 14px / 21px / #152238 |
| 1007:6121 | Typography Guide > 12 / Long Read > 내용 > 본문 폭 720px 예시. 긴 본문은 축약하지 않는다. 문단 간격 16px, 소제목과 본문 12px을 기본으로 하고 실제 콘텐츠에서 조정한다. | 본문 폭 720px 예시. 긴 본문은 축약하지 않는다. 문단 간격 16px, 소제목과 본문 12px을 기본으로 하고 실제 콘텐츠에서 조정한다. | Noto Sans KR Regular / 16px / 26px / #152238 |
| 1007:6125 | Typography Guide > 13 / Handoff > 분류 > Handoff | Handoff | Noto Sans KR Bold / 24px / 36px / #152238 |
| 1007:6126 | Typography Guide > 13 / Handoff > 분류 > 스타일·문서 구조·레이아웃의 연결 | 스타일·문서 구조·레이아웃의 연결 | Noto Sans KR Regular / 14px / 22px / #475569 |
| 1007:6128 | Typography Guide > 13 / Handoff > 내용 > Heading/H1은 시각 스타일의 이름이다. HTML h1–h6은 콘텐츠 구조에 맞춰 별도로 지정한다. 스타일의 숫자만으로 문서 제목 계층을 결정하지 않는다. | Heading/H1은 시각 스타일의 이름이다. HTML h1–h6은 콘텐츠 구조에 맞춰 별도로 지정한다. 스타일의 숫자만으로 문서 제목 계층을 결정하지 않는다. | Noto Sans KR Regular / 16px / 26px / #152238 |
| 1007:6129 | Typography Guide > 13 / Handoff > 내용 > 긴 응답: 가용 너비를 채우되 최대 760px을 둔다. 680px은 최소 너비가 아니다. 좁은 패널에서는 폭을 줄이고 줄바꿈과 높이 확장을 허용한다. | 긴 응답: 가용 너비를 채우되 최대 760px을 둔다. 680px은 최소 너비가 아니다. 좁은 패널에서는 폭을 줄이고 줄바꿈과 높이 확장을 허용한다. | Noto Sans KR Regular / 16px / 26px / #152238 |
| 1007:6130 | Typography Guide > 13 / Handoff > 내용 > 카드 제목: 여러 줄 허용 / 높이 자동 확장. 목록에서 프로젝트명을 축약할 때는 전체 이름을 확인할 경로를 제공한다. AI 결과물 본문에는 임의 말줄임을 적용하지 않는다. | 카드 제목: 여러 줄 허용 / 높이 자동 확장. 목록에서 프로젝트명을 축약할 때는 전체 이름을 확인할 경로를 제공한다. AI 결과물 본문에는 임의 말줄임을 적용하지 않는다. | Noto Sans KR Regular / 16px / 26px / #152238 |
| 1007:6134 | Typography Guide > 14 / Panel > 분류 > Panel | Panel | Noto Sans KR Bold / 24px / 36px / #152238 |
| 1007:6135 | Typography Guide > 14 / Panel > 분류 > 좁은 패널의 실제 줄바꿈 견본 | 좁은 패널의 실제 줄바꿈 견본 | Noto Sans KR Regular / 14px / 22px / #475569 || 1007:6138 | Typography Guide > 14 / Panel > 내용 > 360px AI panel > AI 코칭 · 상품기획 | AI 코칭 · 상품기획 | Noto Sans KR Medium / 14px / 21px / #152238 |
| 1007:6139 | Typography Guide > 14 / Panel > 내용 > 360px AI panel > 한글 북파우치의 핵심 고객은 누구인가요? | 한글 북파우치의 핵심 고객은 누구인가요? | Noto Sans KR Bold / 24px / 36px / #152238 |
| 1007:6140 | Typography Guide > 14 / Panel > 내용 > 360px AI panel > 첫 고객은 통학이나 출퇴근 중 종이책을 읽는 사람으로 가정한다. 가방 속에서 책 모서리가 손상되거나 작은 소지품이 흩어지는 불편이 있는지 인터뷰로 확인한다. | 첫 고객은 통학이나 출퇴근 중 종이책을 읽는 사람으로 가정한다. 가방 속에서 책 모서리가 손상되거나 작은 소지품이 흩어지는 불편이 있는지 인터뷰로 확인한다. | Noto Sans KR Regular / 16px / 26px / #152238 |
| 1007:6141 | Typography Guide > 14 / Panel > 내용 > 360px AI panel > AI가 제안한 내용입니다. 확인 후 적용해 주세요. | AI가 제안한 내용입니다. 확인 후 적용해 주세요. | Noto Sans KR Medium / 14px / 21px / #152238 |
| 1007:6142 | Typography Guide > 14 / Panel > 내용 > 360px AI panel > 2026.11.18 · 2단계 | 2026.11.18 · 2단계 | Noto Sans KR Regular / 13px / 20px / #152238 |
| 1007:6143 | Typography Guide > 14 / Panel > 내용 > 판단에 영향을 주는 안내는 14px 이상으로 표시한다. Caption 13px은 날짜·단계 등 부가 정보에 사용한다. 좁은 패널은 정적 견본이며 실제 반응형 동작 검증은 별도로 진행한다. | 판단에 영향을 주는 안내는 14px 이상으로 표시한다. Caption 13px은 날짜·단계 등 부가 정보에 사용한다. 좁은 패널은 정적 견본이며 실제 반응형 동작 검증은 별도로 진행한다. | Noto Sans KR Regular / 16px / 26px / #152238 |
| 1007:6146 | Typography Guide > 15 / Numbers > 분류 > Numbers | Numbers | Noto Sans KR Bold / 24px / 36px / #152238 |
| 1007:6147 | Typography Guide > 15 / Numbers > 분류 > 숫자 정보의 표기와 정렬 | 숫자 정보의 표기와 정렬 | Noto Sans KR Regular / 14px / 22px / #475569 |
| 1007:6151 | Typography Guide > 15 / Numbers > 내용 > 숫자 정보 · 우측 정렬 > Frame > 판매 가격 | 판매 가격 | Noto Sans KR Regular / 16px / 26px / #152238 |
| 1007:6152 | Typography Guide > 15 / Numbers > 내용 > 숫자 정보 · 우측 정렬 > Frame > ₩25,900 | ₩25,900 | Noto Sans KR Regular / 16px / 26px / #152238 |
| 1007:6154 | Typography Guide > 15 / Numbers > 내용 > 숫자 정보 · 우측 정렬 > Frame > 예상 원가 | 예상 원가 | Noto Sans KR Regular / 16px / 26px / #152238 |
| 1007:6155 | Typography Guide > 15 / Numbers > 내용 > 숫자 정보 · 우측 정렬 > Frame > ₩12,000 | ₩12,000 | Noto Sans KR Regular / 16px / 26px / #152238 |
| 1007:6157 | Typography Guide > 15 / Numbers > 내용 > 숫자 정보 · 우측 정렬 > Frame > 진행률 | 진행률 | Noto Sans KR Regular / 16px / 26px / #152238 |
| 1007:6158 | Typography Guide > 15 / Numbers > 내용 > 숫자 정보 · 우측 정렬 > Frame > 75% | 75% | Noto Sans KR Regular / 16px / 26px / #152238 |
| 1007:6160 | Typography Guide > 15 / Numbers > 내용 > 숫자 정보 · 우측 정렬 > Frame > 수정일 | 수정일 | Noto Sans KR Regular / 16px / 26px / #152238 |
| 1007:6161 | Typography Guide > 15 / Numbers > 내용 > 숫자 정보 · 우측 정렬 > Frame > 2026.11.18 | 2026.11.18 | Noto Sans KR Regular / 16px / 26px / #152238 |
| 1007:6162 | Typography Guide > 15 / Numbers > 내용 > 가격은 통화·천 단위 구분을 통일하고 표에서는 오른쪽 정렬한다. 비율과 날짜는 형식을 통일한다. 숫자 폭 고정 기능은 실제 서체와 구현 환경에서 확인한 뒤 적용한다. | 가격은 통화·천 단위 구분을 통일하고 표에서는 오른쪽 정렬한다. 비율과 날짜는 형식을 통일한다. 숫자 폭 고정 기능은 실제 서체와 구현 환경에서 확인한 뒤 적용한다. | Noto Sans KR Regular / 16px / 26px / #152238 |

#### 원본 구성 요소

| 원본 ID | 컴포넌트/인스턴스 | 규격 px | 원본 |
|---|---|---|---|
| 1007:5945 | Typography Guide > 02 / Display > 샘플과 명세 > 명세표 > Documentation / Typography spec row | 1112×49 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1007-5909) |
| 1007:5974 | Typography Guide > 03 / Heading > 샘플과 명세 > 명세표 > Documentation / Typography spec row | 1112×49 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1007-5909) |
| 1007:5975 | Typography Guide > 03 / Heading > 샘플과 명세 > 명세표 > Documentation / Typography spec row | 1112×49 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1007-5909) |
| 1007:5976 | Typography Guide > 03 / Heading > 샘플과 명세 > 명세표 > Documentation / Typography spec row | 1112×49 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1007-5909) |
| 1007:5977 | Typography Guide > 03 / Heading > 샘플과 명세 > 명세표 > Documentation / Typography spec row | 1112×49 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1007-5909) |
| 1007:6000 | Typography Guide > 04 / Body > 샘플과 명세 > 명세표 > Documentation / Typography spec row | 1112×49 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1007-5909) || 1007:6001 | Typography Guide > 04 / Body > 샘플과 명세 > 명세표 > Documentation / Typography spec row | 1112×49 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1007-5909) |
| 1007:6024 | Typography Guide > 05 / UI & Caption > 샘플과 명세 > 명세표 > Documentation / Typography spec row | 1112×49 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1007-5909) |
| 1007:6025 | Typography Guide > 05 / UI & Caption > 샘플과 명세 > 명세표 > Documentation / Typography spec row | 1112×49 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1007-5909) |

### Vector 9 · 원본 항목

[원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=3032-21379) · 538.4×250.21px · 표시 텍스트 0개

### Typography · 개발자 전달 명세 · 기존 문서 원문

[기존 문서](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1083-851) · 원문 ID 1083:851

아래는 기존 문서의 원문 인용입니다. 원문에 남아 있는 이전 파일 링크·미적용 표기는 기록이며, 실제 최종 화면 링크는 이 명세의 현재 파일 링크를 사용합니다.

> **전달 기준: 2026-11-18 / 현재 Figma 렌더링값 기준** 이번 범위는 글자 체계입니다. 레이아웃·UX 라이팅 확정본은 포함하지 않습니다.
> 
> [Typography 가이드](https://www.figma.com/design/sJkzLE7Ev3FRmZVr0gNp5Y?node-id=1007-5909)
> 
> [Type Scale](https://www.figma.com/design/sJkzLE7Ev3FRmZVr0gNp5Y?node-id=1001-3810)
> 
> [Button의 실제 라벨 규격](https://www.figma.com/design/sJkzLE7Ev3FRmZVr0gNp5Y?node-id=1077-41)
> 
> 기본 글꼴은 Noto Sans KR입니다. 현재 확인한 굵기는 Regular 400, Medium 500, Bold 700입니다. H3·Card의 일부 설명에는 목표 굵기600이 남아 있지만 Figma는 현재500으로 표시합니다. 이번 전달의 실제 수치는 아래 표의500입니다. 600 적용은 글꼴 파일과 디자인 결정을 확인한 뒤 함께 갱신합니다.
> 
> 새 Button 컴포넌트의 라벨은14/20 Medium입니다. 과거 GUI 문서의16/24 버튼 예시와 혼용하지 않습니다. 변경 시 Button과 Typography를 함께 갱신합니다.
> 
> Figma 자간 -1%는 CSS -0.01em, -0.5%는 -0.005em입니다. 루트16px을 가정하면 본문16px은1rem입니다. 브라우저의 사용자 글자 확대를 막지 않습니다.
> 
> 웹 글꼴 파일의 출처·버전·로딩 방식을 개발 저장소에서 명시하고, 실패 시 대체 글꼴에서도 줄바꿈과 기능이 유지되는지 확인합니다.
> 
> H1\~H3는 시각 스타일 이름입니다. HTML 제목 계층은 실제 문서 구조에 따라 따로 지정합니다.
> 
> 버튼과 입력·오류 안내를 Caption13px으로 축소하지 않습니다.
> 
> AI 결과물 본문은 임의 말줄임 없이 전체를 볼 수 있게 합니다.
> 
> 제목·입력 내용이 길어지면 높이와 줄바꿈으로 수용합니다. 고정 높이 안에서 글자를 억지로 줄이지 않습니다.
> 
> 한글 단어의 읽는 흐름을 유지하고 긴 파일명·URL은 넘치지 않도록 별도 줄바꿈을 처리합니다.
> 
> 문단은 별도 요소나 문단 간격으로16px을 적용합니다. 모든 줄바꿈 문자에16px을 추가하지 않습니다.
> 
> 소제목과 본문 간격은12px을 참조하되 최종 외곽 배치는 검토 중인 레이아웃과 구분합니다.
> 
> 본문과 도움말의 색은 Color의 text/primary·secondary를 참조합니다. 채워진 주요 버튼 글자는 흰색입니다.
> 
> 가격은 통화·천 단위 구분을 통일합니다.
> 
> 수량·금액 열은 오른쪽 정렬합니다.
> 
> 숫자 폭 고정(tabular figures)은 실제 제공 글꼴에서 지원 여부를 확인합니다.
> 
> 재고·IR·시작/계정 화면은 기존 형태를 유지한 예외 영역입니다. 와이어프레임2 전체가 새 타이포를 적용한 최종 UI라고 가정하지 않습니다.
> 
> 200% 글자 확대, 긴 제목, 3\~5문단 응답, 긴 파일명, 글꼴 로딩 실패, 작은 창을 확인합니다. Figma 견본만으로 실제 웹에서의 접근성·확대 검증이 끝난 것으로 표시하지 않습니다.
> 
> 이 명세 링크 + Type Scale 링크 + 최신 Button 라벨 예시를 전달합니다. 미확정: 600 굵기와 한글 제목 자간의 최종 선택. 현재 표는 지금 Figma에서 확인한 값이며 변경 시 표와 스타일을 함께 갱신합니다.# Typography · 개발자 전달 명세

**전달 기준: 2026-11-18 / 현재 Figma 렌더링값 기준** 이번 범위는 글자 체계입니다. 레이아웃·UX 라이팅 확정본은 포함하지 않습니다.

## 먼저 볼 링크

- [Typography 가이드](https://www.figma.com/design/sJkzLE7Ev3FRmZVr0gNp5Y?node-id=1007-5909)
- [Type Scale](https://www.figma.com/design/sJkzLE7Ev3FRmZVr0gNp5Y?node-id=1001-3810)
- [Button의 실제 라벨 규격](https://www.figma.com/design/sJkzLE7Ev3FRmZVr0gNp5Y?node-id=1077-41)

## 글꼴

기본 글꼴은 Noto Sans KR입니다. 현재 확인한 굵기는 Regular 400, Medium 500, Bold 700입니다. H3·Card의 일부 설명에는 목표 굵기600이 남아 있지만 Figma는 현재500으로 표시합니다. 이번 전달의 실제 수치는 아래 표의500입니다. 600 적용은 글꼴 파일과 디자인 결정을 확인한 뒤 함께 갱신합니다.

## 구현 표

| 역할 | 크기/행간 px | 굵기 | 자간 | 사용 |
|---|---|---|---|---|
| Display | 32 / 44 | 700 | -1% | 첫 시작 핵심 메시지 |
| Heading/H1 | 28 / 40 | 700 | -1% | 작업 화면 대표 제목 |
| Heading/H2 | 24 / 36 | 700 | -1% | 질문·결과물 제목 |
| Heading/H3 | 20 / 30 | 500 | -0.5% | 결과물 내부 섹션 |
| Title/Card | 18 / 28 | 500 | 0 | 독립 카드 제목 |
| Body/Default | 16 / 26 | 400 | 0 | 본문·입력·AI 응답 |
| Body/Small | 14 / 22 | 400 | 0 | 도움말·보조 설명 |
| Label/UI | 14 / 20 | 500 | 0 | 버튼·메뉴·짧은 라벨 |
| Caption/Default | 13 / 20 | 400 | 0 | 날짜·출처·단계 정보 |

새 Button 컴포넌트의 라벨은14/20 Medium입니다. 과거 GUI 문서의16/24 버튼 예시와 혼용하지 않습니다. 변경 시 Button과 Typography를 함께 갱신합니다.

## CSS 참조

Figma 자간 -1%는 CSS -0.01em, -0.5%는 -0.005em입니다. 루트16px을 가정하면 본문16px은1rem입니다. 브라우저의 사용자 글자 확대를 막지 않습니다.

```css
:root { --ax-font-family: "Noto Sans KR", sans-serif; }
.ax-body {
  font-family: var(--ax-font-family);
  font-size: 1rem;
  font-weight: 400;
  line-height: 1.625; /* 26 / 16 */
  letter-spacing: 0;
}
.ax-h1 {
  font-family: var(--ax-font-family);
  font-size: 1.75rem;
  font-weight: 700;
  line-height: 1.428571; /* 40 / 28 */
  letter-spacing: -0.01em;
}
.ax-label {
  font-family: var(--ax-font-family);
  font-size: .875rem;
  font-weight: 500;
  line-height: 1.428571; /* 20 / 14 */
  letter-spacing: 0;
}
```

웹 글꼴 파일의 출처·버전·로딩 방식을 개발 저장소에서 명시하고, 실패 시 대체 글꼴에서도 줄바꿈과 기능이 유지되는지 확인합니다.

## 콘텐츠 적용 규칙

- H1\~H3는 시각 스타일 이름입니다. HTML 제목 계층은 실제 문서 구조에 따라 따로 지정합니다.
- 버튼과 입력·오류 안내를 Caption13px으로 축소하지 않습니다.
- AI 결과물 본문은 임의 말줄임 없이 전체를 볼 수 있게 합니다.
- 제목·입력 내용이 길어지면 높이와 줄바꿈으로 수용합니다. 고정 높이 안에서 글자를 억지로 줄이지 않습니다.
- 한글 단어의 읽는 흐름을 유지하고 긴 파일명·URL은 넘치지 않도록 별도 줄바꿈을 처리합니다.
- 문단은 별도 요소나 문단 간격으로16px을 적용합니다. 모든 줄바꿈 문자에16px을 추가하지 않습니다.
- 소제목과 본문 간격은12px을 참조하되 최종 외곽 배치는 검토 중인 레이아웃과 구분합니다.
- 본문과 도움말의 색은 Color의 text/primary·secondary를 참조합니다. 채워진 주요 버튼 글자는 흰색입니다.

## 숫자와 표

- 가격은 통화·천 단위 구분을 통일합니다.
- 수량·금액 열은 오른쪽 정렬합니다.
- 숫자 폭 고정(tabular figures)은 실제 제공 글꼴에서 지원 여부를 확인합니다.
- 재고·IR·시작/계정 화면은 기존 형태를 유지한 예외 영역입니다. 와이어프레임2 전체가 새 타이포를 적용한 최종 UI라고 가정하지 않습니다.

## 검수

200% 글자 확대, 긴 제목, 3\~5문단 응답, 긴 파일명, 글꼴 로딩 실패, 작은 창을 확인합니다. Figma 견본만으로 실제 웹에서의 접근성·확대 검증이 끝난 것으로 표시하지 않습니다.

## 공유할 자료

이 명세 링크 + Type Scale 링크 + 최신 Button 라벨 예시를 전달합니다. 미확정: 600 굵기와 한글 제목 자간의 최종 선택. 현재 표는 지금 Figma에서 확인한 값이며 변경 시 표와 스타일을 함께 갱신합니다.