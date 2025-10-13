---
id: "fractal/guides/getting-started/basic-configuration"
type: "guide"
status: "active"
---

# Basic Configuration

**기본 설정**: 데이터베이스 초기화 및 프로젝트 구성

# Parent #Parent

* [Getting Started](./README.md) - 시작하기 가이드

# Siblings.Related #Siblings.Related

* [First Analysis](./first-analysis.md) - 이전 단계: 첫 분석
* [Usage Guide](../usage/README.md) - 다음: 기본 사용법

---

## Database Initialization

### Create Database

```typescript
import { GraphDatabase } from '@context-action/dependency-linker';

// Create database file
const db = new GraphDatabase('my-project.db');

// Initialize schema
await db.initialize();

console.log('✅ Database initialized');
```

### In-Memory Database

For testing or temporary use:

```typescript
// Use in-memory database (data lost on exit)
const db = new GraphDatabase(':memory:');
await db.initialize();
```

### Custom Location

```typescript
import path from 'path';

// Store in project directory
const dbPath = path.join(process.cwd(), 'data', 'dependencies.db');
const db = new GraphDatabase(dbPath);
await db.initialize();
```

---

## Project Configuration

### Basic Setup

```typescript
import {
  GraphDatabase,
  analyzeFile,
  initializeAnalysisSystem
} from '@context-action/dependency-linker';

// Configuration object
const config = {
  database: {
    path: './project.db',
    autoSave: true
  },
  analysis: {
    languages: ['typescript', 'javascript', 'python'],
    maxFileSize: 1024 * 1024 * 10, // 10MB
    timeout: 30000 // 30 seconds
  }
};

// Initialize with config
initializeAnalysisSystem();
const db = new GraphDatabase(config.database.path);
await db.initialize();
```

### Environment Variables

```bash
# .env file
DEPENDENCY_LINKER_DB_PATH=./data/project.db
DEPENDENCY_LINKER_LOG_LEVEL=info
DEPENDENCY_LINKER_CACHE_SIZE=1000
```

```typescript
import dotenv from 'dotenv';
dotenv.config();

const dbPath = process.env.DEPENDENCY_LINKER_DB_PATH || 'default.db';
const db = new GraphDatabase(dbPath);
```

---

## Analysis Settings

### Language Support

Enable specific languages:

```typescript
import { initializeAnalysisSystem } from '@context-action/dependency-linker';

// Initialize with default language support
initializeAnalysisSystem();

// Supported languages:
// - typescript, tsx
// - javascript, jsx
// - python
// - java
// - go
// - markdown
```

### Performance Tuning

```typescript
// For large projects
const performanceConfig = {
  parserCache: true,        // Cache parsed ASTs
  batchSize: 50,            // Files per batch
  parallelization: 4,       // Concurrent parsers
  memoryLimit: '2GB'        // Memory cap
};
```

---

## Verification

### Check Configuration

```typescript
async function verifySetup() {
  try {
    // Test database connection
    const db = new GraphDatabase('test.db');
    await db.initialize();

    // Test analysis
    const result = await analyzeFile(
      'const x = 1;',
      'typescript',
      'test.ts'
    );

    console.log('✅ Configuration verified');
    console.log(`  Database: OK`);
    console.log(`  Analysis: OK (${result.parseMetadata.nodeCount} nodes)`);

    await db.close();
  } catch (error) {
    console.error('❌ Configuration error:', error);
  }
}

await verifySetup();
```

---

## Common Configurations

### Web Application

```typescript
const webAppConfig = {
  database: './web-app.db',
  languages: ['typescript', 'tsx', 'javascript', 'jsx'],
  focus: 'react-components'
};
```

### Backend Service

```typescript
const backendConfig = {
  database: './backend.db',
  languages: ['typescript', 'python', 'java'],
  focus: 'api-dependencies'
};
```

### Monorepo

```typescript
const monorepoConfig = {
  database: './monorepo.db',
  languages: ['typescript', 'javascript', 'python'],
  namespaces: ['packages/*', 'services/*', 'libs/*']
};
```

---

## Next Steps

1. **[Database Operations](../usage/database-operations.md)** - Store and query analysis results
2. **[Namespace Configuration](../usage/namespace-configuration.md)** - Organize large projects
3. **[Usage Guide](../usage/README.md)** - Explore all features

---

## Troubleshooting

### Issue: Database locked

**Symptom**: `Error: database is locked`

**Solution**:
```typescript
// Close existing connections
await db.close();

// Or use WAL mode for concurrent access
const db = new GraphDatabase('project.db');
await db.initialize();
await db.query('PRAGMA journal_mode=WAL;');
```

### Issue: Permission denied

**Symptom**: `EACCES: permission denied`

**Solution**:
```bash
# Fix file permissions
chmod 755 data/
chmod 644 data/project.db
```

### Issue: Large memory usage

**Symptom**: High memory consumption

**Solution**:
```typescript
// Enable streaming for large files
const result = await analyzeFile(
  sourceCode,
  'typescript',
  'large-file.ts',
  { streaming: true }
);
```

---

**Last Updated**: 2025-10-13
**Configuration Time**: 10 minutes
**Prerequisites**: [First Analysis](./first-analysis.md) complete
**Next**: [Database Operations](../usage/database-operations.md)
