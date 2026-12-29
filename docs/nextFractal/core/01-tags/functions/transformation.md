---
rdfId: dependency-linker/docs/nextFractal/core/tags/functions/transformation.md
id: transformation-functions
type: specification
status: stable
version: 1.0.0
---

# Transformation Functions

데이터 정규화 및 변환 함수 명세

# Parent #Parent

* [Tag System Functions](../functions.md) @type:specification

# Dependencies #Dependencies

* [Types](../types.md) @type:specification - RelationshipItem, DocumentRelationships

---

## normalizeRelationshipItem #normalizeRelationshipItem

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

## buildDependencyGraph #buildDependencyGraph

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

*Last Updated: 2025-10-14*
