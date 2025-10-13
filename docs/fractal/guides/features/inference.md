---
id: "fractal/guides/features/inference"
type: "guide"
status: "active"
---

# Inference Engine

**추론 시스템**: 자동 의존성 추론 및 관계 분석

# Parent #Parent

* [Feature Guides](./README.md) - 기능별 가이드 카테고리

## 🧠 추론 시스템 사용

### 1. 기본 추론 엔진

```typescript
import { InferenceEngine } from '@context-action/dependency-linker';

// 추론 엔진 초기화
const engine = new InferenceEngine(db, {
  enableCache: true,
  cacheSyncStrategy: 'lazy',
  defaultMaxPathLength: 10,
  enableCycleDetection: true
});

console.log('✅ 추론 엔진 초기화 완료');
```

### 2. 계층적 추론

```typescript
// 모든 imports 관계 조회 (imports_file, imports_package 포함)
const imports = await engine.queryHierarchical('imports', {
  includeChildren: true,
  maxDepth: 3
});

console.log(`발견된 임포트: ${imports.length}개`);

// 각 관계의 상세 정보
imports.forEach(rel => {
  console.log(`${rel.fromNodeId} → ${rel.toNodeId} (${rel.type})`);
});
```

### 3. 전이적 추론

```typescript
// A→B→C 체인에서 A→C 관계 추론
const transitive = await engine.queryTransitive(nodeId, 'depends_on', {
  maxPathLength: 10,
  detectCycles: true,
  includeIntermediate: false
});

console.log(`전이적 의존성: ${transitive.length}개`);

// 경로 정보 확인
transitive.forEach(rel => {
  console.log(`경로: ${rel.path.edgeIds.join(' → ')} (깊이: ${rel.path.depth})`);
});
```

### 4. 상속 가능한 추론

```typescript
// File contains Class, Class declares Method → File declares Method
const inheritable = await engine.queryInheritable(nodeId, 'contains', 'declares', {
  maxDepth: 5,
  includeIntermediate: false
});

console.log(`상속된 관계: ${inheritable.length}개`);
```

### 5. 모든 추론 실행

```typescript
// 특정 노드에 대한 모든 추론 실행
const allInferences = await engine.inferAll(nodeId);

console.log(`계층적: ${allInferences.hierarchical.length}개`);
console.log(`전이적: ${allInferences.transitive.length}개`);
console.log(`상속 가능: ${allInferences.inheritable.length}개`);
```

---

## 추론 규칙

### 계층적 추론 (Hierarchical)
- 상위 타입 조회 시 하위 타입 자동 포함
- 예: `imports` 조회 시 `imports_file`, `imports_package` 포함

### 전이적 추론 (Transitive)
- A→B, B→C 관계에서 A→C 자동 추론
- 순환 의존성 탐지 및 처리

### 상속 가능한 추론 (Inheritable)
- 컨테이너 관계와 선언 관계 결합
- 예: File contains Class, Class declares Method → File declares Method

# Dependencies #Dependencies

* [Core Guides](../core/README.md) - 기본 API 이해 필요
* [Core Systems](../../systems/README.md) - 타입 시스템 이해 권장

# Siblings.Related #Siblings.Related

* [Namespace Guide](./namespace.md) - 배치 분석과 결합
* [Symbol Analysis](./symbol-analysis.md) - 심볼 추론
* [Type System](../../systems/type-system.md) - 타입 계층 구조

---

**Last Updated**: 2025-10-12
**Difficulty**: ⭐⭐⭐ Advanced
**Estimated Time**: 25 minutes
