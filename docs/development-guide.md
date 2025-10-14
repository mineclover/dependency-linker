---
rdfId: dependency-linker/docs/development-guide.md
id: development-guide
type: guide
status: stable
version: 1.0.0
---

# Development Guide

Comprehensive guide for developers working on the dependency-linker project, including testing strategies, parser management, and best practices.

# Parent #Parent

* [Documentation Hub](./README.md) @type:index !required - 문서 인덱스

# Siblings.Related #Siblings.Related

* [Testing Strategy](./testing-strategy.md) @type:guide #relation:complementary - 테스트 전략
* [DEVELOPMENT.md](../DEVELOPMENT.md) @type:guide #relation:complementary - 개발 환경 설정

---

## Overview #Overview

This guide provides practical instructions for developers contributing to the dependency-linker project. It covers:
- Test structure and isolation principles
- Parser lifecycle and cache management
- Performance testing and optimization
- Common patterns and best practices

For high-level testing strategy, see [testing-strategy.md](./testing-strategy.md).

---

## TestingBestPractices #TestingBestPractices

### Test Structure Guidelines

#### Test Organization
```
tests/
├── unit/                    # 단위 테스트
├── integration/             # 통합 테스트
├── *.test.ts               # 기능별 테스트
└── setup.ts                # Jest 전역 설정
```

#### Test File Naming
- Unit tests: `[component].test.ts`
- Integration tests: `[feature].integration.test.ts`
- E2E tests: `[workflow].e2e.test.ts`

### Test Isolation Principles

#### Parser Cache Management
```typescript
import { globalParserManager } from '../src/parsers/ParserManager';

describe("Feature Tests", () => {
  // Option 1: Clear after each test
  afterEach(() => {
    globalParserManager.clearCache();
  });

  // Option 2: Clear after all tests
  afterAll(() => {
    globalParserManager.clearCache();
  });

  // Option 3: Reset specific parser
  beforeEach(() => {
    globalParserManager.resetParser('typescript');
  });
});
```

#### When to Clear Parser Cache
- **After Each Test**: Tests that parse the same file multiple times
- **After Test Suite**: Tests that create parser state but don't interfere
- **Before Each Test**: Tests that need fresh parser instances
- **Manual**: Tests with specific parser state requirements

#### Analysis System Initialization
```typescript
import { initializeAnalysisSystem } from '../src/api/analysis';

// ✅ Good: Initialize once per worker
beforeAll(() => {
  initializeAnalysisSystem();
});

// ❌ Bad: Initialize before each test (causes race conditions)
beforeEach(() => {
  initializeAnalysisSystem(); // Don't do this
});
```

### Test Data Management

#### Temporary Files
```typescript
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

let tempDir: string;

beforeEach(async () => {
  tempDir = await mkdtemp(join(tmpdir(), 'test-'));
});

afterEach(async () => {
  await rm(tempDir, { recursive: true, force: true });
});
```

#### Test Code Samples
```typescript
// ✅ Good: Inline test code
const testCode = `
export class TestClass {
  method(): void {}
}
`;

// ❌ Bad: External file dependencies
const testCode = fs.readFileSync('./fixtures/test.ts'); // Fragile
```

### Jest Configuration Best Practices

#### Test Execution
```javascript
// jest.config.js
{
  testMatch: ["**/tests/**/*.test.ts"],
  testPathIgnorePatterns: ["/node_modules/", "/build/", "/dist/"],

  // Test isolation
  clearMocks: true,
  resetMocks: false,  // Don't reset between tests
  restoreMocks: true,

  // Performance
  maxWorkers: "50%",
  maxConcurrency: 4,

  // Resource management
  forceExit: true,
  detectOpenHandles: true,
  workerIdleMemoryLimit: "200MB",
}
```

#### Setup Files
```javascript
// jest.config.js
{
  setupFilesAfterEnv: ["<rootDir>/tests/setup.ts"],
}
```

```typescript
// tests/setup.ts
import { initializeAnalysisSystem } from '../src/api/analysis';

// Global initialization (runs once per worker)
if (!(global as any).__ANALYSIS_SYSTEM_INITIALIZED__) {
  initializeAnalysisSystem();
  (global as any).__ANALYSIS_SYSTEM_INITIALIZED__ = true;
}

// Extend timeout for AST operations
jest.setTimeout(10000);
```

### Test Debugging

#### Verbose Output
```bash
npm test -- --verbose
```

#### Run Specific Test
```bash
npm test -- path/to/test.test.ts
npm test -- -t "test name pattern"
```

#### Debug Mode
```bash
node --inspect-brk node_modules/.bin/jest --runInBand
```

#### Parser State Inspection
```typescript
it("should verify parser state", () => {
  const stats = globalParserManager.getStats();
  console.log("Parser stats:", stats);

  expect(stats.typescript.isActive).toBe(true);
});
```

### Performance Testing

#### Test Timeouts
```typescript
it("should parse within time limit", async () => {
  const start = performance.now();

  await parser.parse(sourceCode);

  const duration = performance.now() - start;
  expect(duration).toBeLessThan(200); // < 200ms
}, 10000); // 10s timeout
```

#### Memory Testing
```typescript
it("should not leak memory", async () => {
  const initialMemory = process.memoryUsage().heapUsed;

  for (let i = 0; i < 100; i++) {
    await parser.parse(testCode);
    globalParserManager.clearCache();
  }

  global.gc?.(); // Requires --expose-gc
  const finalMemory = process.memoryUsage().heapUsed;
  const leaked = finalMemory - initialMemory;

  expect(leaked).toBeLessThan(10 * 1024 * 1024); // < 10MB
});
```

### Common Testing Patterns

#### Database Testing
```typescript
import { GraphAnalysisSystem } from '../src/integration/GraphAnalysisSystem';

let db: GraphAnalysisSystem;

beforeEach(async () => {
  db = new GraphAnalysisSystem(':memory:');
  await db.initialize();
});

afterEach(async () => {
  await db.close();
});
```

#### Error Testing
```typescript
it("should handle parsing errors", async () => {
  const invalidCode = "class {";

  await expect(parser.parse(invalidCode))
    .rejects
    .toThrow("Failed to parse TypeScript code");
});
```

#### Snapshot Testing (Use Sparingly)
```typescript
it("should match AST structure", async () => {
  const result = await parser.parse(testCode);

  // Only snapshot stable structures
  expect(result.metadata).toMatchSnapshot({
    parseTime: expect.any(Number), // Exclude volatile fields
  });
});
```

### Testing Checklist

#### Before Committing Tests
- [ ] All tests pass individually
- [ ] All tests pass in suite (`npm test`)
- [ ] No console warnings or errors
- [ ] Parser cache cleared appropriately
- [ ] Temporary files cleaned up
- [ ] No hardcoded paths or dependencies
- [ ] Tests run in < 30s total

#### Test Quality Standards
- [ ] **Isolation**: Tests don't depend on execution order
- [ ] **Clarity**: Test names describe what is tested
- [ ] **Coverage**: Critical paths have tests
- [ ] **Speed**: Fast tests (< 1s each)
- [ ] **Reliability**: No flaky tests
- [ ] **Maintainability**: Easy to update when code changes

---

## ParserManagement #ParserManagement

### Parser Lifecycle

#### Parser Creation
```typescript
// Automatic via ParserManager (recommended)
const manager = new ParserManager();
const result = await manager.analyzeFile(code, 'typescript');

// Manual creation (for specific use cases)
import { TypeScriptParser } from './parsers/typescript';
const parser = new TypeScriptParser();
```

#### Parser Reuse
```typescript
// ✅ Good: Reuse via ParserManager
const manager = new ParserManager();
await manager.analyzeFile(code1, 'typescript'); // Creates parser
await manager.analyzeFile(code2, 'typescript'); // Reuses parser

// ❌ Bad: Create new parser each time
for (const code of files) {
  const parser = new TypeScriptParser(); // Memory waste
  await parser.parse(code);
}
```

#### Parser Cleanup
```typescript
// In production code
const manager = new ParserManager();
// ... use manager ...
manager.dispose(); // Clean up all parsers

// In tests
afterEach(() => {
  globalParserManager.clearCache(); // Clear parser state
});
```

### Cache Management Strategies

#### Strategy 1: No Cache Clearing (Production)
```typescript
// Production: Maximize performance through caching
const manager = new ParserManager();
for (const file of files) {
  await manager.analyzeFile(file.content, file.language);
}
// Parsers cached throughout entire batch
```

#### Strategy 2: Periodic Cache Clearing (Long-running Services)
```typescript
// Long-running service: Balance performance and memory
const manager = new ParserManager();

setInterval(() => {
  manager.cleanup(300000); // Remove idle parsers (5min)
}, 60000); // Check every minute
```

#### Strategy 3: Full Cache Clearing (Testing)
```typescript
// Testing: Ensure isolation between tests
afterEach(() => {
  globalParserManager.clearCache();
});
```

#### Strategy 4: Language-specific Reset
```typescript
// When changing TypeScript configurations
globalParserManager.resetParser('typescript');
globalParserManager.resetParser('tsx');
```

### Performance Optimization

#### Batch Processing
```typescript
// ✅ Good: Batch with single manager
const manager = new ParserManager();
const results = await manager.analyzeFiles(files);

// ❌ Bad: Sequential with new managers
for (const file of files) {
  const manager = new ParserManager(); // Creates new parsers each time
  await manager.analyzeFile(file.content, file.language);
}
```

#### Parallel Analysis
```typescript
// Parallel analysis with shared manager
const manager = new ParserManager();
const results = await Promise.all(
  files.map(file =>
    manager.analyzeFile(file.content, file.language)
  )
);
```

#### Memory Monitoring
```typescript
const stats = manager.getStats();

console.log(`TypeScript parser:
  Files processed: ${stats.typescript.filesProcessed}
  Avg parse time: ${stats.typescript.avgParseTime}ms
  Last used: ${stats.typescript.lastUsed}
  Active: ${stats.typescript.isActive}
`);
```

### Error Handling

#### Parser Errors
```typescript
try {
  const result = await parser.parse(sourceCode);
} catch (error) {
  if (error.message.includes('No tree or rootNode')) {
    // Parser state issue - try clearing cache
    globalParserManager.clearCache();
    const result = await parser.parse(sourceCode);
  } else {
    throw error;
  }
}
```

#### Graceful Degradation
```typescript
async function analyzeWithFallback(code: string) {
  try {
    return await manager.analyzeFile(code, 'typescript');
  } catch (error) {
    console.warn('TypeScript parsing failed, trying JavaScript:', error);
    return await manager.analyzeFile(code, 'javascript');
  }
}
```

---

*Last Updated: 2025-10-14*
