---
rdfId: dependency-linker/docs/nextFractal/core/tags/types/core-types.md
id: core-types
type: specification
status: stable
version: 1.0.0
---

# Core Types

**Purpose**: Fundamental relationship data structures for Fractal documents

**Layer**: 2 (Data Model)

---

# Parent #Parent

* [Types Documentation Index](./README.md) @type:specification

# Dependencies #Dependencies

* [Contracts](../contracts.md) @type:specification !required - Tag interface definitions

---

## RelationshipItem #RelationshipItem

Single relationship link representation

```typescript
/**
 * Single relationship link item
 *
 * @example
 * {
 *   url: "./parent.md",
 *   title: "Parent Document",
 *   metadata: { type: "reference", strength: "required" }
 * }
 */
export interface RelationshipItem {
  /**
   * Link URL (relative path or absolute URL)
   * - Internal: "./path/to/doc.md", "../sibling.md"
   * - External: "https://example.com/doc"
   */
  url: string;

  /**
   * Link display text
   *
   * @example "Parent Document", "Implementation: auth.ts"
   */
  title: string;

  /**
   * Link metadata (optional)
   *
   * @see MetadataAttributes
   */
  metadata?: MetadataAttributes;
}
```

**Usage**:
```typescript
const parentLink: RelationshipItem = {
  url: "./parent.md",
  title: "Parent Document",
  metadata: { type: "reference" }
};
```

---

## MetadataAttributes #MetadataAttributes

Link metadata attributes implementing contracts.md#MetadataContract

```typescript
/**
 * Link metadata attributes
 *
 * contracts.md MetadataContract implementation
 */
export interface MetadataAttributes {
  /**
   * Link type
   *
   * @see contracts.md#MetadataContract @type
   */
  type?:
    | "reference"         // General reference (default)
    | "implementation"    // Code implementation
    | "specification"     // Specification document
    | "api-spec"          // API specification
    | "use-case"          // Use case
    | "requirement";      // Requirement

  /**
   * Relationship type
   *
   * @see contracts.md#MetadataContract #relation
   */
  relation?:
    | "previous"          // Previous step
    | "next"              // Next step
    | "related"           // Related topic
    | "complementary";    // Complementary relationship

  /**
   * Link strength
   *
   * @see contracts.md#MetadataContract !strength
   */
  strength?:
    | "required"          // Must read
    | "recommended"       // Should read
    | "optional";         // May read

  /**
   * External link domain
   *
   * @see contracts.md#MetadataContract @external
   *
   * @example "academic", "specification", "blog", "documentation"
   */
  external?: string;

  /**
   * Other custom metadata
   */
  [key: string]: string | undefined;
}
```

**Usage**:
```typescript
const metadata: MetadataAttributes = {
  type: "implementation",
  strength: "required"
};

const externalMetadata: MetadataAttributes = {
  type: "specification",
  external: "academic",
  relation: "complementary"
};
```

---

## DocumentRelationships #DocumentRelationships

All document relationships (15 tags from contracts.md)

```typescript
/**
 * Document relationships type
 *
 * Represents 15 tags from contracts.md
 */
export interface DocumentRelationships {
  // Core Tags (core structure)

  /**
   * Parent: Parent document (1 required)
   *
   * @see contracts.md#CoreTags.1
   */
  parent: RelationshipItem[];

  /**
   * Children: Child documents (0+)
   *
   * @see contracts.md#CoreTags.2
   */
  children: RelationshipItem[];

  /**
   * Dependencies: Dependency documents (0+)
   *
   * @see contracts.md#CoreTags.3
   */
  dependencies: RelationshipItem[];

  // Extended Tags (extended relationships)

  /**
   * Tests: Test documents/code (0+)
   *
   * @see contracts.md#ExtendedTags.4
   */
  tests: RelationshipItem[];

  /**
   * Examples: Usage examples (0+)
   *
   * @see contracts.md#ExtendedTags.5
   */
  examples: RelationshipItem[];

  /**
   * Implements: Implementation (0+)
   *
   * @see contracts.md#ExtendedTags.6
   */
  implements: RelationshipItem[];

  /**
   * Origin: Source/basis (0+)
   *
   * @see contracts.md#ExtendedTags.7
   */
  origin: RelationshipItem[];

  /**
   * References: Reference materials (0+)
   *
   * @see contracts.md#ExtendedTags.8
   */
  references: RelationshipItem[];

  // Feature Specification Tags (feature specification)

  /**
   * Specifications: Detailed feature specs (0+)
   *
   * @see contracts.md#FeatureSpecificationTags.9
   */
  specifications: RelationshipItem[];

  /**
   * UseCases: Use cases and scenarios (0+)
   *
   * @see contracts.md#FeatureSpecificationTags.10
   */
  useCases: RelationshipItem[];

  /**
   * Requirements: Requirement documents (0+)
   *
   * @see contracts.md#FeatureSpecificationTags.11
   */
  requirements: RelationshipItem[];

  /**
   * API: API docs and interface specs (0+)
   *
   * @see contracts.md#FeatureSpecificationTags.12
   */
  api: RelationshipItem[];

  // Sibling Tags (sibling relationships)

  /**
   * Siblings.Before: Previous step docs (0+)
   *
   * @see contracts.md#SiblingTags.13
   */
  siblingsBefore: RelationshipItem[];

  /**
   * Siblings.After: Next step docs (0+)
   *
   * @see contracts.md#SiblingTags.14
   */
  siblingsAfter: RelationshipItem[];

  /**
   * Siblings.Related: Related sibling docs (0+)
   *
   * @see contracts.md#SiblingTags.15
   */
  siblingsRelated: RelationshipItem[];
}
```

**Usage**:
```typescript
const relationships: DocumentRelationships = {
  parent: [{ url: "./parent.md", title: "Parent" }],
  children: [
    { url: "./child1.md", title: "Child 1" },
    { url: "./child2.md", title: "Child 2" }
  ],
  dependencies: [],
  tests: [],
  examples: [],
  implements: [],
  origin: [],
  references: [],
  specifications: [],
  useCases: [],
  requirements: [],
  api: [],
  siblingsBefore: [],
  siblingsAfter: [],
  siblingsRelated: []
};
```

---

## Implements #Implements

* [FractalDocumentAnalyzer.ts](../../../../src/parsers/markdown/FractalDocumentAnalyzer.ts) @type:implementation !required - Core types implementation

---

*Last Updated: 2025-10-14*
*Layer: 2 (Types)*
