---
rdfId: dependency-linker/docs/nextFractal/core/tags/validation-rules/feature-specification-rules.md
id: fractal-validation-feature-spec-rules
type: specification
status: stable
version: 1.0.0
---

# Feature Specification Validation Rules

Validation rules for feature documentation, API systems, specifications, implementations, and use cases.

# Parent #Parent

* [Validation Rules](../validation-rules.md) @type:specification - Main validation system

# Dependencies #Dependencies

* [FractalRelationshipConfig.ts](../../../../../src/parsers/markdown/FractalRelationshipConfig.ts) @type:implementation !required - Rule implementation

---

## Overview #Overview

Feature Specification 검증 규칙은 **기능 문서의 추적성과 완전성**을 보장합니다:

1. **feature-needs-requirements**: 기능 문서는 Requirements 필요
2. **api-system-needs-docs**: API 시스템은 API 문서 필수
3. **specification-needs-tests**: 명세 문서는 테스트 권장
4. **implementation-needs-specification**: 구현 문서는 명세 참조 필요
5. **usecase-needs-requirements**: UseCases가 있으면 Requirements도 필요

---

## Rule 5: feature-needs-requirements #Rule

**심각도**: ⚠️ Warning
**활성화**: ✅ 기본 활성화
**대상**: type: feature 문서

### 목적

기능 문서는 Requirements가 있어야 합니다. 이는 기능의 목적과 요구사항을 명확히 합니다.

### 검증 로직

```typescript
check: (relationships, metadata) => {
  if (metadata?.type === "feature") {
    return relationships.requirements.length > 0;
  }
  return true;
}
```

### 메시지

"Feature documents should have requirements"

### 트리거 조건

Frontmatter에 `type: feature` 설정 시 검증

### 해결 방법

```markdown
---
type: feature
---

# Requirements #Requirements

* [Functional Requirements](./requirements/functional.md) @type:requirements !required
* [Non-functional Requirements](./requirements/non-functional.md) @type:requirements
```

---

## Rule 6: api-system-needs-docs #Rule

**심각도**: ❌ Error
**활성화**: ✅ 기본 활성화
**대상**: tags에 "api-server" 또는 "api-system" 포함

### 목적

API 시스템은 API 문서가 필수입니다. API 사용자를 위한 명세가 반드시 필요합니다.

### 검증 로직

```typescript
check: (relationships, metadata) => {
  if (metadata?.tags?.includes("api-server") ||
      metadata?.tags?.includes("api-system")) {
    return relationships.api.length > 0;
  }
  return true;
}
```

### 메시지

"API systems should have API documentation"

### 트리거 조건

Frontmatter `tags`에 "api-server" 또는 "api-system" 포함

### 해결 방법

```markdown
---
tags: ["api-server", "backend"]
---

# API #API

* [REST API Spec](./api/rest-api.md) @type:api !required - REST API 명세
* [GraphQL Schema](./api/graphql.md) @type:api - GraphQL 스키마
* [WebSocket Events](./api/websocket.md) @type:api - WebSocket 이벤트 명세
```

### 위반 예시

```markdown
---
tags: ["api-server"]
type: implementation
---

# Parent #Parent
* [Core](../README.md)

# ❌ API 섹션 없음 → Error 발생
```

---

## Rule 7: specification-needs-tests #Rule

**심각도**: ⚠️ Warning
**활성화**: ❌ 기본 비활성화 (권장 사항)
**대상**: type: specification 문서

### 목적

명세 문서는 테스트가 권장됩니다. 명세의 정확성을 검증할 수 있습니다.

### 검증 로직

```typescript
check: (relationships, metadata) => {
  if (metadata?.type === "specification") {
    return relationships.tests.length > 0;
  }
  return true;
}
```

### 메시지

"Specification documents should have tests"

### 활성화 방법

```typescript
globalFractalConfig.setRuleEnabled("specification-needs-tests", true);
```

### 해결 방법

```markdown
---
type: specification
---

# Tests #Tests

* [Specification Tests](./tests/spec.test.ts) @type:test !required
* [Integration Tests](./tests/integration.test.ts) @type:test
```

---

## Rule 8: implementation-needs-specification #Rule

**심각도**: ⚠️ Warning
**활성화**: ✅ 기본 활성화
**대상**: type: implementation 문서

### 목적

구현 문서는 명세를 참조해야 합니다. 구현이 명세를 따르는지 추적할 수 있습니다.

### 검증 로직

```typescript
check: (relationships, metadata) => {
  if (metadata?.type === "implementation") {
    return relationships.specifications.length > 0;
  }
  return true;
}
```

### 메시지

"Implementation documents should reference specifications"

### 트리거 조건

Frontmatter에 `type: implementation` 설정 시 검증

### 해결 방법

```markdown
---
type: implementation
---

# Specifications #Specifications

* [Parser Specification](../specs/parser-spec.md) @type:specification !required
* [Data Model Spec](../specs/data-model.md) @type:specification
```

### 추적성 체인 예시

```
Requirements → Specifications → Implementation → Tests
     ↓               ↓                ↓            ↓
  요구사항        설계 명세        실제 코드      검증
```

---

## Rule 9: usecase-needs-requirements #Rule

**심각도**: ⚠️ Warning
**활성화**: ✅ 기본 활성화
**대상**: UseCases가 있는 문서

### 목적

UseCases가 있으면 Requirements도 있어야 합니다. 요구사항 추적성(traceability)을 보장합니다.

### 검증 로직

```typescript
check: (relationships, metadata) => {
  if (relationships.useCases.length > 0) {
    return relationships.requirements.length > 0;
  }
  return true;
}
```

### 메시지

"Documents with use cases should also have requirements for traceability"

### 이유

Requirements → UseCases 추적성을 보장하여, 각 유스케이스가 어떤 요구사항을 만족하는지 명확히 합니다.

### 해결 방법

```markdown
# Requirements #Requirements

* [User Requirements](./requirements/user.md) @type:requirements !required
  * UR-001: User authentication
  * UR-002: Session management

# UseCases #UseCases

* [Login Flow](./usecases/login.md) @type:usecase !required
  * Satisfies: UR-001 (User authentication)
* [Logout Flow](./usecases/logout.md) @type:usecase
  * Satisfies: UR-002 (Session management)
```

### 추적성 매트릭스 예시

| Requirement | UseCase | Implementation | Test |
|-------------|---------|----------------|------|
| UR-001 | Login Flow | AuthService | auth.test.ts |
| UR-002 | Logout Flow | SessionManager | session.test.ts |

---

## 검증 예시 #Examples

### 예시 1: Feature 문서

**입력**:
```markdown
---
type: feature
---

# Parent #Parent
* [Core](../README.md)

# Dependencies #Dependencies
* [Spec](./spec.md)
```

**결과**:
```
⚠️  Warning: Feature documents should have requirements
```

### 예시 2: API 시스템

**입력**:
```markdown
---
tags: ["api-server"]
type: implementation
---

# Parent #Parent
* [Core](../README.md)
```

**결과**:
```
❌ Error: API systems should have API documentation
⚠️  Warning: Implementation documents should reference specifications
```

### 예시 3: UseCases 추적성

**입력**:
```markdown
---
type: guide
---

# Parent #Parent
* [Core](../README.md)

# UseCases #UseCases
* [Login](./usecases/login.md)
```

**결과**:
```
⚠️  Warning: Documents with use cases should also have requirements for traceability
```

---

*Last Updated: 2025-10-14*
