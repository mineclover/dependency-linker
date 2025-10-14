---
rdfId: dependency-linker/docs/nextFractal/glossary/tags/origin.md
id: term-origin
type: glossary-term
glossary:
  nature: concept
  domain: tag
  importance: important
  aliases:
    - Origin
    - Origin Tag
    - 출처 태그
---

# Origin

# Parent #Parent

* [Relationship Tags](./README.md) @type:reference - Relationship Tags


**정의**: 문서의 지적 출처, 근거, 영감의 원천 (카디널리티: 0..N)

# Related Terms #RelatedTerms

* [References](./references.md) @type:concept - Origin은 1차 자료, References는 2차 자료

# Examples #Examples

```markdown
# Origin #Origin
* [Original Paper](https://arxiv.org/abs/XXX) @external:paper !required
* [RFC 7540](https://www.rfc-editor.org/rfc/rfc7540) @external:rfc
```

**메타데이터**: @external:paper, @external:rfc, @external:book, @external:blog

---

*Last Updated: 2025-10-13*
