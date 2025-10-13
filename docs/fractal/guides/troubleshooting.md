---
id: "fractal/guides/troubleshooting"
type: "guide"
status: "active"
---

# Troubleshooting Guide

dependency-linker 문제 해결 가이드

# Parent #Parent

* [Guides](./README.md) - 가이드 카테고리

# Children #Children

None

# Siblings.Related #Siblings.Related

* [User Guide](./user-guide-complete.md) - 사용자 가이드
* [Best Practices](./best-practices.md) - 모범 사례

---

## Common Issues

### 1. Parser Errors

**Issue**: `Failed to parse TypeScript code`

**Cause**: Invalid syntax or unsupported language features

**Solution**:
```typescript
// Check file encoding (UTF-8 required)
// Verify syntax with tsc --noEmit
// Update tree-sitter parsers: npm update
```

### 2. Database Connection

**Issue**: `SQLITE_CANTOPEN: unable to open database`

**Cause**: Invalid path or permission issues

**Solution**:
```typescript
// Use absolute paths
const db = new GraphDatabase('/absolute/path/to/graph.db');

// Or memory database for testing
const db = new GraphDatabase(':memory:');
```

### 3. Memory Issues

**Issue**: `JavaScript heap out of memory`

**Cause**: Large project or inefficient processing

**Solution**:
```bash
# Increase Node.js memory limit
node --max-old-space-size=4096 script.js

# Use batch processing with smaller batches
const processor = new BatchProcessor({ batchSize: 50 });
```

### 4. Missing Dependencies

**Issue**: `Cannot find module 'tree-sitter-typescript'`

**Cause**: tree-sitter parsers not installed

**Solution**:
```bash
npm install tree-sitter tree-sitter-typescript tree-sitter-javascript
```

### 5. Test Isolation

**Issue**: Tests pass individually but fail when run together

**Cause**: Parser state pollution

**Solution**:
```typescript
import { globalParserManager } from '@context-action/dependency-linker';

afterEach(() => {
  globalParserManager.clearCache();
});
```

## Performance Issues

### Slow Analysis

**Symptoms**: Analysis takes longer than expected

**Solutions**:
- Enable parser caching (default)
- Use batch processing for multiple files
- Reduce inference depth if not needed
- Check database indexes

### High Memory Usage

**Symptoms**: Memory grows continuously

**Solutions**:
- Clear parser cache periodically
- Use streaming batch processor
- Process files in smaller batches
- Close database connections properly

## Error Codes

| Code | Meaning | Action |
|------|---------|--------|
| `PARSE_FAILED` | Syntax error | Check source code |
| `UNSUPPORTED_LANGUAGE` | Language not supported | Add parser |
| `DB_CONNECTION_FAILED` | Database error | Check path/permissions |
| `INFERENCE_TIMEOUT` | Inference too slow | Reduce depth |

## Debug Mode

Enable verbose logging:
```typescript
process.env.DEBUG = 'dependency-linker:*';
```

## Getting Help

1. Check existing issues: github.com/project/issues
2. Search documentation
3. Create issue with minimal reproduction

---

**Last Updated**: 2025-10-13
**Status**: Active
