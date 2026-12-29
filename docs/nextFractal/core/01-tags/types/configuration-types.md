---
rdfId: dependency-linker/docs/nextFractal/core/tags/types/configuration-types.md
id: configuration-types
type: specification
status: stable
version: 1.0.0
---

# Configuration Types

**Purpose**: System configuration types for tag and validation setup

**Layer**: 2 (Data Model)

---

# Parent #Parent

* [Types Documentation Index](./README.md) @type:specification

# Dependencies #Dependencies

* [Contracts](../contracts.md) @type:specification !required - Tag interface definitions
* [Core Types](./core-types.md) @type:specification !required - DocumentRelationships

---

## RelationshipTypeConfig #RelationshipTypeConfig

Individual relationship tag configuration

```typescript
/**
 * Individual relationship tag configuration
 *
 * Expresses each tag Contract from contracts.md as configuration
 */
export interface RelationshipTypeConfig {
  /**
   * DocumentRelationships field name (camelCase)
   *
   * @example "parent", "children", "dependencies"
   */
  field: keyof DocumentRelationships;

  /**
   * Markdown tag name (PascalCase)
   *
   * @example "Parent", "Children", "Dependencies"
   */
  tag: string;

  /**
   * Cardinality (allowed count)
   *
   * - "1": Exactly 1 required
   * - "0..1": 0 or 1
   * - "0..N": 0 or more
   * - "1..N": 1 or more
   *
   * @see contracts.md each tag's Cardinality
   */
  cardinality: "1" | "0..1" | "0..N" | "1..N";

  /**
   * Korean description
   */
  description: string;

  /**
   * Required flag
   *
   * - true: Required for all documents (Parent etc.)
   * - false: Optional (other tags)
   */
  required: boolean;
}
```

**Usage**:
```typescript
const parentConfig: RelationshipTypeConfig = {
  field: "parent",
  tag: "Parent",
  cardinality: "1",
  description: "Parent document (1 required)",
  required: true
};

const childrenConfig: RelationshipTypeConfig = {
  field: "children",
  tag: "Children",
  cardinality: "0..N",
  description: "Child documents (optional, multiple)",
  required: false
};
```

---

## MetadataParser #MetadataParser

Metadata parsing configuration

```typescript
/**
 * Metadata parsing configuration
 *
 * contracts.md#MetadataContract implementation
 */
export interface MetadataParser {
  /**
   * Parser name
   *
   * @example "type", "relation", "strength", "external"
   */
  name: string;

  /**
   * Parsing regex
   *
   * @example /^@(\w+)/ for @type:reference
   */
  pattern: RegExp;

  /**
   * Priority (higher runs first)
   *
   * @example 100 for @external, 90 for @type
   */
  priority: number;

  /**
   * Metadata extraction function
   *
   * @param match - Regex match result
   * @returns Extracted metadata object
   */
  extract: (match: RegExpMatchArray) => Partial<MetadataAttributes>;
}
```

**Usage**:
```typescript
const typeParser: MetadataParser = {
  name: "type",
  pattern: /^@(\w+)/,
  priority: 90,
  extract: (match) => ({ type: match[1] as any })
};

const externalParser: MetadataParser = {
  name: "external",
  pattern: /^@external:([\w-]+)/,
  priority: 100,
  extract: (match) => ({ external: match[1] })
};
```

---

## ValidationRule #ValidationRule

Validation rule configuration

```typescript
/**
 * Validation rule configuration
 *
 * contracts.md#ValidationContract implementation
 */
export interface ValidationRule {
  /**
   * Rule name
   *
   * @example "parent-required", "no-circular-deps"
   */
  name: string;

  /**
   * Validation function
   *
   * @param relationships - Document relationships
   * @param metadata - Document frontmatter metadata
   * @returns true if valid, false if invalid
   */
  check: (
    relationships: DocumentRelationships,
    metadata?: DocumentMetadata
  ) => boolean;

  /**
   * Validation failure message
   *
   * @example "Missing parent document (required for non-root documents)"
   */
  message: string;

  /**
   * Severity level
   *
   * - "error": Critical (build failure)
   * - "warning": Warning (build success, warning output)
   */
  level: "error" | "warning";

  /**
   * Rule enabled flag
   */
  enabled: boolean;
}
```

**Usage**:
```typescript
const parentRequiredRule: ValidationRule = {
  name: "parent-required",
  check: (relationships, metadata) => {
    if (metadata?.root === true) return true;
    return relationships.parent.length > 0;
  },
  message: "Missing parent document (required for non-root documents)",
  level: "warning",
  enabled: true
};

const cardinalityRule: ValidationRule = {
  name: "parent-cardinality",
  check: (relationships) => {
    return relationships.parent.length <= 1;
  },
  message: "Parent must have at most 1 item (cardinality: 1)",
  level: "error",
  enabled: true
};
```

---

## Implements #Implements

* [FractalRelationshipConfig.ts](../../../../src/parsers/markdown/FractalRelationshipConfig.ts) @type:implementation !required - Configuration types implementation

---

*Last Updated: 2025-10-14*
*Layer: 2 (Types)*
