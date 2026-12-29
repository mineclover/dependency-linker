---
rdfId: dependency-linker/docs/nextFractal/core/tags/functions/validation.md
id: validation-functions
type: specification
status: stable
version: 1.0.0
---

# Validation Functions

규칙 검증 및 에러 탐지 함수 명세

# Parent #Parent

* [Tag System Functions](../functions.md) @type:specification

# Dependencies #Dependencies

* [Contracts](../contracts.md) @type:specification - 검증 규칙
* [Types](../types.md) @type:specification - ValidationResult, Cardinality

---

## validateCardinality #validateCardinality

카디널리티 검증

**함수 시그니처**:
```typescript
function validateCardinality(
  items: RelationshipItem[],
  cardinality: Cardinality
): boolean
```

**목적**:
- contracts.md 각 태그의 Cardinality 규칙 검증
- "1", "0..1", "0..N", "1..N" 검증

**알고리즘**:
```typescript
function validateCardinality(
  items: RelationshipItem[],
  cardinality: Cardinality
): boolean {
  const count = items.length;

  switch (cardinality) {
    case "1":
      return count === 1; // 정확히 1개

    case "0..1":
      return count <= 1; // 최대 1개

    case "0..N":
      return true; // 무제한

    case "1..N":
      return count >= 1; // 최소 1개

    default:
      return false;
  }
}
```

**테스트 케이스**:
```typescript
// ✅ "1" (정확히 1개 필수)
validateCardinality([item], "1") // => true
validateCardinality([], "1") // => false
validateCardinality([item1, item2], "1") // => false

// ✅ "0..1" (최대 1개)
validateCardinality([], "0..1") // => true
validateCardinality([item], "0..1") // => true
validateCardinality([item1, item2], "0..1") // => false

// ✅ "0..N" (무제한)
validateCardinality([], "0..N") // => true
validateCardinality([item], "0..N") // => true
validateCardinality([...Array(100)], "0..N") // => true

// ✅ "1..N" (최소 1개)
validateCardinality([], "1..N") // => false
validateCardinality([item], "1..N") // => true
validateCardinality([item1, item2], "1..N") // => true
```

---

## validateRelationships #validateRelationships

전체 관계 검증

**함수 시그니처**:
```typescript
function validateRelationships(
  relationships: DocumentRelationships,
  configs: RelationshipTypeConfig[],
  metadata?: DocumentMetadata
): ValidationResult
```

**목적**:
- 모든 태그의 카디널리티 검증
- contracts.md#ValidationContract 구현

**알고리즘**:
```typescript
function validateRelationships(
  relationships: DocumentRelationships,
  configs: RelationshipTypeConfig[],
  metadata?: DocumentMetadata
): ValidationResult {
  const errors: ValidationError[] = [];
  const warnings: ValidationError[] = [];

  // 각 관계 타입별 카디널리티 검증
  for (const config of configs) {
    const items = relationships[config.field];
    const isValid = validateCardinality(items, config.cardinality);

    if (!isValid) {
      const error: ValidationError = {
        rule: `${config.field}-cardinality`,
        message: `${config.field} must satisfy cardinality: ${config.cardinality}`,
        level: "error",
        field: config.field
      };
      errors.push(error);
    }
  }

  // Parent 필수 검증 (root 문서 제외)
  if (metadata?.root !== true) {
    if (relationships.parent.length === 0) {
      warnings.push({
        rule: "parent-required",
        message: "Missing parent document (required for non-root documents)",
        level: "warning",
        field: "parent"
      });
    }
  }

  return {
    valid: errors.length === 0,
    errors,
    warnings
  };
}
```

**테스트 케이스**:
```typescript
// ✅ 유효한 관계
const validRelationships: DocumentRelationships = {
  parent: [{ url: "./parent.md", title: "Parent" }],
  children: [],
  // ... 나머지 필드
};

validateRelationships(validRelationships, configs)
// => { valid: true, errors: [], warnings: [] }

// ❌ Parent 누락
const invalidRelationships: DocumentRelationships = {
  parent: [],
  // ...
};

validateRelationships(invalidRelationships, configs, { root: false })
// => {
//   valid: true, // 경고만 있으므로 valid
//   errors: [],
//   warnings: [{
//     rule: "parent-required",
//     message: "Missing parent document...",
//     level: "warning"
//   }]
// }

// ✅ Root 문서는 Parent 불필요
validateRelationships(invalidRelationships, configs, { root: true })
// => { valid: true, errors: [], warnings: [] }
```

---

## detectCircularDependency #detectCircularDependency

순환 의존성 탐지

**함수 시그니처**:
```typescript
function detectCircularDependency(
  graph: Map<string, string[]>,
  startNode: string
): string[] | null
```

**목적**:
- contracts.md#ValidationContract "No Circular Dependencies" 구현
- DFS 기반 순환 탐지

**알고리즘**:
```typescript
function detectCircularDependency(
  graph: Map<string, string[]>,
  startNode: string
): string[] | null {
  const visited = new Set<string>();
  const stack: string[] = [];

  function dfs(node: string): string[] | null {
    // 현재 경로에 이미 있으면 순환 발견
    if (stack.includes(node)) {
      return [...stack, node]; // 순환 경로 반환
    }

    // 이미 방문한 노드는 스킵 (다른 경로에서 검증됨)
    if (visited.has(node)) {
      return null;
    }

    visited.add(node);
    stack.push(node);

    // 의존 노드들 재귀 탐색
    const dependencies = graph.get(node) || [];
    for (const dep of dependencies) {
      const cycle = dfs(dep);
      if (cycle) return cycle;
    }

    stack.pop();
    return null;
  }

  return dfs(startNode);
}
```

**테스트 케이스**:
```typescript
// ✅ 순환 없음
const acyclicGraph = new Map([
  ["A", ["B", "C"]],
  ["B", ["D"]],
  ["C", ["D"]],
  ["D", []]
]);

detectCircularDependency(acyclicGraph, "A")
// => null

// ❌ 직접 순환 (A → B → A)
const directCycle = new Map([
  ["A", ["B"]],
  ["B", ["A"]]
]);

detectCircularDependency(directCycle, "A")
// => ["A", "B", "A"]

// ❌ 간접 순환 (A → B → C → A)
const indirectCycle = new Map([
  ["A", ["B"]],
  ["B", ["C"]],
  ["C", ["A"]]
]);

detectCircularDependency(indirectCycle, "A")
// => ["A", "B", "C", "A"]

// ❌ Self-loop (A → A)
const selfLoop = new Map([["A", ["A"]]]);

detectCircularDependency(selfLoop, "A")
// => ["A", "A"]
```

---

*Last Updated: 2025-10-14*
