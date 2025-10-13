---
id: "fractal/systems/edge-type-management"
type: "guide"
status: "active"
---

# Edge Type Management

**엣지 타입 관리**: 노드 간 관계 유형의 생명주기 및 계층 구조 관리

## 개요

Edge Type Management는 dependency-linker의 엣지 타입 시스템을 관리하는 핵심 컴포넌트입니다. `OptimizedEdgeTypeManager`를 통해 엣지 타입의 등록, 조회, 업데이트, 삭제 및 계층 구조 관리를 담당합니다.

# Parent #Parent

* [Type System](./types/README.md) - 타입 시스템 카테고리
* [Pipeline Overview](./pipeline-overview.md) - 파이프라인 통합

# Siblings.Related #Siblings.Related

* [Edge Types](./types/edge-types.md) - 엣지 타입 분류
* [Type Registry](./types/README.md) - 타입 레지스트리
* [Inference System](./inference-system.md) - 추론 시스템

---

## 핵심 컴포넌트

### OptimizedEdgeTypeManager

엣지 타입 관리의 중앙 컨트롤러로, 다음 3개의 핵심 모듈로 구성됩니다:

```typescript
class OptimizedEdgeTypeManager {
  private edgeTypeCore: EdgeTypeCore;              // 엣지 타입 CRUD
  private inferenceRuleManager: InferenceRuleManager;  // 추론 규칙 관리
  private validationRuleManager: ValidationRuleManager; // 검증 규칙 관리
}
```

**위치**: `src/database/types/OptimizedEdgeTypeManager.ts`

---

## Edge Type 생명주기

### 1. Edge Type 등록

새로운 엣지 타입을 시스템에 등록합니다.

```typescript
// EdgeTypeDefinition 구조
interface EdgeTypeDefinition {
  type: string;              // 엣지 타입 이름 (예: "imports", "calls")
  description?: string;      // 엣지 타입 설명
  parentType?: string;       // 부모 엣지 타입 (계층 구조)
  transitive?: boolean;      // 전이적 관계 여부
  inheritable?: boolean;     // 상속 가능 여부
  priority?: number;         // 우선순위 (낮을수록 높은 우선순위)
  metadata?: Record<string, unknown>; // 추가 메타데이터
}

// 엣지 타입 등록 예제
manager.registerEdgeType({
  type: "imports_library",
  description: "라이브러리 import 관계",
  parentType: "depends_on",
  transitive: true,
  priority: 10
});
```

### 2. Edge Type 조회

등록된 엣지 타입을 조회합니다.

```typescript
// 단일 엣지 타입 조회
const importType = manager.getEdgeType("imports_library");

// 모든 엣지 타입 조회
const allTypes = manager.getAllEdgeTypes();

// 우선순위별 조회
const priorityTypes = manager.getEdgeTypesByPriority();

// 자식 엣지 타입 조회
const children = manager.getChildEdgeTypes("depends_on");
// Returns: ["imports", "imports_library", "imports_file", "calls", ...]
```

### 3. Edge Type 업데이트

기존 엣지 타입의 속성을 수정합니다.

```typescript
// 부분 업데이트
manager.updateEdgeType("imports_library", {
  description: "Updated: 라이브러리 import 관계",
  priority: 5
});
```

### 4. Edge Type 삭제

더 이상 사용하지 않는 엣지 타입을 제거합니다.

```typescript
// 엣지 타입 삭제
const removed = manager.removeEdgeType("obsolete_type");
// Returns: true if successful
```

---

## 계층 구조 관리

### Parent Type 지정

엣지 타입은 계층 구조를 가질 수 있습니다. 하위 타입은 상위 타입의 속성을 상속받습니다.

```typescript
// 계층 구조 예제
manager.registerEdgeType({
  type: "depends_on",      // 최상위 타입
  transitive: true
});

manager.registerEdgeType({
  type: "imports",
  parentType: "depends_on", // depends_on 상속
  inheritable: true
});

manager.registerEdgeType({
  type: "imports_library",
  parentType: "imports",    // imports 상속 (depends_on도 간접 상속)
  priority: 10
});
```

**계층 구조 조회**:

```typescript
const hierarchy = manager.getEdgeTypeHierarchy();
// Returns:
// {
//   "depends_on": ["imports", "calls", "uses"],
//   "imports": ["imports_library", "imports_file"],
//   "calls": ["instantiates"]
// }
```

### Transitive (전이적) 속성

전이적 엣지 타입은 간접 관계도 추론합니다.

```
A imports B
B imports C
→ A imports C (transitive)
```

### Inheritable (상속 가능) 속성

상속 가능한 엣지 타입은 클래스 상속 시 자식 클래스에도 전파됩니다.

```
ClassA imports LibX (inheritable)
ClassB extends ClassA
→ ClassB imports LibX (inherited)
```

---

## 추론 규칙 관리

엣지 타입 간의 추론 규칙을 정의하고 관리합니다.

### 추론 규칙 추가

```typescript
interface InferenceRule {
  ruleId: string;
  fromEdgeType: string;
  toEdgeType: string;
  condition?: (edge: GraphEdge) => boolean;
  description?: string;
}

// 추론 규칙 등록
manager.addInferenceRule({
  ruleId: "imports-to-depends",
  fromEdgeType: "imports",
  toEdgeType: "depends_on",
  description: "imports 관계는 depends_on 관계를 추론함"
});
```

### 추론 규칙 조회

```typescript
// 단일 규칙 조회
const rule = manager.getInferenceRule("imports-to-depends");

// 모든 규칙 조회
const allRules = manager.getAllInferenceRules();

// 특정 엣지 타입의 규칙 조회
const importRules = manager.getInferenceRulesForType("imports");
```

---

## 검증 규칙 관리

엣지 생성 시 적용할 검증 규칙을 관리합니다.

### 검증 규칙 추가

```typescript
interface ValidationRule {
  ruleId: string;
  edgeType: string;
  validate: (edge: GraphEdge) => boolean;
  errorMessage?: string;
}

// 검증 규칙 등록
manager.addValidationRule({
  ruleId: "no-self-import",
  edgeType: "imports",
  validate: (edge) => edge.source !== edge.target,
  errorMessage: "Cannot import self"
});
```

### 검증 규칙 조회

```typescript
// 단일 규칙 조회
const rule = manager.getValidationRule("no-self-import");

// 모든 규칙 조회
const allRules = manager.getAllValidationRules();

// 특정 엣지 타입의 규칙 조회
const importValidations = manager.getValidationRulesForType("imports");
```

---

## 실전 사용 예제

### 예제 1: 새로운 엣지 타입 추가

프로젝트에 새로운 "subscribes_to" 엣지 타입을 추가하는 경우:

```typescript
// 1. 엣지 타입 등록
manager.registerEdgeType({
  type: "subscribes_to",
  description: "이벤트 구독 관계",
  parentType: "depends_on",
  transitive: false,
  priority: 15
});

// 2. 추론 규칙 추가
manager.addInferenceRule({
  ruleId: "subscribe-depends",
  fromEdgeType: "subscribes_to",
  toEdgeType: "depends_on",
  description: "구독 관계는 의존성을 의미함"
});

// 3. 검증 규칙 추가
manager.addValidationRule({
  ruleId: "valid-subscriber",
  edgeType: "subscribes_to",
  validate: (edge) => {
    // 이벤트 소스만 구독 가능
    return edge.target.type === "event" || edge.target.type === "stream";
  },
  errorMessage: "Can only subscribe to events or streams"
});
```

### 예제 2: 계층 구조 탐색

특정 엣지 타입의 전체 계층을 탐색:

```typescript
function getFullHierarchy(manager: OptimizedEdgeTypeManager, typeName: string): string[] {
  const hierarchy: string[] = [typeName];
  const children = manager.getChildEdgeTypes(typeName);

  for (const child of children) {
    hierarchy.push(...getFullHierarchy(manager, child.type));
  }

  return hierarchy;
}

const dependsOnHierarchy = getFullHierarchy(manager, "depends_on");
// Returns: ["depends_on", "imports", "imports_library", "imports_file", "calls", ...]
```

### 예제 3: 엣지 타입 마이그레이션

기존 엣지 타입의 속성 변경 시:

```typescript
// 1. 기존 타입 조회
const oldType = manager.getEdgeType("old_import");

// 2. 새로운 타입으로 교체
if (oldType) {
  // 새 타입 등록
  manager.registerEdgeType({
    ...oldType,
    type: "new_import",
    description: "Updated import type with enhanced properties"
  });

  // 기존 타입 삭제 (데이터베이스 마이그레이션 후)
  manager.removeEdgeType("old_import");
}
```

---

## API 레퍼런스

### EdgeTypeManager 메서드

| 메서드 | 설명 | 반환 타입 |
|--------|------|----------|
| `registerEdgeType(definition)` | 엣지 타입 등록 | `void` |
| `getEdgeType(type)` | 엣지 타입 조회 | `EdgeTypeDefinition \| undefined` |
| `getAllEdgeTypes()` | 모든 엣지 타입 조회 | `EdgeTypeDefinition[]` |
| `removeEdgeType(type)` | 엣지 타입 삭제 | `boolean` |
| `hasEdgeType(type)` | 존재 여부 확인 | `boolean` |
| `getEdgeTypesByPriority()` | 우선순위별 조회 | `EdgeTypeDefinition[]` |
| `getChildEdgeTypes(parentType)` | 자식 타입 조회 | `EdgeTypeDefinition[]` |
| `updateEdgeType(type, updates)` | 부분 업데이트 | `boolean` |
| `getEdgeTypeHierarchy()` | 계층 구조 조회 | `Record<string, string[]>` |

### InferenceRule 메서드

| 메서드 | 설명 | 반환 타입 |
|--------|------|----------|
| `addInferenceRule(rule)` | 추론 규칙 추가 | `void` |
| `getInferenceRule(ruleId)` | 추론 규칙 조회 | `InferenceRule \| undefined` |
| `getAllInferenceRules()` | 모든 추론 규칙 조회 | `InferenceRule[]` |
| `getInferenceRulesForType(type)` | 타입별 추론 규칙 조회 | `InferenceRule[]` |

### ValidationRule 메서드

| 메서드 | 설명 | 반환 타입 |
|--------|------|----------|
| `addValidationRule(rule)` | 검증 규칙 추가 | `void` |
| `getValidationRule(ruleId)` | 검증 규칙 조회 | `ValidationRule \| undefined` |
| `getAllValidationRules()` | 모든 검증 규칙 조회 | `ValidationRule[]` |
| `getValidationRulesForType(type)` | 타입별 검증 규칙 조회 | `ValidationRule[]` |

---

## 관련 파일

### 소스 코드

| 파일 | 설명 |
|------|------|
| `src/database/types/OptimizedEdgeTypeManager.ts` | Edge Type Manager 메인 클래스 |
| `src/database/types/core/EdgeTypeCore.ts` | Edge Type CRUD 로직 |
| `src/database/types/core/InferenceRuleManager.ts` | 추론 규칙 관리 |
| `src/database/types/core/ValidationRuleManager.ts` | 검증 규칙 관리 |
| `src/database/types/TypeRegistry.ts` | 타입 레지스트리 |

### 문서

| 문서 | 설명 |
|------|------|
| [Edge Types](./types/edge-types.md) | 엣지 타입 분류 및 정의 |
| [Inference System](./inference-system.md) | 추론 시스템 가이드 |
| [Type System](./types/README.md) | 전체 타입 시스템 개요 |

---

## Best Practices

### 1. Edge Type 명명 규칙

- **동사 형태 사용**: `imports`, `calls`, `extends` (명사: `import`, `call`, `extend` ❌)
- **명확한 의미**: `imports_library` vs `imports` (더 구체적)
- **snake_case 사용**: `imports_file`, `depends_on`

### 2. 계층 구조 설계

- **최상위 타입 최소화**: `depends_on`, `contains`, `declares` 등 핵심 관계만
- **일관된 parent 지정**: 같은 성격의 타입은 같은 parent 사용
- **과도한 depth 지양**: 3단계 이내로 계층 구조 유지

### 3. 추론 규칙 관리

- **명확한 ruleId**: `imports-to-depends`, `extends-inherits-imports`
- **조건부 추론 활용**: 필요한 경우만 추론되도록 condition 사용
- **순환 추론 방지**: 무한 루프를 유발하는 규칙 조합 지양

### 4. 검증 규칙 설정

- **필수 제약조건만**: 성능 영향을 고려해 꼭 필요한 검증만 추가
- **명확한 에러 메시지**: 검증 실패 시 원인을 쉽게 파악할 수 있도록
- **타입별 검증 분리**: 각 엣지 타입별로 독립적인 검증 규칙 정의

---

## Troubleshooting

### 문제 1: Edge Type이 조회되지 않음

**원인**: 엣지 타입이 등록되지 않았거나 잘못된 이름 사용

**해결**:
```typescript
// 등록 여부 확인
if (!manager.hasEdgeType("my_edge_type")) {
  console.error("Edge type not registered");
}

// 모든 등록된 타입 확인
console.log(manager.getAllEdgeTypes().map(t => t.type));
```

### 문제 2: 추론 규칙이 적용되지 않음

**원인**: 추론 규칙의 fromEdgeType이 실제 엣지 타입과 일치하지 않음

**해결**:
```typescript
// 추론 규칙 확인
const rules = manager.getInferenceRulesForType("imports");
console.log("Inference rules:", rules);
```

### 문제 3: 검증 실패로 엣지 생성 불가

**원인**: 검증 규칙의 조건을 만족하지 못함

**해결**:
```typescript
// 검증 규칙 확인
const rules = manager.getValidationRulesForType("imports");
for (const rule of rules) {
  console.log(`Rule ${rule.ruleId}: ${rule.errorMessage}`);
}
```

---

**마지막 업데이트**: 2025-10-12
**작성자**: System Documentation Team
**버전**: 3.0.0
