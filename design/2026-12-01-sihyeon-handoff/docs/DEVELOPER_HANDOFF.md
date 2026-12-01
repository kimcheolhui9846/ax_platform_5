# 개발 인계 안내

이 패키지는 2026-12-01에 수정된 시현 Figma 페이지 `1448:28`을 기준으로 합니다. 디자인 검토와 프런트엔드 구현을 시작할 수 있도록 화면, 상태, 입력, 공통 부품, 에셋을 함께 제공합니다.

## 실행과 화면 접근

`python3 serve.py`를 실행한 뒤 `http://localhost:8000/handoff.html`을 여세요. 개별 화면은 `index.html#screen=1448%3A2171`처럼 원본 노드 ID로 직접 접근합니다.

- `?persist=0`: 기존 로컬 데이터를 불러오지 않고 기본값에서 시작합니다.
- `?timers=0`: 상태 목록을 검토할 때 로딩 화면 등의 자동 전환을 정지합니다.
- `?scale=1`: 원본 1512 × 982 픽셀 크기로 표시합니다.
- 기본 실행은 창 크기에 맞춰 원본 비율을 유지한 채 축소합니다.

## 소스 구조

`design/snapshot.json`은 현재 Figma의 실제 레이어, 크기, 위치, 채움·선·그림자, 타이포그래피, 변수 바인딩, 클릭·자동 전환을 담습니다. `src/data/design.js`는 서버 없이도 실행할 수 있도록 같은 데이터를 JavaScript로 묶은 파일입니다.

`src/core/renderer.js`는 이 데이터를 실제 HTML 요소로 만듭니다. `src/core/prototype-engine.js`는 변수 설정, 조건, 화면 이동, 자동 전환을 처리합니다. `src/core/store.js`는 브라우저에 상태를 유지합니다. `src/app.js`는 직접 입력, 파일 선택, 복사, 다운로드와 화면 상태를 연결합니다.

디자인 데이터는 원본 좌표를 사용하며, 레이아웃 재배치가 필요한 실서비스에서는 컴포넌트별로 Grid/Flex와 반응형 규칙을 적용하세요. 비교 기준으로 원본 캔버스 구현을 함께 유지하는 것이 좋습니다.

## 컴포넌트 재사용

공통 구현 파일은 `src/components/button.js`, `field.js`, `navigation.js`, `panel.js`입니다. `handoff.html`에서 기본·선택·비활성 상태를 확인할 수 있습니다.

새 화면에는 아래처럼 공통 버튼을 사용할 수 있습니다.

```js
const button = AX.Button.mount({
  label: '저장',
  kind: 'primary',
  disabled: false,
  onClick: () => saveDraft()
});
container.append(button);
```

원본 인스턴스를 그대로 사용하려면 `src/sdk.js`를 함께 불러오고 다음과 같이 마운트합니다.

```js
const exactButton = AX.createComponent('1448:2191', {
  label: '저장',
  disabled: false,
  onClick: () => saveDraft()
});
container.append(exactButton);
```

사용 가능한 ID와 속성은 `design/components.json`에서 확인합니다. React에서는 `ref`가 가리키는 요소에 `useEffect`에서 위 함수를 마운트하고 반환 시 `replaceChildren()`으로 정리할 수 있습니다. 최종 서비스에서는 이 API를 React/Vue 컴포넌트로 감싸거나 토큰과 상태 계약을 옮겨 사용하세요.

## 상태와 저장 규칙

문답의 `q1`, `q2`와 수정 중 값, 저장 결과의 `savedQ1`, `savedQ2`, 채택한 기준의 `guideQ1`, `guideQ2`는 분리되어 있습니다. 결과 저장과 브랜드 기준 채택을 같은 동작으로 합치지 마세요.

동의, 빠름·스탠다드·정밀 모드, 첨부 자료, 선택 답변은 서로 다른 상태입니다. 모드만 바꿀 때 동의나 첨부를 초기화하지 마세요. 건너뛴 답은 `미정`으로 남기고 다른 선택지 값으로 채우지 않습니다.

`assetReturn`, `exportReturn`, `modalReturn`, `storeReturn`은 진입 화면을 유지하기 위한 프로토타입 상태입니다. 프레임워크 구현에서는 라우터의 return URL 또는 모달 호출 컨텍스트로 교체할 수 있습니다.

`restrictedAccess`는 저장 결과를 볼 권한과 원 코칭 세션을 수정할 권한을 구분합니다. 완성본 탭으로 이동했다고 수정 권한을 복원하지 마세요.

## 글꼴·아이콘·수치

- 본문: Noto Sans KR, 브랜드 로고: Sora. 로컬 TTF와 OFL 라이선스를 포함합니다.
- SVG 68개를 `assets/icons/`에 포함합니다. 원본 도형 경로를 유지한 SVG이며 UI 전체를 이미지로 대체하지 않았습니다.
- 원본의 실제 텍스트 스타일·변수 ID는 데이터 파일에 유지합니다.
- `styles/tokens.css`는 CSS에서 바로 참고할 수 있는 이름과 값을 제공합니다. 원본 변수 ID가 권위 있는 매핑입니다.
- 텍스트 줄바꿈과 여백은 1512 × 982 기준으로 확인하세요. OS·브라우저의 글꼴 래스터화 차이까지 동일하다고 보장하지 않습니다.

## 서버 연결 전 확인

1. 인증·프로젝트·세션을 서버 ID로 치환합니다. 이 패키지의 회원가입·로그인 흐름은 데모 진입입니다.
2. 문답·초안·저장 결과·채택 기준을 서로 다른 리소스로 관리합니다.
3. `src/core/adapters.js`를 실제 API로 교체하고 HTTP 오류별로 준비된 오류 상태에 연결합니다.
4. 파일의 실제 업로드, 형식 검증, 저장소 권한을 서버에서 다시 검사합니다.
5. IR의 사실관계·권리 확인 조건을 서버에서도 검사합니다.
6. 스토어 작업은 권한, 대상, 변경 전후, 승인 기록, 멱등성 키를 포함합니다.
7. 민감한 운영 데이터는 `localStorage`가 아니라 인증된 API와 적절한 저장소를 사용합니다.
8. 최소 3개 핵심 흐름과 취소·재진입·실패 복구를 실제 서비스 API에 연결한 뒤 다시 검사합니다.

검증 결과는 `tests/qa-results.json`에 실제 실행한 범위로 기록됩니다.
