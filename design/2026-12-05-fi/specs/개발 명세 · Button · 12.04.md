12.05 반영 · 데스크톱 1512px 개발 결정 사항1-1. 결과 화면의 주 버튼
C06에서는 ‘현재 버전 저장’을 파란 주 버튼으로, ‘이 과제 마무리’를 테두리 보조 버튼으로, ‘근거 자료 검토’를 글자 버튼으로 표시한다. 저장과 과제 종료는 각각의 동작으로 유지한다.

1-4. 폼 버튼 순서
버튼을 한 줄에 배치할 때 왼쪽에는 보조 버튼, 맨 오른쪽에는 주 버튼을 둔다. DOM과 Tab 이동 순서도 보조 → 주 버튼으로 맞춘다.

2-5. 버튼 글자 크기
공통 액션 버튼 라벨은 글자 크기 14px, 행간 20px, 굵기 Medium(500)을 적용한다.# Button · 최종 개발 명세

[개발 인계 전체 색인](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=3031-10393)

**기준일: 2026.12.04 / 최종 디자인 유지**

[원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1074-28) · [원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1074-185) · [원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1077-41)

## 컴포넌트 계약

| 항목 | 실제값 |
|---|---|
| Action | Kind=Primary/Secondary, State=Default/Hover/Pressed/Focus/Disabled/Loading |
| Choice | Selected=On/Off, State=Default/Hover/Pressed/Focus/Disabled |
| 공통 속성 | Label, Show icon, Icon |
| 높이 | 48px |
| 최소 너비 | 120px, 기본Hug/화면에 따라Fill |
| 좌우Padding | 16px |
| Radius | 12px |
| 아이콘/Gap | 20px/8px |
| Label | Noto Sans KR Medium14/20 |

## 상태 동작

Primary 배경 #0056FF→Hover#0048D6→Pressed#0035A4, 글자/아이콘 흰색. Disabled#E7ECF3·글자#9AA8BA, 실제 실행 차단. Focus는 흰 간격2px+블루2px, 선택값과 독립. Loading은 현재 동작을 라벨로 설명하고 중복 요청을 막습니다.

Action은 실행,Choice는 값 선택입니다. 단일 선택은radio/aria-checked,복수 선택은checkbox 또는toggle에 해당하는 실제 의미로 구현합니다. 취소는 오류색을 사용하지 않습니다. 최종 화면에 없는 아이콘을 일괄 추가하지 않습니다.

## 검수

엔터/스페이스, 탭 포커스, 누른 상태, Disabled 실행 금지, Loading 중복 요청 방지, 긴 라벨의 너비와 줄바꿈을 확인합니다. 상태 전환 모션과 서버 상태는 프로토타입 이미지와 별도로 연결합니다.

## 기준 우선순위

최종 HF의 가시 레이어·연결 컴포넌트 실제값 → 이 문서의 실측 보완 → 공통 가이드 순서입니다. 이전 시안·숨김 레이어를 최종 UI에 추가하지 않습니다.

## 원본 콘텐츠 대조 · 12.04

이 절은 **이 페이지에 실제 들어 있는 가이드 설명·규칙·예시·주의사항·표 값·컴포넌트 내용**을 원본과 대조하기 위한 자료입니다. 요약에서 생략됐던 원문을 포함했고 표/버튼 인스턴스 내부까지 확인했습니다. ⏎는 원본 줄바꿈입니다.

여러 시점의 원본이 공존하므로 각 원본 제목과 본문에 적힌 ‘비교안/기존/제안/미적용/후속’ 상태도 그대로 기록합니다. 기록이 있다는 이유로 과거안을 최종 화면에 덮어쓰지 않습니다. 최종 화면과 다른 항목은 위의 차이 설명을 따릅니다. 표의 규격은 해당 **가이드 문서 자체**의 글자 규격이며 실제 제품 UI에 일괄 적용하라는 뜻이 아닙니다.

### Button / Action · 원본 항목

[원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1074-28) · 1320×220px · 표시 텍스트 12개

| 원본 ID | 영역·레이어 | 실제 표시 내용 | 실제 글자 규격 |
|---|---|---|---|
| 1074:41 | Kind=Primary, State=Default > Label | 초안 만들기 | Noto Sans KR Medium / 14px / 20px / #FFFFFF |
| 1074:54 | Kind=Primary, State=Hover > Label | 초안 만들기 | Noto Sans KR Medium / 14px / 20px / #FFFFFF |
| 1074:67 | Kind=Primary, State=Pressed > Label | 초안 만들기 | Noto Sans KR Medium / 14px / 20px / #FFFFFF |
| 1074:80 | Kind=Primary, State=Focus > Label | 초안 만들기 | Noto Sans KR Medium / 14px / 20px / #FFFFFF |
| 1074:93 | Kind=Primary, State=Disabled > Label | 초안 만들기 | Noto Sans KR Medium / 14px / 20px / #9AA8BA |
| 1074:106 | Kind=Primary, State=Loading > Label | 초안 만들기 | Noto Sans KR Medium / 14px / 20px / #FFFFFF |
| 1074:119 | Kind=Secondary, State=Default > Label | 초안 만들기 | Noto Sans KR Medium / 14px / 20px / #152238 |
| 1074:132 | Kind=Secondary, State=Hover > Label | 초안 만들기 | Noto Sans KR Medium / 14px / 20px / #0056FF |
| 1074:145 | Kind=Secondary, State=Pressed > Label | 초안 만들기 | Noto Sans KR Medium / 14px / 20px / #0056FF |
| 1074:158 | Kind=Secondary, State=Focus > Label | 초안 만들기 | Noto Sans KR Medium / 14px / 20px / #0056FF |
| 1074:171 | Kind=Secondary, State=Disabled > Label | 초안 만들기 | Noto Sans KR Medium / 14px / 20px / #9AA8BA |
| 1074:184 | Kind=Secondary, State=Loading > Label | 초안 만들기 | Noto Sans KR Medium / 14px / 20px / #152238 |

#### 원본 구성 요소

| 원본 ID | 컴포넌트/인스턴스 | 규격 px | 원본 |
|---|---|---|---|
| 1074:28 | Button / Action | 1320×220 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1074-28) |
| 1074:29 | Kind=Primary, State=Default | 120×48 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1074-28) |
| 1074:42 | Kind=Primary, State=Hover | 120×48 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1074-28) |
| 1074:55 | Kind=Primary, State=Pressed | 120×48 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1074-28) |
| 1074:68 | Kind=Primary, State=Focus | 120×48 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1074-28) |
| 1074:81 | Kind=Primary, State=Disabled | 120×48 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1074-28) |
| 1074:94 | Kind=Primary, State=Loading | 128×48 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1074-28) || 1074:101 | Kind=Primary, State=Loading > Loading indicator | 20×20 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1074-28) |
| 1074:107 | Kind=Secondary, State=Default | 120×48 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1074-28) |
| 1074:120 | Kind=Secondary, State=Hover | 120×48 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1074-28) |
| 1074:133 | Kind=Secondary, State=Pressed | 120×48 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1074-28) |
| 1074:146 | Kind=Secondary, State=Focus | 120×48 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1074-28) |
| 1074:159 | Kind=Secondary, State=Disabled | 120×48 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1074-28) |
| 1074:172 | Kind=Secondary, State=Loading | 130×48 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1074-28) |
| 1074:179 | Kind=Secondary, State=Loading > Loading indicator | 20×20 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1074-28) |

### Button / Choice · 원본 항목

[원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1074-185) · 1104×220px · 표시 텍스트 10개

| 원본 ID | 영역·레이어 | 실제 표시 내용 | 실제 글자 규격 |
|---|---|---|---|
| 1074:193 | Selected=Off, State=Default > Label | 선택 항목 | Noto Sans KR Medium / 14px / 20px / #152238 |
| 1074:201 | Selected=Off, State=Hover > Label | 선택 항목 | Noto Sans KR Medium / 14px / 20px / #152238 |
| 1074:209 | Selected=Off, State=Pressed > Label | 선택 항목 | Noto Sans KR Medium / 14px / 20px / #152238 |
| 1074:217 | Selected=Off, State=Focus > Label | 선택 항목 | Noto Sans KR Medium / 14px / 20px / #152238 |
| 1074:225 | Selected=Off, State=Disabled > Label | 선택 항목 | Noto Sans KR Medium / 14px / 20px / #9AA8BA |
| 1074:233 | Selected=On, State=Default > Label | 선택 항목 | Noto Sans KR Medium / 14px / 20px / #0056FF |
| 1074:241 | Selected=On, State=Hover > Label | 선택 항목 | Noto Sans KR Medium / 14px / 20px / #0056FF |
| 1074:249 | Selected=On, State=Pressed > Label | 선택 항목 | Noto Sans KR Medium / 14px / 20px / #0056FF |
| 1074:257 | Selected=On, State=Focus > Label | 선택 항목 | Noto Sans KR Medium / 14px / 20px / #0056FF |
| 1074:265 | Selected=On, State=Disabled > Label | 선택 항목 | Noto Sans KR Medium / 14px / 20px / #9AA8BA |

#### 원본 구성 요소

| 원본 ID | 컴포넌트/인스턴스 | 규격 px | 원본 |
|---|---|---|---|
| 1074:185 | Button / Choice | 1104×220 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1074-185) |
| 1074:186 | Selected=Off, State=Default | 120×48 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1074-185) |
| 1074:194 | Selected=Off, State=Hover | 120×48 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1074-185) |
| 1074:202 | Selected=Off, State=Pressed | 120×48 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1074-185) |
| 1074:210 | Selected=Off, State=Focus | 120×48 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1074-185) |
| 1074:218 | Selected=Off, State=Disabled | 120×48 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1074-185) |
| 1074:226 | Selected=On, State=Default | 120×48 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1074-185) |
| 1074:229 | Selected=On, State=Default > Selected mark | 20×20 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1074-185) |
| 1074:234 | Selected=On, State=Hover | 120×48 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1074-185) |
| 1074:237 | Selected=On, State=Hover > Selected mark | 20×20 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1074-185) |
| 1074:242 | Selected=On, State=Pressed | 120×48 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1074-185) |
| 1074:245 | Selected=On, State=Pressed > Selected mark | 20×20 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1074-185) |
| 1074:250 | Selected=On, State=Focus | 120×48 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1074-185) || 1074:253 | Selected=On, State=Focus > Selected mark | 20×20 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1074-185) |
| 1074:258 | Selected=On, State=Disabled | 120×48 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1074-185) |
| 1074:261 | Selected=On, State=Disabled > Selected mark | 20×20 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1074-185) |

### Button / 컴포넌트 가이드 · 원본 항목

[원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1077-41) · 1640×1659px · 표시 텍스트 73개

| 원본 ID | 영역·레이어 | 실제 표시 내용 | 실제 글자 규격 |
|---|---|---|---|
| 1077:43 | Header > Button (버튼) | Button (버튼) | Noto Sans KR Bold / 44px / 68px / #FFFFFF |
| 1077:44 | Header > 와이어프레임의 실행·선택 역할을 재사용 가능한 컴포넌트로 정리했습니다. 활성 주요 버튼에는 로열 블루를 사용합니다. | 와이어프레임의 실행·선택 역할을 재사용 가능한 컴포넌트로 정리했습니다. 활성 주요 버튼에는 로열 블루를 사용합니다. | Noto Sans KR Regular / 17px / 26px / #FFFFFF |
| 1077:48 | Guide body > 실행 버튼 > Section label > 실행 버튼 | 실행 버튼 | Noto Sans KR Bold / 24px / 37px / #152238 |
| 1077:49 | Guide body > 실행 버튼 > Section label > 클릭 후 작업을 실행합니다. 한 작업 영역에서 가장 중요한 행동 하나를 Primary로 표시합니다. | 클릭 후 작업을 실행합니다. 한 작업 영역에서 가장 중요한 행동 하나를 Primary로 표시합니다. | Noto Sans KR Regular / 14px / 22px / #475569 |
| 1077:51 | Guide body > 실행 버튼 > Guide content > 주요 실행 · Primary | 주요 실행 · Primary | Noto Sans KR Bold / 20px / 31px / #152238 |
| 1077:54 | Guide body > 실행 버튼 > Guide content > 상태 비교 > Default > 기본 | 기본 | Noto Sans KR Regular / 13px / 20px / #475569 |
| I1077:55;1074:41 | Guide body > 실행 버튼 > Guide content > 상태 비교 > Default > Button / Action > Label | 초안 만들기 | Noto Sans KR Medium / 14px / 20px / #FFFFFF |
| 1077:62 | Guide body > 실행 버튼 > Guide content > 상태 비교 > Hover > 마우스 반응 | 마우스 반응 | Noto Sans KR Regular / 13px / 20px / #475569 |
| I1077:63;1074:54 | Guide body > 실행 버튼 > Guide content > 상태 비교 > Hover > Button / Action > Label | 초안 만들기 | Noto Sans KR Medium / 14px / 20px / #FFFFFF |
| 1077:70 | Guide body > 실행 버튼 > Guide content > 상태 비교 > Pressed > 누름 | 누름 | Noto Sans KR Regular / 13px / 20px / #475569 |
| I1077:71;1074:67 | Guide body > 실행 버튼 > Guide content > 상태 비교 > Pressed > Button / Action > Label | 초안 만들기 | Noto Sans KR Medium / 14px / 20px / #FFFFFF |
| 1077:78 | Guide body > 실행 버튼 > Guide content > 상태 비교 > Focus > 키보드 포커스 | 키보드 포커스 | Noto Sans KR Regular / 13px / 20px / #475569 |
| I1077:79;1074:80 | Guide body > 실행 버튼 > Guide content > 상태 비교 > Focus > Button / Action > Label | 초안 만들기 | Noto Sans KR Medium / 14px / 20px / #FFFFFF |
| 1077:86 | Guide body > 실행 버튼 > Guide content > 상태 비교 > Disabled > 비활성 | 비활성 | Noto Sans KR Regular / 13px / 20px / #475569 |
| I1077:87;1074:93 | Guide body > 실행 버튼 > Guide content > 상태 비교 > Disabled > Button / Action > Label | 초안 만들기 | Noto Sans KR Medium / 14px / 20px / #9AA8BA |
| 1077:94 | Guide body > 실행 버튼 > Guide content > 상태 비교 > Loading > 처리 중 | 처리 중 | Noto Sans KR Regular / 13px / 20px / #475569 |
| I1077:95;1074:106 | Guide body > 실행 버튼 > Guide content > 상태 비교 > Loading > Button / Action > Label | 처리하는 중 | Noto Sans KR Medium / 14px / 20px / #FFFFFF |
| 1077:101 | Guide body > 실행 버튼 > Guide content > 보조 실행 · Secondary | 보조 실행 · Secondary | Noto Sans KR Bold / 20px / 31px / #152238 |
| 1077:104 | Guide body > 실행 버튼 > Guide content > 상태 비교 > Default > 기본 | 기본 | Noto Sans KR Regular / 13px / 20px / #475569 |
| I1077:105;1074:119 | Guide body > 실행 버튼 > Guide content > 상태 비교 > Default > Button / Action > Label | 임시 저장 | Noto Sans KR Medium / 14px / 20px / #152238 |
| 1077:112 | Guide body > 실행 버튼 > Guide content > 상태 비교 > Hover > 마우스 반응 | 마우스 반응 | Noto Sans KR Regular / 13px / 20px / #475569 |
| I1077:113;1074:132 | Guide body > 실행 버튼 > Guide content > 상태 비교 > Hover > Button / Action > Label | 임시 저장 | Noto Sans KR Medium / 14px / 20px / #0056FF |
| 1077:120 | Guide body > 실행 버튼 > Guide content > 상태 비교 > Pressed > 누름 | 누름 | Noto Sans KR Regular / 13px / 20px / #475569 |
| I1077:121;1074:145 | Guide body > 실행 버튼 > Guide content > 상태 비교 > Pressed > Button / Action > Label | 임시 저장 | Noto Sans KR Medium / 14px / 20px / #0056FF |
| 1077:128 | Guide body > 실행 버튼 > Guide content > 상태 비교 > Focus > 키보드 포커스 | 키보드 포커스 | Noto Sans KR Regular / 13px / 20px / #475569 || I1077:129;1074:158 | Guide body > 실행 버튼 > Guide content > 상태 비교 > Focus > Button / Action > Label | 임시 저장 | Noto Sans KR Medium / 14px / 20px / #0056FF |
| 1077:136 | Guide body > 실행 버튼 > Guide content > 상태 비교 > Disabled > 비활성 | 비활성 | Noto Sans KR Regular / 13px / 20px / #475569 |
| I1077:137;1074:171 | Guide body > 실행 버튼 > Guide content > 상태 비교 > Disabled > Button / Action > Label | 임시 저장 | Noto Sans KR Medium / 14px / 20px / #9AA8BA |
| 1077:144 | Guide body > 실행 버튼 > Guide content > 상태 비교 > Loading > 처리 중 | 처리 중 | Noto Sans KR Regular / 13px / 20px / #475569 |
| I1077:145;1074:184 | Guide body > 실행 버튼 > Guide content > 상태 비교 > Loading > Button / Action > Label | 처리하는 중 | Noto Sans KR Medium / 14px / 20px / #152238 |
| 1077:153 | Guide body > 선택 버튼 > Section label > 선택 버튼 | 선택 버튼 | Noto Sans KR Bold / 24px / 37px / #152238 |
| 1077:154 | Guide body > 선택 버튼 > Section label > 현재 상태·코칭 답변·파일 형식처럼 값을 선택합니다. 선택 값과 포커스는 별개로 유지합니다. | 현재 상태·코칭 답변·파일 형식처럼 값을 선택합니다. 선택 값과 포커스는 별개로 유지합니다. | Noto Sans KR Regular / 14px / 22px / #475569 |
| 1077:156 | Guide body > 선택 버튼 > Guide content > 선택 전 · Selected Off | 선택 전 · Selected Off | Noto Sans KR Bold / 20px / 31px / #152238 |
| 1077:159 | Guide body > 선택 버튼 > Guide content > 선택 상태 비교 > Default > 기본 | 기본 | Noto Sans KR Regular / 13px / 20px / #475569 |
| I1077:160;1074:193 | Guide body > 선택 버튼 > Guide content > 선택 상태 비교 > Default > Button / Choice > Label | 새로 시작 | Noto Sans KR Medium / 14px / 20px / #152238 |
| 1077:167 | Guide body > 선택 버튼 > Guide content > 선택 상태 비교 > Hover > 마우스 반응 | 마우스 반응 | Noto Sans KR Regular / 13px / 20px / #475569 |
| I1077:168;1074:201 | Guide body > 선택 버튼 > Guide content > 선택 상태 비교 > Hover > Button / Choice > Label | 새로 시작 | Noto Sans KR Medium / 14px / 20px / #152238 |
| 1077:175 | Guide body > 선택 버튼 > Guide content > 선택 상태 비교 > Pressed > 누름 | 누름 | Noto Sans KR Regular / 13px / 20px / #475569 |
| I1077:176;1074:209 | Guide body > 선택 버튼 > Guide content > 선택 상태 비교 > Pressed > Button / Choice > Label | 새로 시작 | Noto Sans KR Medium / 14px / 20px / #152238 |
| 1077:183 | Guide body > 선택 버튼 > Guide content > 선택 상태 비교 > Focus > 키보드 포커스 | 키보드 포커스 | Noto Sans KR Regular / 13px / 20px / #475569 |
| I1077:184;1074:217 | Guide body > 선택 버튼 > Guide content > 선택 상태 비교 > Focus > Button / Choice > Label | 새로 시작 | Noto Sans KR Medium / 14px / 20px / #152238 |
| 1077:191 | Guide body > 선택 버튼 > Guide content > 선택 상태 비교 > Disabled > 비활성 | 비활성 | Noto Sans KR Regular / 13px / 20px / #475569 |
| I1077:192;1074:225 | Guide body > 선택 버튼 > Guide content > 선택 상태 비교 > Disabled > Button / Choice > Label | 새로 시작 | Noto Sans KR Medium / 14px / 20px / #9AA8BA |
| 1077:198 | Guide body > 선택 버튼 > Guide content > 선택됨 · Selected On | 선택됨 · Selected On | Noto Sans KR Bold / 20px / 31px / #152238 |
| 1077:201 | Guide body > 선택 버튼 > Guide content > 선택 상태 비교 > Default > 기본 | 기본 | Noto Sans KR Regular / 13px / 20px / #475569 |
| I1077:202;1074:233 | Guide body > 선택 버튼 > Guide content > 선택 상태 비교 > Default > Button / Choice > Label | 기존 브랜드 정리 | Noto Sans KR Medium / 14px / 20px / #0056FF |
| 1077:209 | Guide body > 선택 버튼 > Guide content > 선택 상태 비교 > Hover > 마우스 반응 | 마우스 반응 | Noto Sans KR Regular / 13px / 20px / #475569 |
| I1077:210;1074:241 | Guide body > 선택 버튼 > Guide content > 선택 상태 비교 > Hover > Button / Choice > Label | 기존 브랜드 정리 | Noto Sans KR Medium / 14px / 20px / #0056FF |
| 1077:217 | Guide body > 선택 버튼 > Guide content > 선택 상태 비교 > Pressed > 누름 | 누름 | Noto Sans KR Regular / 13px / 20px / #475569 |
| I1077:218;1074:249 | Guide body > 선택 버튼 > Guide content > 선택 상태 비교 > Pressed > Button / Choice > Label | 기존 브랜드 정리 | Noto Sans KR Medium / 14px / 20px / #0056FF |
| 1077:225 | Guide body > 선택 버튼 > Guide content > 선택 상태 비교 > Focus > 키보드 포커스 | 키보드 포커스 | Noto Sans KR Regular / 13px / 20px / #475569 |
| I1077:226;1074:257 | Guide body > 선택 버튼 > Guide content > 선택 상태 비교 > Focus > Button / Choice > Label | 기존 브랜드 정리 | Noto Sans KR Medium / 14px / 20px / #0056FF |
| 1077:233 | Guide body > 선택 버튼 > Guide content > 선택 상태 비교 > Disabled > 비활성 | 비활성 | Noto Sans KR Regular / 13px / 20px / #475569 || I1077:234;1074:265 | Guide body > 선택 버튼 > Guide content > 선택 상태 비교 > Disabled > Button / Choice > Label | 기존 브랜드 정리 | Noto Sans KR Medium / 14px / 20px / #9AA8BA |
| 1077:242 | Guide body > 규격과 조합 > Section label > 규격과 조합 | 규격과 조합 | Noto Sans KR Bold / 24px / 37px / #152238 |
| 1077:243 | Guide body > 규격과 조합 > Section label > 기본 높이는 하나로 통일하고, 라벨과 가용 공간에 따라 너비를 조정합니다. | 기본 높이는 하나로 통일하고, 라벨과 가용 공간에 따라 너비를 조정합니다. | Noto Sans KR Regular / 14px / 22px / #475569 |
| 1077:247 | Guide body > 규격과 조합 > Guide content > 기본 규격 > Geometry > 48px / Radius 12px | 48px / Radius 12px | Noto Sans KR Bold / 24px / 37px / #0056FF |
| 1077:248 | Guide body > 규격과 조합 > Guide content > 기본 규격 > Geometry > 높이 48 · 좌우 Padding 16 아이콘–라벨 Gap 8 · 아이콘 20 글자 Noto Sans KR 14/20 Medium 최소 너비 120 · 기본 Hug | 높이 48 · 좌우 Padding 16 ⏎ 아이콘–라벨 Gap 8 · 아이콘 20 ⏎ 글자 Noto Sans KR 14/20 Medium ⏎ 최소 너비 120 · 기본 Hug | Noto Sans KR Regular / 17px / 26px / #152238 |
| 1077:250 | Guide body > 규격과 조합 > Guide content > 기본 규격 > Color > Royal Blue | Royal Blue | Noto Sans KR Bold / 24px / 37px / #0056FF |
| 1077:251 | Guide body > 규격과 조합 > Guide content > 기본 규격 > Color > 기본 #0056FF · Hover #0048D6 Pressed #0035A4 · 선택 배경 #F2F7FF 보조 버튼은 흰색 바탕 포커스: 흰 간격 2 + 블루 테두리 2 | 기본 #0056FF · Hover #0048D6 ⏎ Pressed #0035A4 · 선택 배경 #F2F7FF ⏎ 보조 버튼은 흰색 바탕 ⏎ 포커스: 흰 간격 2 + 블루 테두리 2 | Noto Sans KR Regular / 17px / 26px / #152238 |
| I1078:376;1074:41 | Guide body > 규격과 조합 > Guide content > 아이콘과 너비 예시 > 아이콘 버튼 예시 > Button / Action > Label | 내보내기 | Noto Sans KR Medium / 14px / 20px / #FFFFFF |
| I1077:260;1074:119 | Guide body > 규격과 조합 > Guide content > 아이콘과 너비 예시 > 아이콘 버튼 예시 > Button / Action > Label | 자료 추가 | Noto Sans KR Medium / 14px / 20px / #152238 |
| I1077:266;1074:233 | Guide body > 규격과 조합 > Guide content > 아이콘과 너비 예시 > 아이콘 버튼 예시 > Button / Choice > Label | PDF 형식 | Noto Sans KR Medium / 14px / 20px / #0056FF |
| 1077:272 | Guide body > 규격과 조합 > Guide content > 아이콘과 너비 예시 > Icon 교체 · Show icon 표시. 교체 후 주요 버튼의 아이콘은 흰색, 보조는 본문색, 선택됨은 블루를 유지합니다. 이 예시는 Fill 너비이며 기본은 Hug입니다. | Icon 교체 · Show icon 표시. 교체 후 주요 버튼의 아이콘은 흰색, 보조는 본문색, 선택됨은 블루를 유지합니다. 이 예시는 Fill 너비이며 기본은 Hug입니다. | Noto Sans KR Regular / 14px / 22px / #475569 |
| 1077:275 | Guide body > 사용과 속성 > Section label > 사용과 속성 | 사용과 속성 | Noto Sans KR Bold / 24px / 37px / #152238 |
| 1077:276 | Guide body > 사용과 속성 > Section label > 화면의 실제 행동에 맞는 버튼을 선택하고 Label을 수정합니다. | 화면의 실제 행동에 맞는 버튼을 선택하고 Label을 수정합니다. | Noto Sans KR Regular / 14px / 22px / #475569 |
| 1077:280 | Guide body > 사용과 속성 > Guide content > 규칙 > 선택 기준 > 역할을 먼저 고르기 | 역할을 먼저 고르기 | Noto Sans KR Bold / 22px / 34px / #152238 |
| 1077:281 | Guide body > 사용과 속성 > Guide content > 규칙 > 선택 기준 > Primary · 만들고 코칭 시작 / 브랜드 기준 저장 Secondary · 임시 저장 / 취소 / 내보내기 Choice · 현재 상태 / 답변 후보 / 파일 형식 | Primary · 만들고 코칭 시작 / 브랜드 기준 저장 ⏎ Secondary · 임시 저장 / 취소 / 내보내기 ⏎ Choice · 현재 상태 / 답변 후보 / 파일 형식 | Noto Sans KR Regular / 17px / 26px / #152238 |
| 1077:282 | Guide body > 사용과 속성 > Guide content > 규칙 > 선택 기준 > 취소를 오류색으로 표시하지 않습니다. 비활성 이유는 버튼 가까이에 읽을 수 있는 문구로 안내합니다. | 취소를 오류색으로 표시하지 않습니다. 비활성 이유는 버튼 가까이에 읽을 수 있는 문구로 안내합니다. | Noto Sans KR Regular / 15px / 23px / #475569 |
| 1077:284 | Guide body > 사용과 속성 > Guide content > 규칙 > 편집 속성 > 필요한 값만 바꾸기 | 필요한 값만 바꾸기 | Noto Sans KR Bold / 22px / 34px / #152238 |
| 1077:285 | Guide body > 사용과 속성 > Guide content > 규칙 > 편집 속성 > Action · Kind / State Choice · Selected / State 공통 · Label / Show icon / Icon 너비 · Hug 또는 Fill / 높이 48 유지 | Action · Kind / State ⏎ Choice · Selected / State ⏎ 공통 · Label / Show icon / Icon ⏎ 너비 · Hug 또는 Fill / 높이 48 유지 | Noto Sans KR Regular / 17px / 26px / #152238 |
| 1077:286 | Guide body > 사용과 속성 > Guide content > 규칙 > 편집 속성 > State=Focus는 이동한 위치, Selected=On은 선택한 값입니다. 처리 중에는 현재 동작을 라벨로 설명합니다. | State=Focus는 이동한 위치, Selected=On은 선택한 값입니다. 처리 중에는 현재 동작을 라벨로 설명합니다. | Noto Sans KR Regular / 15px / 23px / #475569 |
| 1077:287 | Guide body > 사용과 속성 > Guide content > 현재 단계: 상태별 시각 컴포넌트와 토큰 연결 완료. 로딩 아이콘의 회전·실제 비활성 처리·키보드 동작은 구현 시 연결합니다. 기존 와이어프레임은 교체하지 않았습니다. | 현재 단계: 상태별 시각 컴포넌트와 토큰 연결 완료. 로딩 아이콘의 회전·실제 비활성 처리·키보드 동작은 구현 시 연결합니다. 기존 와이어프레임은 교체하지 않았습니다. | Noto Sans KR Regular / 14px / 22px / #475569 |

#### 원본 구성 요소
| 원본 ID | 컴포넌트/인스턴스 | 규격 px | 원본 |
|---|---|---|---|
| 1077:55 | Guide body > 실행 버튼 > Guide content > 상태 비교 > Default > Button / Action | 193.33×48 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1077-41) |
| 1077:63 | Guide body > 실행 버튼 > Guide content > 상태 비교 > Hover > Button / Action | 193.33×48 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1077-41) |
| 1077:71 | Guide body > 실행 버튼 > Guide content > 상태 비교 > Pressed > Button / Action | 193.33×48 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1077-41) |
| 1077:79 | Guide body > 실행 버튼 > Guide content > 상태 비교 > Focus > Button / Action | 193.33×48 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1077-41) |
| 1077:87 | Guide body > 실행 버튼 > Guide content > 상태 비교 > Disabled > Button / Action | 193.33×48 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1077-41) |
| 1077:95 | Guide body > 실행 버튼 > Guide content > 상태 비교 > Loading > Button / Action | 193.33×48 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1077-41) |
| I1077:95;1074:101 | Guide body > 실행 버튼 > Guide content > 상태 비교 > Loading > Button / Action > Loading indicator | 20×20 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1077-41) |
| 1077:105 | Guide body > 실행 버튼 > Guide content > 상태 비교 > Default > Button / Action | 193.33×48 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1077-41) |
| 1077:113 | Guide body > 실행 버튼 > Guide content > 상태 비교 > Hover > Button / Action | 193.33×48 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1077-41) |
| 1077:121 | Guide body > 실행 버튼 > Guide content > 상태 비교 > Pressed > Button / Action | 193.33×48 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1077-41) |
| 1077:129 | Guide body > 실행 버튼 > Guide content > 상태 비교 > Focus > Button / Action | 193.33×48 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1077-41) |
| 1077:137 | Guide body > 실행 버튼 > Guide content > 상태 비교 > Disabled > Button / Action | 193.33×48 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1077-41) |
| 1077:145 | Guide body > 실행 버튼 > Guide content > 상태 비교 > Loading > Button / Action | 193.33×48 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1077-41) |
| I1077:145;1074:179 | Guide body > 실행 버튼 > Guide content > 상태 비교 > Loading > Button / Action > Loading indicator | 20×20 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1077-41) |
| 1077:160 | Guide body > 선택 버튼 > Guide content > 선택 상태 비교 > Default > Button / Choice | 235.2×48 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1077-41) |
| 1077:168 | Guide body > 선택 버튼 > Guide content > 선택 상태 비교 > Hover > Button / Choice | 235.2×48 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1077-41) |
| 1077:176 | Guide body > 선택 버튼 > Guide content > 선택 상태 비교 > Pressed > Button / Choice | 235.2×48 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1077-41) |
| 1077:184 | Guide body > 선택 버튼 > Guide content > 선택 상태 비교 > Focus > Button / Choice | 235.2×48 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1077-41) |
| 1077:192 | Guide body > 선택 버튼 > Guide content > 선택 상태 비교 > Disabled > Button / Choice | 235.2×48 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1077-41) |
| 1077:202 | Guide body > 선택 버튼 > Guide content > 선택 상태 비교 > Default > Button / Choice | 235.2×48 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1077-41) |
| I1077:202;1074:229 | Guide body > 선택 버튼 > Guide content > 선택 상태 비교 > Default > Button / Choice > Selected mark | 20×20 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1077-41) |
| 1077:210 | Guide body > 선택 버튼 > Guide content > 선택 상태 비교 > Hover > Button / Choice | 235.2×48 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1077-41) || I1077:210;1074:237 | Guide body > 선택 버튼 > Guide content > 선택 상태 비교 > Hover > Button / Choice > Selected mark | 20×20 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1077-41) |
| 1077:218 | Guide body > 선택 버튼 > Guide content > 선택 상태 비교 > Pressed > Button / Choice | 235.2×48 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1077-41) |
| I1077:218;1074:245 | Guide body > 선택 버튼 > Guide content > 선택 상태 비교 > Pressed > Button / Choice > Selected mark | 20×20 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1077-41) |
| 1077:226 | Guide body > 선택 버튼 > Guide content > 선택 상태 비교 > Focus > Button / Choice | 235.2×48 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1077-41) |
| I1077:226;1074:253 | Guide body > 선택 버튼 > Guide content > 선택 상태 비교 > Focus > Button / Choice > Selected mark | 20×20 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1077-41) |
| 1077:234 | Guide body > 선택 버튼 > Guide content > 선택 상태 비교 > Disabled > Button / Choice | 235.2×48 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1077-41) |
| I1077:234;1074:261 | Guide body > 선택 버튼 > Guide content > 선택 상태 비교 > Disabled > Button / Choice > Selected mark | 20×20 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1077-41) |
| 1078:376 | Guide body > 규격과 조합 > Guide content > 아이콘과 너비 예시 > 아이콘 버튼 예시 > Button / Action | 380×48 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1077-41) |
| I1078:376;1074:32 | Guide body > 규격과 조합 > Guide content > 아이콘과 너비 예시 > 아이콘 버튼 예시 > Button / Action > Leading icon | 20×20 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1077-41) |
| 1077:260 | Guide body > 규격과 조합 > Guide content > 아이콘과 너비 예시 > 아이콘 버튼 예시 > Button / Action | 382×48 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1077-41) |
| I1077:260;1074:110 | Guide body > 규격과 조합 > Guide content > 아이콘과 너비 예시 > 아이콘 버튼 예시 > Button / Action > Leading icon | 20×20 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1077-41) |
| 1077:266 | Guide body > 규격과 조합 > Guide content > 아이콘과 너비 예시 > 아이콘 버튼 예시 > Button / Choice | 382×48 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1077-41) |
| I1077:266;1074:229 | Guide body > 규격과 조합 > Guide content > 아이콘과 너비 예시 > 아이콘 버튼 예시 > Button / Choice > Selected mark | 20×20 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1077-41) |