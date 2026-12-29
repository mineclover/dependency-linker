---
rdfId: dependency-linker/docs/nextFractal/core/tags/functions/composition.md
id: composition-examples
type: specification
status: stable
version: 1.0.0
---

# Composition Examples

함수 합성 패턴 및 실전 예제

# Parent #Parent

* [Tag System Functions](../functions.md) @type:specification

# Dependencies #Dependencies

* [Parsing Functions](./parsing.md) @type:specification
* [Validation Functions](./validation.md) @type:specification
* [Transformation Functions](./transformation.md) @type:specification
* [Query Functions](./query.md) @type:specification
* [Utility Functions](./utility.md) @type:specification

---

## 함수 합성 원칙 #CompositionPrinciples

### 1. Small Functions First
- 작은 순수 함수들을 먼저 정의
- 각 함수는 하나의 책임만 수행
- 테스트와 재사용이 용이

### 2. Compose to Solve Complex Problems
- 작은 함수들을 조합하여 복잡한 문제 해결
- 순수 함수 조합도 순수 함수
- 예측 가능하고 테스트 가능

### 3. Progressive Enhancement
- 단계적으로 기능 추가
- 각 단계마다 검증
- 에러 처리는 마지막 단계에서

---

## 패턴 1: 전체 문서 검증 #FullDocumentValidation

**시나리오**: 문서가 모든 검증 규칙을 만족하는지 확인

**함수 합성**:
```typescript
function validateDocument(
  document: FractalDocument,
  configs: RelationshipTypeConfig[]
): ValidationResult {
  // Step 1: 카디널리티 검증
  const cardinalityResult = validateRelationships(
    document.relationships,
    configs,
    document.metadata
  );

  // Step 2: 순환 의존성 검증
  const deps = buildDependencyGraph(
    new Map([[document.filePath, document.relationships]])
  );

  const cycle = detectCircularDependency(deps, document.filePath);

  if (cycle) {
    cardinalityResult.errors.push({
      rule: "no-circular-deps",
      message: `Circular dependency detected: ${cycle.join(" → ")}`,
      level: "error"
    });
    cardinalityResult.valid = false;
  }

  return cardinalityResult;
}
```

**사용된 함수**:
- `validateRelationships()` - validation.md
- `buildDependencyGraph()` - transformation.md
- `detectCircularDependency()` - validation.md

---

## 패턴 2: 필수 링크 추출 #RequiredLinksExtraction

**시나리오**: 모든 관계 타입에서 !required 링크만 추출

**함수 합성**:
```typescript
function extractRequiredLinks(
  relationships: DocumentRelationships
): RelationshipItem[] {
  const allItems = Object.values(relationships).flat();
  return filterRelationshipsByMetadata(allItems, { strength: "required" });
}
```

**사용된 함수**:
- `filterRelationshipsByMetadata()` - query.md

**사용 예시**:
```typescript
const relationships = {
  parent: [{ url: "./parent.md", title: "Parent", metadata: { strength: "required" } }],
  children: [
    { url: "./child1.md", title: "Child 1", metadata: { strength: "required" } },
    { url: "./child2.md", title: "Child 2", metadata: { strength: "optional" } }
  ],
  // ...
};

const requiredLinks = extractRequiredLinks(relationships);
// => [parent, child1] (child2는 제외)
```

---

## 패턴 3: 구현 파일 목록 #ImplementationFilesList

**시나리오**: Implements 관계에서 실제 구현 파일 경로만 추출

**함수 합성**:
```typescript
function getImplementationFiles(
  relationships: DocumentRelationships
): string[] {
  const implItems = relationships.implements;
  const codeItems = filterRelationshipsByMetadata(implItems, {
    type: "implementation"
  });

  return codeItems
    .filter(item => isInternalLink(item.url))
    .map(item => item.url);
}
```

**사용된 함수**:
- `filterRelationshipsByMetadata()` - query.md
- `isInternalLink()` - utility.md

**사용 예시**:
```typescript
const relationships = {
  implements: [
    { url: "../../src/parser.ts", title: "Parser", metadata: { type: "implementation" } },
    { url: "https://github.com/example", title: "Reference", metadata: { type: "reference" } },
    { url: "../../src/validator.ts", title: "Validator", metadata: { type: "implementation" } }
  ],
  // ...
};

const files = getImplementationFiles(relationships);
// => ["../../src/parser.ts", "../../src/validator.ts"]
// (외부 링크는 제외)
```

---

## 패턴 4: 경로 정규화 파이프라인 #PathNormalizationPipeline

**시나리오**: 문서의 모든 링크를 절대 경로로 정규화

**함수 합성**:
```typescript
function normalizeDocumentLinks(
  relationships: DocumentRelationships,
  baseDir: string
): DocumentRelationships {
  const normalized: DocumentRelationships = {
    parent: relationships.parent.map(item =>
      normalizeRelationshipItem(item, baseDir)
    ),
    children: relationships.children.map(item =>
      normalizeRelationshipItem(item, baseDir)
    ),
    dependencies: relationships.dependencies.map(item =>
      normalizeRelationshipItem(item, baseDir)
    ),
    // ... 나머지 필드들
  };

  return normalized;
}
```

**사용된 함수**:
- `normalizeRelationshipItem()` - transformation.md

---

## 패턴 5: 전이적 의존성 분석 #TransitiveDependencyAnalysis

**시나리오**: 여러 문서의 의존성 그래프를 구축하고 전이적 의존성 찾기

**함수 합성**:
```typescript
function analyzeTransitiveDependencies(
  documents: Map<string, DocumentRelationships>,
  targetDoc: string
): {
  directDeps: string[];
  transitiveDeps: Set<string>;
  circularDeps: string[] | null;
} {
  // Step 1: 의존성 그래프 구축
  const graph = buildDependencyGraph(documents);

  // Step 2: 직접 의존성
  const directDeps = graph.get(targetDoc) || [];

  // Step 3: 전이적 의존성
  const transitiveDeps = findTransitiveDependencies(graph, targetDoc);

  // Step 4: 순환 의존성 탐지
  const circularDeps = detectCircularDependency(graph, targetDoc);

  return {
    directDeps,
    transitiveDeps,
    circularDeps
  };
}
```

**사용된 함수**:
- `buildDependencyGraph()` - transformation.md
- `findTransitiveDependencies()` - query.md
- `detectCircularDependency()` - validation.md

**사용 예시**:
```typescript
const documents = new Map([
  ["/docs/a.md", { dependencies: [{ url: "/docs/b.md", title: "B" }], /* ... */ }],
  ["/docs/b.md", { dependencies: [{ url: "/docs/c.md", title: "C" }], /* ... */ }],
  ["/docs/c.md", { dependencies: [], /* ... */ }]
]);

const analysis = analyzeTransitiveDependencies(documents, "/docs/a.md");
// => {
//   directDeps: ["/docs/b.md"],
//   transitiveDeps: Set { "/docs/b.md", "/docs/c.md" },
//   circularDeps: null
// }
```

---

## 패턴 6: 메타데이터 기반 링크 그룹화 #MetadataBasedGrouping

**시나리오**: 메타데이터 타입별로 링크를 그룹화

**함수 합성**:
```typescript
function groupLinksByType(
  items: RelationshipItem[]
): Map<string, RelationshipItem[]> {
  const groups = new Map<string, RelationshipItem[]>();

  for (const item of items) {
    const type = item.metadata?.type || "unknown";

    if (!groups.has(type)) {
      groups.set(type, []);
    }

    groups.get(type)!.push(item);
  }

  return groups;
}

// 특정 타입만 추출하는 헬퍼
function getLinksOfType(
  items: RelationshipItem[],
  type: string
): RelationshipItem[] {
  return filterRelationshipsByMetadata(items, { type });
}
```

**사용된 함수**:
- `filterRelationshipsByMetadata()` - query.md

---

*Last Updated: 2025-10-14*
