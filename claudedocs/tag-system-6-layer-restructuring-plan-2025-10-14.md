# Tag System 6-Layer 구조 개선 계획

**Date**: 2025-10-14
**Status**: 📋 **Design Proposal**

## Executive Summary

현재 태그 시스템 문서(`docs/nextFractal/core/tags/`)를 **6-Layer 구조 컨벤션**에 맞게 재구성하여:
1. **안정적인 스펙 확장 관리**
2. **문서-코드 동기화 자동화**
3. **명확한 의존성 흐름**
4. **확장 가능한 아키텍처**

를 실현합니다.

---

## 1. Current Structure Analysis

### 1.1 현재 구조

```
docs/nextFractal/core/tags/
├── README.md              # 전체 태그 목록 + 사용 가이드 (혼재)
├── parent.md              # 개별 태그 명세 (15개 파일)
├── children.md
├── dependencies.md
├── tests.md
├── examples.md
├── implements.md
├── siblings.md
├── specifications.md
├── usecases.md
├── requirements.md
├── api.md
├── origin.md
├── references.md
└── validation-rules.md    # 검증 규칙
```

### 1.2 현재 구조의 문제점

#### ❌ 문제 1: 관심사 혼재
- README.md에 "무엇(What)", "어떻게(How)", "왜(Why)"가 모두 섞여 있음
- 인터페이스 정의, 구현 로직, 검증 규칙이 구분 안 됨

#### ❌ 문제 2: 확장 시 파일 증가
- 새 태그 추가 = 새 .md 파일 추가
- 15개 태그 = 15개 파일 (관리 복잡도 O(n))

#### ❌ 문제 3: 의존성 흐름 불명확
- 어떤 문서를 먼저 읽어야 하는지 불명확
- Contract → Implementation → Validation 흐름이 보이지 않음

#### ❌ 문제 4: 코드-문서 동기화 어려움
- `FractalRelationshipConfig.ts`와 문서의 매핑이 수동
- 자동 검증 불가능

---

## 2. 6-Layer Structure Design

### 2.1 전체 구조

```
docs/nextFractal/core/tags/          # Container: Tag System
├── 📋 contracts.md                   # Layer 1: Interface (무엇을)
├── 🏗️ types.md                       # Layer 2: Model (어떤 데이터로)
├── ⚙️ functions.md                   # Layer 3: Logic (어떻게 처리)
├── 🔌 effects.md                     # Layer 4: Side Effects (외부 연동)
├── 🔗 pipelines.md                   # Layer 5: Orchestration (조합)
├── 📚 flows.md                       # Layer 6: Documentation (왜)
├── 📖 README.md                      # Container 개요
└── examples/                         # 예시 (하위 컨테이너, 필요시)
    ├── basic-usage.md
    ├── advanced-patterns.md
    └── migration-guide.md
```

**핵심 변화**:
- ❌ 15개 개별 파일 → ✅ 6개 레이어 파일
- ❌ 태그별 분산 → ✅ 레이어별 집중
- ❌ 수평 확장 (n개 파일) → ✅ 수직 확장 (6개 레이어 내부)

---

### 2.2 Layer 1: Contracts (📋 contracts.md)

**목적**: "무엇을 제공하는가?" - 태그 시스템의 인터페이스

**내용**:
```markdown
# Tag System Contracts

## Overview #Overview

태그 시스템이 제공하는 **관계 표현 인터페이스** 정의.

---

## Tag Interface #TagInterface

### Core Relationship Tags

| Tag | Purpose | Contract |
|-----|---------|----------|
| `Parent` | 상위 문서 참조 | 단일 상위 문서 명시 |
| `Children` | 하위 문서 목록 | 복수 하위 문서 명시 |
| `Dependencies` | 의존 문서 목록 | 선행 필수 지식 명시 |

### Extended Relationship Tags

| Tag | Purpose | Contract |
|-----|---------|----------|
| `Tests` | 검증 코드 참조 | 테스트 파일 명시 |
| `Examples` | 사용 예시 참조 | 예시 문서/코드 명시 |
| `Implements` | 구현체 참조 | 실제 구현 파일 명시 |
| `Origin` | 출처 참조 | 근거/출처 문서 명시 |
| `References` | 참조 자료 | 외부 자료 명시 |

### Feature Specification Tags

| Tag | Purpose | Contract |
|-----|---------|----------|
| `Specifications` | 상세 명세 참조 | 기능 명세 문서 명시 |
| `UseCases` | 사용 사례 참조 | 시나리오 문서 명시 |
| `Requirements` | 요구사항 참조 | 요구사항 문서 명시 |
| `API` | API 명세 참조 | 인터페이스 명세 명시 |

### Sibling Relationship Tags

| Tag | Purpose | Contract |
|-----|---------|----------|
| `Siblings.Before` | 이전 단계 참조 | 선행 학습 문서 명시 |
| `Siblings.After` | 다음 단계 참조 | 후속 학습 문서 명시 |
| `Siblings.Related` | 관련 문서 참조 | 동일 레벨 관련 문서 명시 |

---

## Usage Contract #UsageContract

### Document-Side Contract

프랙탈 문서가 지켜야 할 규칙:

```markdown
# [TagName] #[TagName]

* [Link Text](./path/to/file.md) @type:value #relation:value !strength
  - 설명 (optional)
```

**Contract 요소**:
- ✅ 헤딩 1 + 태그: `# TagName #TagName`
- ✅ 리스트 아이템: `* [링크] 메타데이터`
- ✅ 메타데이터: `@type`, `#relation`, `!strength` (선택)
- ✅ 설명: 하위 불릿 (선택)

### Parser-Side Contract

파서가 제공해야 할 인터페이스:

```typescript
interface RelationshipItem {
  path: string;
  title: string;
  metadata: {
    type?: string;
    relation?: string;
    strength?: "required" | "recommended" | "optional";
    external?: string;
    description?: string;
  };
}

interface DocumentRelationships {
  parent: RelationshipItem[];
  children: RelationshipItem[];
  dependencies: RelationshipItem[];
  // ... (15개 필드 전체)
}
```

---

## Extension Contract #ExtensionContract

### Adding New Tag

새 태그 추가 시 계약:

1. ✅ **Contracts**: 이 문서에 태그 정의 추가
2. ✅ **Types**: `types.md`에 TypeScript 타입 추가
3. ✅ **Functions**: `functions.md`에 파싱 로직 추가 (자동)
4. ✅ **Effects**: `effects.md`에 저장 로직 추가 (자동)
5. ✅ **Pipelines**: `pipelines.md`에 검증 규칙 추가 (선택)
6. ✅ **Flows**: `flows.md`에 사용 가이드 추가

**보장 사항**:
- 6개 레이어만 업데이트하면 완료
- 파일 개수 증가 없음
- 일관된 구조 유지

---

## Dependencies #Dependencies

* [6-Layer Convention](../../conventions/6-layer-structure.md) @type:convention !required
  - 이 계약은 6-layer 구조를 따름

---

## Implements #Implements

* [FractalRelationshipConfig.ts](../../../../src/parsers/markdown/FractalRelationshipConfig.ts) @type:implementation !required
  - 이 계약의 실제 구현

---
```

**특징**:
- ✅ 의존성 없음 (최상위 레이어)
- ✅ 불변 인터페이스 (안정적)
- ✅ 확장 가능 (새 태그 추가 가능)

---

### 2.3 Layer 2: Types (🏗️ types.md)

**목적**: "어떤 데이터 구조인가?" - 태그 시스템의 타입 정의

**내용**:
```markdown
# Tag System Types

## Overview #Overview

태그 시스템의 **데이터 모델** 및 **타입 안전성** 정의.

---

## Core Types #CoreTypes

### RelationshipItem

개별 관계 항목의 타입:

```typescript
export interface RelationshipItem {
  /** 링크 경로 (상대 또는 절대) */
  path: string;

  /** 링크 텍스트 */
  title: string;

  /** 관계 메타데이터 */
  metadata: RelationshipMetadata;
}
```

### RelationshipMetadata

관계 메타데이터 타입:

```typescript
export interface RelationshipMetadata {
  /** 타입 지정 (@type:value) */
  type?: string;

  /** 관계 속성 (#relation:value) */
  relation?: string;

  /** 강도 지정 (!required|!recommended|!optional) */
  strength?: "required" | "recommended" | "optional";

  /** 외부 도메인 (@external:domain) */
  external?: string;

  /** 설명 텍스트 */
  description?: string;
}
```

### DocumentRelationships

전체 문서 관계 타입:

```typescript
export interface DocumentRelationships {
  // Core
  parent: RelationshipItem[];
  children: RelationshipItem[];
  dependencies: RelationshipItem[];

  // Extended
  tests: RelationshipItem[];
  examples: RelationshipItem[];
  implements: RelationshipItem[];
  origin: RelationshipItem[];
  references: RelationshipItem[];

  // Feature Specification
  specifications: RelationshipItem[];
  useCases: RelationshipItem[];
  requirements: RelationshipItem[];
  api: RelationshipItem[];

  // Siblings
  siblingsBefore: RelationshipItem[];
  siblingsAfter: RelationshipItem[];
  siblingsRelated: RelationshipItem[];
}
```

---

## Configuration Types #ConfigurationTypes

### RelationshipTypeConfig

태그 설정 타입:

```typescript
export interface RelationshipTypeConfig {
  /** 필드 이름 (camelCase) */
  field: keyof DocumentRelationships;

  /** 태그 이름 (PascalCase) */
  tag: string;

  /** 카디널리티 */
  cardinality: "1" | "N" | "0..1" | "0..N";

  /** 설명 */
  description: string;

  /** 필수 여부 */
  required?: boolean;
}
```

### ValidationRule

검증 규칙 타입:

```typescript
export interface ValidationRule {
  name: string;
  check: (relationships: DocumentRelationships, metadata?: DocumentMetadata) => boolean;
  message: string;
  level: "error" | "warning";
  enabled: boolean;
}
```

---

## Type Constraints #TypeConstraints

### Cardinality Constraints

| 태그 | 카디널리티 | TypeScript 표현 |
|------|-----------|-----------------|
| Parent | 1 | `parent: [RelationshipItem]` (길이 1) |
| Children | 0..N | `children: RelationshipItem[]` |
| Dependencies | 0..N | `dependencies: RelationshipItem[]` |

### Metadata Constraints

```typescript
// Strength는 3개 값만 허용
type Strength = "required" | "recommended" | "optional";

// Type은 문자열이지만 권장 값 존재
type RecommendedType =
  | "specification" | "implementation" | "test"
  | "example" | "guide" | "reference";
```

---

## Parent #Parent

* [Contracts](./contracts.md) @type:specification !required
  - 타입 정의는 Contract 기반

---

## Dependencies #Dependencies

* [Contracts](./contracts.md) @type:specification !required
  - RelationshipItem, RelationshipMetadata 정의 참조

---

## Implements #Implements

* [FractalDocumentAnalyzer.ts](../../../../src/parsers/markdown/FractalDocumentAnalyzer.ts) @type:implementation !required
  - DocumentRelationships 인터페이스 구현

* [FractalRelationshipConfig.ts](../../../../src/parsers/markdown/FractalRelationshipConfig.ts) @type:implementation !required
  - RelationshipTypeConfig, ValidationRule 구현

---
```

**특징**:
- ✅ Contract 참조 (단방향)
- ✅ TypeScript 타입 안전성
- ✅ 제약 조건 명시

---

### 2.4 Layer 3: Functions (⚙️ functions.md)

**목적**: "어떻게 처리하는가?" - 순수 로직 정의

**내용**:
```markdown
# Tag System Functions

## Overview #Overview

태그 시스템의 **순수 로직** 및 **변환 함수** 정의.

---

## Parsing Functions #ParsingFunctions

### parseHeadingTag

헤딩에서 태그 추출:

```typescript
function parseHeadingTag(heading: string): {
  content: string;
  tag: string | null;
} {
  // 정규식: ## Content #Tag
  const match = /^##\s+(.+?)\s+#(\w+)$/.exec(heading);

  if (!match) {
    return { content: heading.replace(/^##\s+/, ''), tag: null };
  }

  return {
    content: match[1].trim(),
    tag: match[2]
  };
}
```

**특징**:
- ✅ 부수효과 없음
- ✅ 테스트 가능
- ✅ 단일 책임

---

### parseMetadata

메타데이터 파싱:

```typescript
function parseMetadata(text: string): Partial<RelationshipMetadata> {
  const metadata: Partial<RelationshipMetadata> = {};

  // @external:domain
  const externalMatch = /^@external:([\w-]+)/.exec(text);
  if (externalMatch) {
    metadata.external = externalMatch[1];
  }

  // @type:value
  const typeMatch = /^@(\w+)/.exec(text);
  if (typeMatch) {
    metadata.type = typeMatch[1];
  }

  // #relation:value
  const relationMatch = /^#([\w-]+)/.exec(text);
  if (relationMatch) {
    metadata.relation = relationMatch[1];
  }

  // !strength
  const strengthMatch = /^!(required|recommended|optional)/.exec(text);
  if (strengthMatch) {
    metadata.strength = strengthMatch[1] as Strength;
  }

  return metadata;
}
```

---

## Validation Functions #ValidationFunctions

### validateCardinality

카디널리티 검증:

```typescript
function validateCardinality(
  items: RelationshipItem[],
  cardinality: "1" | "N" | "0..1" | "0..N"
): boolean {
  switch (cardinality) {
    case "1":
      return items.length === 1;
    case "N":
      return items.length > 0;
    case "0..1":
      return items.length <= 1;
    case "0..N":
      return true; // 무제한
  }
}
```

---

### checkCircularDependency

순환 의존성 검사 (향후 구현):

```typescript
function checkCircularDependency(
  graph: Map<string, string[]>,
  start: string
): boolean {
  const visited = new Set<string>();
  const stack = new Set<string>();

  function dfs(node: string): boolean {
    if (stack.has(node)) return true; // 순환 발견
    if (visited.has(node)) return false;

    visited.add(node);
    stack.add(node);

    const neighbors = graph.get(node) || [];
    for (const neighbor of neighbors) {
      if (dfs(neighbor)) return true;
    }

    stack.delete(node);
    return false;
  }

  return dfs(start);
}
```

---

## Transformation Functions #TransformationFunctions

### mapTagToField

태그 이름 → 필드 이름 변환:

```typescript
function mapTagToField(tag: string): keyof DocumentRelationships | null {
  const tagMap: Record<string, keyof DocumentRelationships> = {
    "Parent": "parent",
    "Children": "children",
    "Dependencies": "dependencies",
    "Tests": "tests",
    "Examples": "examples",
    "Implements": "implements",
    "Origin": "origin",
    "References": "references",
    "Specifications": "specifications",
    "UseCases": "useCases",
    "Requirements": "requirements",
    "API": "api",
    "Siblings.Before": "siblingsBefore",
    "Siblings.After": "siblingsAfter",
    "Siblings.Related": "siblingsRelated",
  };

  return tagMap[tag] || null;
}
```

---

## Parent #Parent

* [Types](./types.md) @type:specification !required
  - DocumentRelationships, RelationshipItem 타입 사용

---

## Dependencies #Dependencies

* [Types](./types.md) @type:specification !required
  - 함수 시그니처에 Types 사용

---

## Tests #Tests

* [FractalHeadingTagParser.test.ts](../../../../tests/parsers/FractalHeadingTagParser.test.ts) @type:test !required
  - parseHeadingTag 테스트

---
```

**특징**:
- ✅ Type 참조 (단방향)
- ✅ 순수 함수 (부수효과 없음)
- ✅ 테스트 가능

---

### 2.5 Layer 4: Effects (🔌 effects.md)

**목적**: "외부와 어떻게 상호작용하는가?" - 부수효과 처리

**내용**:
```markdown
# Tag System Effects

## Overview #Overview

태그 시스템의 **부수효과** 및 **외부 연동** 정의.

---

## File System Effects #FileSystemEffects

### readDocument

문서 파일 읽기:

```typescript
async function readDocument(filePath: string): Promise<string> {
  // Side Effect: File System 접근
  return await fs.promises.readFile(filePath, "utf-8");
}
```

---

### writeDocument

문서 파일 쓰기:

```typescript
async function writeDocument(
  filePath: string,
  content: string
): Promise<void> {
  // Side Effect: File System 수정
  await fs.promises.writeFile(filePath, content, "utf-8");
}
```

---

## Graph Database Effects #GraphDatabaseEffects

### storeRelationship

관계 저장:

```typescript
async function storeRelationship(
  db: GraphDB,
  from: string,
  to: string,
  type: string
): Promise<void> {
  // Side Effect: Database 쓰기
  await db.createEdge({
    source: from,
    target: to,
    edgeType: type,
    metadata: {}
  });
}
```

---

### queryRelationships

관계 조회:

```typescript
async function queryRelationships(
  db: GraphDB,
  nodeId: string,
  relationshipType?: string
): Promise<RelationshipItem[]> {
  // Side Effect: Database 읽기
  const edges = await db.findEdges({
    source: nodeId,
    edgeType: relationshipType
  });

  return edges.map(edge => ({
    path: edge.target,
    title: edge.metadata.title || "",
    metadata: edge.metadata
  }));
}
```

---

## Logging Effects #LoggingEffects

### logValidationError

검증 에러 로깅:

```typescript
function logValidationError(
  filePath: string,
  ruleName: string,
  message: string
): void {
  // Side Effect: Console 출력
  console.error(`[${ruleName}] ${filePath}: ${message}`);
}
```

---

## Cache Effects #CacheEffects

### cacheAnalysisResult

분석 결과 캐싱:

```typescript
const resultCache = new Map<string, FractalAnalysisResult>();

function cacheAnalysisResult(
  filePath: string,
  result: FractalAnalysisResult
): void {
  // Side Effect: Memory 캐시 쓰기
  resultCache.set(filePath, result);
}

function getCachedResult(
  filePath: string
): FractalAnalysisResult | undefined {
  // Side Effect: Memory 캐시 읽기
  return resultCache.get(filePath);
}
```

---

## Parent #Parent

* [Functions](./functions.md) @type:specification !required
  - Effect는 Function 조합

---

## Dependencies #Dependencies

* [Functions](./functions.md) @type:specification !required
  - 순수 함수 조합하여 부수효과 처리

* [Types](./types.md) @type:specification !required
  - 타입 정의 사용

---

## Implements #Implements

* [FractalDocumentAnalyzer.ts](../../../../src/parsers/markdown/FractalDocumentAnalyzer.ts) @type:implementation !required
  - 파일 읽기/분석 Effect 구현

---
```

**특징**:
- ✅ Function 조합 (단방향)
- ✅ 부수효과 명시적
- ✅ 격리 가능

---

### 2.6 Layer 5: Pipelines (🔗 pipelines.md)

**목적**: "어떻게 조합하는가?" - 오케스트레이션

**내용**:
```markdown
# Tag System Pipelines

## Overview #Overview

태그 시스템의 **조합** 및 **실행 흐름** 정의.

---

## Analysis Pipeline #AnalysisPipeline

### Document Analysis Flow

```mermaid
graph TD
    A[Read Document] --> B[Parse Frontmatter]
    B --> C[Extract Headings]
    C --> D{Is Tag Heading?}
    D -->|Yes| E[Parse Relationship]
    D -->|No| F[Skip]
    E --> G[Parse Metadata]
    G --> H[Map to Field]
    H --> I[Store Relationship]
    I --> C
    F --> C
    C --> J{More Headings?}
    J -->|Yes| C
    J -->|No| K[Validate Result]
    K --> L[Return Analysis Result]
```

**구현**:

```typescript
async function analyzeDocument(
  filePath: string
): Promise<FractalAnalysisResult> {
  // Effect: File System
  const content = await readDocument(filePath);

  // Function: Parse
  const frontmatter = parseFrontmatter(content);
  const headings = extractHeadings(content);

  // Initialize result
  const relationships: DocumentRelationships = initializeRelationships();

  // Pipeline: Parse each heading
  for (const heading of headings) {
    const { tag } = parseHeadingTag(heading.text);

    if (!tag) continue;

    const field = mapTagToField(tag);
    if (!field) continue;

    // Parse content under heading
    const items = parseRelationshipItems(heading.content);
    relationships[field] = items;
  }

  // Function: Validate
  const issues = validateRelationships(relationships, frontmatter);

  // Return result
  return {
    id: frontmatter.id || "",
    type: frontmatter.type,
    status: frontmatter.status,
    version: frontmatter.version,
    relationships,
    issues
  };
}
```

---

## Validation Pipeline #ValidationPipeline

### Validation Flow

```typescript
function validateRelationships(
  relationships: DocumentRelationships,
  metadata: DocumentMetadata
): ValidationIssue[] {
  const issues: ValidationIssue[] = [];
  const rules = getValidationRules(); // Effect: Config 읽기

  for (const rule of rules) {
    if (!rule.enabled) continue;

    // Function: Validate
    const isValid = rule.check(relationships, metadata);

    if (!isValid) {
      issues.push({
        severity: rule.level,
        category: "validation",
        message: rule.message
      });

      // Effect: Log
      if (rule.level === "error") {
        logValidationError(metadata.id || "", rule.name, rule.message);
      }
    }
  }

  return issues;
}
```

---

## Registration Pipeline #RegistrationPipeline

### Tag Registration Flow

새 태그 등록 파이프라인:

```typescript
async function registerNewTag(
  config: RelationshipTypeConfig
): Promise<void> {
  // Step 1: Validate config
  validateTagConfig(config); // Function

  // Step 2: Check duplicate
  const existing = findRelationshipTypeByTag(config.tag); // Effect: Read
  if (existing) {
    throw new Error(`Tag already exists: ${config.tag}`);
  }

  // Step 3: Add to configuration
  addRelationshipType(config); // Effect: Modify global config

  // Step 4: Update TypeScript types (manual)
  console.log(`✅ Tag registered: ${config.tag}`);
  console.log(`📝 Next: Update DocumentRelationships interface`);
  console.log(`   Add: ${config.field}: RelationshipItem[];`);

  // Step 5: Rebuild
  console.log(`🔧 Next: npm run build`);
}
```

---

## Batch Analysis Pipeline #BatchAnalysisPipeline

### Multi-Document Analysis

```typescript
async function analyzeDocuments(
  directory: string
): Promise<Map<string, FractalAnalysisResult>> {
  const results = new Map();

  // Effect: Find files
  const files = await findMarkdownFiles(directory);

  // Pipeline: Analyze each file
  for (const file of files) {
    try {
      // Check cache
      let result = getCachedResult(file); // Effect: Cache read

      if (!result) {
        // Analyze
        result = await analyzeDocument(file); // Full pipeline

        // Cache
        cacheAnalysisResult(file, result); // Effect: Cache write
      }

      results.set(file, result);
    } catch (error) {
      logValidationError(file, "analysis", error.message); // Effect: Log
    }
  }

  return results;
}
```

---

## Parent #Parent

* [Effects](./effects.md) @type:specification !required
  - Pipeline은 Effect 조합

---

## Dependencies #Dependencies

* [Effects](./effects.md) @type:specification !required
  - 부수효과 조합

* [Functions](./functions.md) @type:specification !required
  - 순수 함수 조합

* [Types](./types.md) @type:specification !required
  - 타입 정의 사용

---

## Implements #Implements

* [FractalDocumentAnalyzer.ts](../../../../src/parsers/markdown/FractalDocumentAnalyzer.ts) @type:implementation !required
  - analyze() 메서드가 Analysis Pipeline 구현

---
```

**특징**:
- ✅ Effect + Function 조합
- ✅ 실행 흐름 명확
- ✅ 에러 처리 통합

---

### 2.6 Layer 6: Flows (📚 flows.md)

**목적**: "왜 필요하고 어떻게 사용하는가?" - 문서화 및 가이드

**내용**:
```markdown
# Tag System Flows

## Overview #Overview

태그 시스템의 **사용 가이드**, **의사결정 배경**, **다이어그램** 제공.

---

## System Architecture #SystemArchitecture

### Component Diagram

```mermaid
graph TB
    subgraph "프랙탈 문서"
        MD[Markdown Document]
    end

    subgraph "Tag System"
        C[Contracts]
        T[Types]
        F[Functions]
        E[Effects]
        P[Pipelines]
    end

    subgraph "Storage"
        DB[(GraphDB)]
        FS[File System]
    end

    MD --> P
    P --> E
    E --> F
    F --> T
    T --> C

    E --> DB
    E --> FS
```

---

## Usage Flows #UsageFlows

### Flow 1: Read and Understand

**사용자 관점**: "태그 시스템이 뭔가요?"

```
1. contracts.md 읽기
   → 15개 태그가 무엇을 제공하는지 이해
   → 사용 예시 확인

2. types.md 읽기 (선택)
   → RelationshipItem, DocumentRelationships 타입 확인
   → TypeScript 타입 안전성 이해

3. flows.md (현재 문서) 읽기
   → 왜 이렇게 설계되었는지 이해
   → 실전 사용 패턴 확인
```

**결과**: 태그 시스템 전체 이해 완료 (30분 이내)

---

### Flow 2: Add New Tag

**개발자 관점**: "새 태그를 추가하고 싶어요"

```
1. contracts.md 업데이트
   → 새 태그 인터페이스 정의

2. types.md 업데이트
   → DocumentRelationships에 필드 추가
   → RelationshipTypeConfig 설정 정의

3. functions.md 확인
   → mapTagToField() 함수는 자동 처리 (수정 불필요)

4. effects.md 확인
   → 저장 로직은 자동 처리 (수정 불필요)

5. pipelines.md 확인
   → 검증 규칙 추가 (선택)

6. flows.md 업데이트
   → 새 태그 사용 가이드 작성
```

**코드 변경**:
```typescript
// FractalDocumentAnalyzer.ts
export interface DocumentRelationships {
  // ...기존 필드들
  newTag: RelationshipItem[]; // ← 추가
}

// FractalRelationshipConfig.ts
export const DEFAULT_RELATIONSHIP_TYPES = [
  // ...기존 타입들
  {
    field: "newTag",
    tag: "NewTag",
    cardinality: "0..N",
    description: "새 태그 설명",
    required: false,
  }, // ← 추가
];
```

**결과**: 새 태그 추가 완료 (1시간 이내)

---

### Flow 3: Validate Documents

**사용자 관점**: "내 문서가 올바른지 확인하고 싶어요"

```
1. CLI 실행
   npm run cli -- fractal --validate docs/my-document.md

2. 검증 결과 확인
   ✅ Parent: 1개 (올바름)
   ✅ Children: 3개 (올바름)
   ⚠️ Dependencies: 0개 (권장사항)
   ❌ Tests: 0개 (type:specification 문서는 Tests 필수)

3. 문서 수정
   # Tests #Tests

   * [Unit Tests](../../../../tests/my.test.ts) @type:test !required

4. 재검증
   ✅ 모든 검증 통과
```

**결과**: 문서 품질 보장

---

## Design Decisions #DesignDecisions

### 왜 6-Layer 구조인가?

**문제**: 기존 구조 (15개 파일)의 한계
- 새 태그 추가 = 새 파일 생성
- 관심사 혼재 (What/How/Why 섞임)
- 확장 시 복잡도 O(n) 증가

**해결**: 6-Layer 구조 적용
- 새 태그 추가 = 6개 파일 내부에 섹션 추가
- 관심사 분리 (Layer별 명확한 책임)
- 확장 시 복잡도 O(1) (파일 수 고정)

**결과**:
- ✅ 안정적인 스펙 확장
- ✅ 명확한 의존성 흐름 (Contract → Type → ... → Flow)
- ✅ 자동화 가능 (코드-문서 동기화)

---

### 왜 단방향 의존성인가?

**원칙**: Contract → Type → Function → Effect → Pipeline → Flow

**이유**:
1. **예측 가능성**: 항상 같은 방향으로 읽기
2. **변경 격리**: 상위 레이어 변경이 하위에 영향 없음
3. **순환 방지**: 순환 의존성으로 인한 혼란 제거
4. **테스트 용이**: 하위 레이어 먼저 테스트 가능

**예시**:
```
Contract 변경 → Type 영향 → Function 영향 → ...
Flow 변경 → 아무 영향 없음 (문서만)
```

---

### 왜 파일 수를 6개로 제한하는가?

**장점**:
1. **일관성**: 모든 컨테이너가 동일한 구조
2. **학습 비용 감소**: 한 번 배우면 모든 곳에 적용
3. **탐색 효율**: 항상 6개 중 선택
4. **확장성**: 파일 내부로 확장 (파일 수 불변)

**단점 및 대응**:
- 파일이 커질 수 있음 → 섹션 구조화로 해결
- 모든 정보가 한 파일에 → 목차 및 링크로 해결

---

## Best Practices #BestPractices

### Practice 1: Contract 우선 설계

새 기능 추가 시:
1. ✅ **먼저**: contracts.md에 인터페이스 정의
2. ✅ **다음**: types.md에 타입 정의
3. ✅ **마지막**: 코드 구현

**이유**: 인터페이스가 안정화되면 구현은 자동

---

### Practice 2: 레이어 경계 존중

```typescript
// ❌ 잘못된 예시: Effect에서 직접 parsing
async function analyzeDocument(filePath: string) {
  const content = await readFile(filePath); // Effect
  const heading = parseHeadingTag(content); // Function in Effect!
}

// ✅ 올바른 예시: Pipeline에서 조합
async function analyzeDocument(filePath: string) {
  const content = await readDocument(filePath); // Effect
  const result = parseDocument(content); // Function
  return result;
}
```

---

### Practice 3: 문서 우선 개발

코드 작성 전:
1. ✅ contracts.md에 계약 정의
2. ✅ types.md에 타입 정의
3. ✅ flows.md에 사용 시나리오 작성

코드 작성 후:
4. ✅ functions.md에 로직 문서화
5. ✅ effects.md에 부수효과 문서화
6. ✅ pipelines.md에 조합 문서화

**이유**: 문서가 코드의 스펙이 됨

---

## Migration Guide #MigrationGuide

### 기존 구조 → 6-Layer 구조

**Phase 1: Layer 파일 생성** (1-2시간)

```bash
cd docs/nextFractal/core/tags/

# 6개 레이어 파일 생성
touch contracts.md types.md functions.md effects.md pipelines.md flows.md
```

**Phase 2: 내용 이전** (2-4시간)

```
README.md → 분해
├── 태그 정의 → contracts.md
├── 타입 설명 → types.md
├── 사용 가이드 → flows.md
└── 검증 규칙 → pipelines.md

parent.md, children.md, ... (15개 파일) → contracts.md로 통합
├── 각 태그의 "무엇" 부분 → contracts.md 섹션
├── 각 태그의 "어떻게" 부분 → functions.md 섹션
└── 각 태그의 "왜" 부분 → flows.md 섹션

validation-rules.md → pipelines.md로 이동
```

**Phase 3: 검증** (30분)

```bash
# 링크 검증
npm run cli -- fractal --health-check docs/nextFractal/core/tags/

# 문서 읽기 테스트
# 1. contracts.md 읽고 이해 가능한가?
# 2. types.md 읽고 타입 이해 가능한가?
# 3. flows.md 읽고 사용 방법 이해 가능한가?
```

**Phase 4: 정리** (30분)

```bash
# 기존 파일 아카이브
mkdir -p archive/
mv parent.md children.md ... archive/

# README 업데이트
vim README.md # 6-layer 구조 설명 추가
```

---

## Troubleshooting #Troubleshooting

### Q1: 어떤 파일을 먼저 읽어야 하나요?

**A**:
1. **contracts.md** - 무엇을 제공하는지 이해
2. **flows.md** - 왜 필요하고 어떻게 사용하는지 이해
3. **types.md** - 타입 안전성 이해 (개발자)

---

### Q2: 파일이 너무 길어지면 어떻게 하나요?

**A**: 섹션 구조화 및 하위 컨테이너 생성

```
tags/
├── contracts.md (너무 길면)
│   → 섹션으로 구분 (Core, Extended, Feature, Sibling)
│
└── 또는 하위 컨테이너 생성:
    └── core-tags/
        ├── contracts.md
        ├── types.md
        ├── ... (6개 레이어)
        └── README.md
```

---

### Q3: 코드와 문서가 불일치하면?

**A**:
1. ✅ **contracts.md가 진실의 원천**
2. ✅ 코드가 계약을 따름
3. ✅ 정기 동기화 검증 (월 1회)

---

## Parent #Parent

* [Pipelines](./pipelines.md) @type:specification !required
  - Flow는 Pipeline 설명

---

## Dependencies #Dependencies

* [Contracts](./contracts.md) @type:specification !required
  - 전체 계약 이해 필요

* [Pipelines](./pipelines.md) @type:specification !required
  - 실행 흐름 이해 필요

---

## References #References

* [6-Layer Convention](../../conventions/6-layer-structure.md) @type:convention !required
  - 이 구조의 이론적 기반

---
```

**특징**:
- ✅ 모든 레이어 참조 가능 (문서화 목적)
- ✅ 사용자 중심 가이드
- ✅ 의사결정 배경 설명

---

## 3. Implementation Plan

### 3.1 Timeline

| Phase | Duration | Tasks |
|-------|----------|-------|
| **Phase 1: Design** | 1-2 days | 6-Layer 구조 설계, 내용 매핑 계획 |
| **Phase 2: Layer Creation** | 2-3 days | 6개 레이어 파일 생성 및 내용 작성 |
| **Phase 3: Migration** | 1-2 days | 기존 15개 파일 내용 → 6개 레이어로 이전 |
| **Phase 4: Validation** | 1 day | 링크 검증, 문서 읽기 테스트, 피드백 수렴 |
| **Phase 5: Cleanup** | 0.5 day | 기존 파일 아카이브, README 업데이트 |

**Total**: 5.5-8.5 days

---

### 3.2 Risk Mitigation

| Risk | Mitigation |
|------|------------|
| **기존 링크 깨짐** | 기존 파일을 archive/로 이동 (redirect 가능) |
| **내용 누락** | 체크리스트 기반 마이그레이션 검증 |
| **사용자 혼란** | 마이그레이션 가이드 제공, 점진적 전환 |
| **코드 동기화** | 코드 변경 불필요 (문서 구조만 변경) |

---

## 4. Expected Benefits

### 4.1 Short-term Benefits (즉시)

✅ **명확한 의존성 흐름**
- Contract → Type → Function → Effect → Pipeline → Flow
- 어떤 문서를 먼저 읽어야 하는지 명확

✅ **빠른 정보 접근**
- "인터페이스만 알고 싶다" → contracts.md
- "구현 로직이 궁금하다" → functions.md
- "사용 방법이 궁금하다" → flows.md

✅ **관심사 분리**
- What (contracts) / How (functions, effects, pipelines) / Why (flows) 명확

---

### 4.2 Mid-term Benefits (1-3개월)

✅ **안정적인 스펙 확장**
- 새 태그 추가 = 6개 파일 내부 섹션 추가
- 파일 수 증가 없음 (O(1) 복잡도)

✅ **자동화 가능**
- contracts.md → TypeScript 타입 자동 생성 (향후)
- types.md → 검증 코드 자동 생성 (향후)

✅ **팀 온보딩 용이**
- 6-Layer 패턴 한 번 배우면 모든 곳에 적용
- 일관된 구조로 학습 비용 감소

---

### 4.3 Long-term Benefits (6개월+)

✅ **무한 확장성**
- 태그 개수 증가해도 구조 동일
- 프랙탈 패턴으로 하위 컨테이너 생성 가능

✅ **문서-코드 완전 동기화**
- 문서가 코드의 진실의 원천(Single Source of Truth)
- 코드 생성 도구 가능 (Document-Driven Development)

✅ **품질 자동 검증**
- 레이어 간 의존성 자동 검증
- 순환 참조 자동 검출
- 문서 커버리지 자동 추적

---

## 5. Success Metrics

### 5.1 Quantitative Metrics

| Metric | Before | After (Target) |
|--------|--------|----------------|
| **파일 수** | 15개 (태그별) | 6개 (레이어별) |
| **새 태그 추가 시간** | 2-3시간 | 1시간 이내 |
| **문서 이해 시간** | 1-2시간 | 30분 이내 |
| **의존성 명확도** | 불명확 | 100% 명확 |
| **확장 복잡도** | O(n) | O(1) |

---

### 5.2 Qualitative Metrics

✅ **개발자 경험**
- "어디에 뭐가 있는지 바로 알 수 있다"
- "새 태그 추가가 체계적이다"
- "문서와 코드가 일치한다"

✅ **유지보수성**
- "변경 영향 범위가 명확하다"
- "문서 업데이트가 쉽다"
- "검증이 자동화되어 있다"

✅ **확장성**
- "프로젝트가 커져도 구조가 동일하다"
- "새 도메인 추가가 패턴 복사다"
- "복잡도 증가가 선형적이다"

---

## 6. Next Steps

### Immediate Actions

1. ✅ **Review this proposal** (1 day)
   - 설계 검토
   - 피드백 수렴
   - 최종 승인

2. 📝 **Create layer files** (2 days)
   - contracts.md 작성
   - types.md 작성
   - functions.md 작성
   - effects.md 작성
   - pipelines.md 작성
   - flows.md 작성

3. 🔄 **Migrate content** (2 days)
   - 기존 15개 파일 → 6개 레이어로 내용 이전
   - 링크 업데이트
   - 검증

4. ✅ **Validate and cleanup** (1 day)
   - 링크 검증
   - 문서 읽기 테스트
   - 기존 파일 아카이브
   - README 업데이트

---

## 7. Conclusion

6-Layer 구조 적용으로:

✅ **안정적인 스펙 확장** - 새 태그 추가가 체계적이고 예측 가능
✅ **명확한 의존성 흐름** - Contract → Type → ... → Flow 단방향
✅ **자동화 가능** - 문서-코드 동기화, 검증 자동화
✅ **확장성** - 프랙탈 패턴으로 무한 확장 가능

**투자 대비 효과**:
- 투자: 5.5-8.5 days (1회)
- 효과: 모든 향후 확장에서 지속적 이익

**권장 사항**: ✅ **진행**

---

*Last Updated: 2025-10-14*
*Status: 📋 Design Proposal*
