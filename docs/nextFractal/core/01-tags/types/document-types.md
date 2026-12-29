---
rdfId: dependency-linker/docs/nextFractal/core/tags/types/document-types.md
id: document-types
type: specification
status: stable
version: 1.0.0
---

# Document Types

**Purpose**: Document metadata and structure types

**Layer**: 2 (Data Model)

---

# Parent #Parent

* [Types Documentation Index](./README.md) @type:specification

# Dependencies #Dependencies

* [Core Types](./core-types.md) @type:specification !required - DocumentRelationships

---

## DocumentMetadata #DocumentMetadata

Document frontmatter metadata

```typescript
/**
 * Document frontmatter metadata
 *
 * YAML format defined at document top
 */
export interface DocumentMetadata {
  /**
   * Document unique ID
   *
   * @example "user-authentication", "setup-guide"
   */
  id?: string;

  /**
   * Document type
   *
   * @example "feature", "guide", "specification", "api"
   */
  type?: string;

  /**
   * Document status
   *
   * @example "draft", "review", "stable", "deprecated"
   */
  status?: string;

  /**
   * Document version
   *
   * @example "1.0.0", "2.1.0"
   */
  version?: string;

  /**
   * Root document flag
   *
   * If true, Parent link is not required
   */
  root?: boolean;

  /**
   * Other custom metadata
   */
  [key: string]: any;
}
```

**Usage**:
```typescript
const featureMetadata: DocumentMetadata = {
  id: "user-authentication",
  type: "feature",
  status: "stable",
  version: "1.0.0"
};

const rootMetadata: DocumentMetadata = {
  id: "fractal-docs-root",
  type: "overview",
  root: true
};
```

---

## FractalDocument #FractalDocument

Complete Fractal document type

```typescript
/**
 * Complete Fractal document type
 *
 * Metadata + Relationships + Content
 */
export interface FractalDocument {
  /**
   * Document metadata (frontmatter)
   */
  metadata: DocumentMetadata;

  /**
   * Document relationships (15 tags)
   */
  relationships: DocumentRelationships;

  /**
   * Document content (markdown)
   */
  content: string;

  /**
   * Document file path
   */
  filePath: string;
}
```

**Usage**:
```typescript
const doc: FractalDocument = {
  metadata: {
    id: "setup-guide",
    type: "guide",
    status: "stable"
  },
  relationships: {
    parent: [{ url: "../README.md", title: "Docs" }],
    children: [
      { url: "./01-installation.md", title: "Step 1" },
      { url: "./02-configuration.md", title: "Step 2" }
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
  },
  content: "# Setup Guide\n\n...",
  filePath: "/docs/setup-guide.md"
};
```

---

## Implements #Implements

* [FractalDocumentAnalyzer.ts](../../../../src/parsers/markdown/FractalDocumentAnalyzer.ts) @type:implementation !required - Document types implementation

---

*Last Updated: 2025-10-14*
*Layer: 2 (Types)*
