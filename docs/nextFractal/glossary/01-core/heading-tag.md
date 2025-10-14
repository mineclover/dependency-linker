---
rdfId: dependency-linker/docs/nextFractal/glossary/core/heading-tag.md
id: term-heading-tag
type: glossary-term
glossary:
  nature: concept
  domain: core
  importance: essential
  aliases:
    - Heading Tag
    - 헤딩 태그
    - 헤더 태그
---

# Heading Tag

# Parent #Parent

* [Core Concepts](./README.md) @type:reference - Core Concepts

**정의**: 관계 타입을 나타내는 마크다운 헤딩 + 해시태그 형식 (Relationship Tag의 구문 표현)

# Related Terms #RelatedTerms

* [Relationship Tag](./relationship-tag.md) @type:concept - 관계 태그 시스템
* [Fractal Document](./fractal-document.md) @type:concept - Heading Tag를 사용하는 문서
* [FractalHeadingTagParser](../parser/heading-tag-parser.md) @type:code - 파서

# Implementation #Implementation

* [FractalHeadingTagParser.ts](../../../../src/parsers/markdown/FractalHeadingTagParser.ts) - 헤딩 태그 파서

# Examples #Examples

```markdown
# Parent #Parent
* [Core System](../core.md) @type:architecture

# Children #Children
* [Detail 1](./detail1.md) @type:implementation
* [Detail 2](./detail2.md) @type:test

# Dependencies #Dependencies
* [Type System](./types.md) @type:specification !required
```

**형식**: `# [Title] #[TagName]`

**파싱 패턴**: `^(#{1,6})\s+(.+?)\s+#(\S+)\s*$`

**특징**:
- 마크다운 헤딩 레벨 (1-6)
- 공백 후 해시태그
- 코드 펜스 내부는 무시

---

*Last Updated: 2025-10-13*
