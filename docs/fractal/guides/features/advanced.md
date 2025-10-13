---
id: "fractal/guides/features/advanced"
type: "guide"
status: "active"
---

# Advanced Features

**고급 기능**: 커스텀 쿼리, 실시간 추론, 고급 쿼리 시스템

# Parent #Parent

* [Feature Guides](./README.md) - 기능별 가이드 카테고리

## 🔍 고급 기능

### 1. 커스텀 쿼리 매핑

```typescript
// 커스텀 키 매핑 정의
const customMapping = {
  'my_imports': 'ts-import-sources',
  'my_functions': 'ts-function-definitions',
  'my_classes': 'ts-class-definitions'
};

// 커스텀 매핑으로 분석
const result = await analyzeFile(sourceCode, 'typescript', 'src/App.tsx', {
  mapping: customMapping
});

console.log('임포트:', result.customResults?.my_imports);
console.log('함수:', result.customResults?.my_functions);
console.log('클래스:', result.customResults?.my_classes);
```

### 2. 사용자 정의 추론 규칙

```typescript
import { CustomInferenceRuleEngine } from '@context-action/dependency-linker';

// 사용자 정의 규칙 생성
const customRule = {
  condition: {
    nodeType: 'Class',
    hasProperty: 'isAbstract',
    propertyValue: true
  },
  action: {
    type: 'create_relationship',
    relationshipType: 'can_be_extended',
    targetNodeType: 'Class'
  }
};

// 규칙 엔진 초기화
const ruleEngine = new CustomInferenceRuleEngine(db);
await ruleEngine.addRule(customRule);

// 규칙 실행
await ruleEngine.executeRules();
```

### 3. 실시간 추론

```typescript
import { RealTimeInferenceSystem } from '@context-action/dependency-linker';

// 실시간 추론 시스템 초기화
const realTimeEngine = new RealTimeInferenceSystem(db);

// 변경 이벤트 리스너
realTimeEngine.on('nodeAdded', async (nodeId) => {
  console.log(`새 노드 추가: ${nodeId}`);
  await realTimeEngine.processNodeAddition(nodeId);
});

realTimeEngine.on('relationshipAdded', async (relId) => {
  console.log(`새 관계 추가: ${relId}`);
  await realTimeEngine.processRelationshipAddition(relId);
});

// 실시간 모니터링 시작
await realTimeEngine.startMonitoring();
```

### 4. 고급 쿼리 시스템

```typescript
import { AdvancedQueryLanguage } from '@context-action/dependency-linker';

// GraphQL 쿼리
const graphqlQuery = `
  query GetDependencies($nodeId: ID!) {
    node(id: $nodeId) {
      dependencies {
        type
        target {
          name
          type
        }
      }
    }
  }
`;

const result = await queryEngine.executeGraphQL(graphqlQuery, { nodeId: 1 });

// 자연어 쿼리
const naturalQuery = "Find all classes that extend BaseClass and are used in test files";
const naturalResult = await queryEngine.executeNaturalLanguage(naturalQuery);
```

---

## 활용 시나리오

### 커스텀 쿼리 매핑
프로젝트별 명명 규칙에 맞춘 일관된 쿼리 키 사용

### 사용자 정의 추론
비즈니스 로직에 특화된 자동 관계 생성

### 실시간 추론
코드 변경 시 즉각적인 의존성 업데이트

### 고급 쿼리
복잡한 의존성 패턴 탐색 및 분석

# Dependencies #Dependencies

* [Core Guides](../core/README.md) - 기본 API 이해 필요
* [Inference Engine](./inference.md) - 추론 시스템 이해 권장

# Siblings.Related #Siblings.Related

* [Namespace Guide](./namespace.md) - 대규모 프로젝트 관리
* [Inference Engine](./inference.md) - 추론 시스템
* [Symbol Analysis](./symbol-analysis.md) - 심볼 분석

---

**Last Updated**: 2025-10-12
**Difficulty**: ⭐⭐⭐ Advanced
**Estimated Time**: 30 minutes
