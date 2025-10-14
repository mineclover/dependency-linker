---
rdfId: dependency-linker/docs/nextFractal/core/tags/functions.md
---

# Tag System Functions (Layer 3: Pure Logic)

**레이어 정의**: 순수 함수 로직 - "어떻게 처리"하는가 (부수효과 없음)

**의존성**: contracts.md (인터페이스), types.md (데이터 모델)

**피의존성**: effects.md, pipelines.md, flows.md

---

# Parent #Parent

* [Tag System Overview](./README.md) @type:specification

# Dependencies #Dependencies

* [Contracts](./contracts.md) @type:specification - 태그 인터페이스 정의
* [Types](./types.md) @type:specification - 데이터 모델

---

## Overview #Overview

이 문서는 Fractal Document System의 **순수 함수(Pure Functions)**를 명세합니다.

모든 함수는:
- **부수효과 없음** (No side effects): 파일 I/O, DB 접근, 네트워크 호출 없음
- **동일 입력 → 동일 출력** (Deterministic): 예측 가능한 동작
- **테스트 용이** (Testable): 단위 테스트 100% 커버리지 가능
- **합성 가능** (Composable): 작은 함수 → 큰 함수 조합 가능

**Layer 구분**:
- ✅ Layer 3 (functions.md): 순수 함수 (이 문서)
- ❌ Layer 4 (effects.md): 부수효과 함수 (파일 읽기, DB 쓰기 등)

---

## ParsingFunctions #ParsingFunctions

### parseHeadingTag

헤딩에서 Fractal 태그 추출

**함수 시그니처**:
```typescript
function parseHeadingTag(
  heading: string
): { tag: string; content: string } | null
```

**목적**:
- `## Heading #Tag` 형식에서 태그와 내용 분리
- contracts.md의 태그 형식 규칙 구현

**알고리즘**:
```typescript
/**
 * 헤딩에서 Fractal 태그 추출
 *
 * @param heading - 마크다운 헤딩 문자열 (예: "## Overview #Overview")
 * @returns { tag, content } 또는 null (태그 없으면)
 *
 * @example
 * parseHeadingTag("## Overview #Overview")
 * // => { tag: "Overview", content: "Overview" }
 *
 * @example
 * parseHeadingTag("## Just a Heading")
 * // => null
 */
function parseHeadingTag(
  heading: string
): { tag: string; content: string } | null {
  // 1. 헤딩 레벨 제거 (##, ###, 등)
  const withoutLevel = heading.replace(/^#+\s*/, "");

  // 2. 태그 패턴 매칭: 끝에 #TagName 형식
  const tagPattern = /^(.+?)\s+#([\w.]+)$/;
  const match = withoutLevel.match(tagPattern);

  if (!match) return null;

  const [, content, tag] = match;

  return {
    tag: tag.trim(),
    content: content.trim()
  };
}
```

**테스트 케이스**:
```typescript
// ✅ 기본 케이스
parseHeadingTag("## Overview #Overview")
// => { tag: "Overview", content: "Overview" }

// ✅ 다른 헤딩 레벨
parseHeadingTag("# Parent #Parent")
// => { tag: "Parent", content: "Parent" }

// ✅ Dot notation (Siblings)
parseHeadingTag("## Siblings.Before #Siblings.Before")
// => { tag: "Siblings.Before", content: "Siblings.Before" }

// ✅ 내용과 태그 다름
parseHeadingTag("## 개요 #Overview")
// => { tag: "Overview", content: "개요" }

// ❌ 태그 없음
parseHeadingTag("## Just Heading")
// => null

// ❌ 잘못된 형식
parseHeadingTag("## Heading#NoSpace")
// => null
```

**Edge Cases**:
```typescript
// Multiple spaces
parseHeadingTag("##   Overview   #Overview  ")
// => { tag: "Overview", content: "Overview" }

// 코드 펜스 안에서는 파싱 안됨 (호출자가 필터링 필요)
// "```markdown\n## Example #Example\n```"
// => 호출 전에 code fence 감지 필요
```

---

### parseMetadata

링크 메타데이터 파싱

**함수 시그니처**:
```typescript
function parseMetadata(
  metadataString: string,
  parsers: MetadataParser[]
): MetadataAttributes
```

**목적**:
- `@type:reference !required #relation:next @external:blog` 형식 파싱
- contracts.md#MetadataContract 구현

**알고리즘**:
```typescript
/**
 * 링크 메타데이터 파싱
 *
 * @param metadataString - 메타데이터 문자열 (예: "@type:reference !required")
 * @param parsers - 메타데이터 파서 배열 (우선순위순 정렬 필요)
 * @returns 파싱된 메타데이터 객체
 *
 * @example
 * parseMetadata("@type:implementation !required", DEFAULT_METADATA_PARSERS)
 * // => { type: "implementation", strength: "required" }
 */
function parseMetadata(
  metadataString: string,
  parsers: MetadataParser[]
): MetadataAttributes {
  const metadata: MetadataAttributes = {};

  // 공백으로 분리된 각 토큰 처리
  const tokens = metadataString.trim().split(/\s+/);

  for (const token of tokens) {
    // 우선순위 높은 파서부터 시도
    for (const parser of parsers) {
      const match = token.match(parser.pattern);
      if (match) {
        // 파서의 extract 함수로 메타데이터 추출
        const extracted = parser.extract(match);
        Object.assign(metadata, extracted);
        break; // 첫 매치로 중단
      }
    }
  }

  return metadata;
}
```

**테스트 케이스**:
```typescript
// ✅ @type
parseMetadata("@type:reference", parsers)
// => { type: "reference" }

// ✅ !strength
parseMetadata("!required", parsers)
// => { strength: "required" }

// ✅ #relation
parseMetadata("#relation:next", parsers)
// => { relation: "next" }

// ✅ @external
parseMetadata("@external:blog", parsers)
// => { external: "blog" }

// ✅ 조합
parseMetadata("@type:implementation !required #relation:previous", parsers)
// => { type: "implementation", strength: "required", relation: "previous" }

// ✅ 빈 문자열
parseMetadata("", parsers)
// => {}
```

---

### parseRelationshipLink

단일 관계 링크 파싱

**함수 시그니처**:
```typescript
function parseRelationshipLink(
  linkLine: string,
  parsers: MetadataParser[]
): RelationshipItem | null
```

**목적**:
- `* [Title](./url.md) @type:reference !required` 형식 파싱
- RelationshipItem 생성

**알고리즘**:
```typescript
/**
 * 단일 관계 링크 파싱
 *
 * @param linkLine - 링크 라인 (예: "* [Title](./url.md) @type:reference")
 * @param parsers - 메타데이터 파서 배열
 * @returns RelationshipItem 또는 null (파싱 실패 시)
 *
 * @example
 * parseRelationshipLink("* [Parent](./parent.md) @type:reference", parsers)
 * // => { url: "./parent.md", title: "Parent", metadata: { type: "reference" } }
 */
function parseRelationshipLink(
  linkLine: string,
  parsers: MetadataParser[]
): RelationshipItem | null {
  // 1. 리스트 마커 제거 (*, -, +)
  const withoutMarker = linkLine.replace(/^\s*[-*+]\s+/, "");

  // 2. 마크다운 링크 패턴: [title](url)
  const linkPattern = /\[([^\]]+)\]\(([^)]+)\)/;
  const linkMatch = withoutMarker.match(linkPattern);

  if (!linkMatch) return null;

  const [fullMatch, title, url] = linkMatch;

  // 3. 링크 뒤의 메타데이터 추출
  const afterLink = withoutMarker.substring(fullMatch.length).trim();

  // 4. 메타데이터 파싱
  const metadata = afterLink.length > 0
    ? parseMetadata(afterLink, parsers)
    : undefined;

  return {
    url: url.trim(),
    title: title.trim(),
    metadata
  };
}
```

**테스트 케이스**:
```typescript
// ✅ 기본 링크
parseRelationshipLink("* [Parent](./parent.md)", parsers)
// => { url: "./parent.md", title: "Parent" }

// ✅ 메타데이터 포함
parseRelationshipLink("* [Parent](./parent.md) @type:reference", parsers)
// => { url: "./parent.md", title: "Parent", metadata: { type: "reference" } }

// ✅ 다중 메타데이터
parseRelationshipLink(
  "* [Implementation](../../src/auth.ts) @type:implementation !required",
  parsers
)
// => {
//   url: "../../src/auth.ts",
//   title: "Implementation",
//   metadata: { type: "implementation", strength: "required" }
// }

// ✅ 외부 링크
parseRelationshipLink(
  "* [Paper](https://example.com/paper.pdf) @external:academic",
  parsers
)
// => {
//   url: "https://example.com/paper.pdf",
//   title: "Paper",
//   metadata: { external: "academic" }
// }

// ❌ 잘못된 형식
parseRelationshipLink("* Not a link", parsers)
// => null
```

---

## ValidationFunctions #ValidationFunctions

### validateCardinality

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
/**
 * 카디널리티 검증
 *
 * @param items - 관계 아이템 배열
 * @param cardinality - 카디널리티 규칙
 * @returns true if valid, false otherwise
 *
 * @example
 * validateCardinality([item1], "1") // => true (정확히 1개)
 * validateCardinality([], "1") // => false (0개는 불가)
 * validateCardinality([item1, item2], "0..1") // => false (최대 1개)
 */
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

### validateRelationships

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
/**
 * 전체 관계 검증
 *
 * @param relationships - 문서의 모든 관계
 * @param configs - 관계 타입 설정 배열
 * @param metadata - 문서 메타데이터 (선택적)
 * @returns 검증 결과 (에러/경고 포함)
 *
 * @example
 * validateRelationships(relationships, DEFAULT_RELATIONSHIP_TYPES, metadata)
 * // => { valid: true, errors: [], warnings: [] }
 */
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

### detectCircularDependency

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
/**
 * 순환 의존성 탐지 (DFS)
 *
 * @param graph - 노드 → 의존 노드 배열 맵
 * @param startNode - 탐색 시작 노드
 * @returns 순환 경로 배열 (없으면 null)
 *
 * @example
 * const graph = new Map([
 *   ["A", ["B"]],
 *   ["B", ["C"]],
 *   ["C", ["A"]] // A → B → C → A 순환
 * ]);
 * detectCircularDependency(graph, "A")
 * // => ["A", "B", "C", "A"]
 */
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

## TransformationFunctions #TransformationFunctions

### normalizeRelationshipItem

RelationshipItem 정규화

**함수 시그니처**:
```typescript
function normalizeRelationshipItem(
  item: RelationshipItem,
  baseDir: string
): RelationshipItem
```

**목적**:
- URL 정규화 (상대 경로 → 절대 경로)
- 메타데이터 기본값 설정

**알고리즘**:
```typescript
/**
 * RelationshipItem 정규화
 *
 * @param item - 원본 RelationshipItem
 * @param baseDir - 기준 디렉토리 (문서 위치)
 * @returns 정규화된 RelationshipItem
 *
 * @example
 * normalizeRelationshipItem(
 *   { url: "./parent.md", title: "Parent" },
 *   "/docs/features/"
 * )
 * // => { url: "/docs/parent.md", title: "Parent", metadata: { type: "reference" } }
 */
function normalizeRelationshipItem(
  item: RelationshipItem,
  baseDir: string
): RelationshipItem {
  const normalized: RelationshipItem = { ...item };

  // 1. 상대 경로 → 절대 경로 변환 (내부 링크만)
  if (!item.url.startsWith("http") && !item.url.startsWith("/")) {
    normalized.url = resolvePath(baseDir, item.url);
  }

  // 2. 메타데이터 기본값 설정
  if (!normalized.metadata) {
    normalized.metadata = {};
  }

  if (!normalized.metadata.type) {
    normalized.metadata.type = "reference"; // 기본값
  }

  return normalized;
}

/**
 * 경로 해석 헬퍼 (순수 함수)
 */
function resolvePath(base: string, relative: string): string {
  // "./" 제거
  const cleaned = relative.replace(/^\.\//, "");

  // "../" 처리
  const upCount = (relative.match(/\.\.\//g) || []).length;
  let baseParts = base.split("/").filter(Boolean);

  for (let i = 0; i < upCount; i++) {
    baseParts.pop();
  }

  const relativeParts = cleaned
    .replace(/^(\.\.\/)*/g, "")
    .split("/")
    .filter(Boolean);

  return "/" + [...baseParts, ...relativeParts].join("/");
}
```

**테스트 케이스**:
```typescript
// ✅ 상대 경로 정규화
normalizeRelationshipItem(
  { url: "./parent.md", title: "Parent" },
  "/docs/features/"
)
// => { url: "/docs/parent.md", title: "Parent", metadata: { type: "reference" } }

// ✅ "../" 처리
normalizeRelationshipItem(
  { url: "../../src/auth.ts", title: "Auth" },
  "/docs/features/auth/"
)
// => { url: "/src/auth.ts", title: "Auth", metadata: { type: "reference" } }

// ✅ 외부 링크는 그대로
normalizeRelationshipItem(
  { url: "https://example.com", title: "External" },
  "/docs/"
)
// => { url: "https://example.com", title: "External", metadata: { type: "reference" } }

// ✅ 메타데이터 기본값
normalizeRelationshipItem(
  { url: "./link.md", title: "Link", metadata: { strength: "required" } },
  "/docs/"
)
// => {
//   url: "/docs/link.md",
//   title: "Link",
//   metadata: { type: "reference", strength: "required" }
// }
```

---

### buildDependencyGraph

의존성 그래프 구축

**함수 시그니처**:
```typescript
function buildDependencyGraph(
  documents: Map<string, DocumentRelationships>
): Map<string, string[]>
```

**목적**:
- 여러 문서의 Dependencies 관계를 그래프로 변환
- 순환 의존성 탐지에 사용

**알고리즘**:
```typescript
/**
 * 의존성 그래프 구축
 *
 * @param documents - 문서 경로 → DocumentRelationships 맵
 * @returns 노드 → 의존 노드 배열 맵
 *
 * @example
 * const docs = new Map([
 *   ["/docs/a.md", { dependencies: [{ url: "/docs/b.md", ... }], ... }],
 *   ["/docs/b.md", { dependencies: [{ url: "/docs/c.md", ... }], ... }]
 * ]);
 * buildDependencyGraph(docs)
 * // => Map { "/docs/a.md" => ["/docs/b.md"], "/docs/b.md" => ["/docs/c.md"] }
 */
function buildDependencyGraph(
  documents: Map<string, DocumentRelationships>
): Map<string, string[]> {
  const graph = new Map<string, string[]>();

  for (const [docPath, relationships] of documents.entries()) {
    const deps = relationships.dependencies.map(item => item.url);
    graph.set(docPath, deps);
  }

  return graph;
}
```

**테스트 케이스**:
```typescript
// ✅ 기본 케이스
const docs = new Map([
  ["/docs/a.md", {
    dependencies: [{ url: "/docs/b.md", title: "B" }],
    // ... 나머지 필드
  }],
  ["/docs/b.md", {
    dependencies: [],
    // ...
  }]
]);

buildDependencyGraph(docs)
// => Map { "/docs/a.md" => ["/docs/b.md"], "/docs/b.md" => [] }

// ✅ 다중 의존성
const multiDeps = new Map([
  ["/docs/a.md", {
    dependencies: [
      { url: "/docs/b.md", title: "B" },
      { url: "/docs/c.md", title: "C" }
    ],
    // ...
  }]
]);

buildDependencyGraph(multiDeps)
// => Map { "/docs/a.md" => ["/docs/b.md", "/docs/c.md"] }
```

---

## QueryFunctions #QueryFunctions

### filterRelationshipsByMetadata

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
/**
 * 메타데이터 기반 관계 필터링
 *
 * @param items - RelationshipItem 배열
 * @param filter - 필터 조건 (메타데이터 부분 매칭)
 * @returns 필터 조건을 만족하는 아이템 배열
 *
 * @example
 * filterRelationshipsByMetadata(items, { type: "implementation" })
 * // => 구현체 링크만 반환
 *
 * @example
 * filterRelationshipsByMetadata(items, { strength: "required" })
 * // => 필수 링크만 반환
 */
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

### findTransitiveDependencies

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
/**
 * 전이적 의존성 탐색 (BFS)
 *
 * @param graph - 의존성 그래프
 * @param startNode - 시작 노드
 * @returns 모든 전이적 의존 노드 집합
 *
 * @example
 * const graph = new Map([
 *   ["A", ["B"]],
 *   ["B", ["C"]],
 *   ["C", []]
 * ]);
 * findTransitiveDependencies(graph, "A")
 * // => Set { "B", "C" }
 */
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

## UtilityFunctions #UtilityFunctions

### isInternalLink

내부 링크 판별

**함수 시그니처**:
```typescript
function isInternalLink(url: string): boolean
```

**알고리즘**:
```typescript
/**
 * 내부 링크 판별
 *
 * @param url - URL 문자열
 * @returns true if internal, false if external
 *
 * @example
 * isInternalLink("./parent.md") // => true
 * isInternalLink("../../src/auth.ts") // => true
 * isInternalLink("https://example.com") // => false
 */
function isInternalLink(url: string): boolean {
  return !url.startsWith("http://") && !url.startsWith("https://");
}
```

---

### extractTagFromHeading

헤딩 전체에서 태그만 추출

**함수 시그니처**:
```typescript
function extractTagFromHeading(heading: string): string | null
```

**알고리즘**:
```typescript
/**
 * 헤딩 전체에서 태그만 추출
 *
 * @param heading - 헤딩 문자열
 * @returns 태그명 (없으면 null)
 *
 * @example
 * extractTagFromHeading("## Overview #Overview") // => "Overview"
 * extractTagFromHeading("# Parent #Parent") // => "Parent"
 * extractTagFromHeading("## Just Heading") // => null
 */
function extractTagFromHeading(heading: string): string | null {
  const parsed = parseHeadingTag(heading);
  return parsed ? parsed.tag : null;
}
```

---

## CompositionExamples #CompositionExamples

### 함수 합성 패턴

**예시 1: 전체 문서 검증**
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

**예시 2: 필수 링크 추출**
```typescript
function extractRequiredLinks(
  relationships: DocumentRelationships
): RelationshipItem[] {
  const allItems = Object.values(relationships).flat();
  return filterRelationshipsByMetadata(allItems, { strength: "required" });
}
```

**예시 3: 구현 파일 목록**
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

---

*Last Updated: 2025-10-14*
*Layer: 3 (Functions)*
*Dependencies: contracts.md, types.md*
