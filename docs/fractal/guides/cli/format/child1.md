---
id: "fractal/guides/cli/format/child1"
type: "example"
status: "active"
---

# Format Example: Basic Structure

첫 번째 Fractal 문서 예제

# Parent #Parent

* [Fractal Format](./fractal.md) - Fractal 포맷 가이드

# Children #Children

None

# Siblings.Related #Siblings.Related

* [Example 2](./child2.md) - 두 번째 예제

---

## Example Content

This is a minimal fractal document example.

### YAML Frontmatter
```yaml
---
id: "fractal/path/to/document"
type: "guide|reference|example"
status: "active|draft|deprecated"
---
```

### Required Sections
- `# Parent #Parent`: Links to parent document
- `# Children #Children`: Links to child documents
- `# Siblings.Related #Siblings.Related`: Related documents

---

**Last Updated**: 2025-10-13
