---
rdfId: dependency-linker/docs/nextFractal/glossary/validation/bidirectional-consistency.md
id: term-bidirectional-consistency
type: glossary-term
glossary:
  nature: rule
  domain: validation
  importance: important
  aliases:
    - Bidirectional Consistency
    - 양방향 일관성
    - Two-way Consistency
---

# Bidirectional Consistency

# Parent #Parent

* [Validation System](./README.md) @type:reference - Validation System

**정의**: 양방향 관계(Parent↔Children)에서 양쪽 문서가 서로를 참조해야 하는 규칙

# Related Terms #RelatedTerms

* [Parent](../tags/parent.md) @type:concept - Children과 양방향
* [Children](../tags/children.md) @type:concept - Parent와 양방향

# Examples #Examples

```markdown
<!-- ✅ Valid: Both sides reference each other -->
<!-- parent.md -->
# Children #Children
* [child.md](./child.md)

<!-- child.md -->
# Parent #Parent
* [parent.md](./parent.md)

<!-- ❌ Invalid: Only one side references -->
<!-- parent.md -->
# Children #Children
* [child.md](./child.md)

<!-- child.md -->
(No Parent section - inconsistency!)
```

**검증 오류**: "Parent-Children relationship must be bidirectional"

---

*Last Updated: 2025-10-13*
