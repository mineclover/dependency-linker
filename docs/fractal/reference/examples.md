---
id: "fractal/reference/examples"
type: "reference"
status: "active"
---

# Examples

dependency-linker 사용 예제 모음

# Parent #Parent

* [Reference](./README.md) - 레퍼런스 카테고리

# Children #Children

None

# Siblings.Related #Siblings.Related

* [API Reference](../api/api.md) - API 문서
* [User Guide](../guides/user-guide-complete.md) - 사용자 가이드

---

## Single File Analysis

```typescript
import { analyzeSingleFile } from '@context-action/dependency-linker/integration';

const result = await analyzeSingleFile('/path/to/file.ts');
console.log(`Analyzed: ${result.filePath}`);
```

## Project Analysis

```typescript
import { analyzeProjectToGraph } from '@context-action/dependency-linker';

const result = await analyzeProjectToGraph('/path/to/project', {
  dbPath: './graph.db'
});
```

## Namespace Configuration

```json
{
  "namespaces": {
    "src": {
      "filePatterns": ["src/**/*.ts"],
      "semanticTags": ["source"]
    },
    "tests": {
      "filePatterns": ["tests/**/*.ts"],
      "semanticTags": ["test"]
    }
  }
}
```

## Query Execution

```typescript
import { globalQueryEngine } from '@context-action/dependency-linker';

const imports = await globalQueryEngine.execute('ts-imports', ast, context);
```

## Graph Database

```typescript
import { GraphDatabase } from '@context-action/dependency-linker';

const db = new GraphDatabase('./graph.db');
await db.initialize();

const nodes = await db.findNodes({ nodeTypes: ['Class'] });
```

---

**Last Updated**: 2025-10-13
