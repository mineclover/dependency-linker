---
id: "fractal/guides/cli/format/child2"
type: "example"
status: "active"
---

# Format Example: Advanced Structure

두 번째 Fractal 문서 예제

# Parent #Parent

* [Fractal Format](./fractal.md) - Fractal 포맷 가이드

# Children #Children

None

# Siblings.Related #Siblings.Related

* [Example 1](./child1.md) - 첫 번째 예제

---

## Advanced Features

### Multiple Parents
```markdown
# Parent #Parent

* [Main Category](./category.md)
* [Sub Category](./subcategory.md)
```

### Multiple Sibling Categories
```markdown
# Siblings.Related #Siblings.Related

* [Guide 1](./guide1.md)

# Siblings.Alternative #Siblings.Alternative

* [Alternative Approach](./alt.md)
```

### Cross-References
Link to other fractal documents using relative paths:
- Same directory: `[Link](./doc.md)`
- Parent directory: `[Link](../doc.md)`
- Child directory: `[Link](./subdir/doc.md)`

---

**Last Updated**: 2025-10-13
