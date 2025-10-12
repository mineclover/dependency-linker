# Test Structure

This directory contains the comprehensive test suite for the dependency-linker project.

## 📁 Directory Structure

```
tests/
├── unit/                    # Unit tests
│   ├── architecture-*.ts   # Architecture validation tests
│   ├── core-*.ts          # Core functionality tests
│   ├── scenarios-*.ts     # Scenario system tests
│   └── unknown-symbol-*.ts # Unknown symbol system tests
├── integration/            # Integration tests
│   ├── cli-*.ts           # CLI integration tests
│   ├── markdown-*.ts      # Markdown analysis tests
│   ├── namespace-*.ts     # Namespace tests
│   └── query-system-*.ts  # Query system tests
├── performance/            # Performance tests
├── cli/                    # CLI-specific tests
├── database/               # Database tests
├── advanced/               # Advanced feature tests
├── fixtures/               # Test fixtures and data
├── helpers/                # Test helper utilities
└── root/                   # Root-level integration tests
```

## 🧪 Test Categories

### Unit Tests (`unit/`)
- **Purpose**: Test individual components in isolation
- **Scope**: Single functions, classes, or modules
- **Dependencies**: Minimal external dependencies
- **Execution**: Fast execution, high coverage

### Integration Tests (`integration/`)
- **Purpose**: Test component interactions
- **Scope**: Multiple components working together
- **Dependencies**: Real database, file system
- **Execution**: Moderate execution time

### Performance Tests (`performance/`)
- **Purpose**: Test performance characteristics
- **Scope**: Large-scale operations, memory usage
- **Dependencies**: Real data, performance monitoring
- **Execution**: Longer execution time

## 🚀 Running Tests

### All Tests
```bash
npm test
```

### Unit Tests Only
```bash
npm run test:unit
```

### Integration Tests Only
```bash
npm run test:integration
```

### Performance Tests
```bash
npm run test:performance
```

### Specific Test Category
```bash
# CLI tests
npm test -- tests/cli/

# Database tests
npm test -- tests/database/

# Markdown tests
npm test -- tests/integration/markdown-*
```

## 📋 Test Naming Conventions

### File Naming
- Unit tests: `*-simple.test.ts`
- Integration tests: `*-integration.test.ts`
- Performance tests: `*-performance.test.ts`
- CLI tests: `cli-*.test.ts`

### Test Naming
- Use descriptive test names
- Group related tests with `describe()`
- Use `it()` for individual test cases
- Follow the pattern: "should [expected behavior] when [condition]"

### Example
```typescript
describe('SymbolExtractor', () => {
  describe('extractSymbols', () => {
    it('should extract class symbols when parsing TypeScript files', () => {
      // test implementation
    });
    
    it('should handle empty files gracefully', () => {
      // test implementation
    });
  });
});
```

## 🔧 Test Configuration

### Jest Configuration
- **File**: `jest.config.js`
- **Coverage**: Minimum 80% coverage required
- **Timeout**: 30 seconds for integration tests
- **Environment**: Node.js environment

### Test Environment
- **Setup**: `tests/setup.ts`
- **Helpers**: `tests/test-helpers.ts`
- **Fixtures**: `tests/fixtures/`

## 📊 Coverage Requirements

- **Overall Coverage**: ≥ 80%
- **Critical Paths**: ≥ 90%
- **New Code**: ≥ 85%
- **Legacy Code**: ≥ 70%

## 🐛 Debugging Tests

### Running Individual Tests
```bash
# Run specific test file
npm test -- tests/unit/core-functionality.test.ts

# Run with verbose output
npm test -- --verbose tests/unit/

# Run with coverage
npm test -- --coverage tests/unit/
```

### Common Issues
1. **Timeout Issues**: Increase timeout for integration tests
2. **Database Issues**: Ensure test database is clean
3. **File System Issues**: Check file permissions and paths
4. **Memory Issues**: Monitor memory usage for large tests

## 📝 Adding New Tests

### Unit Test Template
```typescript
import { describe, it, expect, beforeEach } from '@jest/globals';
import { ComponentName } from '../src/path/to/component';

describe('ComponentName', () => {
  beforeEach(() => {
    // Setup
  });

  it('should behave correctly', () => {
    // Test implementation
    expect(result).toBe(expected);
  });
});
```

### Integration Test Template
```typescript
import { describe, it, expect, beforeAll, afterAll } from '@jest/globals';
import { setupTestEnvironment, cleanupTestEnvironment } from './helpers';

describe('Integration Test', () => {
  beforeAll(async () => {
    await setupTestEnvironment();
  });

  afterAll(async () => {
    await cleanupTestEnvironment();
  });

  it('should integrate components correctly', async () => {
    // Integration test implementation
  });
});
```

## 🔄 Test Maintenance

### Regular Tasks
- **Weekly**: Review failing tests
- **Monthly**: Update test coverage reports
- **Quarterly**: Refactor test structure
- **Annually**: Review test strategy

### Best Practices
- Keep tests independent and isolated
- Use meaningful test data
- Clean up after tests
- Document complex test scenarios
- Maintain test performance

---

**Last Updated**: 2025-10-11  
**Maintainer**: Development Team
