---
rdfId: dependency-linker/docs/nextFractal/glossary/tags/children.md
id: term-children
type: glossary-term
glossary:
  nature: concept
  domain: tag
  importance: essential
  aliases:
    - Children
    - Children Tag
    - 자식 태그
    - 하위 문서
---

# Children

# Parent #Parent

* [Relationship Tags](./README.md) @type:reference - Relationship Tags


**정의**: 현재 문서의 하위 문서를 나타내는 계층 관계 태그 (카디널리티: 0..N)

# Related Terms #RelatedTerms

* [Parent](./parent.md) @type:concept - 역관계 (양방향 일관성)
* [Root Document](../core/root-document.md) @type:concept - Children을 가질 수 있음

# Examples #Examples

```markdown
# Children #Children
* [Detail 1](./detail1.md) @type:implementation - 구현 상세
* [Detail 2](./detail2.md) @type:test - 테스트 문서
* [Detail 3](./detail3.md) @type:guide - 사용 가이드
```

**규칙**:
- **카디널리티**: 0개 이상 무제한
- **깊이 제한 없음**: 하위에 또 Children 가능
- **순환 금지**: Children → ... → 자신 불가
- **양방향 일관성**: Children이 Parent를 참조해야 함

**검증 규칙**:
- `children-parent-consistency`: Children과 Parent 양방향 일관성
- `no-circular-dependencies`: 순환 참조 금지

**목적**: 문서 분해, 상세화, 하위 주제 구성

---

*Last Updated: 2025-10-13*
