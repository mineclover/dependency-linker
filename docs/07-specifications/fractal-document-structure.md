---
id: specs/fractal-document-structure
type: specification
status: active
version: 1.0.0
---

# Fractal Document Structure Specification

프랙탈 문서는 계층적 관계와 의존성을 명시적으로 표현하는 자기-설명적(self-describing) 마크다운 포맷입니다.

## Overview

프랙탈 문서 구조는 다음 특징을 가집니다:

- **계층적 관계**: 부모-자식 구조를 명시적으로 표현
- **의존성 추적**: 문서 간 의존성을 선언적으로 관리
- **순서 보장**: 문서 읽기 순서(Before/After)를 명시
- **메타데이터 지원**: 타입, 관계 강도, 설명 등의 메타정보

### 📍 Entry Points (진입점)

프랙탈 문서 구조를 시작하는 방법:

**1. 프로젝트 메인 문서에서:**
- **README.md**: [📚 Fractal Document Structure](../../README.md#-fractal-document-structure) 섹션 참조
  - 간단한 소개와 예제 코드
  - 주요 기능과 사용 사례

**2. 개발자 컨텍스트에서:**
- **CLAUDE.md**: [Phase 10: Fractal Document Structure](../../CLAUDE.md#phase-10-fractal-document-structure-2025-10-12) 참조
  - 구현 세부사항과 설계 결정
  - 파서 구조와 검증 로직
  - 프로덕션 상태 및 테스트 결과

**3. 직접 실행 및 테스트:**
```bash
# 프랙탈 문서 분석 테스트
npx ts-node scripts/test-fractal-doc.ts

# 헤딩 태그 디버깅
npx ts-node scripts/debug-fractal-parse.ts
```

**4. 이 문서 자체가 프랙탈 포맷으로 작성됨:**
- 본 명세서는 프랙탈 문서 구조를 사용하여 작성됨 (meta-documentation)
- 아래 [Parent](#parent-parent), [Dependencies](#dependencies-dependencies), [Children](#children-children) 섹션에서 실제 관계 구조 확인 가능

## Structure

### Frontmatter

```yaml
---
id: unique/document/identifier
type: rule | catalog | guide | spec
status: draft | active | deprecated
version: 1.0.0
---
```

### Heading Tags

헤딩 끝에 `#TagName` 형식으로 태그를 추가하여 섹션의 역할을 명시합니다:

```markdown
## Section Title #TagName
```

**표준 태그**:
- `#Parent`: 상위 문서 (1개 필수, 루트 제외)
- `#Dependencies`: 이 문서가 의존하는 문서들
- `#Siblings.Before`: 이 문서 이전에 읽을 문서들
- `#Siblings.After`: 이 문서 다음에 읽을 문서들
- `#Siblings.Related`: 관련된 문서들 (순서 무관)
- `#Children`: 하위 문서들
- `#Origin`: 출처 문서/리소스
- `#Implements`: 구현 대상 명세
- `#References`: 참조 자료

### Relationship Items

각 관계 섹션 아래 링크와 메타데이터를 작성합니다:

````markdown
## Dependencies #Dependencies

* [Document Title](./path/to/doc.md)
  * @type
  * #relation
  * !strength
  * Description text
````

**메타데이터 형식**:
- `@type`: 문서 타입 (rule, catalog, code, etc.)
- `@external:domain`: 외부 도메인 (api, ui, database, etc.)
- `#relation`: 관계 타입 (uses, requires, derived-from, etc.)
- `!required | !recommended | !optional`: 관계 강도
- Plain text: 자유 형식 설명

## Examples

### Minimal Example

````markdown
---
id: example/minimal
type: guide
status: active
---

# Minimal Document

## Parent #Parent

* [Parent Document](../parent.md)
  * @catalog

## Overview

This is a minimal fractal document.
````

### Complete Example

````markdown
---
id: example/complete
type: rule
status: active
version: 1.0.0
---

# Complete Fractal Document

## Parent #Parent

* [Rule Catalog](./index.md)
  * @catalog
  * Main rule catalog

## Dependencies #Dependencies

* [Core Concepts](./concepts.md)
  * @guide
  * #requires
  * !required
  * Must understand core concepts first

* [External API](https://api.example.com)
  * @external:api
  * #uses
  * !optional
  * Optional API integration

## Siblings.Before #Siblings.Before

* [Prerequisites](./prerequisites.md)
  * @guide
  * Read this first

## Siblings.After #Siblings.After

* [Advanced Topics](./advanced.md)
  * @guide
  * Next steps after mastering this

## Siblings.Related #Siblings.Related

* [Best Practices](./best-practices.md)
  * @guide
  * Related patterns

## Children #Children

* [Sub Topic 1](./sub1.md)
  * @rule
* [Sub Topic 2](./sub2.md)
  * @rule

## Origin #Origin

* [Research Paper](https://example.com/paper.pdf)
  * @external:research
  * Original research

## Implements #Implements

* [RFC Specification](../specs/rfc-001.md)
  * @spec
  * Implementation of RFC-001

## References #References

* [Related Work](https://example.com/related)
  * @external:research
  * Additional reading

## Overview

Document content goes here...
````

## Validation Rules

### Required Elements

1. **Frontmatter**: 모든 문서는 frontmatter를 가져야 함
   - `id`: 고유 식별자 (필수)
   - `type`: 문서 타입 (권장)
   - `status`: 문서 상태 (권장)

2. **Parent Section**: 루트 문서를 제외한 모든 문서는 정확히 1개의 부모를 가져야 함

### Constraints

1. **Parent Cardinality**: 부모는 0개(루트) 또는 1개만 가능
2. **Circular Dependencies**: 순환 참조를 피해야 함
3. **Valid Paths**: 모든 링크는 유효한 파일 경로 또는 URL이어야 함
4. **Unique IDs**: 문서 ID는 프로젝트 내에서 고유해야 함

### Warnings

1. **Missing Parent**: 루트가 아닌 문서에 부모가 없으면 경고
2. **Multiple Parents**: 여러 부모가 있으면 경고
3. **Broken Links**: 끊어진 링크는 경고
4. **Orphaned Documents**: 부모도 자식도 없는 문서는 경고

## Implementation

### Parsing Process

```typescript
// 1. Parse heading tags
const headings = await parser.parseHeadingTags(markdown);

// 2. Extract sections by tag
const parentSection = await parser.extractSectionByTag(markdown, "Parent");

// 3. Parse relationships
const relationships = await analyzer.parseRelationships(markdown, filePath);

// 4. Validate structure
analyzer.validate(relationships, warnings, errors);
```

### Data Structure

```typescript
interface DocumentRelationships {
  parent: RelationshipItem[];           // 1개 (루트 제외)
  dependencies: RelationshipItem[];     // 0개 이상
  siblingsBefore: RelationshipItem[];   // 0개 이상
  siblingsAfter: RelationshipItem[];    // 0개 이상
  siblingsRelated: RelationshipItem[];  // 0개 이상
  children: RelationshipItem[];         // 0개 이상
  origin: RelationshipItem[];           // 0개 이상
  implements: RelationshipItem[];       // 0개 이상
  references: RelationshipItem[];       // 0개 이상
}

interface RelationshipItem {
  title: string;
  path: string;
  metadata: RelationshipMetadata;
  sourceLine?: number;
}

interface RelationshipMetadata {
  type?: string;              // @type
  relation?: string;          // #relation
  strength?: "required" | "recommended" | "optional";  // !strength
  external?: string;          // @external:domain
  description?: string;       // plain text
}
```

## Use Cases

### Documentation Organization

프랙탈 구조로 대규모 문서를 계층적으로 조직:

```
catalog/
├── index.md                 (root)
├── concepts/
│   ├── index.md            (parent: ../index.md)
│   ├── core-concepts.md    (parent: ./index.md)
│   └── advanced.md         (parent: ./index.md, before: core-concepts.md)
└── guides/
    ├── index.md            (parent: ../index.md)
    └── getting-started.md  (parent: ./index.md, dependencies: ../concepts/core-concepts.md)
```

### Dependency Rules Management

의존성 규칙을 명시적으로 관리:

````markdown
## Dependencies #Dependencies

* [Core Module](../src/core.ts)
  * @code
  * #requires
  * !required
  * Must be initialized before use

* [Optional Plugin](../src/plugin.ts)
  * @code
  * #uses
  * !optional
  * Optional enhancement
````

### Learning Path Definition

학습 순서를 명확히 정의:

````markdown
## Siblings.Before #Siblings.Before

* [Prerequisites](./prerequisites.md)

## Siblings.After #Siblings.After

* [Next Steps](./next-steps.md)
````

## Benefits

### Explicit Relationships

문서 간 관계가 명시적으로 표현되어:
- 의존성 추적 가능
- 영향 범위 분석 가능
- 자동 검증 가능

### Self-Documenting

문서 자체가 구조를 설명:
- 별도 설정 파일 불필요
- 문서와 메타데이터 동기화
- 버전 관리 용이

### Tool Support

프로그래밍 방식으로 처리 가능:
- 자동 목차 생성
- 의존성 그래프 시각화
- 순환 참조 검증
- 끊어진 링크 검사

### Human Readable

사람이 읽기 쉬운 형식:
- 일반 마크다운과 호환
- IDE에서 바로 편집 가능
- Git diff 친화적

## Limitations

### Manual Maintenance

- 링크 경로를 수동으로 관리해야 함
- 파일 이동 시 링크 업데이트 필요
- 리팩토링 시 주의 필요

### Parsing Overhead

- 매번 파싱이 필요 (캐싱으로 완화 가능)
- 대규모 문서에서 성능 고려 필요

### Convention Enforcement

- 팀 컨벤션 준수 필요
- 잘못된 형식 작성 가능
- 자동 검증 도구 필요

## Future Enhancements

### Planned Features

1. **IDE Extensions**
   - VSCode extension for link validation
   - Auto-completion for document IDs
   - Inline warnings for broken links

2. **Visualization Tools**
   - Interactive dependency graph
   - Navigation tree view
   - Impact analysis diagram

3. **Advanced Validation**
   - Circular dependency detection
   - Orphaned document detection
   - Consistency checks across documents

4. **Automation**
   - Auto-generate catalog indexes
   - Suggest related documents
   - Refactoring support for file moves

### Experimental

- **Transitive Dependencies**: 자동으로 전이적 의존성 계산
- **Semantic Analysis**: 문서 내용 기반 관계 제안
- **Multi-Language Support**: 다양한 언어의 코드 문서 연결

---

## Parent #Parent

* [Specifications Index](./README.md)
  * @catalog
  * Fractal document structure specification

## Dependencies #Dependencies

* [MarkdownParser](../../src/parsers/markdown/MarkdownParser.ts)
  * @code
  * #uses
  * !required
  * Regex-based markdown parsing engine

* [FractalHeadingTagParser](../../src/parsers/markdown/FractalHeadingTagParser.ts)
  * @code
  * #uses
  * !required
  * Extracts heading tags and sections

* [FractalDocumentAnalyzer](../../src/parsers/markdown/FractalDocumentAnalyzer.ts)
  * @code
  * #uses
  * !required
  * Analyzes document relationships

## References #References

* [Markdown Specification](https://spec.commonmark.org/)
  * @external:spec
  * CommonMark markdown specification

* [Tree Structure Patterns](https://en.wikipedia.org/wiki/Tree_structure)
  * @external:reference
  * Tree structure concepts

* [Dependency Management](https://en.wikipedia.org/wiki/Dependency_management)
  * @external:reference
  * Dependency management principles

## Children #Children

* [Fractal Document Parser Implementation](../../src/parsers/markdown/FractalHeadingTagParser.ts)
  * @code
  * Parser implementation

* [Fractal Document Analyzer Implementation](../../src/parsers/markdown/FractalDocumentAnalyzer.ts)
  * @code
  * Analyzer implementation

* [Test Suite](../../tests/fractal-document-analyzer.test.ts)
  * @test
  * Comprehensive test coverage
