---
rdfId: dependency-linker/docs/nextFractal/core/tags/types.md
---

# Tag System Types (Layer 2: Data Model)

**Purpose**: TypeScript type definitions for 15 relationship tags

**Layer Definition**: "What data" expresses 15 relationship tags - contracts.md data model implementation

**Dependencies**: contracts.md (tag interface definitions)

**Dependents**: functions.md, effects.md, pipelines.md, flows.md

---

# Parent #Parent

* [Tag System Overview](./README.md) @type:specification

# Dependencies #Dependencies

* [Contracts](./contracts.md) @type:specification !required - Tag interface definitions

# Children #Children

* [Types Documentation Index](./types/README.md) @type:specification !required - Navigation hub
* [Core Types](./types/core-types.md) @type:specification !required - RelationshipItem, MetadataAttributes, DocumentRelationships
* [Configuration Types](./types/configuration-types.md) @type:specification !required - RelationshipTypeConfig, MetadataParser, ValidationRule
* [Document Types](./types/document-types.md) @type:specification !required - DocumentMetadata, FractalDocument
* [Analysis Types](./types/analysis-types.md) @type:specification !required - FractalAnalysisResult, ValidationResult
* [Helper Types](./types/helper-types.md) @type:specification !recommended - Type guards, defaults, mappings

---

## Overview #Overview

This specification defines **TypeScript type definitions** for the Fractal Document System relationship tag system.

Each type:
- **Implements contracts.md interfaces** as concrete data models
- **Provides type safety** for compile-time validation
- **Supports IDE autocomplete** for developer experience
- **Enables compile-time verification** for correctness

---

## Type Categories #TypeCategories

| Category | Purpose | Key Types |
|----------|---------|-----------|
| **Core** | Fundamental relationship structures | RelationshipItem, DocumentRelationships |
| **Configuration** | System configuration and parsing | RelationshipTypeConfig, ValidationRule |
| **Document** | Document metadata and structure | DocumentMetadata, FractalDocument |
| **Analysis** | Analysis results and validation | FractalAnalysisResult, ValidationResult |
| **Helper** | Utility types and functions | Type guards, default values, mappings |

---

## Type Hierarchy #TypeHierarchy

```
contracts.md (Interface Layer)
    ↓
RelationshipItem → MetadataAttributes
    ↓
DocumentRelationships (15 tag fields)
    ↓
FractalDocument ← DocumentMetadata
    ↓
FractalAnalysisResult → ValidationResult
    ↓
RelationshipTypeConfig → ValidationRule
```

---

## Core Interface Summary #CoreInterface

**RelationshipItem**: Single relationship link
```typescript
interface RelationshipItem {
  url: string;
  title: string;
  metadata?: MetadataAttributes;
}
```

**DocumentRelationships**: All 15 tags as fields
```typescript
interface DocumentRelationships {
  parent: RelationshipItem[];         // Core: 1 required
  children: RelationshipItem[];       // Core: 0+
  dependencies: RelationshipItem[];   // Core: 0+
  tests: RelationshipItem[];          // Extended: 0+
  examples: RelationshipItem[];       // Extended: 0+
  implements: RelationshipItem[];     // Extended: 0+
  origin: RelationshipItem[];         // Extended: 0+
  references: RelationshipItem[];     // Extended: 0+
  specifications: RelationshipItem[]; // Feature Spec: 0+
  useCases: RelationshipItem[];       // Feature Spec: 0+
  requirements: RelationshipItem[];   // Feature Spec: 0+
  api: RelationshipItem[];            // Feature Spec: 0+
  siblingsBefore: RelationshipItem[]; // Sibling: 0+
  siblingsAfter: RelationshipItem[];  // Sibling: 0+
  siblingsRelated: RelationshipItem[];// Sibling: 0+
}
```

**FractalDocument**: Complete document representation
```typescript
interface FractalDocument {
  metadata: DocumentMetadata;
  relationships: DocumentRelationships;
  content: string;
  filePath: string;
}
```

---

## Quick Reference #QuickReference

### By Use Case

**Building a document**:
1. [Document Types](./types/document-types.md) - Metadata structure
2. [Core Types](./types/core-types.md) - Relationship definitions
3. [Helper Types](./types/helper-types.md) - Type safety utilities

**Configuring the system**:
1. [Configuration Types](./types/configuration-types.md) - Tag and validation setup
2. [Helper Types](./types/helper-types.md) - Mapping utilities

**Analyzing documents**:
1. [Analysis Types](./types/analysis-types.md) - Result structures
2. [Core Types](./types/core-types.md) - Relationship inspection
3. [Helper Types](./types/helper-types.md) - Type guards

---

## Implements #Implements

* [FractalDocumentAnalyzer.ts](../../../src/parsers/markdown/FractalDocumentAnalyzer.ts) @type:implementation !required - DocumentRelationships, FractalAnalysisResult, ValidationResult
* [FractalRelationshipConfig.ts](../../../src/parsers/markdown/FractalRelationshipConfig.ts) @type:implementation !required - RelationshipTypeConfig, MetadataParser, ValidationRule

## Tests #Tests

* [fractal-config-extensibility.test.ts](../../../tests/fractal-config-extensibility.test.ts) @type:test !required - Type extensibility and integration tests

## Examples #Examples

* [Flows (Layer 6)](./flows.md#usageexamples) @type:example !recommended - Real-world usage examples
* [Example Documents](../../example/README.md) @type:example !optional - Actual document examples

---

*Last Updated: 2025-10-14*
*Layer: 2 (Types)*
*Dependencies: contracts.md*
