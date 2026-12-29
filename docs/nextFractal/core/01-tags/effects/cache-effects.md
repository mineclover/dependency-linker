---
rdfId: dependency-linker/docs/nextFractal/core/tags/effects/cache
id: cache-effects
type: specification
status: stable
version: 1.0.0
---

# Cache Effects

**Layer**: 4 (Effects)

**Category**: Memory Management

---

# Parent #Parent

* [Effects Overview](../effects.md) @type:specification

# Dependencies #Dependencies

* [Types](../types.md) @type:specification - CacheEntry type definition

---

## Overview #Overview

In-memory cache management effect functions with TTL-based auto-invalidation.

**Core Operations**:
- **getCachedData**: Retrieve data from memory cache with TTL check
- **setCachedData**: Store data in memory cache with timestamp
- **invalidateCache**: Remove cache entries by pattern

**Cache Strategy**:
- In-memory Map-based storage
- TTL (Time To Live) based expiration
- Pattern-based invalidation for related entries

---

## getCachedData #getCachedData

Retrieve data from memory cache with TTL validation.

**Signature**:
```typescript
async function getCachedData<T>(
  cache: Map<string, CacheEntry<T>>,
  key: string,
  ttl: number = 3600000 // 1 hour default
): Promise<T | null>
```

**Types**:
```typescript
interface CacheEntry<T> {
  data: T;
  timestamp: number;
}
```

**Purpose**:
- Query memory cache
- Auto-invalidate expired entries
- Return null for cache miss or expired data

**Implementation**:
```typescript
async function getCachedData<T>(
  cache: Map<string, CacheEntry<T>>,
  key: string,
  ttl: number = 3600000
): Promise<T | null> {
  const entry = cache.get(key);

  if (!entry) return null;

  const age = Date.now() - entry.timestamp;

  if (age > ttl) {
    // Remove expired entry
    cache.delete(key);
    return null;
  }

  return entry.data;
}
```

**Usage Example**:
```typescript
const cached = await getCachedData(cache, "document:/docs/feature.md");
if (cached) {
  return cached; // Cache hit
}
// Cache miss - need to read from DB/file
```

---

## setCachedData #setCachedData

Store data in memory cache with current timestamp.

**Signature**:
```typescript
async function setCachedData<T>(
  cache: Map<string, CacheEntry<T>>,
  key: string,
  data: T
): Promise<void>
```

**Purpose**:
- Store data in memory cache
- Record timestamp for TTL calculation
- Overwrite existing entry if present

**Implementation**:
```typescript
async function setCachedData<T>(
  cache: Map<string, CacheEntry<T>>,
  key: string,
  data: T
): Promise<void> {
  cache.set(key, {
    data,
    timestamp: Date.now()
  });
}
```

**Usage Example**:
```typescript
await setCachedData(cache, "document:/docs/feature.md", analysisResult);
// Data cached with current timestamp
```

---

## invalidateCache #invalidateCache

Remove cache entries matching a pattern.

**Signature**:
```typescript
async function invalidateCache(
  cache: Map<string, CacheEntry<any>>,
  keyPattern?: string | RegExp
): Promise<number>
```

**Purpose**:
- Remove specific cache entries
- Support pattern-based invalidation
- Return count of removed entries

**Implementation**:
```typescript
async function invalidateCache(
  cache: Map<string, CacheEntry<any>>,
  keyPattern?: string | RegExp
): Promise<number> {
  if (!keyPattern) {
    // Clear all cache
    const count = cache.size;
    cache.clear();
    return count;
  }

  let count = 0;

  for (const key of cache.keys()) {
    const matches =
      typeof keyPattern === "string"
        ? key.includes(keyPattern)
        : keyPattern.test(key);

    if (matches) {
      cache.delete(key);
      count++;
    }
  }

  return count;
}
```

**Usage Examples**:
```typescript
// Clear all cache
await invalidateCache(cache);
// => Returns total cache size before clearing

// Invalidate specific directory
await invalidateCache(cache, /^document:\/docs\/features\//);
// => Returns count of invalidated entries

// Invalidate by substring
await invalidateCache(cache, "feature");
// => Removes all entries with "feature" in key
```

---

## Cache Workflow #CacheWorkflow

Complete cache workflow with fallback to persistent storage:

```typescript
async function getOrLoadDocument(
  cache: Map<string, CacheEntry<string>>,
  db: Database,
  filePath: string
): Promise<string> {
  // 1. Try memory cache
  const cached = await getCachedData(cache, `document:${filePath}`, 3600000);
  if (cached) return cached;

  // 2. Try DB cache
  const dbCached = await loadAnalysisResult(db, filePath);
  if (dbCached) {
    // Store in memory cache for next access
    await setCachedData(cache, `document:${filePath}`, dbCached.content);
    return dbCached.content;
  }

  // 3. Read from filesystem
  const content = await readDocument(filePath);

  // 4. Store in both caches
  await setCachedData(cache, `document:${filePath}`, content);
  await storeAnalysisResult(db, filePath, { content, /* ... */ });

  return content;
}
```

---

*Last Updated: 2025-10-14*
*Layer: 4 (Effects - Cache)*
