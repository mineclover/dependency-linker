---
id: features/fractal-document-analyzer
type: feature
status: active
version: 1.0.0
---

# Fractal Document Analyzer

> Parses and analyzes fractal-structured markdown documents to extract hierarchical relationships, metadata, and section content.

## 📝 Definition

Fractal document analysis system that:
1. Parses heading tags (#Parent, #Dependencies, #Children, etc.)
2. Extracts relationship items with metadata
3. Validates document structure
4. Generates relationship graphs

## Implementation #Implements

* [FractalDocumentAnalyzer](../src/parsers/markdown/FractalDocumentAnalyzer.ts)
  * @type:class
  * !required
  * Main analyzer class that parses fractal documents and extracts all relationships, sections, and metadata

* [FractalHeadingTagParser](../src/parsers/markdown/FractalHeadingTagParser.ts)
  * @type:class
  * !required
  * Parser for heading tags with code fence detection to skip examples in code blocks

## Tests #Tests

* [FractalDocumentAnalyzer Tests](../tests/fractal-document-analyzer.test.ts)
  * @type:test-suite
  * !required
  * Tests for document analysis, relationship extraction, and validation

* [FractalHeadingTagParser Tests](../tests/fractal-heading-tag-parser.test.ts)
  * @type:test-suite
  * !required
  * Tests for heading tag parsing with code fence handling

## 🔧 Supported Relationship Tags

- `#Parent` - Parent document reference
- `#Dependencies` - Required dependencies
- `#Children` - Child documents
- `#Siblings.Before` - Previous documents
- `#Siblings.After` - Next documents
- `#Siblings.Related` - Related documents
- `#Origin` - Original source
- `#References` - External references
- `#Implements` - Implementation files
- `#Tests` - Test files

## 📊 Metadata Support

### Document Frontmatter
- `id`: Unique document identifier
- `type`: Document type (feature, spec, guide, etc.)
- `status`: Document status (active, draft, deprecated)
- `version`: Document version

### Relationship Metadata
- `@type`: Relationship type
- `#relation`: Relation classification
- `!strength`: Requirement level (required/recommended/optional)
- `@external:domain`: External reference domain

---

**Created:** 2025-10-13
**Status:** Active
**Author:** Development Team
**Tags:** `fractal`, `documentation`, `parsing`, `analysis`
