# 시현 · AX Studio 개발 인계 패키지

수정된 Figma의 **157개 화면과 상태**를 실제 HTML 요소로 구현한 인계 자료입니다.

1. **`00_OPEN_PROTOTYPE.html`**: 파일 하나로 실행하는 프로토타입. 더블클릭해서 여세요.
2. **`handoff.html`**: 전체 화면 검색·미리보기, 원본 컴포넌트, 토큰과 구현 범위 안내.
3. **`index.html`**: 분리된 HTML·CSS·JavaScript 소스로 실행하는 버전.

팀에서 확인할 때는 이 폴더에서 `python3 serve.py`를 실행하고 `http://localhost:8000/handoff.html`을 여는 방법을 권장합니다. npm 설치나 빌드 과정이 없습니다.

## 포함 범위

- 시작·계정 / 프로젝트 / 코칭·문답 / 검토·수정·생성 / 브랜드 기준·가이드 / 결과 보관함
- 제안서·IR / 재고·자동 주문 / 자료 등록 / 내보내기·취소 확인 / 계정·선호·기억
- 시각 가이드 / 활동·고객 반응 / 스토어 연결·검토·실행 상태
- 157개 화면, 11,684개 실제 레이어 기반 요소, 68개 SVG 에셋, 원본 글꼴 2종
- 공통 스타일 181개, 원본 변수 150개, 입력 필드 매핑 85개

화면 이미지를 배경으로 깔고 클릭 영역을 덧씌우는 방식이 아닙니다. 텍스트는 DOM 텍스트, 버튼은 실제 버튼, 입력란은 브라우저 입력 요소입니다. 아이콘만 원본 SVG를 사용합니다.

## 개발팀이 먼저 볼 파일

| 파일 | 용도 |
| --- | --- |
| `docs/DEVELOPER_HANDOFF.md` | 구조, 재사용 방법, 디자인 기준과 인계 체크리스트 |
| `docs/API_CONTRACT.md` | 실제 서버·AI·스토어와 연결할 계약 제안 |
| `docs/IMPLEMENTATION_SCOPE.md` | 실제 구현과 로컬 시뮬레이션의 경계 |
| `design/screen-map.json` | Figma 노드와 HTML 경로 1:1 매핑 |
| `design/components.json` | 공통 컴포넌트 인스턴스와 상태 속성 |
| `styles/tokens.css` | 디자인 토큰 |
| `src/components/` | 재사용 가능한 버튼·입력·메뉴·패널 |
| `src/core/adapters.js` | API 교체 지점 |
| `tests/qa-results.json` | 실제 실행한 검사 결과 |

## 반드시 구분할 점

- 원본 **1512 × 982 고정 캔버스**를 보존했습니다. 작은 창에서는 비율을 유지해 축소합니다. 모바일 전용 재배치는 별도 설계가 필요합니다.
- 임시 저장은 브라우저 `localStorage`에 저장합니다. 개발팀·다른 기기에 공유되는 서버 저장이 아닙니다.
- AI 결과는 입력값을 반영한 로컬 예시입니다. 실제 모델 호출·스트리밍은 연결하지 않았습니다.
- 스토어 연결·주문·실행은 로컬 상태 시뮬레이션입니다. 실제 계정에 연결하거나 상품·주문을 변경하지 않습니다.
- 자료 등록은 실제 파일 선택과 형식·크기 검사를 지원합니다. 파일을 외부로 전송하지 않습니다. 저장하는 것은 파일 메타데이터입니다.
- 텍스트는 실제 파일로 내려받습니다. PDF는 브라우저 인쇄 대화상자에서 PDF로 저장합니다.

원본: https://www.figma.com/design/sJkzLE7Ev3FRmZVr0gNp5Y?node-id=1448-28

글꼴 라이선스는 `assets/fonts/OFL-*.txt`에 있습니다.

## 검증 재실행

- 외부 패키지 없이: `node tests/source.cjs`
- 실제 브라우저 검사: `npm install` → `npx playwright install chromium --only-shell` → 별도 터미널에서 `python3 serve.py` 실행 → `npm run test:browser`
- 자체 설치한 Chromium이 있으면 `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH`에 실행 경로를 지정할 수 있습니다.
- `node_modules`나 테스트 브라우저는 실행용 인계 파일에 필요하지 않습니다.
- 분리 소스를 수정한 후 단독 HTML 갱신: `python3 tools/build-standalone.py`
