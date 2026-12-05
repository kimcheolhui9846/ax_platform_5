12.05 반영 · 데스크톱 1512px 개발 결정 사항2-1. 모드 전환 높이
C02 데스크톱 모드 선택 트랙은 424×48px이다. 변수에 있는 높이 56px과 충돌하면 이 화면에는 48px을 적용한다.# Mode Switch · 최종 개발 명세

[개발 인계 전체 색인](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=3031-10393)

**기준일: 2026.12.04 / 최종 디자인 유지**

[원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1081-35) · [원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1082-55)

## 역할·데이터

빠름·스탠다드·정밀 중 하나를 선택하는 라디오 그룹입니다.

| 항목 | 명세 |
|---|---|
| 값 | fast / standard / precise |
| 기본값 | standard |
| Variant | Mode=Fast/Standard/Precise, State=Default/Focus/Disabled |
| 기본 크기 | 424×48px |
| 트랙 Padding | 사방 4px |
| 항목 | 높이 40px, 내부 폭을 3등분 |
| 기본 424일 때 항목폭 | (424−8)/3=138.67px |
| Radius | 트랙 28px, 선택 바 24px |
| 글자 | Noto Sans KR Medium 14/20 |
| 선택 바 전환 | Smart Animate / Ease Out / 200ms |

## 동작

클릭 → coachingMode 갱신 → 흰 선택 바 이동. 선택만으로 코칭을 시작하지 않습니다. Fill 너비여도 내부 Padding 4px·동일 3분할·48px 높이를 유지합니다. Focus와 선택은 독립이며 Disabled는 실제 변경도 막습니다.

## 키보드 구현안

radiogroup과 radio의 접근 가능한 이름 및 선택 상태를 연결합니다. Tab으로 그룹 진입, 방향키로 선택 이동하는 일관된 패턴을 적용합니다. 모션 축소 설정에서는 이동 효과를 줄입니다. 이 동작은 개발 구현 규칙이며 현재 Figma의 키보드 실행 검증을 의미하지 않습니다.

## 최종 HF 연결

C02의 fast/standard/precise 상태와 같은 세션값을 사용합니다. HF의 ‘스탠다드 · 2문항 시연’으로 모든 모드의 질문 수를 확정하지 않습니다. 모드별 질문 수·상한·깊이는 서비스 로직 합의가 필요합니다.

## 원본 콘텐츠 대조 · 12.04

이 절은 **이 페이지에 실제 들어 있는 가이드 설명·규칙·예시·주의사항·표 값·컴포넌트 내용**을 원본과 대조하기 위한 자료입니다. 요약에서 생략됐던 원문을 포함했고 표/버튼 인스턴스 내부까지 확인했습니다. ⏎는 원본 줄바꿈입니다.

여러 시점의 원본이 공존하므로 각 원본 제목과 본문에 적힌 ‘비교안/기존/제안/미적용/후속’ 상태도 그대로 기록합니다. 기록이 있다는 이유로 과거안을 최종 화면에 덮어쓰지 않습니다. 최종 화면과 다른 항목은 위의 차이 설명을 따릅니다. 표의 규격은 해당 **가이드 문서 자체**의 글자 규격이며 실제 제품 UI에 일괄 적용하라는 뜻이 아닙니다.

### Mode / Option · 원본 항목

[원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1081-33) · 138.67×40px · 표시 텍스트 1개

| 원본 ID | 영역·레이어 | 실제 표시 내용 | 실제 글자 규격 |
|---|---|---|---|
| 1081:34 | Label | 스탠다드 | Noto Sans KR Medium / 14px / 20px / #152238 |

#### 원본 구성 요소

| 원본 ID | 컴포넌트/인스턴스 | 규격 px | 원본 |
|---|---|---|---|
| 1081:33 | Mode / Option | 138.67×40 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1081-33) |

### Mode / Segmented control · 원본 항목

[원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1081-35) · 1440×360px · 표시 텍스트 27개

| 원본 ID | 영역·레이어 | 실제 표시 내용 | 실제 글자 규격 |
|---|---|---|---|
| I1081:40;1081:34 | Mode=Standard, State=Default > Mode Fast > Label | 빠름 | Noto Sans KR Medium / 14px / 20px / #475569 |
| I1081:42;1081:34 | Mode=Standard, State=Default > Mode Standard > Label | 스탠다드 | Noto Sans KR Medium / 14px / 20px / #152238 |
| I1081:44;1081:34 | Mode=Standard, State=Default > Mode Precise > Label | 정밀 | Noto Sans KR Medium / 14px / 20px / #475569 |
| I1081:50;1081:34 | Mode=Fast, State=Default > Mode Fast > Label | 빠름 | Noto Sans KR Medium / 14px / 20px / #152238 |
| I1081:52;1081:34 | Mode=Fast, State=Default > Mode Standard > Label | 스탠다드 | Noto Sans KR Medium / 14px / 20px / #475569 |
| I1081:54;1081:34 | Mode=Fast, State=Default > Mode Precise > Label | 정밀 | Noto Sans KR Medium / 14px / 20px / #475569 |
| I1081:60;1081:34 | Mode=Precise, State=Default > Mode Fast > Label | 빠름 | Noto Sans KR Medium / 14px / 20px / #475569 |
| I1081:62;1081:34 | Mode=Precise, State=Default > Mode Standard > Label | 스탠다드 | Noto Sans KR Medium / 14px / 20px / #475569 |
| I1081:64;1081:34 | Mode=Precise, State=Default > Mode Precise > Label | 정밀 | Noto Sans KR Medium / 14px / 20px / #152238 |
| I1081:70;1081:34 | Mode=Standard, State=Focus > Mode Fast > Label | 빠름 | Noto Sans KR Medium / 14px / 20px / #475569 |
| I1081:72;1081:34 | Mode=Standard, State=Focus > Mode Standard > Label | 스탠다드 | Noto Sans KR Medium / 14px / 20px / #152238 |
| I1081:74;1081:34 | Mode=Standard, State=Focus > Mode Precise > Label | 정밀 | Noto Sans KR Medium / 14px / 20px / #475569 |
| I1081:80;1081:34 | Mode=Fast, State=Focus > Mode Fast > Label | 빠름 | Noto Sans KR Medium / 14px / 20px / #152238 |
| I1081:82;1081:34 | Mode=Fast, State=Focus > Mode Standard > Label | 스탠다드 | Noto Sans KR Medium / 14px / 20px / #475569 |
| I1081:84;1081:34 | Mode=Fast, State=Focus > Mode Precise > Label | 정밀 | Noto Sans KR Medium / 14px / 20px / #475569 |
| I1081:90;1081:34 | Mode=Precise, State=Focus > Mode Fast > Label | 빠름 | Noto Sans KR Medium / 14px / 20px / #475569 || I1081:92;1081:34 | Mode=Precise, State=Focus > Mode Standard > Label | 스탠다드 | Noto Sans KR Medium / 14px / 20px / #475569 |
| I1081:94;1081:34 | Mode=Precise, State=Focus > Mode Precise > Label | 정밀 | Noto Sans KR Medium / 14px / 20px / #152238 |
| I1081:100;1081:34 | Mode=Standard, State=Disabled > Mode Fast > Label | 빠름 | Noto Sans KR Medium / 14px / 20px / #9AA8BA |
| I1081:102;1081:34 | Mode=Standard, State=Disabled > Mode Standard > Label | 스탠다드 | Noto Sans KR Medium / 14px / 20px / #9AA8BA |
| I1081:104;1081:34 | Mode=Standard, State=Disabled > Mode Precise > Label | 정밀 | Noto Sans KR Medium / 14px / 20px / #9AA8BA |
| I1081:110;1081:34 | Mode=Fast, State=Disabled > Mode Fast > Label | 빠름 | Noto Sans KR Medium / 14px / 20px / #9AA8BA |
| I1081:112;1081:34 | Mode=Fast, State=Disabled > Mode Standard > Label | 스탠다드 | Noto Sans KR Medium / 14px / 20px / #9AA8BA |
| I1081:114;1081:34 | Mode=Fast, State=Disabled > Mode Precise > Label | 정밀 | Noto Sans KR Medium / 14px / 20px / #9AA8BA |
| I1081:120;1081:34 | Mode=Precise, State=Disabled > Mode Fast > Label | 빠름 | Noto Sans KR Medium / 14px / 20px / #9AA8BA |
| I1081:122;1081:34 | Mode=Precise, State=Disabled > Mode Standard > Label | 스탠다드 | Noto Sans KR Medium / 14px / 20px / #9AA8BA |
| I1081:124;1081:34 | Mode=Precise, State=Disabled > Mode Precise > Label | 정밀 | Noto Sans KR Medium / 14px / 20px / #9AA8BA |

#### 원본 구성 요소

| 원본 ID | 컴포넌트/인스턴스 | 규격 px | 원본 |
|---|---|---|---|
| 1081:35 | Mode / Segmented control | 1440×360 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1081-35) |
| 1081:36 | Mode=Standard, State=Default | 424×48 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1081-35) |
| 1081:40 | Mode=Standard, State=Default > Mode Fast | 138.67×40 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1081-35) |
| 1081:42 | Mode=Standard, State=Default > Mode Standard | 138.67×40 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1081-35) |
| 1081:44 | Mode=Standard, State=Default > Mode Precise | 138.67×40 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1081-35) |
| 1081:46 | Mode=Fast, State=Default | 424×48 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1081-35) |
| 1081:50 | Mode=Fast, State=Default > Mode Fast | 138.67×40 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1081-35) |
| 1081:52 | Mode=Fast, State=Default > Mode Standard | 138.67×40 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1081-35) |
| 1081:54 | Mode=Fast, State=Default > Mode Precise | 138.67×40 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1081-35) |
| 1081:56 | Mode=Precise, State=Default | 424×48 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1081-35) |
| 1081:60 | Mode=Precise, State=Default > Mode Fast | 138.67×40 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1081-35) |
| 1081:62 | Mode=Precise, State=Default > Mode Standard | 138.67×40 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1081-35) |
| 1081:64 | Mode=Precise, State=Default > Mode Precise | 138.67×40 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1081-35) |
| 1081:66 | Mode=Standard, State=Focus | 424×48 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1081-35) |
| 1081:70 | Mode=Standard, State=Focus > Mode Fast | 138.67×40 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1081-35) |
| 1081:72 | Mode=Standard, State=Focus > Mode Standard | 138.67×40 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1081-35) |
| 1081:74 | Mode=Standard, State=Focus > Mode Precise | 138.67×40 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1081-35) |
| 1081:76 | Mode=Fast, State=Focus | 424×48 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1081-35) |
| 1081:80 | Mode=Fast, State=Focus > Mode Fast | 138.67×40 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1081-35) || 1081:82 | Mode=Fast, State=Focus > Mode Standard | 138.67×40 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1081-35) |
| 1081:84 | Mode=Fast, State=Focus > Mode Precise | 138.67×40 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1081-35) |
| 1081:86 | Mode=Precise, State=Focus | 424×48 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1081-35) |
| 1081:90 | Mode=Precise, State=Focus > Mode Fast | 138.67×40 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1081-35) |
| 1081:92 | Mode=Precise, State=Focus > Mode Standard | 138.67×40 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1081-35) |
| 1081:94 | Mode=Precise, State=Focus > Mode Precise | 138.67×40 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1081-35) |
| 1081:96 | Mode=Standard, State=Disabled | 424×48 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1081-35) |
| 1081:100 | Mode=Standard, State=Disabled > Mode Fast | 138.67×40 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1081-35) |
| 1081:102 | Mode=Standard, State=Disabled > Mode Standard | 138.67×40 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1081-35) |
| 1081:104 | Mode=Standard, State=Disabled > Mode Precise | 138.67×40 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1081-35) |
| 1081:106 | Mode=Fast, State=Disabled | 424×48 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1081-35) |
| 1081:110 | Mode=Fast, State=Disabled > Mode Fast | 138.67×40 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1081-35) |
| 1081:112 | Mode=Fast, State=Disabled > Mode Standard | 138.67×40 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1081-35) |
| 1081:114 | Mode=Fast, State=Disabled > Mode Precise | 138.67×40 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1081-35) |
| 1081:116 | Mode=Precise, State=Disabled | 424×48 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1081-35) |
| 1081:120 | Mode=Precise, State=Disabled > Mode Fast | 138.67×40 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1081-35) |
| 1081:122 | Mode=Precise, State=Disabled > Mode Standard | 138.67×40 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1081-35) |
| 1081:124 | Mode=Precise, State=Disabled > Mode Precise | 138.67×40 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1081-35) |

### Mode / Segmented control · 원본 항목

[원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1100-2967) · 424×48px · 표시 텍스트 3개

| 원본 ID | 영역·레이어 | 실제 표시 내용 | 실제 글자 규격 |
|---|---|---|---|
| I1100:2967;1081:40;1081:34 | Mode Fast > Label | 빠름 | Noto Sans KR Medium / 14px / 20px / #475569 |
| I1100:2967;1081:42;1081:34 | Mode Standard > Label | 스탠다드 | Noto Sans KR Medium / 14px / 20px / #152238 |
| I1100:2967;1081:44;1081:34 | Mode Precise > Label | 정밀 | Noto Sans KR Medium / 14px / 20px / #475569 |

#### 원본 구성 요소

| 원본 ID | 컴포넌트/인스턴스 | 규격 px | 원본 |
|---|---|---|---|
| 1100:2967 | Mode / Segmented control | 424×48 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1100-2967) |
| I1100:2967;1081:40 | Mode Fast | 138.67×40 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1100-2967) |
| I1100:2967;1081:42 | Mode Standard | 138.67×40 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1100-2967) |
| I1100:2967;1081:44 | Mode Precise | 138.67×40 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1100-2967) |

### Mode / 세그먼트 컨트롤 가이드 · 원본 항목

[원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1082-55) · 1640×1448px · 표시 텍스트 38개

| 원본 ID | 영역·레이어 | 실제 표시 내용 | 실제 글자 규격 |
|---|---|---|---|
| 1082:57 | Header > Mode switch (모드 전환) | Mode switch (모드 전환) | Noto Sans KR Bold / 44px / 68px / #FFFFFF |
| 1082:58 | Header > 빠름 · 스탠다드 · 정밀 중 하나를 고릅니다. 선택 바가 이동하는 상호작용 컴포넌트입니다. | 빠름 · 스탠다드 · 정밀 중 하나를 고릅니다. 선택 바가 이동하는 상호작용 컴포넌트입니다. | Noto Sans KR Regular / 17px / 26px / #FFFFFF || 1082:60 | Guide body > 선택 바 슬라이드 · 클릭해 보기 | 선택 바 슬라이드 · 클릭해 보기 | Noto Sans KR Bold / 24px / 37px / #152238 |
| I1082:61;1081:40;1081:34 | Guide body > 클릭하여 모드 전환 > Mode Fast > Label | 빠름 | Noto Sans KR Medium / 14px / 20px / #475569 |
| I1082:61;1081:42;1081:34 | Guide body > 클릭하여 모드 전환 > Mode Standard > Label | 스탠다드 | Noto Sans KR Medium / 14px / 20px / #152238 |
| I1082:61;1081:44;1081:34 | Guide body > 클릭하여 모드 전환 > Mode Precise > Label | 정밀 | Noto Sans KR Medium / 14px / 20px / #475569 |
| 1082:71 | Guide body > 프로토타입 실행 후 모드 이름을 누르면 흰 선택 바가 200ms 동안 이동합니다. 기본값은 스탠다드입니다. | 프로토타입 실행 후 모드 이름을 누르면 흰 선택 바가 200ms 동안 이동합니다. 기본값은 스탠다드입니다. | Noto Sans KR Regular / 17px / 26px / #475569 |
| 1082:74 | Guide body > 모드별 상태 > Fast > 빠름 | 빠름 | Noto Sans KR Bold / 20px / 31px / #152238 |
| I1082:75;1081:50;1081:34 | Guide body > 모드별 상태 > Fast > Mode / Segmented control > Mode Fast > Label | 빠름 | Noto Sans KR Medium / 14px / 20px / #152238 |
| I1082:75;1081:52;1081:34 | Guide body > 모드별 상태 > Fast > Mode / Segmented control > Mode Standard > Label | 스탠다드 | Noto Sans KR Medium / 14px / 20px / #475569 |
| I1082:75;1081:54;1081:34 | Guide body > 모드별 상태 > Fast > Mode / Segmented control > Mode Precise > Label | 정밀 | Noto Sans KR Medium / 14px / 20px / #475569 |
| 1082:86 | Guide body > 모드별 상태 > Standard > 스탠다드 | 스탠다드 | Noto Sans KR Bold / 20px / 31px / #152238 |
| I1082:87;1081:40;1081:34 | Guide body > 모드별 상태 > Standard > Mode / Segmented control > Mode Fast > Label | 빠름 | Noto Sans KR Medium / 14px / 20px / #475569 |
| I1082:87;1081:42;1081:34 | Guide body > 모드별 상태 > Standard > Mode / Segmented control > Mode Standard > Label | 스탠다드 | Noto Sans KR Medium / 14px / 20px / #152238 |
| I1082:87;1081:44;1081:34 | Guide body > 모드별 상태 > Standard > Mode / Segmented control > Mode Precise > Label | 정밀 | Noto Sans KR Medium / 14px / 20px / #475569 |
| 1082:98 | Guide body > 모드별 상태 > Precise > 정밀 | 정밀 | Noto Sans KR Bold / 20px / 31px / #152238 |
| I1082:99;1081:60;1081:34 | Guide body > 모드별 상태 > Precise > Mode / Segmented control > Mode Fast > Label | 빠름 | Noto Sans KR Medium / 14px / 20px / #475569 |
| I1082:99;1081:62;1081:34 | Guide body > 모드별 상태 > Precise > Mode / Segmented control > Mode Standard > Label | 스탠다드 | Noto Sans KR Medium / 14px / 20px / #475569 |
| I1082:99;1081:64;1081:34 | Guide body > 모드별 상태 > Precise > Mode / Segmented control > Mode Precise > Label | 정밀 | Noto Sans KR Medium / 14px / 20px / #152238 |
| 1082:111 | Guide body > 규격 > 크기와 간격 > 424 × 48px | 424 × 48px | Noto Sans KR Bold / 28px / 43px / #0056FF |
| 1082:112 | Guide body > 규격 > 크기와 간격 > 기본 폭 424 · 트랙 높이 48 모드별 클릭 영역 높이 40 트랙 내부 Padding 4 · 세 항목 균등 분할 Noto Sans KR 14/20 Medium | 기본 폭 424 · 트랙 높이 48 ⏎ 모드별 클릭 영역 높이 40 ⏎ 트랙 내부 Padding 4 · 세 항목 균등 분할 ⏎ Noto Sans KR 14/20 Medium | Noto Sans KR Regular / 17px / 26px / #152238 |
| 1082:114 | Guide body > 규격 > 모서리와 전환 > 캡슐형 모드 선택 | 캡슐형 모드 선택 | Noto Sans KR Bold / 24px / 37px / #152238 |
| 1082:115 | Guide body > 규격 > 모서리와 전환 > 트랙 Radius 28 · 선택 바 Radius 24 참고 이미지에 맞춘 세그먼트 전용 모서리 일반 실행 버튼은 기존 Radius12 유지 Smart Animate · Ease Out · 200ms | 트랙 Radius 28 · 선택 바 Radius 24 ⏎ 참고 이미지에 맞춘 세그먼트 전용 모서리 ⏎ 일반 실행 버튼은 기존 Radius12 유지 ⏎ Smart Animate · Ease Out · 200ms | Noto Sans KR Regular / 17px / 26px / #152238 |
| 1082:117 | Guide body > 너비 조정 > 기본 424px · 가용 폭에 맞춰 Fill 가능 | 기본 424px · 가용 폭에 맞춰 Fill 가능 | Noto Sans KR Bold / 22px / 34px / #152238 |
| I1082:118;1081:60;1081:34 | Guide body > 너비 조정 > 가용 폭 대응 예시 > Mode Fast > Label | 빠름 | Noto Sans KR Medium / 14px / 20px / #475569 |
| I1082:118;1081:62;1081:34 | Guide body > 너비 조정 > 가용 폭 대응 예시 > Mode Standard > Label | 스탠다드 | Noto Sans KR Medium / 14px / 20px / #475569 |
| I1082:118;1081:64;1081:34 | Guide body > 너비 조정 > 가용 폭 대응 예시 > Mode Precise > Label | 정밀 | Noto Sans KR Medium / 14px / 20px / #152238 |
| 1082:128 | Guide body > 너비 조정 > 424px은 내부 콘텐츠872px의 6컬럼 폭(424 + 24 + 424) 예시입니다. 레이아웃 검토 중에는 기준 예시로 사용합니다. 바깥 폭이 달라져도 내부4px·각 항목1/3 비율을 유지합니다. | 424px은 내부 콘텐츠872px의 6컬럼 폭(424 + 24 + 424) 예시입니다. 레이아웃 검토 중에는 기준 예시로 사용합니다. 바깥 폭이 달라져도 내부4px·각 항목1/3 비율을 유지합니다. | Noto Sans KR Regular / 15px / 23px / #475569 || I1082:131;1081:70;1081:34 | Guide body > 상태와 연결 > 포커스·비활성 > Mode / Segmented control > Mode Fast > Label | 빠름 | Noto Sans KR Medium / 14px / 20px / #475569 |
| I1082:131;1081:72;1081:34 | Guide body > 상태와 연결 > 포커스·비활성 > Mode / Segmented control > Mode Standard > Label | 스탠다드 | Noto Sans KR Medium / 14px / 20px / #152238 |
| I1082:131;1081:74;1081:34 | Guide body > 상태와 연결 > 포커스·비활성 > Mode / Segmented control > Mode Precise > Label | 정밀 | Noto Sans KR Medium / 14px / 20px / #475569 |
| I1082:141;1081:100;1081:34 | Guide body > 상태와 연결 > 포커스·비활성 > Mode / Segmented control > Mode Fast > Label | 빠름 | Noto Sans KR Medium / 14px / 20px / #9AA8BA |
| I1082:141;1081:102;1081:34 | Guide body > 상태와 연결 > 포커스·비활성 > Mode / Segmented control > Mode Standard > Label | 스탠다드 | Noto Sans KR Medium / 14px / 20px / #9AA8BA |
| I1082:141;1081:104;1081:34 | Guide body > 상태와 연결 > 포커스·비활성 > Mode / Segmented control > Mode Precise > Label | 정밀 | Noto Sans KR Medium / 14px / 20px / #9AA8BA |
| 1082:151 | Guide body > 상태와 연결 > 포커스·비활성 > 포커스는 선택 값과 별개입니다. 비활성 상태에는 모드 전환 반응을 연결하지 않았습니다. | 포커스는 선택 값과 별개입니다. 비활성 상태에는 모드 전환 반응을 연결하지 않았습니다. | Noto Sans KR Regular / 15px / 23px / #475569 |
| 1082:153 | Guide body > 상태와 연결 > 개발 연결 > coachingMode | coachingMode | Noto Sans KR Bold / 22px / 34px / #152238 |
| 1082:154 | Guide body > 상태와 연결 > 개발 연결 > fast ／ standard ／ precise 기본값: standard 항목 선택 → 모드 값 갱신 → 선택 바 이동 역할: 하나만 선택하는 라디오 그룹 | fast ／ standard ／ precise ⏎ 기본값: standard ⏎ 항목 선택 → 모드 값 갱신 → 선택 바 이동 ⏎ 역할: 하나만 선택하는 라디오 그룹 | Noto Sans KR Regular / 17px / 26px / #152238 |
| 1082:155 | Guide body > 상태와 연결 > 개발 연결 > 선택한 모드를 색만으로 전달하지 않고 굵기·흰 선택 바·접근 가능한 선택 상태로 표시합니다. 모드별 질문·결과 로직은 서비스 상태와 연결합니다. | 선택한 모드를 색만으로 전달하지 않고 굵기·흰 선택 바·접근 가능한 선택 상태로 표시합니다. 모드별 질문·결과 로직은 서비스 상태와 연결합니다. | Noto Sans KR Regular / 15px / 23px / #475569 |

#### 원본 구성 요소

| 원본 ID | 컴포넌트/인스턴스 | 규격 px | 원본 |
|---|---|---|---|
| 1082:61 | Guide body > 클릭하여 모드 전환 | 424×48 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1082-55) |
| I1082:61;1081:40 | Guide body > 클릭하여 모드 전환 > Mode Fast | 138.67×40 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1082-55) |
| I1082:61;1081:42 | Guide body > 클릭하여 모드 전환 > Mode Standard | 138.67×40 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1082-55) |
| I1082:61;1081:44 | Guide body > 클릭하여 모드 전환 > Mode Precise | 138.67×40 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1082-55) |
| 1082:75 | Guide body > 모드별 상태 > Fast > Mode / Segmented control | 440×56 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1082-55) |
| I1082:75;1081:50 | Guide body > 모드별 상태 > Fast > Mode / Segmented control > Mode Fast | 144×40 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1082-55) |
| I1082:75;1081:52 | Guide body > 모드별 상태 > Fast > Mode / Segmented control > Mode Standard | 144×40 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1082-55) |
| I1082:75;1081:54 | Guide body > 모드별 상태 > Fast > Mode / Segmented control > Mode Precise | 144×40 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1082-55) |
| 1082:87 | Guide body > 모드별 상태 > Standard > Mode / Segmented control | 440×56 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1082-55) |
| I1082:87;1081:40 | Guide body > 모드별 상태 > Standard > Mode / Segmented control > Mode Fast | 144×40 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1082-55) |
| I1082:87;1081:42 | Guide body > 모드별 상태 > Standard > Mode / Segmented control > Mode Standard | 144×40 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1082-55) |
| I1082:87;1081:44 | Guide body > 모드별 상태 > Standard > Mode / Segmented control > Mode Precise | 144×40 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1082-55) |
| 1082:99 | Guide body > 모드별 상태 > Precise > Mode / Segmented control | 440×56 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1082-55) || I1082:99;1081:60 | Guide body > 모드별 상태 > Precise > Mode / Segmented control > Mode Fast | 144×40 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1082-55) |
| I1082:99;1081:62 | Guide body > 모드별 상태 > Precise > Mode / Segmented control > Mode Standard | 144×40 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1082-55) |
| I1082:99;1081:64 | Guide body > 모드별 상태 > Precise > Mode / Segmented control > Mode Precise | 144×40 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1082-55) |
| 1082:118 | Guide body > 너비 조정 > 가용 폭 대응 예시 | 680×56 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1082-55) |
| I1082:118;1081:60 | Guide body > 너비 조정 > 가용 폭 대응 예시 > Mode Fast | 224×40 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1082-55) |
| I1082:118;1081:62 | Guide body > 너비 조정 > 가용 폭 대응 예시 > Mode Standard | 224×40 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1082-55) |
| I1082:118;1081:64 | Guide body > 너비 조정 > 가용 폭 대응 예시 > Mode Precise | 224×40 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1082-55) |
| 1082:131 | Guide body > 상태와 연결 > 포커스·비활성 > Mode / Segmented control | 696×56 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1082-55) |
| I1082:131;1081:70 | Guide body > 상태와 연결 > 포커스·비활성 > Mode / Segmented control > Mode Fast | 229.33×40 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1082-55) |
| I1082:131;1081:72 | Guide body > 상태와 연결 > 포커스·비활성 > Mode / Segmented control > Mode Standard | 229.33×40 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1082-55) |
| I1082:131;1081:74 | Guide body > 상태와 연결 > 포커스·비활성 > Mode / Segmented control > Mode Precise | 229.33×40 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1082-55) |
| 1082:141 | Guide body > 상태와 연결 > 포커스·비활성 > Mode / Segmented control | 696×56 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1082-55) |
| I1082:141;1081:100 | Guide body > 상태와 연결 > 포커스·비활성 > Mode / Segmented control > Mode Fast | 229.33×40 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1082-55) |
| I1082:141;1081:102 | Guide body > 상태와 연결 > 포커스·비활성 > Mode / Segmented control > Mode Standard | 229.33×40 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1082-55) |
| I1082:141;1081:104 | Guide body > 상태와 연결 > 포커스·비활성 > Mode / Segmented control > Mode Precise | 229.33×40 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1082-55) |