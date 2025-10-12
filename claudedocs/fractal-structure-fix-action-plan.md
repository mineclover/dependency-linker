# Fractal Structure Fix - Action Plan

**Target**: Connect 60 orphaned documents and restore fractal hierarchy
**Timeline**: 2-3 weeks (Phase 1 only)
**Goal Fractal Dimension**: 1.5-2.0 (current: -0.663)

---

## Quick Wins (Day 1-2)

### 1. Fix Main Hub Structure

**File**: `/docs/README.md`

**Current Issues**:
- Has children listed but many are not properly linked in fractal format
- Some children don't have reciprocal Parent sections

**Actions**:
```markdown
## Current Structure Check

docs/README.md (root hub)
├── 01-getting-started/ ❌ Missing Parent reference in child docs
├── 02-user-guides/ ❌ Missing Parent reference in child docs
├── 03-api-reference/ ❌ Missing Parent reference in child docs
├── 04-core-systems/ ❌ Missing Parent reference in child docs
├── 05-advanced-features/ ❌ Missing Parent reference in child docs
├── 06-development/ ❌ Missing Parent reference in child docs
├── 07-specifications/ ❌ Missing Parent reference in child docs
├── 08-reference/ ❌ Missing Parent reference in child docs
├── guides/ ✅ Already has Parent section
└── test-fractal-docs/ ❌ Missing Parent reference
```

**Fix Required**:
1. Update each category README.md to add:
```markdown
# Parent

[Documentation Hub](../README.md) - Central entry point for all documentation
```

### 2. Fix Category READMEs (High Priority Categories)

#### 2.1 Getting Started Category

**File**: `/docs/01-getting-started/README.md`

**Required Additions**:
```markdown
---
id: "docs/getting-started"
type: "catalog"
status: "active"
---

# Getting Started

# Parent

[Documentation Hub](../README.md) - Central entry point for all documentation

# Children

* [Setup Guide](./Setup-Guide.md) - Installation and initial setup

# Siblings.Related

* [User Guides](../02-user-guides/README.md) - Comprehensive usage guides after setup
```

**Child Document Fix**:

**File**: `/docs/01-getting-started/Setup-Guide.md`

**Add to top**:
```markdown
# Parent

[Getting Started](./README.md) - Getting started with dependency-linker
```

#### 2.2 User Guides Category

**File**: `/docs/02-user-guides/README.md`

**Issue**: Has 14 orphaned child documents not connected

**Required Update**:
```markdown
---
id: "docs/user-guides"
type: "catalog"
status: "active"
---

# User Guides

# Parent

[Documentation Hub](../README.md) - Central entry point for all documentation

# Children

* [User Guide Complete](./USER-GUIDE-COMPLETE.md) - Complete user documentation
* [Comprehensive Feature Guide](./COMPREHENSIVE-FEATURE-GUIDE.md) - All features explained
* [Best Practices Guide](./BEST-PRACTICES-GUIDE.md) - Recommended usage patterns
* [CLI Optimization Guide](./CLI-OPTIMIZATION-GUIDE.md) - Command-line performance tips
* [CLI Commands](./cli-commands.md) - Complete CLI reference
* [Demo Environment Guide](./DEMO-ENVIRONMENT-GUIDE.md) - Setting up demo environments
* [Feature Comparison](./FEATURE-COMPARISON.md) - Feature matrix and comparisons
* [Markdown Writing Guide](./MARKDOWN-WRITING-GUIDE.md) - Writing markdown documentation
* [Namespace Config Guide](./NAMESPACE-CONFIG-GUIDE.md) - Namespace configuration
* [Quick Start](./quick-start.md) - Quick start guide
* [RDF File System Guide](./RDF-FILE-SYSTEM-GUIDE.md) - RDF addressing in file systems
* [Symbol Dependency](./symbol-dependency.md) - Symbol-level dependency tracking
* [Tag Usage Examples](./TAG-USAGE-EXAMPLES.md) - Semantic tag examples

# Siblings.Related

* [Getting Started](../01-getting-started/README.md) - Initial setup and installation
* [API Reference](../03-api-reference/README.md) - Programmatic API usage
```

**Then for each child document, add**:
```markdown
# Parent

[User Guides](./README.md) - User guide collection
```

---

## Systematic Fixes (Day 3-7)

### 3. Connect All API Reference Documents

**Category**: `docs/03-api-reference/`

**Orphaned Documents**:
- `api.md` (should be `API.md`)
- `node-listing.md` (should be `NODE-LISTING-API.md`)
- `single-file-analysis.md` (should be `single-file-analysis-api.md`)

**Steps**:

1. Update `/docs/03-api-reference/README.md`:
```markdown
# Children

* [Complete API Reference](./API.md) - Full API documentation
* [Single File Analysis API](./single-file-analysis-api.md) - Analyze single files
* [Node Listing API](./NODE-LISTING-API.md) - List code graph nodes
```

2. Add to each child document:
```markdown
# Parent

[API Reference](./README.md) - API documentation collection
```

### 4. Connect Core Systems Documents

**Category**: `docs/04-core-systems/`

**Orphaned Documents** (9 total):
- `ARCHITECTURE-CONSISTENCY-REVIEW.md`
- `PARSER_SYSTEM.md`
- `query-system.md` (should be `QUERY-SYSTEM-GUIDE.md`)
- `RDF-ADDRESS-ARCHITECTURE.md`
- `pipeline.md` (should be `pipeline-overview.md`)
- `query-workflow-guide.md`
- `rdf-addressing.md`
- `type-system.md`
- `unknown-node-inference.md`

**Fix Steps**:

1. Update `/docs/04-core-systems/README.md` with complete Children list
2. Add Parent section to each document
3. Add Dependencies sections where appropriate:

**Example for `QUERY-SYSTEM-GUIDE.md`**:
```markdown
# Parent

[Core Systems](./README.md) - Core system documentation

# Dependencies

* [Type System](./type-system.md) - Understanding query result types
* [Parser System](./PARSER_SYSTEM.md) - How parsers work with queries

# Siblings.Related

* [Query Workflow Guide](./query-workflow-guide.md) - Practical query workflows
* [Query Specification](../07-specifications/QUERY-SPECIFICATION.md) - Formal query spec
```

### 5. Connect Advanced Features

**Category**: `docs/05-advanced-features/`

**Orphaned Documents** (5 total):
- `CustomKeyMapper-Guide.md`
- `performance.md` (should be `PERFORMANCE-OPTIMIZATION.md`)
- `edge-type-management.md`
- `namespace-scenario.md` (should be `namespace-scenario-guide.md`)
- `semantic-tags.md`

**Fix Template**:
```markdown
# Parent

[Advanced Features](./README.md) - Advanced feature documentation

# Dependencies

[Reference prerequisite documents]

# Siblings.Related

[Reference related advanced features]
```

### 6. Connect Development Documents

**Category**: `docs/06-development/`

**Orphaned Documents** (7 total):
- All development documentation is disconnected

**Priority**: HIGH (critical for contributors)

**Fix**: Similar pattern - update category README, add Parent to each document

---

## Validation Checklist

After each category fix, run:

```bash
npx ts-node scripts/analyze-doc-fractal-structure.ts
```

**Track Progress**:

| Category | Before | After | Status |
|----------|--------|-------|--------|
| Getting Started | 2 orphans | 0 orphans | ⏳ Pending |
| User Guides | 14 orphans | 0 orphans | ⏳ Pending |
| API Reference | 3 orphans | 0 orphans | ⏳ Pending |
| Core Systems | 9 orphans | 0 orphans | ⏳ Pending |
| Advanced Features | 5 orphans | 0 orphans | ⏳ Pending |
| Development | 7 orphans | 0 orphans | ⏳ Pending |
| Specifications | 3 orphans | 0 orphans | ⏳ Pending |
| Reference | 2 orphans | 0 orphans | ⏳ Pending |
| Guides | 5 orphans | 0 orphans | ⏳ Pending |
| Root Level | 5 orphans | 0 orphans | ⏳ Pending |
| Other | 5 orphans | 0 orphans | ⏳ Pending |

**Target Metrics After Phase 1**:
- Orphaned documents: 60 → < 5
- Fractal dimension: -0.663 → > 1.2
- Average children: 0.63 → > 2.5

---

## Tools and Scripts

### Bulk Parent Addition Script

**File**: `scripts/add-parent-to-docs.sh`

```bash
#!/bin/bash

# Usage: ./add-parent-to-docs.sh <category-dir> <parent-name> <parent-path>
# Example: ./add-parent-to-docs.sh docs/02-user-guides "User Guides" "./README.md"

CATEGORY_DIR=$1
PARENT_NAME=$2
PARENT_PATH=$3

for file in "$CATEGORY_DIR"/*.md; do
  if [[ "$file" != "$CATEGORY_DIR/README.md" ]]; then
    # Check if file already has # Parent section
    if ! grep -q "^# Parent" "$file"; then
      # Find the position after YAML frontmatter
      # Add Parent section after H1 title
      echo "Adding Parent section to $file"

      # This is a template - actual implementation would use sed or perl
      echo "Manual edit required: Add the following after H1 title:"
      echo ""
      echo "# Parent"
      echo ""
      echo "[$PARENT_NAME]($PARENT_PATH) - [Description]"
      echo ""
    fi
  fi
done
```

### Validation Script Enhancement

**File**: `scripts/validate-fractal-bidirectional.ts`

```typescript
/**
 * Validates Parent-Children bidirectionality
 * Reports:
 * - Documents with Parent but not listed in parent's Children
 * - Documents listed in Children but missing Parent reference
 * - Broken links
 */

async function validateBidirectional() {
  // Implementation:
  // 1. Parse all documents
  // 2. Build parent→children map from Children sections
  // 3. Build child→parent map from Parent sections
  // 4. Compare and report mismatches
  // 5. Verify all links resolve correctly
}
```

---

## Daily Progress Tracking

### Day 1
- [ ] Fix docs/README.md root structure
- [ ] Fix Getting Started category
- [ ] Run validation: Check orphan count reduction

### Day 2
- [ ] Fix User Guides category (largest category)
- [ ] Run validation: Target < 46 orphans

### Day 3
- [ ] Fix API Reference category
- [ ] Fix Core Systems category
- [ ] Run validation: Target < 37 orphans

### Day 4
- [ ] Fix Advanced Features category
- [ ] Fix Development category
- [ ] Run validation: Target < 25 orphans

### Day 5
- [ ] Fix Specifications category
- [ ] Fix Reference category
- [ ] Run validation: Target < 18 orphans

### Day 6-7
- [ ] Fix remaining orphaned documents
- [ ] Add cross-references (Dependencies, Siblings)
- [ ] Final validation: Target < 5 orphans
- [ ] Calculate final fractal dimension

---

## Success Definition

**Phase 1 Complete When**:

✅ **Metrics**:
- Orphaned documents: < 5 (down from 60)
- Fractal dimension: > 1.2 (up from -0.663)
- Average children per document: > 2.5 (up from 0.63)

✅ **Structural**:
- All category READMEs have complete Children sections
- All documents have Parent section (except root docs)
- Bidirectional links verified (Parent ↔ Children)

✅ **Quality**:
- All links resolve correctly
- Consistent ID format within each category
- No broken references

---

## Maintenance Plan

After Phase 1 completion:

1. **New Document Checklist**:
   - Use template from `docs/templates/fractal-document-template.md`
   - Add to parent's Children section
   - Add Parent section in new document
   - Update category README if needed

2. **Weekly Validation**:
   - Run fractal analysis script
   - Check for new orphans
   - Monitor fractal dimension

3. **Monthly Review**:
   - Review cross-references
   - Update Dependencies as system evolves
   - Maintain fractal dimension in target range

4. **Quarterly Audit**:
   - Deep analysis of all relationships
   - Update documentation structure guide
   - Refactor if dimension drifts > 0.3 from target
