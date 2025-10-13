---
id: "fractal/systems/types"
type: "catalog"
status: "active"
---

# Type System

**타입 시스템**: 노드 및 엣지 타입 정의

## 개요

Type System은 GraphDB의 Node Type과 Edge Type을 정의하여 노드가 무엇을 수식하는지, 엣지가 어떤 관계인지 명확히 식별합니다.

**Type은 노드와 엣지의 대상을 식별합니다.**

- **Node Type**: 노드가 **무엇을 수식하는지** 식별 (file, class, method, function 등)
- **Edge Type**: 관계가 **어떤 유형인지** 식별 (imports, extends, calls 등)

# Parent #Parent

* [Core Systems](../README.md) - 핵심 시스템 카테고리

# Children #Children

## 📐 타입 분류

* [Node Types](./node-types.md) - 노드 타입 분류 및 정의
* [Edge Types](./edge-types.md) - 엣지 타입 분류 및 계층
* [Semantic Tags](./semantic-tags.md) - 타입과 시맨틱 태그 매핑

# Siblings.Related #Siblings.Related

* [Architecture](../architecture/README.md) - 아키텍처 시스템
* [Parser System](../parsers/README.md) - 파서 시스템

---

## Type의 목적

**Node Type**: 대상 식별
- 파일을 수식: `type: "file"`
- 메서드를 수식: `type: "method"`
- 클래스를 수식: `type: "class"`
- 특정 심볼을 수식: `type: "function"`, `type: "variable"`

**Edge Type**: 관계 유형 식별
- Import 관계: `type: "imports"`
- 호출 관계: `type: "calls"`
- 상속 관계: `type: "extends"`

## Type vs Semantic Tags

```typescript
// Node Type: 대상 식별 (필수)
type: "class"              // "이 노드는 클래스를 수식한다"

// Semantic Tags: 복합적 의미 표현 (선택적)
// - 노드가 담고 있는 정보가 많을 때
// - 복합적인 의미를 가진 노드일 때
semanticTags: [
  "service-layer",         // 아키텍처 레이어
  "auth-domain",           // 비즈니스 도메인
  "public-api"             // 접근 범위
]
```

**핵심 차이점:**
- **Node Type**: "무엇을 수식하는가?" (What does it represent?) - 대상 식별 (필수)
- **Edge Type**: "어떤 관계인가?" (What kind of relationship?) - 관계 유형 (필수)
- **Semantic Tags**: "어떤 복합적 의미인가?" (What complex meaning?) - 추가 컨텍스트 (선택적)

---

## Type Registry 구현

### TypeScript Enum 정의

```typescript
// Node Type Enum
export enum NodeType {
  // File & Resource
  File = "file",
  ExternalResource = "external-resource",
  MissingFile = "missing-file",
  Library = "library",
  Package = "package",

  // Code Symbols (from SymbolKind)
  Class = "class",
  Interface = "interface",
  Function = "function",
  Method = "method",
  Property = "property",
  Field = "field",
  Variable = "variable",
  Constant = "constant",
  Type = "type",
  Enum = "enum",
  EnumMember = "enum-member",
  Constructor = "constructor",

  // Declarations
  Export = "export",
  Import = "import",

  // Documentation
  HeadingSymbol = "heading-symbol",
  Symbol = "symbol",

  // Error Types
  FileNotFound = "file_not_found",
  BrokenReference = "broken_reference"
}

// Edge Type Enum (이미 schema.sql에 정의됨)
export enum EdgeType {
  // Structural
  Contains = "contains",
  Declares = "declares",
  BelongsTo = "belongs_to",

  // Dependency
  DependsOn = "depends_on",
  Imports = "imports",
  ImportsLibrary = "imports_library",
  ImportsFile = "imports_file",
  ExportsTo = "exports_to",

  // Execution
  Calls = "calls",
  Instantiates = "instantiates",
  Uses = "uses",
  Accesses = "accesses",

  // Type System
  Extends = "extends",
  Implements = "implements",
  HasType = "has_type",
  Returns = "returns",
  Throws = "throws",

  // Modification
  Overrides = "overrides",
  Shadows = "shadows",
  AssignsTo = "assigns_to",

  // Documentation
  MdLink = "md-link",
  MdImage = "md-image",
  MdWikilink = "md-wikilink",
  MdSymbolRef = "md-symbol-ref",
  MdInclude = "md-include",
  MdCodeRef = "md-code-ref",
  MdAnchor = "md-anchor",
  MdHashtag = "md-hashtag",
  MdContainsHeading = "md-contains-heading",

  // Meta
  AnnotatedWith = "annotated_with",
  References = "references"
}
```

### Type Validation

```typescript
// Node Type 검증
export function isValidNodeType(type: string): type is NodeType {
  return Object.values(NodeType).includes(type as NodeType);
}

// Edge Type 검증
export function isValidEdgeType(type: string): type is EdgeType {
  return Object.values(EdgeType).includes(type as EdgeType);
}

// Semantic Tags 추천
export function getRecommendedSemanticTags(nodeType: NodeType): string[] {
  const recommendations: Record<NodeType, string[]> = {
    [NodeType.Class]: ["code/implementation", "code/abstract"],
    [NodeType.Interface]: ["code/interface", "spec/contract"],
    [NodeType.Function]: ["code/utility", "quality/pure"],
    [NodeType.File]: ["arch/*", "domain/*"],
    [NodeType.HeadingSymbol]: ["doc/*", "arch/*", "spec/*"],
    // ... 나머지 매핑
  };

  return recommendations[nodeType] || [];
}
```

---

## Type 계층 구조

### Node Type 계층

```
Node Types
├── File & Resource
│   ├── file
│   ├── external-resource
│   ├── missing-file
│   ├── library
│   └── package
├── Code Symbols
│   ├── class
│   ├── interface
│   ├── function
│   ├── method
│   ├── property
│   ├── field
│   ├── variable
│   ├── constant
│   ├── type
│   ├── enum
│   ├── enum-member
│   └── constructor
├── Declarations
│   ├── export
│   └── import
├── Documentation
│   ├── heading-symbol
│   └── symbol
└── Error Types
    ├── file_not_found
    └── broken_reference
```

### Edge Type 계층

```
Edge Types
├── Structural
│   ├── contains (transitive, inheritable)
│   ├── declares (inheritable)
│   └── belongs_to (transitive)
├── Dependency
│   ├── depends_on (transitive) [parent]
│   ├── imports → depends_on
│   ├── imports_library
│   ├── imports_file
│   └── exports_to
├── Execution
│   ├── calls → depends_on
│   ├── instantiates → depends_on
│   ├── uses → depends_on
│   └── accesses → depends_on
├── Type System
│   ├── extends → depends_on (inheritable)
│   ├── implements → depends_on (inheritable)
│   ├── has_type
│   ├── returns
│   └── throws
├── Modification
│   ├── overrides
│   ├── shadows
│   └── assigns_to
├── Documentation
│   ├── md-link (transitive)
│   ├── md-image
│   ├── md-wikilink (transitive)
│   ├── md-symbol-ref (transitive)
│   ├── md-include (transitive)
│   ├── md-code-ref
│   ├── md-anchor
│   ├── md-hashtag
│   └── md-contains-heading (hierarchical)
└── Meta
    ├── annotated_with
    └── references → depends_on
```

---

## Best Practices

### 1. Type 선택 가이드

**✅ Good**
```typescript
// 구체적이고 명확한 타입 사용
{
  type: "class",
  semanticTags: ["code/implementation", "arch/service"]
}

// 계층 구조 활용
{
  type: "method",
  semanticTags: ["access/public", "quality/async"]
}
```

**❌ Avoid**
```typescript
// 너무 일반적인 타입
{
  type: "code",  // ❌ 구체적이지 않음
  semanticTags: ["something"]
}

// Type과 중복되는 semantic tag
{
  type: "class",
  semanticTags: ["class", "code/class"]  // ❌ 중복
}
```

### 2. Type 확장 전략

새로운 도메인 특화 타입 추가:
```typescript
// 커스텀 Node Type 확장
export enum CustomNodeType {
  Component = "component",      // React 컴포넌트
  Hook = "hook",                // React Hook
  Middleware = "middleware",    // Express 미들웨어
  Model = "model",              // 데이터 모델
  Controller = "controller"     // 컨트롤러
}

// Semantic Tags로 추가 컨텍스트
{
  type: "component",
  semanticTags: ["arch/frontend", "pattern/container", "access/public"]
}
```

### 3. Migration Strategy

기존 string 타입을 Enum으로 전환:
```typescript
// Before
const node = {
  type: "class",  // string
  // ...
};

// After
const node = {
  type: NodeType.Class,  // enum
  // ...
};
```

---

## 참고

- **Type은 필수**: 모든 Node와 Edge는 반드시 type을 가져야 함
- **Semantic Tags는 선택**: type의 추가 컨텍스트를 제공하는 보조 수단
- **확장 가능**: 프로젝트 요구사항에 따라 새 타입 추가 가능
- **일관성 유지**: 타입 네이밍은 일관된 규칙 적용 (소문자, 하이픈 구분)

---

**Last Updated**: 2025-10-12
**Target Audience**: System Architects, Contributors
