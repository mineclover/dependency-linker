# Fractal Structure Fix - Quick Reference

Fast reference guide for connecting orphaned documents to the fractal hierarchy.

---

## Template: Add Parent Section

**Location**: After H1 title, before main content

```markdown
# Parent

[Parent Document Title](./relative-path-to-parent.md) - Brief description
```

**Examples**:

```markdown
# Parent

[User Guides](./README.md) - User guide collection
```

```markdown
# Parent

[Documentation Hub](../README.md) - Central entry point for all documentation
```

```markdown
# Parent

[Core Systems](./README.md) - Core system documentation
```

---

## Template: Update Category README

**Add/Update Children Section**:

```markdown
# Children

* [Document Title](./document-name.md) - Brief description
* [Another Document](./another-doc.md) - Brief description
```

**Full Example for Category README**:

```markdown
---
id: "docs/category-name"
type: "catalog"
status: "active"
---

# Category Name

Category description here.

# Parent

[Documentation Hub](../README.md) - Central entry point for all documentation

# Children

* [First Document](./first-doc.md) - Description
* [Second Document](./second-doc.md) - Description
* [Third Document](./third-doc.md) - Description

# Siblings.Related

* [Related Category](../other-category/README.md) - Related documentation
```

---

## Checklist: Fix One Document

For each orphaned document:

- [ ] 1. Identify logical parent (usually category README.md)
- [ ] 2. Add `# Parent` section to document (after H1 title)
- [ ] 3. Update parent's `# Children` section to include this document
- [ ] 4. Verify link works (click to test)
- [ ] 5. Run analysis script to verify orphan count decreased

---

## Checklist: Fix One Category

For each category (e.g., `docs/02-user-guides/`):

- [ ] 1. Update category `README.md`:
  - [ ] Add `# Parent` section pointing to `docs/README.md`
  - [ ] List ALL documents in `# Children` section
  - [ ] Add `# Siblings.Related` if applicable

- [ ] 2. For each document in category:
  - [ ] Add `# Parent` section pointing to category README
  - [ ] Verify YAML frontmatter has proper `id` and `type`

- [ ] 3. Run validation:
  ```bash
  npx ts-node scripts/analyze-doc-fractal-structure.ts
  ```

- [ ] 4. Verify:
  - [ ] Orphan count decreased by number of documents in category
  - [ ] All links resolve correctly
  - [ ] Bidirectional relationships working

---

## Common Patterns

### Pattern 1: Category Index File

```markdown
---
id: "docs/category"
type: "catalog"
status: "active"
---

# Category Name

# Parent
[Documentation Hub](../README.md)

# Children
* [Doc 1](./doc1.md)
* [Doc 2](./doc2.md)

# Siblings.Related
* [Related Category](../related/README.md)
```

### Pattern 2: Regular Document

```markdown
---
id: "docs/category/document"
type: "guide"  # or "reference", "specification"
status: "active"
---

# Document Title

# Parent
[Category Name](./README.md)

# Dependencies
* [Prerequisite Doc](./prereq.md) - Must read first

# Siblings.Related
* [Related Doc](./related.md) - Similar topic
```

### Pattern 3: Subcategory

```markdown
---
id: "docs/category/subcategory"
type: "catalog"
status: "active"
---

# Subcategory Name

# Parent
[Category Name](../README.md)

# Children
* [Subcategory Doc 1](./sub-doc1.md)
* [Subcategory Doc 2](./sub-doc2.md)
```

---

## Priority Order

Fix categories in this order for maximum impact:

1. **Getting Started** (2 orphans) - Highest user impact
2. **User Guides** (14 orphans) - High traffic
3. **Core Systems** (9 orphans) - Critical technical documentation
4. **Development** (7 orphans) - Important for contributors
5. **Advanced Features** (5 orphans)
6. **Guides** (5 orphans)
7. **API Reference** (3 orphans)
8. **Specifications** (3 orphans)
9. **Reference** (2 orphans)
10. **Root Level** (5 orphans)
11. **Other** (5 orphans)

---

## Validation Commands

### Check orphan count
```bash
npx ts-node scripts/analyze-doc-fractal-structure.ts | grep "Orphaned Documents"
```

### Check fractal dimension
```bash
npx ts-node scripts/analyze-doc-fractal-structure.ts | grep "Fractal Dimension"
```

### Full analysis
```bash
npx ts-node scripts/analyze-doc-fractal-structure.ts
```

---

## Before/After Example

### Before (Orphaned Document)

**File**: `docs/02-user-guides/CLI-OPTIMIZATION-GUIDE.md`

```markdown
---
id: "/Users/junwoobang/project/dependency-linker/docs/02-user-guides/CLI-OPTIMIZATION-GUIDE"
type: "guide"
status: "active"
---

# CLI Optimization Guide

Content here...
```

**Issues**:
- ❌ Absolute path in ID
- ❌ No Parent section
- ❌ Not listed in parent's Children section

### After (Connected Document)

**File**: `docs/02-user-guides/CLI-OPTIMIZATION-GUIDE.md`

```markdown
---
id: "docs/user-guides/cli-optimization"
type: "guide"
status: "active"
---

# CLI Optimization Guide

# Parent

[User Guides](./README.md) - User guide collection

Content here...

# Siblings.Related

* [CLI Commands](./cli-commands.md) - Complete CLI reference
* [Best Practices Guide](./BEST-PRACTICES-GUIDE.md) - Recommended patterns
```

**File**: `docs/02-user-guides/README.md` (Parent)

```markdown
# Children

* [User Guide Complete](./USER-GUIDE-COMPLETE.md) - Complete user documentation
* [CLI Optimization Guide](./CLI-OPTIMIZATION-GUIDE.md) - Command-line performance tips  ← ADDED
* [Best Practices Guide](./BEST-PRACTICES-GUIDE.md) - Recommended usage patterns
```

**Improvements**:
- ✅ Relative ID format
- ✅ Has Parent section
- ✅ Listed in parent's Children
- ✅ Has Siblings.Related for context
- ✅ Bidirectional relationship established

---

## Quick Fixes by Category

### Getting Started (2 documents)
```bash
# Parent for all: [Getting Started](./README.md)
docs/01-getting-started/Setup-Guide.md
docs/01-getting-started/[any-other-doc].md
```

### User Guides (14 documents)
```bash
# Parent for all: [User Guides](./README.md)
docs/02-user-guides/*.md  (except README.md)
```

### API Reference (3 documents)
```bash
# Parent for all: [API Reference](./README.md)
docs/03-api-reference/API.md
docs/03-api-reference/single-file-analysis-api.md
docs/03-api-reference/NODE-LISTING-API.md
```

### Core Systems (9 documents)
```bash
# Parent for all: [Core Systems](./README.md)
docs/04-core-systems/*.md  (except README.md)
```

---

## Troubleshooting

### Issue: Link doesn't work
**Solution**: Check relative path from document to parent
- Same directory: `./parent.md`
- Parent directory: `../parent.md`
- Two levels up: `../../parent.md`

### Issue: Still shows as orphan after adding Parent
**Solution**: Check parent's Children section includes this document

### Issue: Fractal dimension still negative
**Solution**: Need more documents with children (average children < 1)
- Focus on connecting category READMEs first
- These have multiple children and boost the metric quickly

### Issue: ID format inconsistent
**Solution**: Use format `docs/category/subcategory/document`
- No absolute paths
- No file extensions in ID
- Lowercase with hyphens

---

## Progress Tracking

After each fix session:

```bash
# Run analysis
npx ts-node scripts/analyze-doc-fractal-structure.ts > analysis-$(date +%Y%m%d).txt

# Compare metrics
echo "Orphans: [count] → [new count]"
echo "Fractal Dim: [old] → [new]"
echo "Avg Children: [old] → [new]"
```

Keep metrics visible:
- Start: 60 orphans, -0.663 dimension, 0.63 avg children
- Target: <5 orphans, 1.5-2.0 dimension, 3-5 avg children

---

## Resources

- **Full Analysis Report**: `claudedocs/fractal-documentation-analysis-report.md`
- **Action Plan**: `claudedocs/fractal-structure-fix-action-plan.md`
- **Template**: `docs/templates/fractal-document-template.md`
- **Fractal Guide**: `docs/guides/fractal-documentation-system/README.md`
