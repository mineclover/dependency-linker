---
rdfId: dependency-linker/docs/nextFractal/glossary/validation/parent-required.md
id: term-parent-required
type: glossary-term
glossary:
  nature: rule
  domain: validation
  importance: essential
  aliases:
    - Parent Required Rule
    - 부모 필수 규칙
---

# Parent Required

# Parent #Parent

* [Validation System](./README.md) @type:reference - Validation System


**정의**: Root 문서를 제외한 모든 문서는 정확히 1개의 Parent를 가져야 함

# Related Terms #RelatedTerms

* [Parent](../tags/parent.md) @type:concept - Parent 태그
* [Root Document](../core/root-document.md) @type:concept - 유일한 예외
* [Validation Rule](./validation-rule.md) @type:code - 규칙 #1

# Examples #Examples

```markdown
<!-- ✅ Valid: Root document -->
---
root: true
---
# System Architecture
(No Parent section needed)

<!-- ✅ Valid: Non-root with Parent -->
# API Design #Parent
* [System Architecture](./architecture.md)

<!-- ❌ Invalid: Non-root without Parent -->
# Database Schema
(Missing Parent section)
```

**검증 오류**: "Non-root documents must have exactly one Parent"

---

*Last Updated: 2025-10-13*
