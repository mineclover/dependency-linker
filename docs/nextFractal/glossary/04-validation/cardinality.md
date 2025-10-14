---
rdfId: dependency-linker/docs/nextFractal/glossary/validation/cardinality.md
id: term-cardinality
type: glossary-term
glossary:
  nature: concept
  domain: validation
  importance: important
  aliases:
    - Cardinality
    - 카디널리티
    - Relationship Cardinality
---

# Cardinality

# Parent #Parent

* [Validation System](./README.md) @type:reference - Validation System


**정의**: 각 관계 타입이 허용하는 최소/최대 관계 개수

# Related Terms #RelatedTerms

* [Parent](../tags/parent.md) @type:concept - 1 (Root 제외)
* [Children](../tags/children.md) @type:concept - 0..N
* [Dependencies](../tags/dependencies.md) @type:concept - 0..N

# Examples #Examples

**카디널리티 표**:
```
Parent:           1      (Root는 0)
Children:         0..N
Dependencies:     0..N
Siblings.Before:  0..N
Siblings.After:   0..N
Siblings.Related: 0..N
Origin:           0..1   (최대 1개)
Implements:       0..N
References:       0..N
Tests:            0..N
Examples:         0..N
Specifications:   0..N
UseCases:         0..N
Requirements:     0..N
API:              0..N
```

**검증**: 실제 관계 개수가 카디널리티 범위 내에 있는지 확인

---

*Last Updated: 2025-10-13*
