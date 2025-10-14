---
rdfId: dependency-linker/docs/nextFractal/core/tags/types.md
---

# Tag System Types (Layer 2: Data Model)

**레이어 정의**: 15개 관계 태그의 데이터 모델 - "어떤 데이터로" 표현

**의존성**: contracts.md (태그 인터페이스 정의)

**피의존성**: functions.md, effects.md, pipelines.md, flows.md

---

# Parent #Parent

* [Tag System Overview](./README.md) @type:specification

# Dependencies #Dependencies

* [Contracts](./contracts.md) @type:specification - 태그 인터페이스 정의

---

## Overview #Overview

이 문서는 Fractal Document System의 관계 태그 시스템에 사용되는 **TypeScript 타입 정의**를 명세합니다.

각 타입은:
- **contracts.md에서 정의한 인터페이스**를 데이터 모델로 구체화
- **타입 안정성**을 제공
- **IDE 자동완성**을 지원
- **컴파일 타임 검증**을 가능하게 함

---

## CoreTypes #CoreTypes

### RelationshipItem

단일 관계 링크를 표현하는 기본 타입

```typescript
/**
 * 단일 관계 링크 아이템
 *
 * @example
 * {
 *   url: "./parent.md",
 *   title: "Parent Document",
 *   metadata: { type: "reference", strength: "required" }
 * }
 */
export interface RelationshipItem {
  /**
   * 링크 URL (상대 경로 또는 절대 URL)
   * - Internal: "./path/to/doc.md", "../sibling.md"
   * - External: "https://example.com/doc"
   */
  url: string;

  /**
   * 링크 표시 텍스트
   *
   * @example "Parent Document", "Implementation: auth.ts"
   */
  title: string;

  /**
   * 링크 메타데이터 (선택적)
   *
   * @see MetadataAttributes
   */
  metadata?: MetadataAttributes;
}
```

**Usage**:
```typescript
const parentLink: RelationshipItem = {
  url: "./parent.md",
  title: "Parent Document",
  metadata: { type: "reference" }
};
```

---

### MetadataAttributes

링크 메타데이터 속성

```typescript
/**
 * 링크 메타데이터 속성
 *
 * contracts.md의 MetadataContract 구현
 */
export interface MetadataAttributes {
  /**
   * 링크 타입
   *
   * @see contracts.md#MetadataContract @type
   */
  type?:
    | "reference"         // 일반 참조 (기본값)
    | "implementation"    // 코드 구현체
    | "specification"     // 명세 문서
    | "api-spec"          // API 명세
    | "use-case"          // 사용 사례
    | "requirement";      // 요구사항

  /**
   * 관계 타입
   *
   * @see contracts.md#MetadataContract #relation
   */
  relation?:
    | "previous"          // 이전 단계
    | "next"              // 다음 단계
    | "related"           // 관련 주제
    | "complementary";    // 보완 관계

  /**
   * 링크 강도
   *
   * @see contracts.md#MetadataContract !strength
   */
  strength?:
    | "required"          // 필수 읽기
    | "recommended"       // 권장 읽기
    | "optional";         // 선택 읽기

  /**
   * 외부 링크 도메인
   *
   * @see contracts.md#MetadataContract @external
   *
   * @example "academic", "specification", "blog", "documentation"
   */
  external?: string;

  /**
   * 기타 커스텀 메타데이터
   */
  [key: string]: string | undefined;
}
```

**Usage**:
```typescript
const metadata: MetadataAttributes = {
  type: "implementation",
  strength: "required"
};

const externalMetadata: MetadataAttributes = {
  type: "specification",
  external: "academic",
  relation: "complementary"
};
```

---

### DocumentRelationships

문서의 모든 관계를 표현하는 최상위 타입

```typescript
/**
 * 문서의 모든 관계 타입
 *
 * contracts.md의 15개 태그를 필드로 표현
 */
export interface DocumentRelationships {
  // Core Tags (핵심 구조)

  /**
   * Parent: 상위 문서 (1개 필수)
   *
   * @see contracts.md#CoreTags.1
   */
  parent: RelationshipItem[];

  /**
   * Children: 하위 문서 (0개 이상)
   *
   * @see contracts.md#CoreTags.2
   */
  children: RelationshipItem[];

  /**
   * Dependencies: 의존 문서 (0개 이상)
   *
   * @see contracts.md#CoreTags.3
   */
  dependencies: RelationshipItem[];

  // Extended Tags (확장 관계)

  /**
   * Tests: 테스트 문서/코드 (0개 이상)
   *
   * @see contracts.md#ExtendedTags.4
   */
  tests: RelationshipItem[];

  /**
   * Examples: 사용 예시 (0개 이상)
   *
   * @see contracts.md#ExtendedTags.5
   */
  examples: RelationshipItem[];

  /**
   * Implements: 구현체 (0개 이상)
   *
   * @see contracts.md#ExtendedTags.6
   */
  implements: RelationshipItem[];

  /**
   * Origin: 출처/근거 (0개 이상)
   *
   * @see contracts.md#ExtendedTags.7
   */
  origin: RelationshipItem[];

  /**
   * References: 참조 자료 (0개 이상)
   *
   * @see contracts.md#ExtendedTags.8
   */
  references: RelationshipItem[];

  // Feature Specification Tags (기능 명세)

  /**
   * Specifications: 상세 기능 명세 문서 (0개 이상)
   *
   * @see contracts.md#FeatureSpecificationTags.9
   */
  specifications: RelationshipItem[];

  /**
   * UseCases: 사용 사례 및 시나리오 (0개 이상)
   *
   * @see contracts.md#FeatureSpecificationTags.10
   */
  useCases: RelationshipItem[];

  /**
   * Requirements: 요구사항 문서 (0개 이상)
   *
   * @see contracts.md#FeatureSpecificationTags.11
   */
  requirements: RelationshipItem[];

  /**
   * API: API 문서 및 인터페이스 명세 (0개 이상)
   *
   * @see contracts.md#FeatureSpecificationTags.12
   */
  api: RelationshipItem[];

  // Sibling Tags (형제 관계)

  /**
   * Siblings.Before: 이전 단계 문서 (0개 이상)
   *
   * @see contracts.md#SiblingTags.13
   */
  siblingsBefore: RelationshipItem[];

  /**
   * Siblings.After: 다음 단계 문서 (0개 이상)
   *
   * @see contracts.md#SiblingTags.14
   */
  siblingsAfter: RelationshipItem[];

  /**
   * Siblings.Related: 관련 형제 문서 (0개 이상)
   *
   * @see contracts.md#SiblingTags.15
   */
  siblingsRelated: RelationshipItem[];
}
```

**Usage**:
```typescript
const relationships: DocumentRelationships = {
  parent: [{ url: "./parent.md", title: "Parent" }],
  children: [
    { url: "./child1.md", title: "Child 1" },
    { url: "./child2.md", title: "Child 2" }
  ],
  dependencies: [],
  tests: [],
  examples: [],
  implements: [],
  origin: [],
  references: [],
  specifications: [],
  useCases: [],
  requirements: [],
  api: [],
  siblingsBefore: [],
  siblingsAfter: [],
  siblingsRelated: []
};
```

---

## ConfigurationTypes #ConfigurationTypes

### RelationshipTypeConfig

개별 관계 태그 설정

```typescript
/**
 * 개별 관계 태그 설정
 *
 * contracts.md의 각 태그 Contract를 설정으로 표현
 */
export interface RelationshipTypeConfig {
  /**
   * DocumentRelationships의 필드명 (camelCase)
   *
   * @example "parent", "children", "dependencies"
   */
  field: keyof DocumentRelationships;

  /**
   * 마크다운 태그명 (PascalCase)
   *
   * @example "Parent", "Children", "Dependencies"
   */
  tag: string;

  /**
   * 카디널리티 (허용 개수)
   *
   * - "1": 정확히 1개 필수
   * - "0..1": 0개 또는 1개
   * - "0..N": 0개 이상
   * - "1..N": 1개 이상
   *
   * @see contracts.md 각 태그의 Cardinality
   */
  cardinality: "1" | "0..1" | "0..N" | "1..N";

  /**
   * 한글 설명
   */
  description: string;

  /**
   * 필수 여부
   *
   * - true: 모든 문서에 필수 (Parent 등)
   * - false: 선택적 (나머지 태그들)
   */
  required: boolean;
}
```

**Usage**:
```typescript
const parentConfig: RelationshipTypeConfig = {
  field: "parent",
  tag: "Parent",
  cardinality: "1",
  description: "상위 문서 (1개 필수)",
  required: true
};

const childrenConfig: RelationshipTypeConfig = {
  field: "children",
  tag: "Children",
  cardinality: "0..N",
  description: "하위 문서 (선택적, 복수)",
  required: false
};
```

---

### MetadataParser

메타데이터 파싱 설정

```typescript
/**
 * 메타데이터 파싱 설정
 *
 * contracts.md#MetadataContract 구현
 */
export interface MetadataParser {
  /**
   * 파서 이름
   *
   * @example "type", "relation", "strength", "external"
   */
  name: string;

  /**
   * 파싱 정규식
   *
   * @example /^@(\w+)/ for @type:reference
   */
  pattern: RegExp;

  /**
   * 우선순위 (높을수록 먼저 실행)
   *
   * @example 100 for @external, 90 for @type
   */
  priority: number;

  /**
   * 메타데이터 추출 함수
   *
   * @param match - 정규식 매치 결과
   * @returns 추출된 메타데이터 객체
   */
  extract: (match: RegExpMatchArray) => Partial<MetadataAttributes>;
}
```

**Usage**:
```typescript
const typeParser: MetadataParser = {
  name: "type",
  pattern: /^@(\w+)/,
  priority: 90,
  extract: (match) => ({ type: match[1] as any })
};

const externalParser: MetadataParser = {
  name: "external",
  pattern: /^@external:([\w-]+)/,
  priority: 100,
  extract: (match) => ({ external: match[1] })
};
```

---

### ValidationRule

검증 규칙 설정

```typescript
/**
 * 검증 규칙 설정
 *
 * contracts.md#ValidationContract 구현
 */
export interface ValidationRule {
  /**
   * 규칙 이름
   *
   * @example "parent-required", "no-circular-deps"
   */
  name: string;

  /**
   * 검증 함수
   *
   * @param relationships - 문서의 모든 관계
   * @param metadata - 문서 frontmatter 메타데이터
   * @returns true if valid, false if invalid
   */
  check: (
    relationships: DocumentRelationships,
    metadata?: DocumentMetadata
  ) => boolean;

  /**
   * 검증 실패 메시지
   *
   * @example "Missing parent document (required for non-root documents)"
   */
  message: string;

  /**
   * 심각도 레벨
   *
   * - "error": 치명적 (빌드 실패)
   * - "warning": 경고 (빌드 성공, 경고 출력)
   */
  level: "error" | "warning";

  /**
   * 규칙 활성화 여부
   */
  enabled: boolean;
}
```

**Usage**:
```typescript
const parentRequiredRule: ValidationRule = {
  name: "parent-required",
  check: (relationships, metadata) => {
    if (metadata?.root === true) return true;
    return relationships.parent.length > 0;
  },
  message: "Missing parent document (required for non-root documents)",
  level: "warning",
  enabled: true
};

const cardinalityRule: ValidationRule = {
  name: "parent-cardinality",
  check: (relationships) => {
    return relationships.parent.length <= 1;
  },
  message: "Parent must have at most 1 item (cardinality: 1)",
  level: "error",
  enabled: true
};
```

---

## DocumentTypes #DocumentTypes

### DocumentMetadata

문서 frontmatter 메타데이터

```typescript
/**
 * 문서 frontmatter 메타데이터
 *
 * YAML 형식으로 문서 최상단에 정의
 */
export interface DocumentMetadata {
  /**
   * 문서 고유 ID
   *
   * @example "user-authentication", "setup-guide"
   */
  id?: string;

  /**
   * 문서 타입
   *
   * @example "feature", "guide", "specification", "api"
   */
  type?: string;

  /**
   * 문서 상태
   *
   * @example "draft", "review", "stable", "deprecated"
   */
  status?: string;

  /**
   * 문서 버전
   *
   * @example "1.0.0", "2.1.0"
   */
  version?: string;

  /**
   * 루트 문서 여부
   *
   * true인 경우 Parent 링크 불필요
   */
  root?: boolean;

  /**
   * 기타 커스텀 메타데이터
   */
  [key: string]: any;
}
```

**Usage**:
```typescript
const featureMetadata: DocumentMetadata = {
  id: "user-authentication",
  type: "feature",
  status: "stable",
  version: "1.0.0"
};

const rootMetadata: DocumentMetadata = {
  id: "fractal-docs-root",
  type: "overview",
  root: true
};
```

---

### FractalDocument

완전한 Fractal 문서 타입

```typescript
/**
 * 완전한 Fractal 문서 타입
 *
 * 메타데이터 + 관계 + 내용
 */
export interface FractalDocument {
  /**
   * 문서 메타데이터 (frontmatter)
   */
  metadata: DocumentMetadata;

  /**
   * 문서 관계 (15개 태그)
   */
  relationships: DocumentRelationships;

  /**
   * 문서 내용 (마크다운)
   */
  content: string;

  /**
   * 문서 파일 경로
   */
  filePath: string;
}
```

**Usage**:
```typescript
const doc: FractalDocument = {
  metadata: {
    id: "setup-guide",
    type: "guide",
    status: "stable"
  },
  relationships: {
    parent: [{ url: "../README.md", title: "Docs" }],
    children: [
      { url: "./01-installation.md", title: "Step 1" },
      { url: "./02-configuration.md", title: "Step 2" }
    ],
    dependencies: [],
    tests: [],
    examples: [],
    implements: [],
    origin: [],
    references: [],
    specifications: [],
    useCases: [],
    requirements: [],
    api: [],
    siblingsBefore: [],
    siblingsAfter: [],
    siblingsRelated: []
  },
  content: "# Setup Guide\n\n...",
  filePath: "/docs/setup-guide.md"
};
```

---

## AnalysisTypes #AnalysisTypes

### FractalAnalysisResult

문서 분석 결과 타입

```typescript
/**
 * 문서 분석 결과
 *
 * FractalDocumentAnalyzer.analyze() 반환 타입
 */
export interface FractalAnalysisResult {
  /**
   * 문서 메타데이터
   */
  metadata: DocumentMetadata;

  /**
   * 추출된 관계
   */
  relationships: DocumentRelationships;

  /**
   * 검증 결과
   */
  validation: ValidationResult;

  /**
   * 섹션 내용 추출 (선택적)
   */
  sections?: Record<string, string>;
}
```

**Usage**:
```typescript
const analysisResult: FractalAnalysisResult = {
  metadata: { id: "doc-1", type: "guide" },
  relationships: {
    parent: [{ url: "./parent.md", title: "Parent" }],
    // ... 나머지 필드
  },
  validation: {
    valid: true,
    errors: [],
    warnings: []
  },
  sections: {
    Overview: "This is the overview section...",
    Examples: "Example 1:\n```typescript\n..."
  }
};
```

---

### ValidationResult

검증 결과 타입

```typescript
/**
 * 검증 결과
 */
export interface ValidationResult {
  /**
   * 전체 검증 통과 여부
   */
  valid: boolean;

  /**
   * 에러 목록 (level: "error")
   */
  errors: ValidationError[];

  /**
   * 경고 목록 (level: "warning")
   */
  warnings: ValidationError[];
}

/**
 * 개별 검증 에러
 */
export interface ValidationError {
  /**
   * 규칙 이름
   */
  rule: string;

  /**
   * 에러 메시지
   */
  message: string;

  /**
   * 심각도
   */
  level: "error" | "warning";

  /**
   * 관련 필드 (선택적)
   */
  field?: keyof DocumentRelationships;
}
```

**Usage**:
```typescript
const validResult: ValidationResult = {
  valid: true,
  errors: [],
  warnings: []
};

const invalidResult: ValidationResult = {
  valid: false,
  errors: [
    {
      rule: "parent-required",
      message: "Missing parent document (required for non-root documents)",
      level: "error",
      field: "parent"
    }
  ],
  warnings: [
    {
      rule: "broken-link",
      message: "Link target does not exist: ./missing.md",
      level: "warning",
      field: "children"
    }
  ]
};
```

---

## HelperTypes #HelperTypes

### Cardinality

카디널리티 타입 헬퍼

```typescript
/**
 * 카디널리티 타입
 */
export type Cardinality = "1" | "0..1" | "0..N" | "1..N";

/**
 * 카디널리티 검증 헬퍼 타입
 */
export type CardinalityValidator = (
  items: RelationshipItem[],
  cardinality: Cardinality
) => boolean;
```

---

### RelationshipField

관계 필드명 타입

```typescript
/**
 * DocumentRelationships의 모든 필드명
 */
export type RelationshipField = keyof DocumentRelationships;

/**
 * 타입 가드: 문자열이 유효한 RelationshipField인지 확인
 */
export function isRelationshipField(field: string): field is RelationshipField {
  const validFields: RelationshipField[] = [
    "parent", "children", "dependencies",
    "tests", "examples", "implements", "origin", "references",
    "specifications", "useCases", "requirements", "api",
    "siblingsBefore", "siblingsAfter", "siblingsRelated"
  ];
  return validFields.includes(field as RelationshipField);
}
```

**Usage**:
```typescript
const field = "parent";
if (isRelationshipField(field)) {
  // field는 RelationshipField 타입으로 좁혀짐
  const items = relationships[field];
}
```

---

### TagName

태그명 타입

```typescript
/**
 * 모든 유효한 태그명 (PascalCase)
 */
export type TagName =
  | "Parent" | "Children" | "Dependencies"
  | "Tests" | "Examples" | "Implements" | "Origin" | "References"
  | "Specifications" | "UseCases" | "Requirements" | "API"
  | "Siblings.Before" | "Siblings.After" | "Siblings.Related";

/**
 * 타입 가드: 문자열이 유효한 TagName인지 확인
 */
export function isTagName(tag: string): tag is TagName {
  const validTags: TagName[] = [
    "Parent", "Children", "Dependencies",
    "Tests", "Examples", "Implements", "Origin", "References",
    "Specifications", "UseCases", "Requirements", "API",
    "Siblings.Before", "Siblings.After", "Siblings.Related"
  ];
  return validTags.includes(tag as TagName);
}
```

---

## TypeGuards #TypeGuards

### 타입 가드 함수들

```typescript
/**
 * RelationshipItem 타입 가드
 */
export function isRelationshipItem(obj: any): obj is RelationshipItem {
  return (
    typeof obj === "object" &&
    obj !== null &&
    typeof obj.url === "string" &&
    typeof obj.title === "string"
  );
}

/**
 * DocumentRelationships 타입 가드
 */
export function isDocumentRelationships(obj: any): obj is DocumentRelationships {
  if (typeof obj !== "object" || obj === null) return false;

  const requiredFields: RelationshipField[] = [
    "parent", "children", "dependencies",
    "tests", "examples", "implements", "origin", "references",
    "specifications", "useCases", "requirements", "api",
    "siblingsBefore", "siblingsAfter", "siblingsRelated"
  ];

  return requiredFields.every(field => Array.isArray(obj[field]));
}

/**
 * FractalDocument 타입 가드
 */
export function isFractalDocument(obj: any): obj is FractalDocument {
  return (
    typeof obj === "object" &&
    obj !== null &&
    typeof obj.metadata === "object" &&
    isDocumentRelationships(obj.relationships) &&
    typeof obj.content === "string" &&
    typeof obj.filePath === "string"
  );
}
```

---

## DefaultValues #DefaultValues

### 기본값 정의

```typescript
/**
 * 빈 DocumentRelationships 생성
 */
export function createEmptyRelationships(): DocumentRelationships {
  return {
    parent: [],
    children: [],
    dependencies: [],
    tests: [],
    examples: [],
    implements: [],
    origin: [],
    references: [],
    specifications: [],
    useCases: [],
    requirements: [],
    api: [],
    siblingsBefore: [],
    siblingsAfter: [],
    siblingsRelated: []
  };
}

/**
 * 빈 ValidationResult 생성
 */
export function createEmptyValidationResult(): ValidationResult {
  return {
    valid: true,
    errors: [],
    warnings: []
  };
}

/**
 * 기본 DocumentMetadata 생성
 */
export function createDefaultMetadata(): DocumentMetadata {
  return {
    id: undefined,
    type: undefined,
    status: undefined,
    version: undefined,
    root: false
  };
}
```

---

## TypeMapping #TypeMapping

### 태그 → 필드 매핑

```typescript
/**
 * 태그명 → 필드명 매핑
 */
export const TAG_TO_FIELD_MAP: Record<TagName, RelationshipField> = {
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
  "Siblings.Related": "siblingsRelated"
};

/**
 * 필드명 → 태그명 매핑 (역방향)
 */
export const FIELD_TO_TAG_MAP: Record<RelationshipField, TagName> = {
  "parent": "Parent",
  "children": "Children",
  "dependencies": "Dependencies",
  "tests": "Tests",
  "examples": "Examples",
  "implements": "Implements",
  "origin": "Origin",
  "references": "References",
  "specifications": "Specifications",
  "useCases": "UseCases",
  "requirements": "Requirements",
  "api": "API",
  "siblingsBefore": "Siblings.Before",
  "siblingsAfter": "Siblings.After",
  "siblingsRelated": "Siblings.Related"
};
```

**Usage**:
```typescript
const tag: TagName = "Parent";
const field = TAG_TO_FIELD_MAP[tag]; // "parent"

const field2: RelationshipField = "children";
const tag2 = FIELD_TO_TAG_MAP[field2]; // "Children"
```

---

## UsageExamples #UsageExamples

### 완전한 사용 예시

```typescript
import {
  DocumentRelationships,
  RelationshipItem,
  FractalDocument,
  createEmptyRelationships,
  isRelationshipField,
  TAG_TO_FIELD_MAP
} from "./types";

// 1. RelationshipItem 생성
const parentLink: RelationshipItem = {
  url: "./parent.md",
  title: "Parent Document",
  metadata: { type: "reference", strength: "required" }
};

// 2. DocumentRelationships 생성
const relationships: DocumentRelationships = {
  ...createEmptyRelationships(),
  parent: [parentLink],
  children: [
    { url: "./child1.md", title: "Child 1" },
    { url: "./child2.md", title: "Child 2" }
  ]
};

// 3. FractalDocument 생성
const document: FractalDocument = {
  metadata: {
    id: "setup-guide",
    type: "guide",
    status: "stable",
    version: "1.0.0"
  },
  relationships,
  content: "# Setup Guide\n\nContent here...",
  filePath: "/docs/setup-guide.md"
};

// 4. 타입 가드 사용
const fieldName = "parent";
if (isRelationshipField(fieldName)) {
  const items = relationships[fieldName];
  console.log(`${fieldName} has ${items.length} items`);
}

// 5. 태그 → 필드 변환
const tag = "Children";
const field = TAG_TO_FIELD_MAP[tag];
const childrenItems = relationships[field];
```

---

## Implements #Implements

이 타입 명세는 다음 파일들에서 구현됩니다:

* [FractalDocumentAnalyzer.ts](../../../src/parsers/markdown/FractalDocumentAnalyzer.ts) @type:implementation !required - DocumentRelationships, FractalAnalysisResult, ValidationResult 구현
* [FractalRelationshipConfig.ts](../../../src/parsers/markdown/FractalRelationshipConfig.ts) @type:implementation !required - RelationshipTypeConfig, MetadataParser, ValidationRule 구현

## Tests #Tests

이 타입들은 다음 테스트에서 검증됩니다:

* [fractal-config-extensibility.test.ts](../../../tests/fractal-config-extensibility.test.ts) @type:test !required - 타입 확장성 및 통합 테스트

## Examples #Examples

타입 사용 예제:

* [Flows (Layer 6)](./flows.md#usageexamples) @type:example !recommended - 실전 사용 예시
* [Example Documents](../../example/README.md) @type:example !optional - 실제 문서 예제

---

*Last Updated: 2025-10-14*
*Layer: 2 (Types)*
*Dependencies: contracts.md*
