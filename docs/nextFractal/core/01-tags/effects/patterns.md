---
rdfId: dependency-linker/docs/nextFractal/core/tags/effects/patterns
id: effect-patterns
type: specification
status: stable
version: 1.0.0
---

# Effect Patterns

**Layer**: 4 (Effects)

**Category**: Design Patterns & Best Practices

---

# Parent #Parent

* [Effects Overview](../effects.md) @type:specification

# Dependencies #Dependencies

* [Functions](../functions.md) @type:specification - Pure functions for composition

---

## Overview #Overview

Common patterns and best practices for effect function implementation.

**Pattern Categories**:
- **Error Handling**: Safe wrappers, Result types, error translation
- **Composition**: Effect chaining, parallel execution
- **Testing**: Mocking strategies, integration tests

---

## ErrorHandlingPatterns #ErrorHandlingPatterns

### Error Wrapping Pattern

Convert external errors to domain-specific errors:

```typescript
type Result<T, E> =
  | { ok: true; value: T }
  | { ok: false; error: E };

interface DocumentError {
  type: string;
  message: string;
  filePath: string;
}

async function safeReadDocument(
  filePath: string
): Promise<Result<string, DocumentError>> {
  try {
    const content = await readDocument(filePath);
    return { ok: true, value: content };
  } catch (error) {
    return {
      ok: false,
      error: {
        type: "file-read-error",
        message: error.message,
        filePath
      }
    };
  }
}
```

**Benefits**:
- Type-safe error handling
- Domain-specific error types
- No throw, explicit error values

---

### Retry Pattern

Handle transient failures with exponential backoff:

```typescript
async function retryEffect<T>(
  effect: () => Promise<T>,
  maxRetries: number = 3,
  delay: number = 1000
): Promise<T> {
  let lastError: Error;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await effect();
    } catch (error) {
      lastError = error;

      if (attempt < maxRetries) {
        // Exponential backoff
        await new Promise(resolve => setTimeout(resolve, delay * attempt));
      }
    }
  }

  throw lastError!;
}

// Usage
const content = await retryEffect(
  () => fetchExternalDocument("https://example.com/doc.md"),
  3,
  1000
);
```

**Use Cases**:
- Network requests
- Database operations
- External API calls

---

### Timeout Pattern

Prevent indefinite blocking:

```typescript
async function withTimeout<T>(
  effect: () => Promise<T>,
  timeoutMs: number
): Promise<T> {
  return Promise.race([
    effect(),
    new Promise<never>((_, reject) =>
      setTimeout(() => reject(new Error("Timeout")), timeoutMs)
    )
  ]);
}

// Usage
const content = await withTimeout(
  () => readDocument("./large-file.md"),
  5000 // 5 second limit
);
```

---

## CompositionPatterns #CompositionPatterns

### Effect Chaining

Sequential execution with pure function integration:

```typescript
async function analyzeAndStore(
  filePath: string,
  db: Database
): Promise<FractalAnalysisResult> {
  // 1. File I/O Effect
  const content = await readDocument(filePath);

  // 2. Pure Function (functions.md)
  const parsed = parseDocument(content);

  // 3. Pure Function (functions.md)
  const validation = validateRelationships(parsed.relationships, configs);

  // 4. Database Effect
  const result: FractalAnalysisResult = { ...parsed, validation };
  await storeAnalysisResult(db, filePath, result);

  return result;
}
```

**Pattern**: Effect → Pure → Pure → Effect

---

### Parallel Execution

Execute independent effects concurrently:

```typescript
async function analyzeMultipleDocuments(
  filePaths: string[],
  db: Database
): Promise<FractalAnalysisResult[]> {
  // Parallel analysis
  const results = await Promise.all(
    filePaths.map(filePath => analyzeAndStore(filePath, db))
  );

  return results;
}
```

**Performance Gains**:
- N files: O(n) → O(1) with sufficient resources
- Independent I/O operations
- Automatic error isolation

---

## TestingGuidelines #TestingGuidelines

### Unit Testing with Mocks

Mock external dependencies:

```typescript
describe("readDocument", () => {
  it("should read file content", async () => {
    // Mock fs module
    const mockFs = {
      readFile: jest.fn().mockResolvedValue("# Document")
    };

    const content = await readDocument("./test.md");
    expect(content).toBe("# Document");
  });
});
```

---

### Integration Testing

Test with real filesystem:

```typescript
describe("readDocument (integration)", () => {
  it("should read real file", async () => {
    const content = await readDocument("./fixtures/test.md");
    expect(content).toContain("# Test Document");
  });
});
```

---

### Error Case Testing

Verify error handling:

```typescript
describe("readDocument error cases", () => {
  it("should throw on missing file", async () => {
    await expect(readDocument("./missing.md"))
      .rejects
      .toThrow("Document not found");
  });

  it("should throw on permission denied", async () => {
    await expect(readDocument("/root/protected.md"))
      .rejects
      .toThrow("Permission denied");
  });
});
```

---

## Best Practices #BestPractices

### Effect Function Checklist

✅ **Do**:
- Use async/await consistently
- Handle all error cases explicitly
- Provide clear error messages
- Document side effects in JSDoc
- Use pure functions for business logic
- Test with both mocks and real dependencies

❌ **Don't**:
- Mix effects with pure functions
- Ignore error cases
- Use synchronous I/O
- Create unnecessary effects (use pure functions when possible)

---

### Layer Separation

```typescript
// ❌ Wrong: Effect mixed with pure logic
async function analyzeDocument(filePath: string): Promise<Analysis> {
  const content = await readDocument(filePath); // Effect
  const lines = content.split("\n"); // Pure
  const sections = lines.filter(l => l.startsWith("##")); // Pure
  await storeResult(db, sections); // Effect
  return { sections }; // Pure
}

// ✅ Right: Separated layers
async function analyzeDocument(filePath: string): Promise<Analysis> {
  // Layer 4: Effect
  const content = await readDocument(filePath);

  // Layer 3: Pure (functions.md)
  const analysis = parseAndAnalyze(content);

  // Layer 4: Effect
  await storeResult(db, analysis);

  return analysis;
}
```

---

*Last Updated: 2025-10-14*
*Layer: 4 (Effects - Patterns)*
