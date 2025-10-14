---
rdfId: dependency-linker/docs/nextFractal/glossary/tags/implements.md
id: term-implements
type: glossary-term
glossary:
  nature: concept
  domain: tag
  importance: important
  aliases:
    - Implements
    - Implements Tag
    - 구현 태그
---

# Implements

# Parent #Parent

* [Relationship Tags](./README.md) @type:reference - Relationship Tags


**정의**: 현재 명세를 실제로 구현한 코드/시스템 (카디널리티: 0..N)

# Related Terms #RelatedTerms

* [Dependencies](./dependencies.md) @type:concept - 역방향 관계
* [Tests](./tests.md) @type:concept - 구현 검증

# Examples #Examples

```markdown
# Implements #Implements
* [Parser.ts](./parser.ts) @type:implementation - TypeScript 파서 구현
* [Parser.py](./parser.py) @type:implementation - Python 파서 구현
```

**흐름**: Specification → Implements → Tests

---

*Last Updated: 2025-10-13*
