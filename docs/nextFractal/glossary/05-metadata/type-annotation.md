---
rdfId: dependency-linker/docs/nextFractal/glossary/metadata/type-annotation.md
id: term-type-annotation
type: glossary-term
glossary:
  nature: concept
  domain: metadata
  importance: important
  aliases:
    - Type Annotation
    - "@type"
    - 타입 어노테이션
---

# Type Annotation

# Parent #Parent

* [Metadata System](./README.md) @type:reference - Metadata System


**정의**: 관계 항목의 타입을 명시하는 `@type:value` 형식 메타데이터

# Related Terms #RelatedTerms

* [Relationship Metadata](./relationship-metadata.md) @type:concept - 메타데이터 시스템
* [DocumentRelationships](../parser/document-relationships.md) @type:code - 메타데이터 저장

# Examples #Examples

```markdown
# Dependencies #Dependencies
* [TypeScript](./typescript.md) @type:language - 주 언어
* [Jest](./jest.md) @type:tool - 테스트 프레임워크
* [ESLint](./eslint.md) @type:linter - 린터

# Related Terms #RelatedTerms
* [Parser](./parser.md) @type:concept - 개념
* [ParserFactory](./factory.md) @type:code - 코드
```

**파싱**: `@type:(\w+)` 정규식으로 추출

---

*Last Updated: 2025-10-13*
