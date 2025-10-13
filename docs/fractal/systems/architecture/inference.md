---
id: "fractal/systems/architecture/inference"
type: "guide"
status: "active"
---

# Inference Stage

**추론 단계**: 명시적 관계에서 암시적 관계 도출

## 개요

INFERENCE는 dependency-linker 파이프라인의 네 번째 단계로, 그래프 데이터베이스에 저장된 명시적 관계로부터 암시적 관계를 추론하여 더 풍부한 의존성 정보를 제공합니다.

# Parent #Parent

* [Architecture](./README.md) - 아키텍처 카테고리

# Siblings.Related #Siblings.Related

* [Extraction Stage](./extraction.md) - 1단계: 데이터 추출
* [Storage Stage](./storage.md) - 2단계: 데이터 저장
* [Analysis Stage](./analysis.md) - 3단계: 의존성 분석

---

## 목적

직접 관계에서 간접 관계 추론

- **입력**: 기본 그래프 구조
- **처리**: Hierarchical → Transitive → Inheritable Inference
- **출력**: 추론된 관계 및 확장된 그래프

---

## 4.1 Hierarchical Inference (계층적 추론)

**개념**: 자식 타입을 부모 타입으로 조회

```
imports_library ─┐
                 ├─→ imports ─→ depends_on
imports_file    ─┘

Query: "imports"
Result: imports_library + imports_file 모두 반환
```

**API**:
```typescript
// 모든 import 관계 (library + file)
const allImports = await db.queryHierarchicalRelationships('imports', {
  includeChildren: true,  // 자식 타입 포함
  includeParents: false   // 부모 타입 제외
});
```

**Edge Type 계층**:
```typescript
// EdgeTypeRegistry에 정의된 계층
{
  type: 'imports_library',
  parentType: 'imports'  // 부모 지정
}

// 계층 구조
depends_on
├── imports
│   ├── imports_library
│   └── imports_file
├── calls
└── references
```

**관련 문서**: [edge-type-management.md](../edge-type-management.md)

## 4.2 Transitive Inference (전이적 추론)

**개념**: A→B, B→C에서 A→C 추론

```
App.tsx → helpers.ts → math.ts
⇒ App.tsx → math.ts (전이적 추론)
```

**API**:
```typescript
// App.tsx의 전이적 의존성 (최대 깊이 10)
const transitiveDeps = await db.queryTransitiveRelationships(
  appNodeId,
  'depends_on',
  10  // max depth
);
```

**SQL 구현** (Recursive CTE):
```sql
WITH RECURSIVE transitive_paths AS (
  -- Base: 직접 관계
  SELECT start_node_id, end_node_id, 1 as depth
  FROM edges
  WHERE start_node_id = ? AND type = ?

  UNION ALL

  -- Recursive: 간접 관계
  SELECT tp.start_node_id, e.end_node_id, tp.depth + 1
  FROM edges e
  JOIN transitive_paths tp ON e.start_node_id = tp.end_node_id
  WHERE tp.depth < ? AND e.type = ?
    AND NOT EXISTS (
      -- 순환 방지
      SELECT 1 FROM transitive_paths
      WHERE end_node_id = e.end_node_id
    )
)
SELECT * FROM transitive_paths
```

## 4.3 Inheritable Inference (상속 가능 추론)

**개념**: 부모-자식 관계를 통한 관계 전파

```
File contains Class
Class extends BaseClass
⇒ File indirectly contains BaseClass members
```

**API**:
```typescript
// 파일이 포함하는 모든 심볼 (직간접)
const inheritedRels = await db.queryInheritableRelationships(
  fileNodeId,
  'contains',
  5  // max depth
);
```

**관련 문서**: [inference-system.md](../inference-system.md)

---

# Dependencies #Dependencies

* [Type System](../types/README.md) - Edge Type 계층 구조

---

**Last Updated**: 2025-10-12
**Stage**: 4/4 (INFERENCE)
**Previous Stage**: [Analysis](./analysis.md)
