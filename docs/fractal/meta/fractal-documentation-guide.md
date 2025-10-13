---
id: "fractal/meta/fractal-documentation-guide"
type: "guide"
status: "active"
---

# Parent #Parent

* [Fractal Documentation System](./README.md) - 프랙탈 문서 시스템

# Fractal Documentation Guide

Complete guide to creating and maintaining fractal-structured documentation for progressive accessibility.

## Overview

Fractal documentation enables **progressive accessibility**: readers can start from any single document and progressively understand features through dependency tracking. This guide shows you how to create documents that support this workflow.

## Core Concept: Progressive Accessibility

### The Problem
Traditional documentation requires readers to:
- Know where to start
- Read documents in a specific order
- Understand the entire system before diving into specifics

### The Fractal Solution
With fractal structure, readers can:
1. **Start anywhere**: Pick a document that interests them
2. **Understand immediately**: Each document is self-contained
3. **Explore progressively**: Follow dependencies to learn prerequisites
4. **Navigate naturally**: Use parent/child relationships to explore related topics

### How It Works
```
Reader starts → Reads document → Sees dependencies → Follows links → Learns prerequisites
                     ↓
                Understands concept
                     ↓
                Explores children → Learns advanced topics
```

## When to Create Fractal Documents

### ✅ Create Fractal Documents For:
- **Feature documentation**: New features or capabilities
- **Technical specifications**: System design and architecture
- **User guides**: Step-by-step instructions and tutorials
- **API references**: Code-level documentation with examples
- **Conceptual explanations**: Core concepts and principles

### ❌ Don't Create Fractal Documents For:
- **READMEs**: Use standard format (but READMEs can be hubs in fractal structure)
- **Changelogs**: Chronological logs don't need fractal structure
- **License files**: Standard legal documents
- **Configuration files**: Not documentation

## Document Creation Workflow

### Step 1: Plan Document Structure

Before writing, answer these questions:

1. **Purpose**: What is this document for?
   - Teaching a concept? → `type: guide`
   - API reference? → `type: reference`
   - Technical spec? → `type: specification`
   - Hub/overview? → `type: document`

2. **Position**: Where does it fit?
   - Which section does it belong to?
   - What is its parent document?
   - Does it have child documents?

3. **Dependencies**: What should readers know first?
   - Prerequisite concepts
   - Related features
   - Background information

4. **Audience**: Who will read this?
   - Beginners: More context, simpler language
   - Advanced users: Technical depth, assume knowledge
   - Developers: Code examples, implementation details

### Step 2: Use the Template

1. Copy the template:
```bash
cp docs/templates/fractal-document-template.md docs/{section}/{your-document}.md
```

2. Fill in YAML frontmatter:
```yaml
---
id: "docs/{section}/{your-document}"  # ⚠️ MUST use quotes!
type: "guide|reference|specification|document"
status: "draft"  # Start as draft
---
```

**⚠️ CRITICAL**: The `id` field MUST be enclosed in quotes. Without quotes, the parser will fail.

3. Write document title and overview:
```markdown
# Your Document Title

Brief 1-2 sentence overview of what this covers.

## Overview

Detailed explanation...
```

### Step 3: Write Content

Organize content based on document type:

#### For Guides (`type: guide`)
```markdown
## Overview
[What and why]

## Prerequisites
[What readers should know]

## Installation/Setup
[Getting started]

## Usage
[How to use, step-by-step]

## Examples
[Working examples]

## Best Practices
[Tips and recommendations]

## Troubleshooting
[Common issues]
```

#### For References (`type: reference`)
```markdown
## Overview
[What this API/component does]

## API
[Function signatures, parameters, return values]

## Usage
[How to call/use]

## Examples
[Code examples]

## Error Handling
[Error cases and solutions]
```

#### For Specifications (`type: specification`)
```markdown
## Overview
[What is being specified]

## Requirements
[Functional and non-functional]

## Design
[Design decisions and rationale]

## Implementation
[How it's implemented]

## Validation
[How to verify compliance]
```

### Step 4: Add Relationships

**⚠️ CRITICAL FORMAT REQUIREMENT**: All relationship sections MUST use single `#` (H1 heading), NOT double `##` (H2 heading).

#### Parent Relationship
Link to immediate parent (section README or hub):
```markdown
# Parent

[{Section Name}](../README.md) - {What the section covers}
```

**✅ Correct**: `# Parent` (single hash)
**❌ Wrong**: `## Parent` (double hash)

#### Children Relationships
List direct children (documents one level below):
```markdown
# Children

- [{Child 1}](./{filename}.md) - {Focus of child 1}
- [{Child 2}](./{filename}.md) - {Focus of child 2}
```

Or if no children:
```markdown
# Children

None
```

#### Dependency Relationships
List prerequisites and related documents:
```markdown
# Dependencies

- [{Prerequisite}]({relative-path}) - {Why it's needed}
- [{Related Topic}]({relative-path}) - {How it connects}
```

Or if no dependencies:
```markdown
# Dependencies

None
```

### Step 5: Add to Configuration

**⚠️ CRITICAL**: Your document will NOT be fully analyzed unless added to the configuration file.

1. Open `docs-fractal-complete-config.json`
2. Add your document path to the `filePatterns` array:
```json
{
  "namespaces": {
    "docs-fractal-complete": {
      "filePatterns": [
        "docs/README.md",
        "docs/{section}/README.md",
        "docs/{section}/{your-document}.md"  // ← Add here
      ]
    }
  }
}
```

**What happens without config**:
- ✅ Document appears in database nodes table
- ✅ Incoming relationships work (parent → this document)
- ❌ Outgoing relationships NOT created (this document → parent/dependencies)

**After adding to config and re-running analysis**:
- ✅ All relationships created correctly

### Step 6: Validate

#### Manual Validation Checklist
- [ ] YAML frontmatter complete (`id`, `type`, `status`)
- [ ] Title and overview clear
- [ ] Content organized logically
- [ ] All three relationship sections present (H1 format)
- [ ] Relative paths used (not absolute URLs)
- [ ] Link descriptions explain relevance
- [ ] Document is self-contained
- [ ] Dependencies clearly identified
- [ ] Document added to config file

#### CLI Validation
```bash
# Run fractal analysis
npx tsx scripts/analyze-fractal-docs.ts

# Check if document was parsed
sqlite3 .dependency-linker/graph.db \
  "SELECT identifier, node_type FROM nodes WHERE identifier LIKE '%{your-document}%'"

# Verify relationships
sqlite3 .dependency-linker/graph.db \
  "SELECT relationship_type, source_rdf_address, target_rdf_address
   FROM rdf_relationships
   WHERE source_rdf_address LIKE '%{your-document}%'
   OR target_rdf_address LIKE '%{your-document}%'"
```

#### Expected Results
✅ Document appears in `nodes` table
✅ `fractal-parent` relationship to parent document (outgoing)
✅ `fractal-child` relationships from parent to this document (incoming)
✅ `fractal-depends-on` relationships to dependency documents (outgoing)

**⚠️ If outgoing relationships are missing**: Check that your document is in the config file.

### Step 7: Update Status

When document is complete and validated:
```yaml
status: "active"  # Change from "draft"
```

## Practical Examples

### Example 1: Creating a Feature Guide

**Scenario**: You've implemented a new symbol dependency analysis feature and need to document it.

**Step 1: Plan**
- Purpose: Teach users how to analyze symbol dependencies
- Type: `guide` (how-to instructions)
- Section: `02-user-guides`
- Parent: User Guides README
- Dependencies: Type System (to understand node types), Query System (to understand queries)

**Step 2: Create Document**
```bash
cp docs/templates/fractal-document-template.md \
   docs/02-user-guides/symbol-dependency-analysis.md
```

**Step 3: Fill YAML**
```yaml
---
id: "docs/02-user-guides/symbol-dependency-analysis"  # ⚠️ Quotes required!
type: "guide"
status: "draft"
---
```

**Step 4: Write Content**
```markdown
# Symbol Dependency Analysis Guide

Learn how to analyze fine-grained symbol-level dependencies in TypeScript/JavaScript code.

## Overview

Symbol dependency analysis tracks how functions, classes, and types depend on each other...

## Prerequisites

- Basic understanding of TypeScript/JavaScript
- Familiarity with AST concepts

## Usage

1. Initialize analysis system:
   ```typescript
   import { initializeAnalysisSystem } from '@context-action/dependency-linker';
   initializeAnalysisSystem();
   ```

2. Analyze file for symbol dependencies:
   [Code examples...]

## Examples

[Working examples with expected output...]
```

**Step 5: Add Relationships** (⚠️ Use H1 format - single `#`)
```markdown
# Parent

[User Guides](../README.md) - Practical guides for using dependency-linker

# Children

None

# Dependencies

- [Type System](../04-core-systems/type-system.md) - Understanding node and edge types
- [Query System](../04-core-systems/QUERY-SYSTEM-GUIDE.md) - Understanding query execution
```

**Step 6: Add to Config**
```json
// In docs-fractal-complete-config.json, add:
"docs/02-user-guides/symbol-dependency-analysis.md"
```

**Step 7: Validate**
```bash
npx tsx scripts/analyze-fractal-docs.ts

sqlite3 .dependency-linker/graph.db \
  "SELECT * FROM rdf_relationships
   WHERE source_rdf_address LIKE '%symbol-dependency-analysis%'"

# Expected: fractal-parent, fractal-depends-on relationships exist
```

**Step 8: Mark Active**
```yaml
status: "active"
```

### Example 2: Creating an API Reference

**Scenario**: Document the QueryEngine API.

**Step 1: Plan**
- Purpose: API reference for developers
- Type: `reference`
- Section: `03-api-reference`
- Parent: API Reference README
- Dependencies: Type System, Query System Guide

**Step 2: Create and Structure**
```yaml
---
id: "docs/03-api-reference/query-engine-api"  # ⚠️ Quotes required!
type: "reference"
status: "draft"
---

# QueryEngine API Reference

Complete API documentation for the QueryEngine class.

## Overview

QueryEngine provides type-safe query execution...

## API

### `executeQuery<K extends QueryKey>(key: K, context: QueryExecutionContext): QueryResult<K>`

Executes a query and returns type-safe results.

**Parameters**:
- `key`: Query identifier from UnifiedQueryResultMap
- `context`: Execution context with AST and language info

**Returns**: Type-safe query result inferred from key

**Example**:
```typescript
const result = await queryEngine.executeQuery('ts-class-definitions', context);
// result is automatically typed as QueryResult<'ts-class-definitions'>
```
```

⚠️ **Relationship sections use H1 (single `#`)**:
```markdown
# Parent

[API Reference](../README.md) - Complete API documentation

# Children

- [Query Types Reference](./query-types-reference.md) - All available query keys
- [Context Types Reference](./context-types-reference.md) - QueryExecutionContext details

# Dependencies

- [Type System](../04-core-systems/type-system.md) - Understanding QueryKey and QueryResult
- [Query System Guide](../04-core-systems/QUERY-SYSTEM-GUIDE.md) - Query execution concepts
```

### Example 3: Creating a Technical Specification

**Scenario**: Document the RDF addressing system design.

**Step 1: Plan**
- Purpose: Technical specification for developers
- Type: `specification`
- Section: `07-specifications`
- Parent: Specifications README
- Dependencies: Type System

**Step 2: Create and Structure**
```yaml
---
id: "docs/07-specifications/rdf-addressing-spec"  # ⚠️ Quotes required!
type: "specification"
status: "draft"
---

# RDF Addressing Specification

Technical specification for RDF-based node identification system.

## Overview

This specification defines the format and usage of RDF addresses...

## Requirements

### Functional Requirements
- FR1: Unique identification of code symbols
- FR2: Project-scoped addressing
- FR3: Human-readable format

### Non-Functional Requirements
- NFR1: Performance: O(1) identifier generation
- NFR2: Compatibility: Works across all supported languages

## Design

### Address Format
```
{project-name}/src/{file-path}#{node-type}:{symbol-name}
```

Example: `dependency-linker/src/parser.ts#Class:TypeScriptParser`

### Design Decisions
1. **Project Prefix**: Enables multi-project analysis
2. **Fragment Notation**: Uses # to separate file from symbol
3. **Type Prefix**: Enables filtering by node type

## Implementation

[Implementation details...]

## Validation

[How to verify RDF addresses are correct...]
```

⚠️ **Relationship sections use H1 (single `#`)**:
```markdown
# Parent

[Specifications](../README.md) - Technical specifications and standards

# Children

None

# Dependencies

- [Type System](../04-core-systems/type-system.md) - Node type definitions
```

## Maintaining Fractal Structure

### Updating Existing Documents

When updating a document:

1. **Content Updates**: Edit freely, maintain structure
2. **Adding Children**: Update both parent and child documents
3. **Adding Dependencies**: Add to #Dependencies section with explanation
4. **Status Changes**:
   - `draft` → `active`: When ready for production
   - `active` → `deprecated`: When replaced (add replacement link)

### Adding New Documents

When adding a new document to existing structure:

1. **Update Parent**: Add to parent's #Children section
2. **Create Document**: Use template with proper relationships
3. **Update Dependencies**: If other documents should reference this one
4. **Validate**: Run CLI analysis to verify relationships

### Deprecating Documents

When a document is replaced:

1. **Change Status**:
```yaml
status: "deprecated"
```

2. **Add Deprecation Notice**:
```markdown
> **⚠️ DEPRECATED**: This document has been replaced by [New Document]({link}).
> Please use the new document for current information.
```

3. **Keep Relationships**: Don't remove, readers may still reference it
4. **Update References**: Change links in other documents to point to replacement

## Troubleshooting

### Document Not Appearing in Database

**Problem**: After running analysis, document doesn't appear in nodes table.

**Solutions**:
1. Check YAML frontmatter is valid (no syntax errors)
2. Verify file is included in fractal config: `docs-fractal-complete-config.json`
3. Ensure file has `.md` extension
4. Run analysis with verbose output to see parsing errors

### Relationships Not Created

**Problem**: Relationships don't appear in rdf_relationships table.

**Most Common Cause**: Document not in config file (`docs-fractal-complete-config.json`).

**Solutions**:
1. **Check config first**: Verify your document is in the `filePatterns` array
2. Verify relationship sections use H1 format: `# Parent`, `# Children`, `# Dependencies` (NOT `##`)
3. Check link format uses relative paths (not absolute URLs)
4. Ensure target documents exist and are analyzed
5. Validate link syntax: `[Text](path.md) - Description`

**Symptom Details**:
- Document appears in nodes table: ✅
- Incoming relationships work (parent → document): ✅
- Outgoing relationships missing (document → parent/deps): ❌
- **Diagnosis**: Document not in config file

### Circular Dependencies

**Problem**: Documents reference each other in #Dependencies.

**Solutions**:
1. Review dependency direction: A depends on B means A needs B as prerequisite
2. Consider if both are truly dependencies or if one should reference the other differently
3. Use #Children/#Parent for hierarchical relationships
4. Use #Dependencies only for prerequisite knowledge

## CLI Reference

### Analyze Fractal Structure
```bash
npx tsx scripts/analyze-fractal-docs.ts
```

### Query Nodes
```bash
# All fractal document nodes
sqlite3 .dependency-linker/graph.db \
  "SELECT identifier, node_type FROM nodes
   WHERE identifier LIKE 'dependency-linker/docs/%'"

# Specific document
sqlite3 .dependency-linker/graph.db \
  "SELECT * FROM nodes
   WHERE identifier LIKE '%{document-name}%'"
```

### Query Relationships
```bash
# All relationships for a document
sqlite3 .dependency-linker/graph.db \
  "SELECT relationship_type, source_rdf_address, target_rdf_address
   FROM rdf_relationships
   WHERE source_rdf_address LIKE '%{document}%'
   OR target_rdf_address LIKE '%{document}%'"

# Count relationships by type
sqlite3 .dependency-linker/graph.db \
  "SELECT relationship_type, COUNT(*) as count
   FROM rdf_relationships
   GROUP BY relationship_type"
```

### Verify Hub Structure
```bash
# Hub document children
sqlite3 .dependency-linker/graph.db \
  "SELECT target_rdf_address
   FROM rdf_relationships
   WHERE source_rdf_address = 'dependency-linker/docs/README.md'
   AND relationship_type = 'fractal-child'"

# Section README children
sqlite3 .dependency-linker/graph.db \
  "SELECT source_rdf_address, COUNT(*) as child_count
   FROM rdf_relationships
   WHERE relationship_type = 'fractal-child'
   AND source_rdf_address LIKE '%/README.md'
   GROUP BY source_rdf_address"
```

## Best Practices

### Format Requirements (CRITICAL)
- **YAML id**: ALWAYS use quotes: `id: "docs/section/document"`
- **Relationship Sections**: ALWAYS use H1 (single `#`): `# Parent`, `# Children`, `# Dependencies`
- **Config File**: ALWAYS add document to `docs-fractal-complete-config.json` filePatterns
- **These three are the most common errors** - double-check every time

### Writing Style
- **Clear and Concise**: Get to the point quickly
- **Self-Contained**: Don't assume prior knowledge not listed in dependencies
- **Example-Driven**: Show, don't just tell
- **Progressive Detail**: Start simple, add complexity gradually

### Relationship Management
- **Accurate Dependencies**: Only list true prerequisites
- **Descriptive Links**: Explain why the link is relevant
- **Consistent Paths**: Always use relative paths
- **Bidirectional Updates**: When adding a child, update parent's #Children

### Validation Habits
- **Test After Creation**: Run CLI analysis immediately
- **Verify Relationships**: Check database to confirm relationships exist
- **Check Outgoing Relationships**: If missing, verify config file includes your document
- **Review Periodically**: Audit documents quarterly for accuracy
- **Fix Broken Links**: Update paths when files move

### Status Management
- **Start Draft**: All new documents start as `draft`
- **Activate When Ready**: Change to `active` only when complete and validated
- **Deprecate Gracefully**: Add notice and keep document available for reference

## Parent

[Guides](./README.md) - Documentation and development guides

## Children

None

## Dependencies

- [Fractal Document Template](../templates/fractal-document-template.md) - Template to use for creating documents
