# API 연결 계약 제안

아래 경로는 **개발팀과 협의할 제안**입니다. 현재 운영 서버의 API를 조회하거나 실제 연동한 결과가 아닙니다. 구현 경계는 `src/core/adapters.js`입니다.

| 작업 | 제안 메서드·경로 | 입력 | 출력 |
| --- | --- | --- | --- |
| 프로젝트 생성 | POST /projects | name, description, projectType | projectId |
| 문답 세션 생성 | POST /projects/:id/coaching-sessions | task, mode, consent, assetIds | sessionId, question |
| 답변 저장 | PUT /coaching-sessions/:id/answers/:questionId | value, status(answered/skipped) | answer, version |
| 임시 저장 | PATCH /coaching-sessions/:id/draft | answers, activeQuestion, mode, version | savedAt, version |
| 결과 생성 | POST /coaching-sessions/:id/generations | answerVersion | generationId, status |
| 결과 스트리밍 | GET /generations/:id/events | 인증 세션 | 진행·본문·완료 SSE |
| 결과 저장 | POST /projects/:id/results | generationId, title, content | resultId, version |
| 기준 채택 | POST /projects/:id/guide-decisions | resultId, selectedItems, reviewStatus, conflictDecision | guideId, version |
| 자료 등록 | POST /projects/:id/assets | multipart file, usageConsent, metadata | assetId, previewUrl |
| 내보내기 | POST /results/:id/exports | format, documentType | exportId, status, downloadUrl |
| 제안서 저장 | POST /projects/:id/proposals | purpose, content, factsConfirmed, rightsConfirmed | proposalId, version |
| 재고 조정 | POST /inventory/:itemId/adjustments | quantity, reason, expectedVersion | quantity, version |
| 스토어 연결 | POST /store-connections/oauth/start | provider, requestedScopes | authorizationUrl |
| 실행 계획 | POST /store-connections/:id/plans | target, requestedChange | planId, before, after, requiredScopes |
| 명시적 실행 승인 | POST /store-plans/:id/execute | approvalToken, idempotencyKey | executionId, status |

## 공통 오류

```json
{
  "error": {
    "code": "CONSENT_REQUIRED",
    "message": "전송 동의를 확인해 주세요.",
    "retryable": false,
    "field": "consent"
  }
}
```

`VALIDATION_ERROR`, `CONSENT_REQUIRED`, `FILE_FORMAT`, `FILE_TOO_LARGE`, `UNAUTHORIZED`, `FORBIDDEN`, `VERSION_CONFLICT`, `NETWORK_ERROR`, `GENERATION_FAILED`, `EXPORT_FAILED`, `PARTIAL_EXECUTION`을 구분하는 것을 제안합니다. 오류 화면에 진입하기 위해 정상 사용 도중 임의로 오류를 발생시키지 않습니다. 개발 가이드에서 오류 상태를 직접 검토할 수 있습니다.

## 서버에서 지킬 조건

- 동의하지 않은 자료와 입력을 외부 모델에 보내지 않습니다.
- 미정·가설·확인 상태를 명시적으로 저장합니다.
- 결과 저장과 기준 채택, 초안과 확정본을 분리합니다.
- IR 사실관계·권리 확인 전 최종 공유를 제한합니다.
- 스토어 승인 대상과 실행 대상을 고정하고 멱등성 키를 검사합니다.
- 다운로드 URL은 인증·유효기간·권한을 확인한 뒤 제공합니다.
