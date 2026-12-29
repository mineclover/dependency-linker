---
rdfId: dependency-linker/docs/nextFractal/core/tags/functions/query.md
id: query-functions
type: specification
status: stable
version: 1.0.0
---

# Query Functions

관계 필터링 및 탐색 함수 명세

# Parent #Parent

* [Tag System Functions](../functions.md) @type:specification

# Dependencies #Dependencies

* [Types](../types.md) @type:specification - RelationshipItem, MetadataAttributes

---

## filterRelationshipsByMetadata #filterRelationshipsByMetadata

메타데이터 기반 관계 필터링

**함수 시그니처**:
```typescript
function filterRelationshipsByMetadata(
  items: RelationshipItem[],
  filter: Partial<MetadataAttributes>
): RelationshipItem[]
```

**목적**:
- 특정 메타데이터를 가진 관계만 추출
- 예: type이 "implementation"인 링크만 찾기

**알고리즘**:
```typescript
function filterRelationshipsByMetadata(
  items: RelationshipItem[],
  filter: Partial<MetadataAttributes>
): RelationshipItem[] {
  return items.filter(item => {
    if (!item.metadata) return false;

    // 모든 필터 조건이 매칭되어야 함 (AND)
    for (const [key, value] of Object.entries(filter)) {
      if (item.metadata[key] !== value) {
        return false;
      }
    }

    return true;
  });
}
```

**테스트 케이스**:
```typescript
const items: RelationshipItem[] = [
  { url: "./a.md", title: "A", metadata: { type: "reference" } },
  { url: "./b.ts", title: "B", metadata: { type: "implementation" } },
  { url: "./c.ts", title: "C", metadata: { type: "implementation", strength: "required" } }
];

// ✅ 단일 필터
filterRelationshipsByMetadata(items, { type: "implementation" })
// => [B, C]

// ✅ 다중 필터 (AND)
filterRelationshipsByMetadata(items, { type: "implementation", strength: "required" })
// => [C]

// ✅ 매칭 없음
filterRelationshipsByMetadata(items, { type: "api-spec" })
// => []
```

---

## findTransitiveDependencies #findTransitiveDependencies

전이적 의존성 탐색

**함수 시그니처**:
```typescript
function findTransitiveDependencies(
  graph: Map<string, string[]>,
  startNode: string
): Set<string>
```

**목적**:
- A → B → C 일 때, A의 전이적 의존성은 {B, C}
- contracts.md#ValidationContract "Transitive dependencies" 구현

**알고리즘**:
```typescript
function findTransitiveDependencies(
  graph: Map<string, string[]>,
  startNode: string
): Set<string> {
  const result = new Set<string>();
  const queue: string[] = [startNode];
  const visited = new Set<string>([startNode]);

  while (queue.length > 0) {
    const node = queue.shift()!;
    const deps = graph.get(node) || [];

    for (const dep of deps) {
      result.add(dep);

      if (!visited.has(dep)) {
        visited.add(dep);
        queue.push(dep);
      }
    }
  }

  return result;
}
```

**테스트 케이스**:
```typescript
// ✅ 선형 체인
const linear = new Map([
  ["A", ["B"]],
  ["B", ["C"]],
  ["C", ["D"]],
  ["D", []]
]);

findTransitiveDependencies(linear, "A")
// => Set { "B", "C", "D" }

// ✅ 다이아몬드 구조
const diamond = new Map([
  ["A", ["B", "C"]],
  ["B", ["D"]],
  ["C", ["D"]],
  ["D", []]
]);

findTransitiveDependencies(diamond, "A")
// => Set { "B", "C", "D" }

// ✅ 의존성 없음
const isolated = new Map([["A", []]]);

findTransitiveDependencies(isolated, "A")
// => Set {}
```

---

*Last Updated: 2025-10-14*
