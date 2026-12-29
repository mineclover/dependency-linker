---
rdfId: dependency-linker/docs/nextFractal/core/template-guide.md
id: fractal-template-guide
type: guide
status: stable
version: 1.0.0
---

# Fractal Document Template Guide

Template feature guide for fractal document authoring.

# Parent #Parent

* [Overview](../overview.md) @type:guide - 프랙탈 문서 구조 개요

# Dependencies #Dependencies

* [Template](./03-template.md) @type:template !required - 실제 작성용 템플릿
* [Parser Implementation](./07-parser-implementation.md) @type:specification !required - 문서 분석 파서

# Siblings.Related #Siblings.Related

* [Example](../example/README.md) @type:example #relation:complementary - 실제 적용 예시

# References #References

* [YAML Specification](https://yaml.org/spec/) @external:specification - YAML 명세
* [Markdown Specification](https://commonmark.org/) @external:specification - Markdown 명세

---

## Contents #Contents

1. [YAML Frontmatter](#yaml-frontmatter)
2. [Heading Tags](#heading-tags)
3. [Metadata Patterns](#metadata-patterns)
4. [Symbol Definitions](#symbol-definitions)

---

## YAML Frontmatter #YAMLFrontmatter

Structure document metadata for automated analysis and indexing.

### Fields

#### `id` (required)
Document unique identifier in kebab-case.

#### `type` (required)
Document classification: feature, component, architecture, guide, layer, specification, reference.

#### `status` (required)
Current state: stable, experimental, deprecated.

#### `version` (optional)
Semantic versioning: major.minor.patch.

See [template.md](./03-template.md) for structure.

---

## Heading Tags #HeadingTags

Define explicit relationships between documents to build dependency graphs.

### Format

Single line: `* [Title](path) @metadata - Description`

Multiple lines: Indent additional lines with 2 spaces + `*`.

See [template.md](./03-template.md) for examples.

### Relationship Types

#### `#Parent`
Hierarchical container (single).

#### `#Children`
Detailed sub-documents (multiple).

#### `#Dependencies`
Required prerequisites. Supports strength indicators: !required, !recommended, !optional.

#### `#Siblings.Related`
Related peer documents. Supports #relation: complementary, alternative, related.

#### `#Origin`
Source document for derived work.

#### `#Implements`
Specification this document implements.

#### `#References`
Additional learning resources.

See [tags/](./tags/) for detailed tag specifications.

---

## Metadata Patterns #MetadataPatterns

Annotate relationship items for automated analysis and classification.

### Patterns

#### `@type:value`
Target kind: interface, implementation, utility, service, architecture, api, guide.

#### `#relation:value`
Relationship nature (for Siblings): complementary, alternative, related, prerequisite, extension.

#### `!strength`
Dependency strength (for Dependencies): !required, !recommended, !optional.

#### `@external:domain`
External resource: api, library, service, specification, rfc, documentation.

Multiple patterns can be combined. See [metadata-annotations.md](./metadata-annotations.md) for complete specification.

---

## Symbol Definitions #SymbolDefinitions

Define reusable concepts explicitly within documents.

### `#labs` Tag (Experimental Symbols)

Mark concepts under exploration with `## SymbolName #labs`.

Reference experimental symbols: `[Symbol](./file.md#symbolname%20#labs)` (URL-encoded anchor).

### Stable Symbols

Mark finalized concepts without `#labs` tag. Link to implementation: `[Code](../../src/path/to/code.ts)`.

### Stabilization Process

Remove `#labs` tag when concept is finalized. Update all dependent documents to remove experimental warnings.

See [symbol-system.md](./symbol-system.md) for complete specification.

---

*Last Updated: 2025-10-14*
