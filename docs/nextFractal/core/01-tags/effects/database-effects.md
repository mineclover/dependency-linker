---
rdfId: dependency-linker/docs/nextFractal/core/tags/effects/database
id: database-effects
type: specification
status: stable
version: 1.0.0
---

# Database Effects

**Layer**: 4 (Effects)

**Category**: Data Persistence

---

# Parent #Parent

* [Effects Overview](../effects.md) @type:specification

# Dependencies #Dependencies

* [Contracts](../contracts.md) @type:specification - Interface definitions
* [Types](../types.md) @type:specification - Data models
* [Functions](../functions.md) @type:specification - Pure logic for data transformation

---

## Overview #Overview

Database effect functions for storing and querying fractal document analysis results.

**Core Operations**:
- **storeAnalysisResult**: Cache analysis results to prevent re-parsing
- **loadAnalysisResult**: Load cached results with file modification check
- **storeRelationship**: Store document relationships in GraphDB
- **queryRelationships**: Query document relationships with filtering

---

## storeAnalysisResult #storeAnalysisResult

Store document analysis result in database cache.

**Signature**:
```typescript
async function storeAnalysisResult(
  db: Database,
  filePath: string,
  result: FractalAnalysisResult
): Promise<void>
```

**Purpose**:
- Cache analysis results to DB
- Prevent repeated parsing (performance optimization)
- Store metadata, relationships, validation results

**Implementation**:
```typescript
import type { Database } from "sqlite";

async function storeAnalysisResult(
  db: Database,
  filePath: string,
  result: FractalAnalysisResult
): Promise<void> {
  const sql = `
    INSERT OR REPLACE INTO fractal_analysis_cache (
      file_path,
      metadata,
      relationships,
      validation,
      timestamp
    ) VALUES (?, ?, ?, ?, ?)
  `;

  await db.run(sql, [
    filePath,
    JSON.stringify(result.metadata),
    JSON.stringify(result.relationships),
    JSON.stringify(result.validation),
    Date.now()
  ]);
}
```

**Usage Example**:
```typescript
await storeAnalysisResult(db, "./docs/feature.md", analysisResult);
// Cache stored with current timestamp
```

---

## loadAnalysisResult #loadAnalysisResult

Load cached analysis result with file modification check.

**Signature**:
```typescript
async function loadAnalysisResult(
  db: Database,
  filePath: string
): Promise<FractalAnalysisResult | null>
```

**Purpose**:
- Retrieve cached analysis results
- Invalidate cache if file was modified
- Compare file mtime vs cache timestamp

**Implementation**:
```typescript
import { stat } from "node:fs/promises";

async function loadAnalysisResult(
  db: Database,
  filePath: string
): Promise<FractalAnalysisResult | null> {
  const sql = `
    SELECT metadata, relationships, validation, timestamp
    FROM fractal_analysis_cache
    WHERE file_path = ?
  `;

  const row = await db.get(sql, [filePath]);

  if (!row) return null;

  // Check file modification time
  const stats = await stat(filePath);
  const fileModifiedTime = stats.mtimeMs;
  const cacheTime = row.timestamp;

  // Invalidate if file is newer than cache
  if (fileModifiedTime > cacheTime) {
    return null;
  }

  return {
    metadata: JSON.parse(row.metadata),
    relationships: JSON.parse(row.relationships),
    validation: JSON.parse(row.validation)
  };
}
```

**Usage Example**:
```typescript
const cached = await loadAnalysisResult(db, "./docs/feature.md");
if (cached) {
  // Use cached result
  return cached;
} else {
  // Re-analyze file
  const result = await analyzeDocument(filePath);
  await storeAnalysisResult(db, filePath, result);
  return result;
}
```

---

## storeRelationship #storeRelationship

Store document relationship in GraphDB.

**Signature**:
```typescript
async function storeRelationship(
  db: Database,
  sourceDoc: string,
  targetDoc: string,
  relationshipType: RelationshipField
): Promise<void>
```

**Purpose**:
- Store document-to-document relationships
- Build complete document graph
- Support graph queries and analysis

**Implementation**:
```typescript
async function storeRelationship(
  db: Database,
  sourceDoc: string,
  targetDoc: string,
  relationshipType: RelationshipField
): Promise<void> {
  const sql = `
    INSERT OR REPLACE INTO document_relationships (
      source,
      target,
      type,
      created_at
    ) VALUES (?, ?, ?, ?)
  `;

  await db.run(sql, [
    sourceDoc,
    targetDoc,
    relationshipType,
    Date.now()
  ]);
}
```

**Usage Example**:
```typescript
await storeRelationship(
  db,
  "./docs/feature.md",
  "./docs/parent.md",
  "parent"
);
// Relationship stored: feature.md → parent.md (type: parent)
```

---

## queryRelationships #queryRelationships

Query document relationships with optional type filtering.

**Signature**:
```typescript
async function queryRelationships(
  db: Database,
  sourceDoc: string,
  relationshipType?: RelationshipField
): Promise<RelationshipQueryResult[]>
```

**Types**:
```typescript
interface RelationshipQueryResult {
  target: string;
  type: RelationshipField;
  createdAt: number;
}
```

**Purpose**:
- Query all relationships from a document
- Filter by relationship type
- Support graph traversal

**Implementation**:
```typescript
async function queryRelationships(
  db: Database,
  sourceDoc: string,
  relationshipType?: RelationshipField
): Promise<RelationshipQueryResult[]> {
  let sql = `
    SELECT target, type, created_at as createdAt
    FROM document_relationships
    WHERE source = ?
  `;

  const params: any[] = [sourceDoc];

  if (relationshipType) {
    sql += " AND type = ?";
    params.push(relationshipType);
  }

  const rows = await db.all(sql, params);
  return rows;
}
```

**Usage Examples**:
```typescript
// Query all relationships
const allRels = await queryRelationships(db, "./docs/feature.md");
// => [
//   { target: "./docs/parent.md", type: "parent", createdAt: 1234567890 },
//   { target: "./docs/dep.md", type: "dependencies", createdAt: 1234567891 }
// ]

// Query only parent relationships
const parents = await queryRelationships(db, "./docs/feature.md", "parent");
// => [{ target: "./docs/parent.md", type: "parent", createdAt: 1234567890 }]
```

---

*Last Updated: 2025-10-14*
*Layer: 4 (Effects - Database)*
