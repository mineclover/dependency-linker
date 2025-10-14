---
rdfId: dependency-linker/docs/nextFractal/core/tags/validation-rules/general-rules.md
id: fractal-validation-general-rules
type: specification
status: stable
version: 1.0.0
---

# General Validation Rules

General validation rules applicable to all document types.

# Parent #Parent

* [Validation Rules](../validation-rules.md) @type:specification - Main validation system

# Dependencies #Dependencies

* [FractalRelationshipConfig.ts](../../../../../src/parsers/markdown/FractalRelationshipConfig.ts) @type:implementation !required - Rule implementation

---

## Overview #Overview

일반 검증 규칙은 모든 문서 타입에 적용 가능한 **범용 품질 검증**을 제공합니다.

현재 구현된 규칙:
- **no-empty-relationships**: 관계가 전혀 없는 문서 방지

---

## Rule 10: no-empty-relationships #Rule

**심각도**: ⚠️ Warning
**활성화**: ❌ 기본 비활성화 (너무 엄격함)
**대상**: 모든 문서

### 목적

관계가 전혀 없는 문서를 방지합니다. 완전히 고립된 문서는 프랙탈 시스템에서 유용성이 떨어집니다.

### 검증 로직

```typescript
check: (relationships) => {
  const allEmpty = Object.values(relationships).every((items) => items.length === 0);
  return !allEmpty;
}
```

모든 관계 타입(parent, children, dependencies, siblings, references 등)이 비어있는지 확인합니다.

### 메시지

"Document has no relationships defined"

### 사용 시나리오

- 대규모 프로젝트에서 고립된 문서 방지
- 문서 작성 후 관계 설정 강제
- 문서 네트워크의 연결성 보장

### 활성화 방법

```typescript
import { globalFractalConfig } from './FractalRelationshipConfig';

globalFractalConfig.setRuleEnabled("no-empty-relationships", true);
```

### 위반 예시

```markdown
---
type: guide
status: draft
---

# Isolated Document

This document has no relationships with any other documents.

# ❌ Parent, Children, Dependencies 등 모든 관계 섹션 없음
```

### 해결 방법

최소한 Parent 관계 추가:

```markdown
---
type: guide
status: draft
---

# Connected Document

# Parent #Parent

* [Main Guide](../README.md) @type:guide - Parent document

This document is now connected to the document network.
```

### 권장 사항

이 규칙은 기본적으로 비활성화되어 있습니다:
- **Draft 문서**: 작성 중인 문서는 관계가 없을 수 있음
- **Standalone 문서**: 일부 문서는 의도적으로 독립적일 수 있음
- **Migration 중**: 기존 문서 마이그레이션 시 점진적 관계 설정 필요

프로젝트 정책에 따라 활성화 여부를 결정하세요.

---

*Last Updated: 2025-10-14*
