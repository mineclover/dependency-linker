---
rdfId: dependency-linker/docs/nextFractal/glossary/validation/circular-dependency.md
id: term-circular-dependency
type: glossary-term
glossary:
  nature: concept
  domain: validation
  importance: important
  aliases:
    - Circular Dependency
    - 순환 참조
    - Cycle
---

# Circular Dependency

# Parent #Parent

* [Validation System](./README.md) @type:reference - Validation System


**정의**: A → B → C → A처럼 관계 체인이 자기 자신으로 돌아오는 상태

# Related Terms #RelatedTerms

* [No Circular Dependencies](./no-circular-dependencies.md) @type:rule - 검출 규칙
* [Parent](../tags/parent.md) @type:concept - 순환 금지
* [Dependencies](../tags/dependencies.md) @type:concept - 순환 금지

# Examples #Examples

```markdown
<!-- ❌ Invalid: Simple cycle (2 nodes) -->
A #Dependencies → B
B #Dependencies → A

<!-- ❌ Invalid: Complex cycle (3+ nodes) -->
auth.md → database.md → cache.md → auth.md

<!-- ✅ Valid: DAG (Directed Acyclic Graph) -->
          A
         / \
        B   C
         \ /
          D
```

**검출**: DFS로 back edge 탐지, 또는 Topological sort 실패

---

*Last Updated: 2025-10-13*
