---
id: "fractal/guides/core/basic-usage"
type: "guide"
status: "active"
---

# Basic Usage

**기본 사용법**: 데이터베이스 조작 및 핵심 기능

# Parent #Parent

* [Core Guides](./README.md) - 핵심 가이드 카테고리

## 🔧 기본 사용법

### 1. 데이터베이스 초기화

```typescript
import { GraphDatabase } from '@context-action/dependency-linker';

// 데이터베이스 생성
const db = new GraphDatabase('my-project.db');

// 초기화
await db.initialize();

console.log('✅ 데이터베이스 초기화 완료');
```

### 2. 파일 분석 및 저장

```typescript
// 파일 분석
const result = await analyzeFile(sourceCode, 'typescript', 'src/User.ts');

// 노드 저장
const nodeId = await db.upsertNode({
  identifier: 'my-project/src/User.ts#Class:User',
  type: 'Class',
  name: 'User',
  sourceFile: 'src/User.ts',
  language: 'typescript',
  semanticTags: ['model', 'entity']
});

console.log(`저장된 노드 ID: ${nodeId}`);
```

### 3. 관계 생성

```typescript
// 두 노드 간의 관계 생성
const relationshipId = await db.upsertRelationship({
  fromNodeId: userNodeId,
  toNodeId: serviceNodeId,
  type: 'imports',
  properties: { importPath: './UserService' },
  weight: 1.0
});

console.log(`생성된 관계 ID: ${relationshipId}`);
```

### 4. 데이터 조회

```typescript
// 모든 클래스 노드 조회
const classes = await db.findNodes({ nodeTypes: ['Class'] });
console.log(`발견된 클래스: ${classes.length}개`);

// 특정 파일의 노드들 조회
const fileNodes = await db.findNodes({
  sourceFiles: ['src/User.ts']
});

// 관계 조회
const relationships = await db.findRelationships({
  types: ['imports']
});
console.log(`발견된 임포트: ${relationships.length}개`);
```

---

## 다음 단계

기본 사용법을 익혔다면:

1. **[Examples](./examples.md)** - 실전 예제로 패턴 학습
2. **[Namespace Guide](../features/namespace.md)** - 대규모 프로젝트 관리
3. **[Inference Engine](../features/inference.md)** - 자동 의존성 추론

# Dependencies #Dependencies

* [Getting Started](./getting-started.md) - 설치 및 초기 설정 필요

# Siblings.Related #Siblings.Related

* [Getting Started](./getting-started.md) - 설치 가이드
* [Examples](./examples.md) - 실전 예제
* [API Reference](../../api/api.md) - 완전한 API 레퍼런스

---

**Last Updated**: 2025-10-12
**Difficulty**: ⭐⭐ Intermediate
**Estimated Time**: 20 minutes
