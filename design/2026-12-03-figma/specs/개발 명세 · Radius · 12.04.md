# Radius · 최종 개발 명세

[개발 인계 전체 색인](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=3031-10393)

**기준일: 2026.12.04 / 최종 디자인 유지**

[원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1042-30)

## 역할 기준

| 대상 | Radius px |
|---|---|
| Action/Choice 버튼 | 12 |
| 입력/정보 카드 | 16 |
| 작업/보조 패널·모달 | 24 |
| 모드 세그먼트 트랙 | 28 |
| 모드 선택 바 | 24 |

Radius는 반지름이며 높이·Padding과 독립입니다. 모드 세그먼트는 전용 캡슐형 규격이므로 일반 버튼12px을 덮어쓰지 않습니다.

## 최종값 보존

23.568·15.712·11.784 같은 기존 소수점이나 로그인/재고의 예외가 남아 있습니다. 해당 화면의 실측을 우선하며 새 구성의 기본값과 구분합니다. C03 작업 패널24px, M01 모달24px은 직접 확인한 최종값입니다.

## 구현/검수

같은 컴포넌트의 Default·Hover·Pressed·Disabled에서Radius가 바뀌지 않아야 합니다. 이미지·배경·테두리의Radius를 맞추고 필요한 컨테이너에만 overflow를 적용합니다. 포커스를 클리핑하지 않습니다. 원형 프로필은 별도 자산 형태를 유지합니다.

## 기준 우선순위

최종 HF의 가시 레이어·연결 컴포넌트 실제값 → 이 문서의 실측 보완 → 공통 가이드 순서입니다. 이전 시안·숨김 레이어를 최종 UI에 추가하지 않습니다.

## 원본 콘텐츠 대조 · 12.04

이 절은 **이 페이지에 실제 들어 있는 가이드 설명·규칙·예시·주의사항·표 값·컴포넌트 내용**을 원본과 대조하기 위한 자료입니다. 요약에서 생략됐던 원문을 포함했고 표/버튼 인스턴스 내부까지 확인했습니다. ⏎는 원본 줄바꿈입니다.

여러 시점의 원본이 공존하므로 각 원본 제목과 본문에 적힌 ‘비교안/기존/제안/미적용/후속’ 상태도 그대로 기록합니다. 기록이 있다는 이유로 과거안을 최종 화면에 덮어쓰지 않습니다. 최종 화면과 다른 항목은 위의 차이 설명을 따릅니다. 표의 규격은 해당 **가이드 문서 자체**의 글자 규격이며 실제 제품 UI에 일괄 적용하라는 뜻이 아닙니다.

### AX / Docs / Radius specimen · 원본 항목

[원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1042-28) · 280×132px · 표시 텍스트 1개

| 원본 ID | 영역·레이어 | 실제 표시 내용 | 실제 글자 규격 |
|---|---|---|---|
| 1042:29 | 12px | 12px | Noto Sans KR Bold / 28px / 42px / #0056FF |

#### 원본 구성 요소

| 원본 ID | 컴포넌트/인스턴스 | 규격 px | 원본 |
|---|---|---|---|
| 1042:28 | AX / Docs / Radius specimen | 280×132 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1042-28) |

### Radius · 원본 항목

[원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1042-30) · 1640×1853px · 표시 텍스트 40개

| 원본 ID | 영역·레이어 | 실제 표시 내용 | 실제 글자 규격 |
|---|---|---|---|
| 1042:32 | Header > Radius (둥근 모서리) | Radius (둥근 모서리) | Noto Sans KR Bold / 44px / 70px / #FFFFFF |
| 1042:33 | Header > 버튼·입력창·카드·패널의 역할에 맞춰 모서리를 통일합니다. 현재 화면에서 확인한 값을 기준으로 기본값과 이전 사용값을 구분합니다. | 버튼·입력창·카드·패널의 역할에 맞춰 모서리를 통일합니다. 현재 화면에서 확인한 값을 기준으로 기본값과 이전 사용값을 구분합니다. | Noto Sans KR Regular / 17px / 27px / #FFFFFF |
| 1042:37 | Guide body > Radius scale > Section label > Radius scale | Radius scale | Noto Sans KR Bold / 24px / 38px / #152238 |
| 1042:38 | Guide body > Radius scale > Section label > 확인한 주요 화면을 바탕으로 12·16·24px을 새 작업의 기본값으로 정리합니다. | 확인한 주요 화면을 바탕으로 12·16·24px을 새 작업의 기본값으로 정리합니다. | Noto Sans KR Regular / 14px / 22px / #475569 |
| I1042:42;1042:29 | Guide body > Radius scale > Guide content > Radius scale > 12px > AX / Docs / Radius specimen > 12px | 12px | Noto Sans KR Bold / 28px / 42px / #0056FF |
| 1042:44 | Guide body > Radius scale > Guide content > Radius scale > 12px > 버튼·선택 컨트롤 | 버튼·선택 컨트롤 | Noto Sans KR Bold / 20px / 30px / #152238 |
| I1042:46;1042:29 | Guide body > Radius scale > Guide content > Radius scale > 16px > AX / Docs / Radius specimen > 12px | 16px | Noto Sans KR Bold / 28px / 42px / #0056FF |
| 1042:48 | Guide body > Radius scale > Guide content > Radius scale > 16px > 입력창·정보 카드 | 입력창·정보 카드 | Noto Sans KR Bold / 20px / 30px / #152238 |
| I1042:50;1042:29 | Guide body > Radius scale > Guide content > Radius scale > 24px > AX / Docs / Radius specimen > 12px | 24px | Noto Sans KR Bold / 28px / 42px / #0056FF |
| 1042:52 | Guide body > Radius scale > Guide content > Radius scale > 24px > 작업·보조 패널·모달 | 작업·보조 패널·모달 | Noto Sans KR Bold / 20px / 30px / #152238 |
| 1042:53 | Guide body > Radius scale > Guide content > 반지름 값입니다. 버튼 높이·입력창 높이·Padding과는 별도로 지정합니다. | 반지름 값입니다. 버튼 높이·입력창 높이·Padding과는 별도로 지정합니다. | Noto Sans KR Regular / 16px / 24px / #475569 |
| 1042:56 | Guide body > 역할별 적용 > Section label > 역할별 적용 | 역할별 적용 | Noto Sans KR Bold / 24px / 38px / #152238 |
| 1042:57 | Guide body > 역할별 적용 > Section label > 같은 기능과 같은 표면 역할에 같은 모서리 값을 사용합니다. | 같은 기능과 같은 표면 역할에 같은 모서리 값을 사용합니다. | Noto Sans KR Regular / 14px / 22px / #475569 |
| 1042:61 | Guide body > 역할별 적용 > Guide content > Controls > Button > 버튼 · radius/button = 12 | 버튼 · radius/button = 12 | Noto Sans KR Bold / 22px / 33px / #152238 || 1042:63 | Guide body > 역할별 적용 > Guide content > Controls > Button > Button · 12 > 버튼 | 버튼 | Noto Sans KR Bold / 14px / 21px / #FFFFFF |
| 1042:64 | Guide body > 역할별 적용 > Guide content > Controls > Button > 기본·보조·확인·선택 버튼 공통 | 기본·보조·확인·선택 버튼 공통 | Noto Sans KR Regular / 18px / 27px / #475569 |
| 1042:66 | Guide body > 역할별 적용 > Guide content > Controls > Input > 입력창 · radius/input = 16 | 입력창 · radius/input = 16 | Noto Sans KR Bold / 22px / 33px / #152238 |
| 1042:68 | Guide body > 역할별 적용 > Guide content > Controls > Input > Input · 16 > 내용을 입력해 주세요 | 내용을 입력해 주세요 | Noto Sans KR Regular / 16px / 24px / #475569 |
| 1042:69 | Guide body > 역할별 적용 > Guide content > Controls > Input > 한 줄·여러 줄·선택 입력 영역 | 한 줄·여러 줄·선택 입력 영역 | Noto Sans KR Regular / 18px / 27px / #475569 |
| 1042:72 | Guide body > 역할별 적용 > Guide content > Surfaces > Card > 정보 카드 · radius/card = 16 | 정보 카드 · radius/card = 16 | Noto Sans KR Bold / 22px / 33px / #152238 |
| 1042:74 | Guide body > 역할별 적용 > Guide content > Surfaces > Card > Card · 16 > 확인한 정보 | 확인한 정보 | Noto Sans KR Bold / 20px / 30px / #152238 |
| 1042:75 | Guide body > 역할별 적용 > Guide content > Surfaces > Card > Card · 16 > 같은 역할에는 같은 모서리를 사용합니다. | 같은 역할에는 같은 모서리를 사용합니다. | Noto Sans KR Regular / 18px / 27px / #475569 |
| 1042:77 | Guide body > 역할별 적용 > Guide content > Surfaces > Panel > 패널·모달 · radius/panel = 24 | 패널·모달 · radius/panel = 24 | Noto Sans KR Bold / 22px / 33px / #152238 |
| 1042:79 | Guide body > 역할별 적용 > Guide content > Surfaces > Panel > Panel · 24 > 작업 패널 · 24px | 작업 패널 · 24px | Noto Sans KR Bold / 20px / 30px / #152238 |
| 1042:81 | Guide body > 역할별 적용 > Guide content > Surfaces > Panel > Panel · 24 > Nested card · 16 > 내부 정보 카드 · 16px | 내부 정보 카드 · 16px | Noto Sans KR Regular / 18px / 27px / #475569 |
| 1042:82 | Guide body > 역할별 적용 > Guide content > radius/modal도 24px로 연결합니다. 그림자는 모서리 크기와 별개이며 Effect 가이드의 표면 역할을 따릅니다. | radius/modal도 24px로 연결합니다. 그림자는 모서리 크기와 별개이며 Effect 가이드의 표면 역할을 따릅니다. | Noto Sans KR Regular / 16px / 24px / #475569 |
| 1042:85 | Guide body > 현재 사용값 > Section label > 현재 사용값 | 현재 사용값 | Noto Sans KR Bold / 24px / 38px / #152238 |
| 1042:86 | Guide body > 현재 사용값 > Section label > 소수점 값은 축소된 와이어프레임에서 확인되었습니다. 정수값을 새 작업의 기준으로 삼고 기존 화면은 유지합니다. | 소수점 값은 축소된 와이어프레임에서 확인되었습니다. 정수값을 새 작업의 기준으로 삼고 기존 화면은 유지합니다. | Noto Sans KR Regular / 14px / 22px / #475569 |
| 1042:89 | Guide body > 현재 사용값 > Guide content > Observed > 확인한 대표 화면 | 확인한 대표 화면 | Noto Sans KR Bold / 22px / 33px / #152238 |
| 1042:90 | Guide body > 현재 사용값 > Guide content > Observed > 버튼 11.784px → 12px 기준 / 최근 IR 버튼은 12px 입력창·정보 카드 15.712px → 16px 기준 작업·보조 패널·모달 23.568px → 24px 기준 | 버튼   11.784px → 12px 기준 / 최근 IR 버튼은 12px ⏎ 입력창·정보 카드   15.712px → 16px 기준 ⏎ 작업·보조 패널·모달   23.568px → 24px 기준 | Noto Sans KR Regular / 20px / 30px / #152238 |
| 1042:91 | Guide body > 현재 사용값 > Guide content > Observed > 확인: P03 이름 입력·작업 카드 / G02 정보 카드 / R02 복귀 버튼 / A01 보조 패널 / M01 모달 | 확인: P03 이름 입력·작업 카드 / G02 정보 카드 / R02 복귀 버튼 / A01 보조 패널 / M01 모달 | Noto Sans KR Regular / 16px / 24px / #475569 |
| 1042:93 | Guide body > 현재 사용값 > Guide content > Legacy > 이전 값은 구분해서 정리 | 이전 값은 구분해서 정리 | Noto Sans KR Bold / 22px / 33px / #152238 |
| 1042:94 | Guide body > 현재 사용값 > Guide content > Legacy > 공통 WF 버튼 원본에는 4px, 일부 로그인 입력에는 약 8px, 재고 등록 카드에는 10px이 남아 있습니다. 기본값에 섞어 추가하지 않고 해당 화면을 갱신할 때 역할 기준으로 정리합니다. | 공통 WF 버튼 원본에는 4px, 일부 로그인 입력에는 약 8px, 재고 등록 카드에는 10px이 남아 있습니다. ⏎ 기본값에 섞어 추가하지 않고 해당 화면을 갱신할 때 역할 기준으로 정리합니다. | Noto Sans KR Regular / 20px / 30px / #152238 |
| 1042:97 | Guide body > 사용과 검증 > Section label > 사용과 검증 | 사용과 검증 | Noto Sans KR Bold / 24px / 38px / #152238 |
| 1042:98 | Guide body > 사용과 검증 > Section label > 모서리는 색상·간격·그림자와 함께 일관된 표면 위계를 만듭니다. | 모서리는 색상·간격·그림자와 함께 일관된 표면 위계를 만듭니다. | Noto Sans KR Regular / 14px / 22px / #475569 |
| 1042:102 | Guide body > 사용과 검증 > Guide content > Rules > Do > 사용 원칙 | 사용 원칙 | Noto Sans KR Bold / 22px / 33px / #152238 || 1042:103 | Guide body > 사용과 검증 > Guide content > Rules > Do > 같은 역할의 모든 상태에서 Radius를 유지합니다. 내부 정보 카드는 16, 바깥 작업 패널은 24를 사용합니다. 이미지가 넘치면 필요한 컨테이너에만 Clip을 설정합니다. | 같은 역할의 모든 상태에서 Radius를 유지합니다. ⏎ 내부 정보 카드는 16, 바깥 작업 패널은 24를 사용합니다. ⏎ 이미지가 넘치면 필요한 컨테이너에만 Clip을 설정합니다. | Noto Sans KR Regular / 18px / 27px / #152238 |
| 1042:105 | Guide body > 사용과 검증 > Guide content > Rules > Check > 확인할 항목 | 확인할 항목 | Noto Sans KR Bold / 22px / 33px / #152238 |
| 1042:106 | Guide body > 사용과 검증 > Guide content > Rules > Check > 포커스 테두리와 내용이 잘리지 않는지 확인합니다. 컨테이너·배경·이미지의 모서리 일치를 확인합니다. 원형 프로필·배지는 별도 컴포넌트에서 정의합니다. | 포커스 테두리와 내용이 잘리지 않는지 확인합니다. ⏎ 컨테이너·배경·이미지의 모서리 일치를 확인합니다. ⏎ 원형 프로필·배지는 별도 컴포넌트에서 정의합니다. | Noto Sans KR Regular / 18px / 27px / #152238 |
| 1042:107 | Guide body > 사용과 검증 > Guide content > 적용 상태: Radius 변수·가이드 추가 / 기존 화면의 값은 일괄 변경하지 않음 · 실제 화면 적용 후 최종 확인합니다. | 적용 상태: Radius 변수·가이드 추가 / 기존 화면의 값은 일괄 변경하지 않음 · 실제 화면 적용 후 최종 확인합니다. | Noto Sans KR Regular / 16px / 24px / #475569 |

#### 원본 구성 요소

| 원본 ID | 컴포넌트/인스턴스 | 규격 px | 원본 |
|---|---|---|---|
| 1042:42 | Guide body > Radius scale > Guide content > Radius scale > 12px > AX / Docs / Radius specimen | 349.33×132 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1042-30) |
| 1042:46 | Guide body > Radius scale > Guide content > Radius scale > 16px > AX / Docs / Radius specimen | 349.33×132 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1042-30) |
| 1042:50 | Guide body > Radius scale > Guide content > Radius scale > 24px > AX / Docs / Radius specimen | 349.33×132 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1042-30) |