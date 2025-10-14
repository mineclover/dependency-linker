---
rdfId: dependency-linker/docs/nextFractal/glossary/tags/parent.md
id: term-parent
type: glossary-term
glossary:
  nature: concept
  domain: tag
  importance: essential
  aliases:
    - Parent Tag
    - 부모 태그
    - 상위 문서
---

# Parent

# Parent #Parent

* [Relationship Tags](./README.md) @type:reference - Relationship Tags

**정의**: 현재 문서의 상위 문서를 나타내는 계층 관계 태그 (카디널리티: 1)

# Related Terms #RelatedTerms

* [Children](./children.md) @type:concept - 역관계 (양방향 일관성 필요)
* [Root Document](../core/root-document.md) @type:concept - Parent 없는 유일한 예외
* [Dependencies](./dependencies.md) @type:concept - 의존 관계 (Parent와 구분)

# Implementation #Implementation

* [FractalRelationshipConfig.ts](../../../../src/parsers/markdown/FractalRelationshipConfig.ts) - 관계 타입 등록

# Examples #Examples

```markdown
# Parent #Parent
* [Core System](../core.md) @type:architecture !required - 코어 시스템 개요
```

**규칙**:
- **카디널리티**: 정확히 1개 (Root 문서 제외)
- **단일 부모**: 다중 부모 불가
- **순환 금지**: Parent → Parent → ... → 자신 불가
- **양방향 일관성**: Children이 Parent를 참조해야 함

**검증 규칙**:
- `parent-required`: Root 제외 모든 문서 Parent 필수
- `parent-single`: 정확히 1개만 허용
- `children-parent-consistency`: Children과 양방향 일관성
- `no-circular-dependencies`: 순환 참조 금지

**vs Dependencies**:
- **Parent**: 구조적 계층 (part-of 관계)
- **Dependencies**: 기능적 의존 (depends-on 관계)

---

*Last Updated: 2025-10-13*
