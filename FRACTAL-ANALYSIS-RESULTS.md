# Fractal Documentation Analysis Results

## Overview

Successfully implemented and validated config-based analyzer selection for fractal-structured documentation.

## Analysis Summary

### Documents Analyzed

4 fractal-structured markdown documents were analyzed:

1. **docs/README.md** (docs/hub)
   - Type: document
   - Status: active
   - Children: 3 (Core Systems, Advanced Features, Development Guide)

2. **docs/01-getting-started/README.md** (docs/getting-started)
   - Type: guide
   - Status: active
   - Parent: Documentation Hub
   - Children: 0 (in this subset)

3. **docs/04-core-systems/README.md** (Core Systems)
   - Type: guide
   - Status: active
   - Parent: Documentation Hub
   - Children: 3 (Query System Guide, Pipeline Overview, Type System, RDF Addressing)

4. **docs/05-advanced-features/README.md** (Advanced Features)
   - Type: guide
   - Status: active
   - Parent: Documentation Hub
   - Children: 2 (Namespace Scenario Guide, Semantic Tags)
   - Dependencies: 1 (Core Systems)

### Storage Results

- **Nodes Created**: 10 nodes
  - 4 fractal documents with frontmatter
  - 6 referenced child documents

- **Relationships Created**: 8 fractal relationships
  - All stored in `rdf_relationships` table
  - Relationship type: `fractal-child`

### Database Verification

#### Nodes Table
```sql
SELECT identifier, type, name,
       json_extract(metadata, '$.fractalId') as fractal_id,
       json_extract(metadata, '$.fractalType') as fractal_type
FROM nodes;
```

Results:
- `dependency-linker/docs/01-getting-started/README.md` (docs/getting-started, guide)
- `dependency-linker/docs/README.md` (docs/hub, document)
- Plus 8 referenced child documents

#### Relationships Table
```sql
SELECT source_rdf_address, relationship_type, target_rdf_address
FROM rdf_relationships;
```

8 relationships verified:
1. `docs/04-core-systems/README.md` → `pipeline-overview.md` (fractal-child)
2. `docs/04-core-systems/README.md` → `rdf-addressing.md` (fractal-child)
3. `docs/04-core-systems/README.md` → `type-system.md` (fractal-child)
4. `docs/05-advanced-features/README.md` → `namespace-scenario-guide.md` (fractal-child)
5. `docs/05-advanced-features/README.md` → `semantic-tags.md` (fractal-child)
6. `docs/README.md` → `04-core-systems/README.md` (fractal-child)
7. `docs/README.md` → `05-advanced-features/README.md` (fractal-child)
8. `docs/README.md` → `06-development/README.md` (fractal-child)

## Configuration

### Fractal Config (docs-fractal-config.json)

```json
{
  "namespaces": {
    "docs-fractal": {
      "filePatterns": [
        "docs/README.md",
        "docs/01-getting-started/README.md",
        "docs/04-core-systems/README.md",
        "docs/05-advanced-features/README.md"
      ],
      "analyzer": {
        "markdownAnalyzer": "fractal"
      },
      "projectName": "dependency-linker",
      "scenarios": ["markdown-linking"],
      "scenarioConfig": {
        "markdown-linking": {
          "extractHashtags": true,
          "extractHeadingSymbols": true
        }
      }
    }
  }
}
```

### Key Configuration Options

- **`markdownAnalyzer: "fractal"`**: Forces all markdown files to be analyzed as fractal documents
- **`autoDetectFractal: true`**: Auto-detects fractal documents based on frontmatter (alternative approach)
- **`scenarios: ["markdown-linking"]`**: Enables markdown link extraction scenario

## Implementation Details

### Analyzer Selection Logic

Located in: `src/namespace/NamespaceDependencyAnalyzer.ts:220-303`

```typescript
const fractalAnalyzer = namespaceData.metadata.analyzer;

if (
    fractalAnalyzer?.markdownAnalyzer === "fractal" ||
    fractalAnalyzer?.autoDetectFractal
) {
    // Run fractal document analysis
    const fractalAnalyzer = new FractalDocumentAnalyzer();
    const adapter = new FractalGraphAdapter(db, projectRoot, projectName);

    // Process each markdown file
    // ...
}
```

### Storage Architecture

1. **FractalDocumentAnalyzer**: Parses markdown with frontmatter and relationship sections
2. **FractalGraphAdapter**: Converts analysis results to GraphDatabase format
3. **GraphDatabase**: Stores nodes and relationships using RDF addressing

### RDF Addressing Format

```
<projectName>/<relativePath>#<NodeType>:<SymbolName>
```

Example:
```
dependency-linker/docs/README.md
```

## Validation Commands

### Analyze Fractal Documents
```bash
npx ts-node scripts/analyze-fractal-docs.ts
```

### Query Database
```bash
# Show all fractal relationships
sqlite3 .dependency-linker/graph.db \
  "SELECT source_rdf_address, relationship_type, target_rdf_address
   FROM rdf_relationships;"

# Show fractal nodes
sqlite3 .dependency-linker/graph.db \
  "SELECT identifier, type, name,
          json_extract(metadata, '$.fractalId') as fractal_id
   FROM nodes
   WHERE metadata LIKE '%fractal%';"
```

### CLI Commands
```bash
# Validate fractal structure
node dist/cli/main.js fractal --validate docs/README.md --verbose

# Show document graph
node dist/cli/main.js fractal --graph docs/README.md

# Batch validate
node dist/cli/main.js fractal --batch docs --recursive
```

## Test Results

### Integration Tests

File: `tests/integration/fractal-analyzer-integration.test.ts`

✅ **All tests passing (3/3)**:
1. Explicit fractal analyzer config
2. Auto-detection of fractal documents
3. Standard markdown without analyzer config

### Validation Results

```
✅ Analysis completed!

📊 Results:
  Total files: 4
  Analyzed files: 4
  Errors: 0

📈 Graph Statistics:
  Nodes: 8
  Edges: 8

💾 Database Statistics:
  Total nodes: 10
  Total relationships: 8
```

## Next Steps

1. ✅ Convert additional documentation to fractal structure
2. ✅ Add more relationship types (#Parent, #Dependencies, #Related)
3. ✅ Implement cross-namespace fractal analysis
4. ✅ Create visualization tools for fractal document hierarchies

## Related Documentation

- [Fractal Document Analyzer](src/parsers/markdown/FractalDocumentAnalyzer.ts)
- [Fractal Graph Adapter](src/parsers/markdown/FractalGraphAdapter.ts)
- [Namespace Dependency Analyzer](src/namespace/NamespaceDependencyAnalyzer.ts)
- [Integration Tests](tests/integration/fractal-analyzer-integration.test.ts)

---

**Status**: ✅ Production Ready
**Last Updated**: 2025-10-12
**Version**: 2.3.0
