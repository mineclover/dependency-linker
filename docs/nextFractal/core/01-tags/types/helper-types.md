---
rdfId: dependency-linker/docs/nextFractal/core/tags/types/helper-types.md
id: helper-types
type: specification
status: stable
version: 1.0.0
---

# Helper Types

**Purpose**: Utility types, type guards, default values, and mappings

**Layer**: 2 (Data Model)

---

# Parent #Parent

* [Types Documentation Index](./README.md) @type:specification

# Dependencies #Dependencies

* [Core Types](./core-types.md) @type:specification !required - DocumentRelationships
* [Configuration Types](./configuration-types.md) @type:specification !required - ValidationRule

---

## Type Guards #TypeGuards

Type guard functions for runtime type checking

```typescript
/**
 * RelationshipItem type guard
 */
export function isRelationshipItem(obj: any): obj is RelationshipItem {
  return (
    typeof obj === "object" &&
    obj !== null &&
    typeof obj.url === "string" &&
    typeof obj.title === "string"
  );
}

/**
 * DocumentRelationships type guard
 */
export function isDocumentRelationships(obj: any): obj is DocumentRelationships {
  if (typeof obj !== "object" || obj === null) return false;

  const requiredFields: RelationshipField[] = [
    "parent", "children", "dependencies",
    "tests", "examples", "implements", "origin", "references",
    "specifications", "useCases", "requirements", "api",
    "siblingsBefore", "siblingsAfter", "siblingsRelated"
  ];

  return requiredFields.every(field => Array.isArray(obj[field]));
}

/**
 * FractalDocument type guard
 */
export function isFractalDocument(obj: any): obj is FractalDocument {
  return (
    typeof obj === "object" &&
    obj !== null &&
    typeof obj.metadata === "object" &&
    isDocumentRelationships(obj.relationships) &&
    typeof obj.content === "string" &&
    typeof obj.filePath === "string"
  );
}
```

---

## Default Values #DefaultValues

Default value creation functions

```typescript
/**
 * Create empty DocumentRelationships
 */
export function createEmptyRelationships(): DocumentRelationships {
  return {
    parent: [],
    children: [],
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
}

/**
 * Create empty ValidationResult
 */
export function createEmptyValidationResult(): ValidationResult {
  return {
    valid: true,
    errors: [],
    warnings: []
  };
}

/**
 * Create default DocumentMetadata
 */
export function createDefaultMetadata(): DocumentMetadata {
  return {
    id: undefined,
    type: undefined,
    status: undefined,
    version: undefined,
    root: false
  };
}
```

---

## Type Mappings #TypeMappings

Tag and field name conversion mappings

```typescript
/**
 * All valid relationship field names
 */
export type RelationshipField = keyof DocumentRelationships;

/**
 * Type guard: Check if string is valid RelationshipField
 */
export function isRelationshipField(field: string): field is RelationshipField {
  const validFields: RelationshipField[] = [
    "parent", "children", "dependencies",
    "tests", "examples", "implements", "origin", "references",
    "specifications", "useCases", "requirements", "api",
    "siblingsBefore", "siblingsAfter", "siblingsRelated"
  ];
  return validFields.includes(field as RelationshipField);
}

/**
 * All valid tag names (PascalCase)
 */
export type TagName =
  | "Parent" | "Children" | "Dependencies"
  | "Tests" | "Examples" | "Implements" | "Origin" | "References"
  | "Specifications" | "UseCases" | "Requirements" | "API"
  | "Siblings.Before" | "Siblings.After" | "Siblings.Related";

/**
 * Type guard: Check if string is valid TagName
 */
export function isTagName(tag: string): tag is TagName {
  const validTags: TagName[] = [
    "Parent", "Children", "Dependencies",
    "Tests", "Examples", "Implements", "Origin", "References",
    "Specifications", "UseCases", "Requirements", "API",
    "Siblings.Before", "Siblings.After", "Siblings.Related"
  ];
  return validTags.includes(tag as TagName);
}

/**
 * Tag name → Field name mapping
 */
export const TAG_TO_FIELD_MAP: Record<TagName, RelationshipField> = {
  "Parent": "parent",
  "Children": "children",
  "Dependencies": "dependencies",
  "Tests": "tests",
  "Examples": "examples",
  "Implements": "implements",
  "Origin": "origin",
  "References": "references",
  "Specifications": "specifications",
  "UseCases": "useCases",
  "Requirements": "requirements",
  "API": "api",
  "Siblings.Before": "siblingsBefore",
  "Siblings.After": "siblingsAfter",
  "Siblings.Related": "siblingsRelated"
};

/**
 * Field name → Tag name mapping (reverse)
 */
export const FIELD_TO_TAG_MAP: Record<RelationshipField, TagName> = {
  "parent": "Parent",
  "children": "Children",
  "dependencies": "Dependencies",
  "tests": "Tests",
  "examples": "Examples",
  "implements": "Implements",
  "origin": "Origin",
  "references": "References",
  "specifications": "Specifications",
  "useCases": "UseCases",
  "requirements": "Requirements",
  "api": "API",
  "siblingsBefore": "Siblings.Before",
  "siblingsAfter": "Siblings.After",
  "siblingsRelated": "Siblings.Related"
};
```

**Usage**:
```typescript
const tag: TagName = "Parent";
const field = TAG_TO_FIELD_MAP[tag]; // "parent"

const field2: RelationshipField = "children";
const tag2 = FIELD_TO_TAG_MAP[field2]; // "Children"

// Type guard usage
const fieldName = "parent";
if (isRelationshipField(fieldName)) {
  const items = relationships[fieldName];
  console.log(`${fieldName} has ${items.length} items`);
}
```

---

## Cardinality Types #CardinalityTypes

Cardinality-related types

```typescript
/**
 * Cardinality type
 */
export type Cardinality = "1" | "0..1" | "0..N" | "1..N";

/**
 * Cardinality validator helper type
 */
export type CardinalityValidator = (
  items: RelationshipItem[],
  cardinality: Cardinality
) => boolean;
```

---

## Usage Example #UsageExample

Complete usage example combining all helper types

```typescript
import {
  DocumentRelationships,
  RelationshipItem,
  FractalDocument,
  createEmptyRelationships,
  isRelationshipField,
  TAG_TO_FIELD_MAP
} from "./types";

// 1. Create RelationshipItem
const parentLink: RelationshipItem = {
  url: "./parent.md",
  title: "Parent Document",
  metadata: { type: "reference", strength: "required" }
};

// 2. Create DocumentRelationships
const relationships: DocumentRelationships = {
  ...createEmptyRelationships(),
  parent: [parentLink],
  children: [
    { url: "./child1.md", title: "Child 1" },
    { url: "./child2.md", title: "Child 2" }
  ]
};

// 3. Create FractalDocument
const document: FractalDocument = {
  metadata: {
    id: "setup-guide",
    type: "guide",
    status: "stable",
    version: "1.0.0"
  },
  relationships,
  content: "# Setup Guide\n\nContent here...",
  filePath: "/docs/setup-guide.md"
};

// 4. Use type guards
const fieldName = "parent";
if (isRelationshipField(fieldName)) {
  const items = relationships[fieldName];
  console.log(`${fieldName} has ${items.length} items`);
}

// 5. Tag → Field conversion
const tag = "Children";
const field = TAG_TO_FIELD_MAP[tag];
const childrenItems = relationships[field];
```

---

## Implements #Implements

* [FractalDocumentAnalyzer.ts](../../../../src/parsers/markdown/FractalDocumentAnalyzer.ts) @type:implementation !required - Helper types implementation
* [FractalRelationshipConfig.ts](../../../../src/parsers/markdown/FractalRelationshipConfig.ts) @type:implementation !required - Type mappings implementation

---

*Last Updated: 2025-10-14*
*Layer: 2 (Types)*
