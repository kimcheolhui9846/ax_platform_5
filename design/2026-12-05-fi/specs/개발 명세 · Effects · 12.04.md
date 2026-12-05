12.05 반영 · 데스크톱 1512px 개발 결정 사항2-4. Soft Ambient 배경
C03은 #FBFBFB 바탕에 방사형 그라데이션을 올린다. 정지점은 9.13%에서 #A9C8FF(알파 41%), 47.97%에서 #E6EEFF(알파 39%), 100%에서 #FFFFFF(알파 100%)이다. 그라데이션 채우기 전체 불투명도는 80%로 적용한다.

2-6. 재고 표 그림자
S04의 ‘재고 요약’과 ‘품목 테이블’에 box-shadow: 0 2px 8px 0 rgba(12, 22, 40, 0.08)을 적용한다. S01·S02에는 해당 그림자를 추가하지 않는다.# Effects · 최종 개발 명세

[개발 인계 전체 색인](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=3031-10393)

**기준일: 2026.12.04 / 최종 디자인 유지**

[원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1035-35)

## 효과 스타일

| 역할 | X/Y/Blur/Spread | 색·Alpha |
|---|---|---|
| Flat | 0/0/0/0 | #0C1628 0% |
| Dropdown | 0/2/8/0 | #0C1628 8% |
| Floating | 0/8/24/0 | #0C1628 12% |
| Modal 가이드 | 0/16/48/0 | #0C1628 16% |

모두 Normal입니다. Figma 효과의 실제 값과 visibility를 읽어 CSS box-shadow에 매핑합니다. 스크림은 그림자와 다른 레이어입니다.

## 최종 화면 예외

최종 **C03 작업 패널은0/8/24/0·12%**, 우측 진행 패널은0/2/8/0·8%입니다. 일반 패널을 모두 Flat으로 변경하지 않습니다. **M01 실제 모달은0/8/24/0·12%, 배경 스크림은 #000000 32%**입니다. 가이드의 모달0/16/48 또는 네이비 스크림으로 임의 교체하지 않습니다. 화면별 실측 우선입니다.

## 검수/합의

그림자·포커스가 부모 overflow에 잘리지 않아야 합니다. 그림자만으로 오류·선택을 전달하지 않습니다. 레이어 순서는 배경→기본UI→부유패널→스크림→모달→안내를 역할로 정하고 실제 z-index 수치는 저장소와 합의합니다. 가이드 전체 통일이 필요하면 별도 변경안으로 관리합니다.

## 기준 우선순위

최종 HF의 가시 레이어·연결 컴포넌트 실제값 → 이 문서의 실측 보완 → 공통 가이드 순서입니다. 이전 시안·숨김 레이어를 최종 UI에 추가하지 않습니다.

## 원본 콘텐츠 대조 · 12.04

이 절은 **이 페이지에 실제 들어 있는 가이드 설명·규칙·예시·주의사항·표 값·컴포넌트 내용**을 원본과 대조하기 위한 자료입니다. 요약에서 생략됐던 원문을 포함했고 표/버튼 인스턴스 내부까지 확인했습니다. ⏎는 원본 줄바꿈입니다.

여러 시점의 원본이 공존하므로 각 원본 제목과 본문에 적힌 ‘비교안/기존/제안/미적용/후속’ 상태도 그대로 기록합니다. 기록이 있다는 이유로 과거안을 최종 화면에 덮어쓰지 않습니다. 최종 화면과 다른 항목은 위의 차이 설명을 따릅니다. 표의 규격은 해당 **가이드 문서 자체**의 글자 규격이며 실제 제품 UI에 일괄 적용하라는 뜻이 아닙니다.

### AX / Docs / Shadow specimen · 원본 항목

[원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1035-32) · 280×132px · 표시 텍스트 2개

| 원본 ID | 영역·레이어 | 실제 표시 내용 | 실제 글자 규격 |
|---|---|---|---|
| 1035:33 | Surface | Surface | Noto Sans KR Bold / 22px / 33px / #152238 |
| 1035:34 | 콘텐츠 영역 | 콘텐츠 영역 | Noto Sans KR Regular / 18px / 27px / #475569 |

#### 원본 구성 요소

| 원본 ID | 컴포넌트/인스턴스 | 규격 px | 원본 |
|---|---|---|---|
| 1035:32 | AX / Docs / Shadow specimen | 280×132 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1035-32) |

### Effects  · 원본 항목

[원본 가이드](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1035-35) · 1640×1655px · 표시 텍스트 45개

| 원본 ID | 영역·레이어 | 실제 표시 내용 | 실제 글자 규격 |
|---|---|---|---|
| 1035:38 | Header > Effects (그림자와 표면 위계) | Effects (그림자와 표면 위계) | Noto Sans KR Bold / 44px / 70px / #FFFFFF |
| 1035:39 | Header > 그림자는 장식보다 화면의 앞뒤 관계를 설명하는 데 사용합니다. 밝은 작업 공간의 가독성을 유지하고 필요한 표면만 띄웁니다. | 그림자는 장식보다 화면의 앞뒤 관계를 설명하는 데 사용합니다. 밝은 작업 공간의 가독성을 유지하고 필요한 표면만 띄웁니다. | Noto Sans KR Regular / 17px / 27px / #FFFFFF |
| 1035:42 | Guide body > 역할별 그림자 > Section label > 역할별 그림자 | 역할별 그림자 | Noto Sans KR Bold / 24px / 38px / #152238 |
| 1035:43 | Guide body > 역할별 그림자 > Section label > 일반 화면·작은 메뉴·떠 있는 패널·모달의 역할에 따라 스타일을 선택합니다. 아래 예시는 실제 효과 스타일과 연결되어 있습니다. | 일반 화면·작은 메뉴·떠 있는 패널·모달의 역할에 따라 스타일을 선택합니다. 아래 예시는 실제 효과 스타일과 연결되어 있습니다. | Noto Sans KR Regular / 14px / 22px / #475569 |
| 1035:46 | Guide body > 역할별 그림자 > Guide content > Shadow roles > 기본 화면 > 기본 화면 | 기본 화면 | Noto Sans KR Bold / 24px / 36px / #152238 |
| I1035:47;1035:33 | Guide body > 역할별 그림자 > Guide content > Shadow roles > 기본 화면 > AX / Docs / Shadow specimen > Surface | 기본 화면 | Noto Sans KR Bold / 22px / 33px / #152238 |
| I1035:47;1035:34 | Guide body > 역할별 그림자 > Guide content > Shadow roles > 기본 화면 > AX / Docs / Shadow specimen > 콘텐츠 영역 | 콘텐츠 영역 | Noto Sans KR Regular / 18px / 27px / #475569 |
| 1035:50 | Guide body > 역할별 그림자 > Guide content > Shadow roles > 기본 화면 > 일반 카드·입력·작업 패널 | 일반 카드·입력·작업 패널 | Noto Sans KR Bold / 18px / 27px / #152238 |
| 1035:51 | Guide body > 역할별 그림자 > Guide content > Shadow roles > 기본 화면 > X 0 · Y 0 · Blur 0 Spread 0 · #0C1628 0% | X 0 · Y 0 · Blur 0 ⏎ Spread 0 · #0C1628 0% | Noto Sans KR Regular / 17px / 26px / #475569 |
| 1035:53 | Guide body > 역할별 그림자 > Guide content > Shadow roles > 드롭다운 > 드롭다운 | 드롭다운 | Noto Sans KR Bold / 24px / 36px / #152238 |
| I1035:54;1035:33 | Guide body > 역할별 그림자 > Guide content > Shadow roles > 드롭다운 > AX / Docs / Shadow specimen > Surface | 드롭다운 | Noto Sans KR Bold / 22px / 33px / #152238 |
| I1035:54;1035:34 | Guide body > 역할별 그림자 > Guide content > Shadow roles > 드롭다운 > AX / Docs / Shadow specimen > 콘텐츠 영역 | 콘텐츠 영역 | Noto Sans KR Regular / 18px / 27px / #475569 || 1035:57 | Guide body > 역할별 그림자 > Guide content > Shadow roles > 드롭다운 > 메뉴·작은 팝오버 | 메뉴·작은 팝오버 | Noto Sans KR Bold / 18px / 27px / #152238 |
| 1035:58 | Guide body > 역할별 그림자 > Guide content > Shadow roles > 드롭다운 > X 0 · Y 2 · Blur 8 Spread 0 · #0C1628 8% | X 0 · Y 2 · Blur 8 ⏎ Spread 0 · #0C1628 8% | Noto Sans KR Regular / 17px / 26px / #475569 |
| 1035:60 | Guide body > 역할별 그림자 > Guide content > Shadow roles > 떠 있는 패널 > 떠 있는 패널 | 떠 있는 패널 | Noto Sans KR Bold / 24px / 36px / #152238 |
| I1035:61;1035:33 | Guide body > 역할별 그림자 > Guide content > Shadow roles > 떠 있는 패널 > AX / Docs / Shadow specimen > Surface | 떠 있는 패널 | Noto Sans KR Bold / 22px / 33px / #152238 |
| I1035:61;1035:34 | Guide body > 역할별 그림자 > Guide content > Shadow roles > 떠 있는 패널 > AX / Docs / Shadow specimen > 콘텐츠 영역 | 콘텐츠 영역 | Noto Sans KR Regular / 18px / 27px / #475569 |
| 1035:64 | Guide body > 역할별 그림자 > Guide content > Shadow roles > 떠 있는 패널 > 보조 패널·선택 패널 | 보조 패널·선택 패널 | Noto Sans KR Bold / 18px / 27px / #152238 |
| 1035:65 | Guide body > 역할별 그림자 > Guide content > Shadow roles > 떠 있는 패널 > X 0 · Y 8 · Blur 24 Spread 0 · #0C1628 12% | X 0 · Y 8 · Blur 24 ⏎ Spread 0 · #0C1628 12% | Noto Sans KR Regular / 17px / 26px / #475569 |
| 1035:67 | Guide body > 역할별 그림자 > Guide content > Shadow roles > 모달 > 모달 | 모달 | Noto Sans KR Bold / 24px / 36px / #152238 |
| I1035:68;1035:33 | Guide body > 역할별 그림자 > Guide content > Shadow roles > 모달 > AX / Docs / Shadow specimen > Surface | 모달 | Noto Sans KR Bold / 22px / 33px / #152238 |
| I1035:68;1035:34 | Guide body > 역할별 그림자 > Guide content > Shadow roles > 모달 > AX / Docs / Shadow specimen > 콘텐츠 영역 | 콘텐츠 영역 | Noto Sans KR Regular / 18px / 27px / #475569 |
| 1035:71 | Guide body > 역할별 그림자 > Guide content > Shadow roles > 모달 > 확인·내보내기 다이얼로그 | 확인·내보내기 다이얼로그 | Noto Sans KR Bold / 18px / 27px / #152238 |
| 1035:72 | Guide body > 역할별 그림자 > Guide content > Shadow roles > 모달 > X 0 · Y 16 · Blur 48 Spread 0 · #0C1628 16% | X 0 · Y 16 · Blur 48 ⏎ Spread 0 · #0C1628 16% | Noto Sans KR Regular / 17px / 26px / #475569 |
| 1035:74 | Guide body > 어디에 적용하나요? > Section label > 어디에 적용하나요? | 어디에 적용하나요? | Noto Sans KR Bold / 24px / 38px / #152238 |
| 1035:75 | Guide body > 어디에 적용하나요? > Section label > 작업 화면 전체에 같은 그림자를 반복하지 않습니다. 떠 있는 표면만 강조하고, 모달의 배경 가림은 별도로 적용합니다. | 작업 화면 전체에 같은 그림자를 반복하지 않습니다. 떠 있는 표면만 강조하고, 모달의 배경 가림은 별도로 적용합니다. | Noto Sans KR Regular / 14px / 22px / #475569 |
| 1035:80 | Guide body > 어디에 적용하나요? > Guide content > Layer examples > Floating example > Floating panel over flat workspace > Flat work card > 일반 작업 영역 · Flat | 일반 작업 영역 · Flat | Noto Sans KR Bold / 22px / 33px / #152238 |
| 1035:81 | Guide body > 어디에 적용하나요? > Guide content > Layer examples > Floating example > Floating panel over flat workspace > Flat work card > 테두리와 여백으로 구분합니다. | 테두리와 여백으로 구분합니다. | Noto Sans KR Regular / 18px / 27px / #475569 |
| 1035:83 | Guide body > 어디에 적용하나요? > Guide content > Layer examples > Floating example > Floating panel over flat workspace > Floating context > 앞에 열린 보조 패널 | 앞에 열린 보조 패널 | Noto Sans KR Bold / 20px / 30px / #152238 |
| 1035:84 | Guide body > 어디에 적용하나요? > Guide content > Layer examples > Floating example > Floating panel over flat workspace > Floating context > Floating | Floating | Noto Sans KR Regular / 18px / 27px / #475569 |
| 1035:85 | Guide body > 어디에 적용하나요? > Guide content > Layer examples > Floating example > 보조 패널 · 일반 카드 위에 열린 경우에만 Floating | 보조 패널 · 일반 카드 위에 열린 경우에만 Floating | Noto Sans KR Regular / 18px / 27px / #475569 |
| 1035:90 | Guide body > 어디에 적용하나요? > Guide content > Layer examples > Modal example > Modal over scrim > Modal > 내보내기 | 내보내기 | Noto Sans KR Bold / 24px / 36px / #152238 |
| 1035:91 | Guide body > 어디에 적용하나요? > Guide content > Layer examples > Modal example > Modal over scrim > Modal > 앞에서 처리할 작업에 집중합니다. 닫으면 원래 화면으로 돌아갑니다. | 앞에서 처리할 작업에 집중합니다. ⏎ 닫으면 원래 화면으로 돌아갑니다. | Noto Sans KR Regular / 18px / 27px / #475569 |
| 1035:92 | Guide body > 어디에 적용하나요? > Guide content > Layer examples > Modal example > 모달 · Modal + 별도 Scrim #0C1628 / 32% | 모달 · Modal + 별도 Scrim #0C1628 / 32% | Noto Sans KR Regular / 18px / 27px / #475569 || 1035:94 | Guide body > 수치와 사용 규칙 > Section label > 수치와 사용 규칙 | 수치와 사용 규칙 | Noto Sans KR Bold / 24px / 38px / #152238 |
| 1035:95 | Guide body > 수치와 사용 규칙 > Section label > 모든 그림자는 X 0, Spread 0, Normal입니다. 같은 역할에는 같은 스타일을 적용하고 개별 수치를 임의로 변경하지 않습니다. | 모든 그림자는 X 0, Spread 0, Normal입니다. 같은 역할에는 같은 스타일을 적용하고 개별 수치를 임의로 변경하지 않습니다. | Noto Sans KR Regular / 14px / 22px / #475569 |
| 1035:98 | Guide body > 수치와 사용 규칙 > Guide content > Rules > Do > 권장 | 권장 | Noto Sans KR Bold / 24px / 36px / #0056FF |
| 1035:99 | Guide body > 수치와 사용 규칙 > Guide content > Rules > Do > 일반 카드와 입력창은 테두리·배경으로 구분합니다. 드롭다운·패널·모달에 단계별 스타일을 적용합니다. 인접 표면의 위계가 분명한지 실제 크기로 확인합니다. 그림자가 약해도 경계를 알 수 있도록 테두리를 유지합니다. | 일반 카드와 입력창은 테두리·배경으로 구분합니다. ⏎ 드롭다운·패널·모달에 단계별 스타일을 적용합니다. ⏎ 인접 표면의 위계가 분명한지 실제 크기로 확인합니다. ⏎ 그림자가 약해도 경계를 알 수 있도록 테두리를 유지합니다. | Noto Sans KR Regular / 20px / 30px / #152238 |
| 1035:101 | Guide body > 수치와 사용 규칙 > Guide content > Rules > Avoid > 피하기 | 피하기 | Noto Sans KR Bold / 24px / 36px / #152238 |
| 1035:102 | Guide body > 수치와 사용 규칙 > Guide content > Rules > Avoid > 모든 카드·버튼에 같은 그림자를 넣지 않습니다. 중첩된 카드마다 그림자를 반복하지 않습니다. 오류·선택·키보드 초점을 그림자로만 표현하지 않습니다. 본문·아이콘에 번짐 효과를 적용하지 않습니다. | 모든 카드·버튼에 같은 그림자를 넣지 않습니다. ⏎ 중첩된 카드마다 그림자를 반복하지 않습니다. ⏎ 오류·선택·키보드 초점을 그림자로만 표현하지 않습니다. ⏎ 본문·아이콘에 번짐 효과를 적용하지 않습니다. | Noto Sans KR Regular / 20px / 30px / #152238 |
| 1035:104 | Guide body > Figma 적용과 확인 > Section label > Figma 적용과 확인 | Figma 적용과 확인 | Noto Sans KR Bold / 24px / 38px / #152238 |
| 1035:105 | Guide body > Figma 적용과 확인 > Section label > Effects에서 AX/Shadow 스타일을 선택합니다. 그림자와 모달 배경 가림은 서로 다른 레이어입니다. | Effects에서 AX/Shadow 스타일을 선택합니다. 그림자와 모달 배경 가림은 서로 다른 레이어입니다. | Noto Sans KR Regular / 14px / 22px / #475569 |
| 1035:107 | Guide body > Figma 적용과 확인 > Guide content > Implementation > 확인 순서 | 확인 순서 | Noto Sans KR Bold / 24px / 36px / #152238 |
| 1035:108 | Guide body > Figma 적용과 확인 > Guide content > Implementation > 표면의 역할에 맞는 스타일 선택 → 그림자 잘림·겹침 확인 → 실제 화면에서 가독성 확인 닫기 버튼·키보드 초점·접근 가능한 이름은 별도 구현 항목으로 확인합니다. | 표면의 역할에 맞는 스타일 선택 → 그림자 잘림·겹침 확인 → 실제 화면에서 가독성 확인 ⏎ 닫기 버튼·키보드 초점·접근 가능한 이름은 별도 구현 항목으로 확인합니다. | Noto Sans KR Regular / 20px / 30px / #152238 |
| 1035:109 | Guide body > Figma 적용과 확인 > Guide content > 적용 상태: v0.1 제안 · 효과 스타일 4개와 예시 추가 / 기존 화면의 그림자는 일괄 변경하지 않음. 실제 제품에서 강도·잘림을 검증한 뒤 확정합니다. | 적용 상태: v0.1 제안 · 효과 스타일 4개와 예시 추가 / 기존 화면의 그림자는 일괄 변경하지 않음. 실제 제품에서 강도·잘림을 검증한 뒤 확정합니다. | Noto Sans KR Regular / 16px / 24px / #475569 |

#### 원본 구성 요소

| 원본 ID | 컴포넌트/인스턴스 | 규격 px | 원본 |
|---|---|---|---|
| 1035:47 | Guide body > 역할별 그림자 > Guide content > Shadow roles > 기본 화면 > AX / Docs / Shadow specimen | 228×168 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1035-35) |
| 1035:54 | Guide body > 역할별 그림자 > Guide content > Shadow roles > 드롭다운 > AX / Docs / Shadow specimen | 228×168 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1035-35) |
| 1035:61 | Guide body > 역할별 그림자 > Guide content > Shadow roles > 떠 있는 패널 > AX / Docs / Shadow specimen | 228×168 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1035-35) |
| 1035:68 | Guide body > 역할별 그림자 > Guide content > Shadow roles > 모달 > AX / Docs / Shadow specimen | 228×168 | [원본 화면](https://www.figma.com/design/HnvyHauYU2VpwusW2xonsx?node-id=1035-35) |