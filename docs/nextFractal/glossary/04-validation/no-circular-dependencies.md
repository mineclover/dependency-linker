---
rdfId: dependency-linker/docs/nextFractal/glossary/validation/no-circular-dependencies.md
id: term-no-circular-dependencies
type: glossary-term
glossary:
  nature: rule
  domain: validation
  importance: essential
  aliases:
    - No Circular Dependencies
    - 순환 참조 금지
    - Circular Dependency Prevention
---

# No Circular Dependencies

# Parent #Parent

* [Validation System](./README.md) @type:reference - Validation System


**정의**: Parent, Dependencies 관계에서 순환 참조를 금지하는 규칙

# Related Terms #RelatedTerms

* [Parent](../tags/parent.md) @type:concept - 순환 금지 대상
* [Dependencies](../tags/dependencies.md) @type:concept - 순환 금지 대상
* [Circular Dependency](./circular-dependency.md) @type:concept - 검출 대상

# Examples #Examples

```markdown
<!-- ❌ Invalid: Parent cycle -->
A #Parent → B
B #Parent → C  
C #Parent → A  (cycle detected!)

<!-- ❌ Invalid: Dependencies cycle -->
auth.md #Dependencies → db.md
db.md #Dependencies → cache.md
cache.md #Dependencies → auth.md  (cycle!)

<!-- ✅ Valid: DAG structure -->
A #Parent → B
A #Parent → C
B,C #Dependencies → D  (no cycles)
```

**검증 알고리즘**: Depth-First Search (DFS)로 back edge 검출

---

*Last Updated: 2025-10-13*
