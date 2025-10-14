---
rdfId: dependency-linker/docs/nextFractal/core/tags/validation-rules/core-tag-rules.md
id: fractal-validation-core-tag-rules
type: specification
status: stable
version: 1.0.0
---

# Core Tag Validation Rules

Core validation rules for Parent, Children, and circular dependency detection.

# Parent #Parent

* [Validation Rules](../validation-rules.md) @type:specification - Main validation system

# Dependencies #Dependencies

* [FractalRelationshipConfig.ts](../../../../../src/parsers/markdown/FractalRelationshipConfig.ts) @type:implementation !required - Rule implementation

---

## Overview #Overview

Core Tag 검증 규칙은 프랙탈 문서의 **계층 구조 무결성**을 보장합니다:

1. **parent-required**: 모든 문서는 Parent가 필요 (Root 제외)
2. **parent-single**: 문서는 1개의 Parent만 가능
3. **children-parent-consistency**: Children과 Parent의 양방향 일관성
4. **no-circular-dependencies**: 순환 의존성 방지

---

## Rule 1: parent-required #Rule

**심각도**: ⚠️ Warning
**활성화**: ✅ 기본 활성화
**대상**: 모든 문서 (Root 제외)

### 목적

Root 문서를 제외한 모든 문서는 Parent가 필요합니다. 이는 문서 계층 구조의 완전성을 보장합니다.

### 검증 로직

```typescript
check: (relationships, metadata) => {
  // Root 문서는 Parent 필수 아님
  if (metadata?.root === true) {
    return true;
  }
  return relationships.parent.length > 0;
}
```

### 메시지

"Missing parent document (required for non-root documents)"

### 예외 처리

Frontmatter에 `root: true` 설정 시 통과:

```yaml
---
root: true
---
```

### 해결 방법

```markdown
# Parent #Parent

* [Core Systems](../README.md) @type:architecture - 상위 문서
```

---

## Rule 2: parent-single #Rule

**심각도**: ⚠️ Warning
**활성화**: ✅ 기본 활성화
**대상**: 모든 문서

### 목적

모든 문서는 정확히 1개의 Parent만 가져야 합니다. 다중 Parent는 계층 구조를 복잡하게 만듭니다.

### 검증 로직

```typescript
check: (relationships) => relationships.parent.length <= 1
```

### 메시지

"Multiple parent documents found (should have only one)"

### 위반 예시

```markdown
# ❌ 잘못된 사용
# Parent #Parent

* [System A](./system-a.md)
* [System B](./system-b.md)  # 2개의 Parent!
```

### 해결 방법

가장 직접적인 상위 문서 1개만 선택하고, 나머지는 Siblings.Related로 이동:

```markdown
# ✅ 올바른 사용
# Parent #Parent

* [Main System](../README.md)  # 가장 직접적인 상위 문서

# Siblings.Related #Siblings.Related

* [Related System A](./system-a.md)
* [Related System B](./system-b.md)
```

---

## Rule 3: children-parent-consistency #Rule

**심각도**: ⚠️ Warning
**활성화**: ❌ 기본 비활성화 (DocumentLoader 필요)
**대상**: Children이 있는 문서

### 목적

Children이 실제로 이 문서를 Parent로 참조하는지 양방향 일관성을 검증합니다.

### 검증 로직

```typescript
// ValidationContext를 사용한 양방향 일관성 검증
const result = await validateBidirectionalConsistency(context);
if (!result.valid) {
  for (const issue of result.issues) {
    warnings.push(`Bidirectional consistency: ${issue}`);
  }
}
```

### 활성화 방법

DocumentLoader를 구현하고 활성화:

```typescript
import { createDocumentLoader } from './utils';

const loader = createDocumentLoader();
const analyzer = new FractalDocumentAnalyzer(globalFractalConfig, loader);
globalFractalConfig.setRuleEnabled("children-parent-consistency", true);
```

### 검증 내용

1. **Children → Parent 일관성**: 자식 문서가 현재 문서를 Parent로 참조하는지
2. **Parent → Children 일관성**: 부모 문서가 현재 문서를 Children에 포함하는지

### 구현 상태

✅ 완료 (FractalValidationContext.ts)

### 관련 문서

* [Advanced Validation](./05-advanced-validation.md) - DocumentLoader 구현 방법

---

## Rule 4: no-circular-dependencies #Rule

**심각도**: ❌ Error
**활성화**: ❌ 기본 비활성화 (DocumentGraph 필요)
**대상**: Dependencies가 있는 문서

### 목적

순환 의존성을 방지하여 문서 그래프의 건강성을 보장합니다.

### 검증 로직

DFS(Depth-First Search) 기반 순환 검출:

```typescript
const result = detectCircularDependencies(context);
if (!result.valid) {
  for (const cycle of result.cycles) {
    errors.push(`Circular dependency: ${cycle.join(" → ")}`);
  }
}
```

### 메시지

"Circular dependency detected"

### 활성화 방법

배치 분석으로 전체 그래프 구축 후 활성화:

```typescript
// 배치 분석으로 전체 그래프 구축
const graphBuilder = new DocumentGraphBuilder();
// ... 모든 문서 추가 ...
const graph = graphBuilder.getGraph();

// 각 문서 검증
for (const [filePath, node] of graph.entries()) {
  const context: ValidationContext = {
    currentFilePath: filePath,
    currentRelationships: node.relationships,
    documentGraph: graph,
  };

  const result = detectCircularDependencies(context);
  // 순환 검출 처리
}
```

### 순환 참조 예시

```
A.md (depends on C.md)
  ↓
B.md (depends on A.md)
  ↓
C.md (depends on B.md)
  ↓
A.md (순환!)
```

### 검출 예시

```
❌ test-circular-a.md:
   - test-circular-a → test-circular-c → test-circular-b → test-circular-a
```

### 구현 상태

✅ 완료 (FractalValidationContext.ts)
- DFS 알고리즘 사용
- Dependencies 관계 순환 검출
- Parent-Children 관계 순환 검출

### 관련 문서

* [Advanced Validation](./05-advanced-validation.md) - DocumentGraph 구축 방법

---

*Last Updated: 2025-10-14*
