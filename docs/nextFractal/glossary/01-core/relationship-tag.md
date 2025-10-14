---
rdfId: dependency-linker/docs/nextFractal/glossary/core/relationship-tag.md
id: term-relationship-tag
type: glossary-term
glossary:
  nature: concept
  domain: core
  importance: essential
  aliases:
    - Relationship Tag
    - 관계 태그
    - Relation Tag
---

# Relationship Tag

# Parent #Parent

* [Core Concepts](./README.md) @type:reference - Core Concepts

**정의**: 문서 간의 연결 관계를 명시적으로 표현하는 태그 시스템 (총 15개)

# Related Terms #RelatedTerms

* [Heading Tag](./heading-tag.md) @type:concept - 구문 표현 방식
* [Parent](../tags/parent.md) @type:concept - 계층 관계 태그
* [Children](../tags/children.md) @type:concept - 계층 관계 태그
* [Dependencies](../tags/dependencies.md) @type:concept - 의존 관계 태그

# Implementation #Implementation

* [FractalRelationshipConfig.ts](../../../../src/parsers/markdown/FractalRelationshipConfig.ts) - 15개 관계 타입 정의

# Examples #Examples

**15개 관계 태그**:

1. **Hierarchical (계층)**: Parent, Children
2. **Dependency (의존)**: Dependencies, Implements
3. **Validation (검증)**: Tests, Examples
4. **Siblings (형제)**: Siblings.Before, Siblings.After, Siblings.Related
5. **Feature Spec (기능 명세)**: Specifications, UseCases, Requirements, API
6. **Source Tracking (출처)**: Origin, References

**사용 예시**:
```markdown
# Parent #Parent
* [Core System](../core.md)

# Dependencies #Dependencies
* [Type System](./types.md) !required

# Tests #Tests
* [Unit Tests](./tests.md)
```

**목적**: 문서 간 관계를 자기 설명적(Self-describing)으로 표현

---

*Last Updated: 2025-10-13*
