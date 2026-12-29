---
rdfId: dependency-linker/docs/nextFractal/core/parser-implementation.md
id: fractal-parser-implementation
type: specification
status: stable
version: 1.0.0
---

# 프랙탈 파서 구현 명세

프랙탈 문서 파싱 시스템의 구현 상세 명세입니다.

# Parent #Parent

* [Template Guide](./06-template-guide.md) @type:guide - 템플릿 가이드

# Dependencies #Dependencies

* [FractalHeadingTagParser](../../../src/parsers/markdown/FractalHeadingTagParser.ts) @type:implementation !required - 헤딩 태그 파서
* [FractalDocumentAnalyzer](../../../src/parsers/markdown/FractalDocumentAnalyzer.ts) @type:implementation !required - 문서 분석기
* [FractalRelationshipConfig](../../../src/parsers/markdown/FractalRelationshipConfig.ts) @type:implementation !required - 관계 설정

# Children #Children

* [Heading Tag Parser](./parser/heading-tag-parser.md) @type:specification - 헤딩 태그 파서 명세
* [Document Analyzer](./parser/document-analyzer.md) @type:specification - 문서 분석기 명세
* [Relationship Config](./parser/relationship-config.md) @type:specification - 관계 설정 명세
* [Fractal CLI](./cli/fractal-cli.md) @type:specification - CLI 명령어 명세
* [Tag System](./01-tags/README.md) @type:specification - 태그 시스템 명세
  * 등록된 모든 관계 태그 정의
  * 태그 추가/관리 프로세스

# Siblings.Related #Siblings.Related

* [Template Guide](./06-template-guide.md) @type:guide #relation:complementary - 템플릿 사용법과 파서 구현 연결

# References #References

* [YAML Specification](https://yaml.org/spec/) @external:specification - YAML 명세
* [CommonMark Specification](https://commonmark.org/) @external:specification - Markdown 명세

---

## 📑 목차 #TableOfContents

1. [개요](#개요)
2. [구현 아키텍처](#구현-아키텍처)
3. [파싱 규칙](#파싱-규칙)
4. [메타데이터 파싱](#메타데이터-파싱)
5. [검증 규칙](#검증-규칙)
6. [확장 가이드](#확장-가이드)

---

## 개요 #Overview

### 구현 원칙

프랙탈 문서 파서는 **정규식 기반 파싱**을 사용합니다.

**선택 이유**:
1. **tree-sitter-markdown 문제**: 2년 이상 업데이트 없음, tree-sitter 0.25.0 호환 불가
2. **태그 보존**: 기존 MarkdownHeadingExtractor는 태그를 제거하지만, 프랙탈에서는 `#Parent`, `#Dependencies` 등 태그가 핵심
3. **안정성**: 정규식은 예측 가능하고 의존성이 없음
4. **성능**: 마크다운은 단순한 구조라 정규식으로 충분

### 핵심 컴포넌트

```
FractalHeadingTagParser (Low-level)
  ↓ 사용
FractalDocumentAnalyzer (High-level)
  ↓ 사용
FractalRelationshipConfig (Configuration)
```

---

## 구현 아키텍처 #ImplementationArchitecture

### 파일 위치

**핵심 파일**:
- [FractalHeadingTagParser.ts](../../../src/parsers/markdown/FractalHeadingTagParser.ts) - 헤딩 태그 파싱 엔진
- [FractalDocumentAnalyzer.ts](../../../src/parsers/markdown/FractalDocumentAnalyzer.ts) - 문서 관계 분석 엔진
- [FractalRelationshipConfig.ts](../../../src/parsers/markdown/FractalRelationshipConfig.ts) - 관계 타입 및 메타데이터 설정
- [FractalGraphAdapter.ts](../../../src/parsers/markdown/FractalGraphAdapter.ts) - GraphDB 통합

### 레이어 구조

```
┌─────────────────────────────────────────┐
│  Application Layer                      │
│  - CLI Handler                          │
│  - NamespaceDependencyAnalyzer          │
└─────────────────────────────────────────┘
              ↓ uses
┌─────────────────────────────────────────┐
│  Analysis Layer                         │
│  - FractalDocumentAnalyzer              │
│    * analyze()                          │
│    * parseRelationships()               │
│    * validate()                         │
└─────────────────────────────────────────┘
              ↓ uses
┌─────────────────────────────────────────┐
│  Parsing Layer                          │
│  - FractalHeadingTagParser              │
│    * parseHeadingTags()                 │
│    * extractSectionByTag()              │
│    * extractAllSections()               │
│    * groupSectionsByTag()               │
└─────────────────────────────────────────┘
              ↓ uses
┌─────────────────────────────────────────┐
│  Configuration Layer                    │
│  - FractalRelationshipConfig            │
│    * getRelationshipTypes()             │
│    * getMetadataParsers()               │
│    * getValidationRules()               │
└─────────────────────────────────────────┘
```

---

## 파싱 규칙 #ParsingRules

### 1. Heading 태그 파싱

**패턴**: `/^(#{1,6})\s+(.+)$/`

**입력**:
```markdown
# Parent #Parent
## Namespace System
```

**출력**:
```typescript
[
  { text: "Parent", tag: "Parent", level: 1, ... },
  { text: "Namespace System", tag: undefined, level: 2, ... }
]
```

**특징**:
- **코드 펜스 감지**: ` ``` ` 블록 내 헤딩 무시
- **태그 추출**: `/#([\w.-]+)\s*$/`
- **앵커 ID 생성**: GitHub 스타일 (`lowercase-with-dashes`)

### 2. 섹션 추출

**목적**: 특정 태그를 가진 섹션 추출

**입력**:
```markdown
# Parent #Parent

* [Core Systems](./README.md) - 핵심 시스템
```

**출력**:
```typescript
{
  heading: { text: "Parent", tag: "Parent", level: 1 },
  content: "* [Core Systems](./README.md) - 핵심 시스템",
  startLine: 1,
  endLine: 3
}
```

### 3. 관계 항목 파싱

**형식**: `* [Title](path) @metadata - description`

**한 줄 형식**:
```markdown
* [Core Systems](./README.md) @type:architecture - 핵심 시스템
```

**여러 줄 형식**:
```markdown
* [Core Systems](./README.md) @type:architecture - 핵심 시스템
  * 4단계 파이프라인 아키텍처
  * 모든 분석의 기반
```

**파싱 로직** (`FractalDocumentAnalyzer.ts:215-254`):
```typescript
private parseSection(section: Section, filePath: string): RelationshipItem[] {
  const items: RelationshipItem[] = [];
  const lines = section.content.split("\n");
  let currentItem: Partial<RelationshipItem> | null = null;

  for (const line of lines) {
    // 링크 라인: * [Title](path)
    const linkMatch = /^\s*\*\s+\[([^\]]+)\]\(([^)]+)\)/.exec(line);
    if (linkMatch) {
      // 이전 항목 저장 및 새 항목 시작
      if (currentItem && currentItem.title && currentItem.path) {
        items.push(currentItem as RelationshipItem);
      }
      currentItem = { ... };
    }

    // 메타데이터 라인 (들여쓰기된 *)
    if (currentItem && /^\s+\*\s+/.test(line)) {
      this.parseMetadataLine(line, currentItem.metadata!);
    }
  }

  return items;
}
```

---

## 메타데이터 파싱 #MetadataParsing

### 플러그인 기반 시스템

**설정 위치**: `FractalRelationshipConfig.ts`

**기본 메타데이터 파서**:

#### 1. `@type:value`
```typescript
{
  name: 'type',
  pattern: /@type:(\w+)/,
  extract: (match) => ({ type: match[1] })
}
```

**예시**: `@type:architecture` → `{ type: "architecture" }`

#### 2. `#relation:value`
```typescript
{
  name: 'relation',
  pattern: /#relation:(\w+)/,
  extract: (match) => ({ relation: match[1] })
}
```

**예시**: `#relation:complementary` → `{ relation: "complementary" }`

#### 3. `!strength`
```typescript
{
  name: 'strength',
  pattern: /!(required|recommended|optional)/,
  extract: (match) => ({ strength: match[1] as 'required' | 'recommended' | 'optional' })
}
```

**예시**: `!required` → `{ strength: "required" }`

#### 4. `@external:domain`
```typescript
{
  name: 'external',
  pattern: /@external:(\w+)/,
  extract: (match) => ({ external: match[1] })
}
```

**예시**: `@external:specification` → `{ external: "specification" }`

#### 5. Description (Plain Text)
```typescript
{
  name: 'description',
  pattern: /^[^@#!].+$/,  // @ # ! 로 시작하지 않는 텍스트
  extract: (match) => ({ description: match[0] })
}
```

**예시**: `- 핵심 시스템` → `{ description: "핵심 시스템" }`

### 메타데이터 조합

여러 메타데이터를 한 줄에 조합 가능:

```markdown
* [User Type](./types.md#user) @type:interface !required - 사용자 엔티티
```

**파싱 결과**:
```typescript
{
  title: "User Type",
  path: "./types.md#user",
  metadata: {
    type: "interface",
    strength: "required",
    description: "사용자 엔티티"
  }
}
```

---

## 검증 규칙 #ValidationRules

### 플러그인 기반 검증

**설정 위치**: `FractalRelationshipConfig.ts`

### 기본 검증 규칙

#### 1. Parent 카디널리티
```typescript
{
  name: 'parent-cardinality',
  level: 'warning',
  check: (relationships) => {
    return relationships.parent.length === 1 ||
           relationships.parent.length === 0; // Root 허용
  },
  message: 'Parent should be exactly 1 (or 0 for root documents)'
}
```

#### 2. YAML Frontmatter 필수
```typescript
{
  name: 'frontmatter-required',
  level: 'error',
  check: (result) => {
    return result.id && result.type && result.status;
  },
  message: 'YAML frontmatter must include id, type, and status'
}
```

#### 3. 순환 참조 감지
```typescript
{
  name: 'circular-dependency',
  level: 'error',
  check: (relationships, visited = new Set()) => {
    // Parent-Children 순환 검사
    return !hasCircularReference(relationships, visited);
  },
  message: 'Circular dependency detected in Parent-Children relationship'
}
```

### 에러 vs 경고

**에러 (Errors)**:
- 필수 규칙 위반
- YAML frontmatter 누락
- 순환 참조

**경고 (Warnings)**:
- 권장 사항 미준수
- Parent 개수 불일치 (Root 제외)
- 설명 누락

---

## 확장 가이드 #ExtensionGuide

### 1. 새로운 관계 타입 추가

**Step 1**: `FractalRelationshipConfig.ts`에 타입 추가

```typescript
export const DEFAULT_RELATIONSHIP_TYPES: RelationshipType[] = [
  // ...기존 타입들
  {
    tag: 'NewRelation',
    field: 'newRelation',
    description: '새로운 관계 타입',
  },
];
```

**Step 2**: `DocumentRelationships` 인터페이스 확장

```typescript
export interface DocumentRelationships {
  // ...기존 필드들
  newRelation: RelationshipItem[];
}
```

**Step 3**: Analyzer에서 초기화

```typescript
const relationships: DocumentRelationships = {
  // ...기존 필드들
  newRelation: [],
};
```

### 2. 새로운 메타데이터 패턴 추가

**FractalRelationshipConfig.ts**에 파서 추가:

```typescript
export const DEFAULT_METADATA_PARSERS: MetadataParser[] = [
  // ...기존 파서들
  {
    name: 'custom',
    pattern: /%custom:(\w+)/,
    extract: (match) => ({ custom: match[1] }),
  },
];
```

### 3. 새로운 검증 규칙 추가

**FractalRelationshipConfig.ts**에 규칙 추가:

```typescript
export const DEFAULT_VALIDATION_RULES: ValidationRule[] = [
  // ...기존 규칙들
  {
    name: 'custom-rule',
    level: 'warning',
    check: (relationships) => {
      // 커스텀 검증 로직
      return true;
    },
    message: 'Custom validation failed',
  },
];
```

---

## 성능 고려사항 #PerformanceConsiderations

### 파싱 성능

- **정규식 기반**: O(n) 복잡도, n = 문서 라인 수
- **코드 펜스 감지**: 상태 머신으로 O(n) 유지
- **섹션 추출**: 헤딩 찾기 후 슬라이싱으로 O(n)

**벤치마크** (일반적인 프랙탈 문서 기준):
- 100줄 문서: ~2ms
- 500줄 문서: ~8ms
- 1000줄 문서: ~15ms

### 메모리 사용

- 문서 전체를 메모리에 로드
- 섹션별 복사본 생성
- 대용량 문서(>10MB)는 스트리밍 파싱 고려

---

## 문제 해결 #Troubleshooting

### 태그가 인식되지 않을 때

**증상**: `# Parent #Parent`가 일반 헤딩으로 인식됨

**원인**: 태그 패턴 불일치

**해결**:
```typescript
// 태그 패턴: /#([\w.-]+)\s*$/
// 허용: #Parent, #Siblings.Related, #some-tag
// 불허용: #tag with spaces, #tag!, #한글태그
```

### 여러 줄 메타데이터가 파싱 안 될 때

**증상**: 들여쓰기된 메타데이터가 무시됨

**원인**: 들여쓰기 패턴 불일치

**해결**:
```markdown
* [Title](path) - 첫 줄
  * 추가 정보 (공백 2칸 + *)
```

**규칙**: `/^\s+\*\s+/` 패턴 매칭 필요

### 코드 블록 내 헤딩이 파싱될 때

**증상**: 예제 코드의 헤딩이 실제 헤딩으로 인식됨

**원인**: 코드 펜스 감지 실패

**해결**: 코드 펜스 마커 길이 확인
```typescript
// ``` 또는 ```` 모두 지원
const fenceMatch = /^(`{3,4})/.exec(line);
```

---

*Last Updated: 2025-10-13*
