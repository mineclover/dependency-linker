---
rdfId: dependency-linker/docs/nextFractal/core/tags/effects/index
---

# Effects Documentation

**Entry Point for Layer 4: Side Effects**

**Purpose**: Navigate effect function documentation organized by category

---

# Parent #Parent

* [Effects Overview](../effects.md) @type:specification

---

## Navigation #Navigation

### By Category

| Category | Document | Description |
|----------|----------|-------------|
| **File System** | [filesystem-effects.md](./filesystem-effects.md) | Read/write documents, list files, check existence |
| **Database** | [database-effects.md](./database-effects.md) | Store/load analysis results, query relationships |
| **Cache** | [cache-effects.md](./cache-effects.md) | Memory cache with TTL, pattern-based invalidation |
| **External** | [external-effects.md](./external-effects.md) | Network requests, link validation, logging |
| **Patterns** | [patterns.md](./patterns.md) | Error handling, composition, testing guidelines |

---

## Quick Reference #QuickReference

### File System Effects
- `readDocument(filePath)` - Read markdown file
- `writeDocument(filePath, content)` - Write markdown file
- `listDocumentsInDirectory(dirPath, recursive)` - List .md files
- `checkFileExists(filePath)` - Validate file existence

### Database Effects
- `storeAnalysisResult(db, filePath, result)` - Cache analysis
- `loadAnalysisResult(db, filePath)` - Load cached analysis
- `storeRelationship(db, source, target, type)` - Store relationship
- `queryRelationships(db, source, type?)` - Query relationships

### Cache Effects
- `getCachedData(cache, key, ttl)` - Get from memory cache
- `setCachedData(cache, key, data)` - Store in memory cache
- `invalidateCache(cache, pattern?)` - Remove cache entries

### External Effects
- `fetchExternalDocument(url, timeout)` - Fetch via HTTP
- `checkExternalLinkValid(url, timeout)` - Validate link (HEAD)
- `logAnalysisEvent(logger, event)` - Log analysis events

---

## Common Patterns #CommonPatterns

### Effect Chaining
```typescript
// Effect → Pure → Pure → Effect
const content = await readDocument(filePath);     // Effect
const parsed = parseDocument(content);            // Pure
const validated = validateRelationships(parsed);  // Pure
await storeAnalysisResult(db, filePath, result);  // Effect
```

### Parallel Execution
```typescript
// Execute multiple effects concurrently
const results = await Promise.all(
  filePaths.map(path => analyzeDocument(path))
);
```

### Error Handling
```typescript
// Result type for safe error handling
type Result<T, E> = { ok: true; value: T } | { ok: false; error: E };

const result = await safeReadDocument(filePath);
if (result.ok) {
  // Use result.value
} else {
  // Handle result.error
}
```

---

## Layer Architecture #LayerArchitecture

**Layer 4 (Effects)** - This Documentation:
- External interactions (I/O, DB, Network)
- Non-deterministic operations
- Side effects with error handling

**Layer 3 (Functions)** - [../functions/](../functions/):
- Pure functions
- Deterministic transformations
- No side effects

**Layer 5 (Pipelines)** - [../pipelines/](../pipelines/):
- Effect orchestration
- Multi-step workflows
- Error recovery

---

*Last Updated: 2025-10-14*
*Type: Navigation Entry Point*
