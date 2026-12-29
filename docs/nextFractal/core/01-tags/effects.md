---
rdfId: dependency-linker/docs/nextFractal/core/tags/effects.md
id: tag-system-effects
type: specification
status: stable
version: 1.0.0
---

# Tag System Effects (Layer 4: Side Effects)

**Layer Definition**: Side effect functions - "How to interact with external systems"

**Dependencies**: contracts.md (interfaces), types.md (data models), functions.md (pure logic)

**Consumers**: pipelines.md, flows.md

---

# Parent #Parent

* [Tag System Overview](./README.md) @type:specification

# Dependencies #Dependencies

* [Contracts](./contracts.md) @type:specification - Tag interface definitions
* [Types](./types.md) @type:specification - Data models
* [Functions](./functions.md) @type:specification - Pure logic

# Children #Children

* [File System Effects](./effects/filesystem-effects.md) @type:specification
  - Read/write documents, list files, check existence
* [Database Effects](./effects/database-effects.md) @type:specification
  - Store/load analysis results, query relationships
* [Cache Effects](./effects/cache-effects.md) @type:specification
  - Memory cache with TTL, pattern-based invalidation
* [External Effects](./effects/external-effects.md) @type:specification
  - Network requests, link validation, logging
* [Effect Patterns](./effects/patterns.md) @type:specification
  - Error handling, composition, testing guidelines

---

## Overview #Overview

This document defines **side effect functions** in the Fractal Document System.

All Effect functions are:
- **External Interaction**: File I/O, DB access, network calls
- **Non-Deterministic**: Same input may yield different results based on external state
- **Fallible**: Can fail due to external errors
- **Use Pure Functions**: Call functions.md internally for business logic

**Layer Distinction**:
- ❌ Layer 3 (functions.md): Pure functions (no side effects)
- ✅ Layer 4 (effects.md): Side effect functions (this document)
- ✅ Layer 5 (pipelines.md): Effect composition (orchestration)

---

## Effect Categories #EffectCategories

### File System Effects

**Module**: [filesystem-effects.md](./effects/filesystem-effects.md)

Basic I/O operations for markdown documents:

| Function | Purpose |
|----------|---------|
| `readDocument(filePath)` | Read markdown file content |
| `writeDocument(filePath, content)` | Write markdown file (auto-create directories) |
| `listDocumentsInDirectory(dirPath, recursive)` | List all `.md` files |
| `checkFileExists(filePath)` | Validate file existence for link checking |

**Use Cases**: Document loading, link validation, batch processing

---

### Database Effects

**Module**: [database-effects.md](./effects/database-effects.md)

Persistent storage for analysis results and relationships:

| Function | Purpose |
|----------|---------|
| `storeAnalysisResult(db, filePath, result)` | Cache analysis to prevent re-parsing |
| `loadAnalysisResult(db, filePath)` | Load cached result (with file modification check) |
| `storeRelationship(db, source, target, type)` | Store document relationships in GraphDB |
| `queryRelationships(db, source, type?)` | Query relationships with filtering |

**Use Cases**: Performance optimization, graph queries, relationship tracking

---

### Cache Effects

**Module**: [cache-effects.md](./effects/cache-effects.md)

In-memory caching with TTL-based expiration:

| Function | Purpose |
|----------|---------|
| `getCachedData(cache, key, ttl)` | Retrieve from memory cache with TTL check |
| `setCachedData(cache, key, data)` | Store in memory cache with timestamp |
| `invalidateCache(cache, pattern?)` | Remove entries by pattern (string/regex) |

**Use Cases**: Hot data access, temporary caching, pattern-based invalidation

---

### External Effects

**Module**: [external-effects.md](./effects/external-effects.md)

Network and logging operations:

| Function | Purpose |
|----------|---------|
| `fetchExternalDocument(url, timeout)` | Fetch external document via HTTP |
| `checkExternalLinkValid(url, timeout)` | Validate link with HEAD request |
| `logAnalysisEvent(logger, event)` | Log analysis events for monitoring |

**Use Cases**: External link validation, HTTP fetching, event logging

---

## Design Patterns #DesignPatterns

**Module**: [patterns.md](./effects/patterns.md)

### Error Handling

```typescript
// Result type pattern
type Result<T, E> = { ok: true; value: T } | { ok: false; error: E };

const result = await safeReadDocument(filePath);
if (result.ok) {
  return result.value;
} else {
  handleError(result.error);
}
```

### Effect Composition

```typescript
// Effect → Pure → Pure → Effect
async function analyzeAndStore(filePath: string, db: Database) {
  const content = await readDocument(filePath);      // Effect
  const parsed = parseDocument(content);             // Pure
  const validated = validateRelationships(parsed);   // Pure
  await storeAnalysisResult(db, filePath, result);   // Effect
}
```

### Parallel Execution

```typescript
// Execute independent effects concurrently
const results = await Promise.all(
  filePaths.map(path => analyzeDocument(path))
);
```

See [patterns.md](./effects/patterns.md) for complete pattern catalog including:
- Retry patterns
- Timeout wrappers
- Testing strategies
- Best practices

---

## Layer Integration #LayerIntegration

### With Functions (Layer 3)

Effects use pure functions for business logic:

```typescript
async function processDocument(filePath: string) {
  // Effect: Read file
  const content = await readDocument(filePath);

  // Pure: Parse and validate (functions.md)
  const parsed = parseDocument(content);
  const validated = validateStructure(parsed);

  return validated;
}
```

### With Pipelines (Layer 5)

Pipelines orchestrate multiple effects:

```typescript
// pipelines.md orchestrates effects
async function analyzeDocumentPipeline(filePath: string, db: Database) {
  // 1. Check cache (Effect)
  const cached = await loadAnalysisResult(db, filePath);
  if (cached) return cached;

  // 2. Read & analyze (Effect + Pure)
  const content = await readDocument(filePath);
  const result = analyzeContent(content);

  // 3. Store result (Effect)
  await storeAnalysisResult(db, filePath, result);

  return result;
}
```

---

## Best Practices #BestPractices

### Do ✅

- **Explicit Error Handling**: Handle all error cases explicitly
- **Clear Error Messages**: Include context (file paths, URLs)
- **Use Pure Functions**: Delegate business logic to functions.md
- **Async/Await**: Use consistently for all async operations
- **Type Safety**: Strong typing for all effect parameters and returns

### Don't ❌

- **Mix Layers**: Don't put pure logic in effect functions
- **Ignore Errors**: Always handle or propagate errors
- **Synchronous I/O**: Use async alternatives (readFile, not readFileSync)
- **Side Effects in Pure Functions**: Keep functions.md pure

---

## Testing Strategy #TestingStrategy

### Unit Tests (Mocked)
```typescript
describe("readDocument", () => {
  it("should read file", async () => {
    const mockFs = { readFile: jest.fn().mockResolvedValue("content") };
    const content = await readDocument("./test.md");
    expect(content).toBe("content");
  });
});
```

### Integration Tests (Real Dependencies)
```typescript
describe("readDocument (integration)", () => {
  it("should read real file", async () => {
    const content = await readDocument("./fixtures/test.md");
    expect(content).toContain("# Test");
  });
});
```

See [patterns.md](./effects/patterns.md) for complete testing guidelines.

---

*Last Updated: 2025-10-14*
*Layer: 4 (Effects)*
*Dependencies: contracts.md, types.md, functions.md*
