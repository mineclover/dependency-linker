---
id: "fractal/systems/inference-system"
type: "guide"
status: "active"
---

# Inference System

**추론 시스템**: 직접 관계로부터 간접 관계를 자동으로 도출하는 지능형 시스템

## 개요

Inference System은 그래프 데이터베이스에 저장된 직접 관계(explicit relationships)로부터 간접 관계(implicit relationships)를 자동으로 추론합니다. 계층적(Hierarchical), 전이적(Transitive), 상속 가능(Inheritable) 세 가지 추론 방식을 지원하며, SQL Recursive CTE 기반으로 고성능 추론을 제공합니다.

# Parent #Parent

* [Type System](./types/README.md) - 타입 시스템 카테고리
* [Pipeline Overview](./pipeline-overview.md) - 파이프라인 통합

# Siblings.Related #Siblings.Related

* [Edge Type Management](./edge-type-management.md) - 엣지 타입 관리
* [Type Registry](./types/README.md) - 타입 레지스트리

---

## 핵심 개념

### 추론이란?

**추론(Inference)**은 명시적으로 저장된 관계로부터 논리적으로 도출 가능한 관계를 자동으로 생성하는 과정입니다.

```
직접 관계: A imports B, B imports C
추론된 관계: A imports C (transitive)

직접 관계: ClassA extends ClassB, ClassB imports Library
추론된 관계: ClassA imports Library (inheritable)
```

### 왜 추론이 필요한가?

1. **완전한 의존성 그래프**: 직접적으로 표현되지 않은 의존성도 파악
2. **영향 분석**: 변경의 전파 범위를 정확하게 추적
3. **순환 의존성 검출**: 간접적인 순환 관계 탐지
4. **코드 검색 향상**: 간접적으로 연결된 코드 요소 발견

---

## 세 가지 추론 타입

### 1. Hierarchical Inference (계층적 추론)

엣지 타입의 계층 구조를 활용한 추론입니다. 자식 타입의 관계를 부모 타입으로도 조회할 수 있습니다.

**작동 원리**:
```
타입 계층:
depends_on (부모)
  ├─ imports (자식)
  │   ├─ imports_library
  │   └─ imports_file
  └─ calls (자식)

쿼리: "depends_on 관계 조회"
결과: imports, imports_library, imports_file, calls 모두 포함
```

**사용 사례**:
- 모든 의존성 관계 통합 조회 (`depends_on`)
- 모든 import 유형 통합 조회 (`imports`)
- 추상적인 관계 분석

### 2. Transitive Inference (전이적 추론)

A → B, B → C 관계가 있을 때, A → C 관계를 추론합니다.

**작동 원리**:
```
직접 관계:
  ServiceA depends_on ServiceB
  ServiceB depends_on ServiceC

추론된 관계:
  ServiceA depends_on ServiceC (depth: 2)
```

**사용 사례**:
- 간접 의존성 추적
- 변경 영향 범위 분석
- 순환 의존성 검출
- 의존성 체인 시각화

**성능 제어**:
```typescript
{
  maxPathLength: 10,        // 최대 경로 길이
  detectCycles: true,       // 순환 참조 감지
  relationshipTypes: ["depends_on", "imports"]  // 특정 타입만 전이
}
```

### 3. Inheritable Inference (상속 가능 추론)

클래스 상속 시 부모 클래스의 특정 관계가 자식 클래스에도 전파됩니다.

**작동 원리**:
```
직접 관계:
  ClassB extends ClassA (상속)
  ClassA imports Library (import, inheritable=true)

추론된 관계:
  ClassB imports Library (inherited from ClassA)
```

**사용 사례**:
- 상속 관계의 의존성 전파
- 클래스 계층의 전체 의존성 파악
- 리팩토링 영향 분석

---

## InferenceEngine API

### 초기화

```typescript
import { GraphDatabase } from './database/GraphDatabase';
import { InferenceEngine } from './database/inference/InferenceEngine';

const db = new GraphDatabase('./graph.db');
const engine = new InferenceEngine(db, {
  enableCache: true,                    // 캐시 활성화
  cacheSyncStrategy: 'lazy',            // lazy | eager | manual
  defaultMaxPathLength: 10,             // 기본 최대 경로 길이
  defaultMaxHierarchyDepth: undefined,  // 기본 계층 깊이 (무제한)
  enableCycleDetection: true            // 순환 참조 감지
});
```

### Hierarchical 추론

```typescript
// 기본 사용
const allImports = await engine.queryHierarchical('imports', {
  includeChildren: true,   // 자식 타입 포함 (imports_library, imports_file)
  includeParents: false,   // 부모 타입 포함 (depends_on)
  maxDepth: undefined      // 최대 깊이 (무제한)
});

// 결과 구조
interface InferredRelationship {
  fromNodeId: number;
  toNodeId: number;
  type: string;             // 추론된 관계 타입
  path: InferencePath;      // 추론 경로 정보
  inferredAt: Date;
  sourceFile?: string;
}
```

### Transitive 추론

```typescript
// 간접 의존성 추론
const indirectDeps = await engine.queryTransitive('depends_on', {
  maxPathLength: 5,        // 최대 5단계까지
  detectCycles: true,      // 순환 참조 검출
  relationshipTypes: ['depends_on', 'imports']  // 특정 타입만
});

// 경로 정보 확인
for (const inference of indirectDeps) {
  console.log(`Path depth: ${inference.path.depth}`);
  console.log(`Edge IDs: ${inference.path.edgeIds.join(' → ')}`);
  console.log(`Description: ${inference.path.description}`);
}
```

### Inheritable 추론

```typescript
// 상속된 관계 추론
const inheritedDeps = await engine.queryInheritable('imports', {
  parentRelationshipType: 'extends',  // 상속 관계 타입
  inheritableTypes: ['imports', 'uses'],  // 상속할 관계 타입
  maxInheritanceDepth: 3   // 최대 상속 깊이
});
```

### 통합 추론

```typescript
// 모든 추론 타입 적용
const result = await engine.runInference({
  hierarchical: true,
  transitive: true,
  inheritable: true,
  edgeTypes: ['depends_on', 'imports']
});

console.log(`Total inferences: ${result.inferences.length}`);
console.log(`Execution time: ${result.executionTime}ms`);
console.log(`Statistics:`, result.statistics);
```

---

## 추론 캐시 시스템

### 캐시 전략

#### 1. Lazy (지연 동기화)
```typescript
const engine = new InferenceEngine(db, {
  cacheSyncStrategy: 'lazy'
});

// 첫 추론 시 캐시 생성, 이후 캐시 사용
const result1 = await engine.queryTransitive('depends_on'); // 느림
const result2 = await engine.queryTransitive('depends_on'); // 빠름 (캐시)
```

**장점**: 메모리 효율적, 초기 로딩 빠름
**단점**: 첫 추론 시 느림

#### 2. Eager (즉시 동기화)
```typescript
const engine = new InferenceEngine(db, {
  cacheSyncStrategy: 'eager'
});

// 엣지 추가/삭제 시 즉시 캐시 업데이트
await db.addEdge({ ... });  // 캐시 자동 업데이트
```

**장점**: 항상 최신 상태, 추론 속도 일정
**단점**: 메모리 사용량 높음, 초기 로딩 느림

#### 3. Manual (수동 관리)
```typescript
const engine = new InferenceEngine(db, {
  cacheSyncStrategy: 'manual'
});

// 캐시 수동 업데이트
await engine.rebuildCache();
await engine.clearCache();
```

**장점**: 완전한 제어 가능
**단점**: 개발자가 직접 관리 필요

### 캐시 성능 최적화

```typescript
// 캐시 통계 확인
const stats = await engine.getCacheStatistics();
console.log(`Cached inferences: ${stats.cachedInferences}`);
console.log(`Average depth: ${stats.averageDepth}`);
console.log(`Max depth: ${stats.maxDepth}`);

// 캐시 히트율 모니터링
const hitRate = stats.cacheHits / (stats.cacheHits + stats.cacheMisses);
console.log(`Cache hit rate: ${(hitRate * 100).toFixed(2)}%`);
```

---

## 성능 최적화

### 1. 경로 길이 제한

```typescript
// 나쁜 예: 무제한 전이 추론 (성능 저하)
await engine.queryTransitive('depends_on', {
  maxPathLength: 999  // 매우 느림
});

// 좋은 예: 적절한 길이 제한
await engine.queryTransitive('depends_on', {
  maxPathLength: 5    // 대부분의 경우 충분
});
```

### 2. 타입 필터링

```typescript
// 나쁜 예: 모든 엣지 타입 추론
await engine.runInference({
  transitive: true
});

// 좋은 예: 필요한 타입만 추론
await engine.runInference({
  transitive: true,
  edgeTypes: ['depends_on']  // 특정 타입만
});
```

### 3. 인덱스 활용

```sql
-- 추론 성능 향상을 위한 인덱스
CREATE INDEX idx_edges_type_source ON edges(type, source_id);
CREATE INDEX idx_edges_type_target ON edges(type, target_id);
CREATE INDEX idx_inference_cache_nodes ON inference_cache(start_node_id, end_node_id);
```

---

## 실전 사용 예제

### 예제 1: 변경 영향 분석

파일 변경 시 영향 받는 모든 파일 찾기:

```typescript
async function analyzeChangeImpact(
  engine: InferenceEngine,
  changedFileId: number
): Promise<number[]> {
  // 직접 + 간접 의존성 모두 추론
  const inferences = await engine.queryTransitive('depends_on', {
    maxPathLength: 10,
    detectCycles: true
  });

  // 변경된 파일에 의존하는 모든 파일
  const affectedFiles = inferences
    .filter(inf => inf.toNodeId === changedFileId)
    .map(inf => inf.fromNodeId);

  return Array.from(new Set(affectedFiles));
}
```

### 예제 2: 순환 의존성 검출

```typescript
async function detectCircularDependencies(
  engine: InferenceEngine
): Promise<string[]> {
  const cycles: string[] = [];

  try {
    await engine.queryTransitive('depends_on', {
      maxPathLength: 50,
      detectCycles: true  // 순환 감지 활성화
    });
  } catch (error) {
    if (error.code === 'CYCLE_DETECTED') {
      // 순환 의존성 정보 추출
      cycles.push(error.cycle);
    }
  }

  return cycles;
}
```

### 예제 3: 클래스 계층 의존성

상속 관계를 고려한 전체 의존성 파악:

```typescript
async function getFullClassDependencies(
  engine: InferenceEngine,
  classNodeId: number
): Promise<InferredRelationship[]> {
  // 1. 클래스 자체의 직접 의존성
  const directDeps = await engine.queryHierarchical('depends_on', {
    includeChildren: true
  });

  // 2. 부모 클래스로부터 상속된 의존성
  const inheritedDeps = await engine.queryInheritable('depends_on', {
    parentRelationshipType: 'extends',
    maxInheritanceDepth: 5
  });

  // 3. 간접 의존성 (전이 추론)
  const transitiveDeps = await engine.queryTransitive('depends_on', {
    maxPathLength: 5
  });

  // 중복 제거 및 병합
  const allDeps = new Map<string, InferredRelationship>();

  for (const dep of [...directDeps, ...inheritedDeps, ...transitiveDeps]) {
    if (dep.fromNodeId === classNodeId) {
      const key = `${dep.fromNodeId}-${dep.toNodeId}-${dep.type}`;
      allDeps.set(key, dep);
    }
  }

  return Array.from(allDeps.values());
}
```

### 예제 4: 추론 결과 시각화

```typescript
async function visualizeInferencePath(
  engine: InferenceEngine,
  inference: InferredRelationship
): Promise<string> {
  const { path } = inference;

  // 경로 구성 노드 정보 조회
  const nodes = await Promise.all(
    [inference.fromNodeId, ...path.edgeIds, inference.toNodeId]
      .map(id => db.getNode(id))
  );

  // 경로 시각화
  const pathStr = nodes
    .map(node => node.identifier)
    .join(' → ');

  return `
Inference Type: ${path.inferenceType}
Depth: ${path.depth}
Path: ${pathStr}
Description: ${path.description}
  `.trim();
}
```

---

## 관련 파일

### 소스 코드

| 파일 | 설명 |
|------|------|
| `src/database/inference/InferenceEngine.ts` | 추론 엔진 메인 클래스 |
| `src/database/inference/InferenceTypes.ts` | 추론 시스템 타입 정의 |
| `src/database/inference/OptimizedInferenceEngine.ts` | 최적화된 추론 엔진 |
| `src/database/inference/RealTimeInference.ts` | 실시간 추론 시스템 |
| `src/database/inference/AdvancedInferenceSystem.ts` | 고급 추론 기능 |
| `src/database/inference/CustomInferenceRules.ts` | 사용자 정의 추론 규칙 |

### 문서

| 문서 | 설명 |
|------|------|
| [Edge Type Management](./edge-type-management.md) | 엣지 타입 관리 가이드 |
| [Edge Types](./types/edge-types.md) | 엣지 타입 분류 |
| [Type System](./types/README.md) | 전체 타입 시스템 개요 |

---

## Best Practices

### 1. 추론 범위 제한

```typescript
// ❌ 나쁜 예: 과도한 추론
await engine.runInference({
  hierarchical: true,
  transitive: true,
  inheritable: true,
  // 모든 타입, 무제한 깊이
});

// ✅ 좋은 예: 필요한 만큼만
await engine.runInference({
  transitive: true,
  edgeTypes: ['depends_on'],
  maxPathLength: 5
});
```

### 2. 캐시 전략 선택

- **소규모 프로젝트** (<1000 파일): Eager 캐싱
- **중규모 프로젝트** (1000-10000 파일): Lazy 캐싱
- **대규모 프로젝트** (>10000 파일): Manual 캐싱 + 주기적 갱신

### 3. 순환 의존성 처리

```typescript
// 순환 의존성을 별도로 처리
try {
  const inferences = await engine.queryTransitive('depends_on', {
    detectCycles: true
  });
} catch (error) {
  if (error.code === 'CYCLE_DETECTED') {
    console.warn(`Circular dependency detected: ${error.cycle}`);
    // 순환 의존성 경고 또는 자동 수정
  }
}
```

### 4. 추론 결과 검증

```typescript
// 추론 결과의 깊이와 개수 확인
const result = await engine.runInference({ transitive: true });

if (result.statistics.maxDepth > 10) {
  console.warn('Very deep inference detected, consider limiting path length');
}

if (result.inferences.length > 100000) {
  console.warn('Large number of inferences, consider caching strategy');
}
```

---

## Troubleshooting

### 문제 1: 추론이 너무 느림

**원인**: 무제한 경로 길이, 캐시 미사용

**해결**:
```typescript
// maxPathLength 제한
await engine.queryTransitive('depends_on', {
  maxPathLength: 5
});

// 캐시 활성화
const engine = new InferenceEngine(db, {
  enableCache: true,
  cacheSyncStrategy: 'lazy'
});
```

### 문제 2: 메모리 사용량이 높음

**원인**: Eager 캐싱, 과도한 추론 결과

**해결**:
```typescript
// Lazy 캐싱으로 변경
const engine = new InferenceEngine(db, {
  cacheSyncStrategy: 'lazy'
});

// 타입 필터링으로 추론 범위 축소
await engine.runInference({
  edgeTypes: ['depends_on'],  // 필요한 타입만
  maxPathLength: 5
});
```

### 문제 3: 추론 결과가 최신이 아님

**원인**: 캐시가 업데이트되지 않음

**해결**:
```typescript
// 캐시 재구축
await engine.rebuildCache();

// 또는 Eager 캐싱 사용
const engine = new InferenceEngine(db, {
  cacheSyncStrategy: 'eager'
});
```

---

**마지막 업데이트**: 2025-10-12
**작성자**: System Documentation Team
**버전**: 3.0.0
