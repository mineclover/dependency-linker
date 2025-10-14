---
rdfId: dependency-linker/docs/nextFractal/core/tags/types/README.md
---

# Types Documentation Index

**Purpose**: Navigation hub for Tag System type definitions

**Location**: Layer 2 (Data Model) → Types

---

# Parent #Parent

* [Types Overview](../types.md) @type:specification

# Children #Children

* [Core Types](./core-types.md) @type:specification !required - RelationshipItem, MetadataAttributes, DocumentRelationships
* [Configuration Types](./configuration-types.md) @type:specification !required - RelationshipTypeConfig, MetadataParser, ValidationRule
* [Document Types](./document-types.md) @type:specification !required - DocumentMetadata, FractalDocument
* [Analysis Types](./analysis-types.md) @type:specification !required - FractalAnalysisResult, ValidationResult
* [Helper Types](./helper-types.md) @type:specification !recommended - Type guards, default values, mappings

---

## Quick Navigation

### By Category

| Category | Purpose | Key Types |
|----------|---------|-----------|
| **Core** | Fundamental relationship structures | RelationshipItem, DocumentRelationships |
| **Configuration** | System configuration and parsing | RelationshipTypeConfig, ValidationRule |
| **Document** | Document metadata and structure | DocumentMetadata, FractalDocument |
| **Analysis** | Analysis results and validation | FractalAnalysisResult, ValidationResult |
| **Helper** | Utility types and functions | Type guards, default values, mappings |

### By Use Case

**Building a document**:
1. Start with [Document Types](./document-types.md) for metadata structure
2. Use [Core Types](./core-types.md) for relationship definitions
3. Apply [Helper Types](./helper-types.md) for type safety

**Configuring the system**:
1. [Configuration Types](./configuration-types.md) for tag and validation setup
2. [Helper Types](./helper-types.md) for mapping utilities

**Analyzing documents**:
1. [Analysis Types](./analysis-types.md) for result structures
2. [Core Types](./core-types.md) for relationship inspection
3. [Helper Types](./helper-types.md) for type guards

---

## Type Dependency Graph

```
DocumentRelationships (core)
    ↓
FractalDocument (document) ← DocumentMetadata (document)
    ↓
FractalAnalysisResult (analysis) → ValidationResult (analysis)
    ↓
RelationshipTypeConfig (config) → ValidationRule (config)
```

---

*Last Updated: 2025-10-14*
*Layer: 2 (Types)*
