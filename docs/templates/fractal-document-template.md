---
id: "docs/templates/fractal-document-template"
type: "reference"
status: "active"
---

# Fractal Document Template

This is the official template for creating fractal-structured documentation in the dependency-linker project.

## Template Structure

```markdown
---
id: "docs/{section}/{document-name}"
type: "guide|reference|specification|document"
status: "draft|active|deprecated"
---

# {Document Title}

{Brief 1-2 sentence overview of what this document covers}

## Overview

{Detailed explanation of the topic, feature, or concept}

{Include purpose, scope, and key concepts}

## {Main Content Sections}

{Organize content logically}

{Use appropriate headings for your document type:}
- **guide**: Installation, Usage, Examples, Best Practices
- **reference**: API, Parameters, Return Values, Examples
- **specification**: Requirements, Design, Implementation Details
- **document**: Overview, Structure, Guidelines

## Parent

[{Parent Section Name}](../README.md) - {Brief description of parent section}

## Children

{If this document has child documents:}
- [{Child Document 1}](./{filename}.md) - {Brief description}
- [{Child Document 2}](./{filename}.md) - {Brief description}

{If no children:}
None

## Dependencies

{List documents this document depends on or references:}
- [{Related Document 1}](../other-section/{filename}.md) - {Why this is relevant}
- [{Related Document 2}](./{filename}.md) - {How this connects}

{If no dependencies:}
None
```

## Field Specifications

### YAML Frontmatter

#### `id`
**Format**: `docs/{section}/{document-name}`
**Rules**:
- Must match file path structure
- Use kebab-case for document-name
- Section should match directory name (e.g., `01-getting-started`, `04-core-systems`)

**Examples**:
- `docs/02-user-guides/symbol-dependency-analysis`
- `docs/04-core-systems/type-system`
- `docs/05-advanced-features/namespace-scenario-guide`

#### `type`
**Options**: `guide`, `reference`, `specification`, `document`

**Choose based on purpose**:
- **guide**: Step-by-step instructions, how-to documentation
  - Example: "How to analyze symbol dependencies"
  - Focus: Practical usage, examples, workflows

- **reference**: API documentation, lookup information
  - Example: "Query System API Reference"
  - Focus: Technical details, parameters, return values

- **specification**: Technical specifications, design documents
  - Example: "RDF Addressing Specification"
  - Focus: Standards, requirements, design decisions

- **document**: Hub documents, READMEs, general documentation
  - Example: "Core Systems Overview"
  - Focus: Organization, navigation, high-level concepts

#### `status`
**Options**: `draft`, `active`, `deprecated`

**Lifecycle**:
- **draft**: Work in progress, not yet ready for production use
- **active**: Production-ready, maintained, recommended for use
- **deprecated**: Outdated, replaced by newer document (include replacement link in content)

### Relationship Sections

#### #Parent
**Purpose**: Establish hierarchical position in documentation tree

**Format**:
```markdown
# Parent

[{Section Name}](../README.md) - {Brief description}
```

**Rules**:
- Must link to immediate parent (section README or hub document)
- Use relative path (`../README.md` to go up one level)
- Brief description explains parent's scope

**Examples**:
```markdown
# Parent

[Core Systems](../README.md) - Overview of core system components
```

#### #Children
**Purpose**: List all documents one level below this document

**Format**:
```markdown
# Children

- [{Child Name}](./{filename}.md) - {Brief description}
- [{Child Name}](./{filename}.md) - {Brief description}
```

**Rules**:
- Only direct children (not grandchildren)
- Use relative paths (`./{filename}.md` for same directory)
- Brief description explains child's focus
- If no children, write `None`

**Examples**:
```markdown
# Children

- [Advanced Topics](./namespace-scenario-advanced.md) - Deep dive into complex scenarios
- [API Reference](./namespace-scenario-api.md) - Complete API documentation

# Or if no children:
None
```

#### #Dependencies
**Purpose**: Document prerequisite or related reading

**Format**:
```markdown
# Dependencies

- [{Related Doc}]({relative-path}) - {Why relevant}
- [{Related Doc}]({relative-path}) - {How it connects}
```

**Rules**:
- List documents readers should understand first
- Include related documents that provide context
- Use relative paths (can cross sections: `../../other-section/doc.md`)
- Explanation should clarify relationship
- If no dependencies, write `None`

**Examples**:
```markdown
# Dependencies

- [Type System](../04-core-systems/type-system.md) - Understanding types used in namespaces
- [Query System](../04-core-systems/QUERY-SYSTEM-GUIDE.md) - Prerequisite query knowledge
- [Pipeline Overview](../04-core-systems/pipeline-overview.md) - System architecture context

# Or if no dependencies:
None
```

## Progressive Accessibility Checklist

When creating a fractal document, ensure it supports progressive learning:

### ✅ Self-Contained
- [ ] Can be understood independently without reading other documents first
- [ ] Core concepts are explained within the document
- [ ] Examples are complete and executable

### ✅ Dependency Clarity
- [ ] Prerequisites are clearly listed in #Dependencies section
- [ ] Each dependency includes explanation of why it's relevant
- [ ] Readers know what to learn next for deeper understanding

### ✅ Navigation Path
- [ ] Parent relationship establishes context
- [ ] Children provide paths to more detailed information
- [ ] Cross-references use descriptive link text

### ✅ Hierarchical Position
- [ ] Document fits logically in the section hierarchy
- [ ] Level of detail matches position in tree (hub → section → document)
- [ ] Scope is appropriate for document type

## Examples by Document Type

### Guide Example
```markdown
---
id: "docs/02-user-guides/getting-started"
type: "guide"
status: "active"
---

# Getting Started Guide

Quick start guide for analyzing your first project with dependency-linker.

## Overview

This guide walks you through the basic workflow of analyzing a codebase...

## Installation

[Installation steps]

## Usage

[Step-by-step usage instructions]

## Examples

[Working examples]

# Parent

[User Guides](../README.md) - Practical guides for using dependency-linker

# Children

None

# Dependencies

- [Installation Guide](../01-getting-started/installation.md) - Setting up the environment
```

### Reference Example
```markdown
---
id: "docs/03-api-reference/query-api"
type: "reference"
status: "active"
---

# Query API Reference

Complete API reference for the QueryEngine class.

## Overview

The QueryEngine provides type-safe query execution...

## API

### `executeQuery<K extends QueryKey>(key: K, context: QueryExecutionContext)`

[API documentation]

# Parent

[API Reference](../README.md) - Complete API documentation

# Children

- [Query Types](./query-types-reference.md) - Available query keys
- [Query Results](./query-results-reference.md) - Result type definitions

# Dependencies

- [Type System](../04-core-systems/type-system.md) - Understanding QueryKey and QueryResult types
```

### Specification Example
```markdown
---
id: "docs/07-specifications/rdf-addressing-spec"
type: "specification"
status: "active"
---

# RDF Addressing Specification

Technical specification for RDF-based node addressing system.

## Overview

This specification defines the RDF address format...

## Requirements

[Functional and non-functional requirements]

## Design

[Design decisions and rationale]

## Implementation

[Implementation details]

# Parent

[Specifications](../README.md) - Technical specifications and standards

# Children

None

# Dependencies

- [Type System](../04-core-systems/type-system.md) - Node identifier types
```

## Validation

After creating a document, validate it follows the template:

### Manual Validation
1. **YAML frontmatter**: All three fields present (`id`, `type`, `status`)
2. **Relationship sections**: All three present (#Parent, #Children, #Dependencies)
3. **Relative paths**: All links use relative paths, not absolute URLs
4. **Progressive accessibility**: Document can be understood independently

### CLI Validation
```bash
# Run fractal analysis
npx tsx scripts/analyze-fractal-docs.ts

# Verify document was parsed
sqlite3 .dependency-linker/graph.db \
  "SELECT * FROM nodes WHERE identifier LIKE '%{your-document}%'"

# Check relationships
sqlite3 .dependency-linker/graph.db \
  "SELECT * FROM rdf_relationships WHERE source_rdf_address LIKE '%{your-document}%'"
```

### Expected CLI Output
- Document appears in nodes table with correct identifier
- Relationships appear in rdf_relationships table:
  - `fractal-parent`: Link to parent document
  - `fractal-child`: Links from parent to this document
  - `fractal-depends-on`: Links to dependency documents

## Common Mistakes to Avoid

### ❌ Absolute URLs
```markdown
# Dependencies

- [Type System](https://github.com/project/docs/type-system.md) - Wrong!
```

### ✅ Relative Paths
```markdown
# Dependencies

- [Type System](../04-core-systems/type-system.md) - Correct!
```

### ❌ Missing YAML Fields
```markdown
---
id: "docs/guide"
---
# Missing type and status fields!
```

### ✅ Complete YAML
```markdown
---
id: "docs/02-user-guides/guide"
type: "guide"
status: "active"
---
```

### ❌ Missing Relationship Sections
```markdown
# Document without #Parent, #Children, #Dependencies sections
```

### ✅ All Sections Present
```markdown
# Parent
[Section](../README.md) - Description

# Children
None

# Dependencies
None
```

# Parent

[Templates](./README.md) - Documentation templates and patterns

# Children

None

# Dependencies

- [Fractal Documentation Guide](../guides/fractal-documentation-guide.md) - How to use this template
