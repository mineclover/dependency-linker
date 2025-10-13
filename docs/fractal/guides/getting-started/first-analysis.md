---
id: "fractal/guides/getting-started/first-analysis"
type: "guide"
status: "active"
---

# First Analysis

**첫 분석**: 첫 번째 파일 분석 실행 및 결과 이해

# Parent #Parent

* [Getting Started](./README.md) - 시작하기 가이드

# Siblings.Related #Siblings.Related

* [Installation](./installation.md) - 이전 단계: 설치
* [Basic Configuration](./basic-configuration.md) - 다음 단계: 기본 설정

---

## Simple File Analysis

### TypeScript Example

```typescript
import { analyzeFile, initializeAnalysisSystem } from '@context-action/dependency-linker';

// Initialize system first
initializeAnalysisSystem();

// Sample TypeScript code to analyze
const sourceCode = `
import React from 'react';
import { useState } from 'react';

export const App = () => {
  const [count, setCount] = useState(0);
  return <div>Count: {count}</div>;
};
`;

// Analyze the file
const result = await analyzeFile(sourceCode, 'typescript', 'src/App.tsx');

// View results
console.log(`📊 Analysis Results:`);
console.log(`  Nodes parsed: ${result.parseMetadata.nodeCount}`);
console.log(`  Execution time: ${result.performanceMetrics.totalExecutionTime}ms`);
console.log(`  Language: ${result.language}`);
```

**Expected Output**:
```
📊 Analysis Results:
  Nodes parsed: 15
  Execution time: 45ms
  Language: typescript
```

---

## Understanding Results

### ParseResult Structure

```typescript
interface ParseResult {
  // Parsed AST nodes
  nodes: SymbolNode[];

  // Dependency edges
  edges: DependencyEdge[];

  // Language detected
  language: string;

  // Parsing metadata
  parseMetadata: {
    nodeCount: number;
    edgeCount: number;
    success: boolean;
  };

  // Performance metrics
  performanceMetrics: {
    totalExecutionTime: number;
    parsingTime: number;
    processingTime: number;
  };
}
```

### Key Metrics

**nodeCount**: Number of symbols extracted (classes, functions, imports, etc.)

**edgeCount**: Number of dependencies detected (imports, calls, type references)

**totalExecutionTime**: Total time taken for analysis (in milliseconds)

---

## Analyzing Different Languages

### JavaScript

```typescript
const jsCode = `
const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('Hello World!');
});

module.exports = app;
`;

const result = await analyzeFile(jsCode, 'javascript', 'server.js');
console.log(`Detected ${result.parseMetadata.nodeCount} nodes`);
```

### Python

```typescript
const pythonCode = `
import numpy as np
import pandas as pd

def process_data(data):
    df = pd.DataFrame(data)
    return df.mean()
`;

const result = await analyzeFile(pythonCode, 'python', 'processor.py');
```

### Java

```typescript
const javaCode = `
package com.example;

import java.util.List;
import java.util.ArrayList;

public class DataProcessor {
    private List<String> items = new ArrayList<>();

    public void addItem(String item) {
        items.add(item);
    }
}
`;

const result = await analyzeFile(javaCode, 'java', 'DataProcessor.java');
```

---

## Common Patterns

### 1. Batch Analysis

Analyze multiple files:

```typescript
const files = [
  { code: tsCode1, language: 'typescript', path: 'src/app.ts' },
  { code: tsCode2, language: 'typescript', path: 'src/utils.ts' },
  { code: jsCode, language: 'javascript', path: 'config.js' }
];

for (const file of files) {
  const result = await analyzeFile(file.code, file.language, file.path);
  console.log(`${file.path}: ${result.parseMetadata.nodeCount} nodes`);
}
```

### 2. Error Handling

```typescript
try {
  const result = await analyzeFile(sourceCode, 'typescript', 'file.ts');
  console.log('✅ Analysis successful');
} catch (error) {
  console.error('❌ Analysis failed:', error.message);
  // Handle parsing errors, invalid syntax, etc.
}
```

### 3. Performance Tracking

```typescript
const start = performance.now();
const result = await analyzeFile(sourceCode, 'typescript', 'file.ts');
const duration = performance.now() - start;

console.log(`Analysis completed in ${duration.toFixed(2)}ms`);
console.log(`Parser time: ${result.performanceMetrics.parsingTime}ms`);
console.log(`Processing time: ${result.performanceMetrics.processingTime}ms`);
```

---

## Next Steps

After completing your first analysis:

1. **[Basic Configuration](./basic-configuration.md)** - Set up database and project config
2. **[Usage Guide](../usage/README.md)** - Learn more analysis features
3. **[Core Guides](../core/README.md)** - Explore basic usage patterns

---

## Troubleshooting

### Issue: No nodes detected

**Symptom**: `nodeCount: 0`

**Possible Causes**:
- Empty source code
- Syntax errors in code
- Unsupported language constructs

**Solution**:
```typescript
// Verify source code is valid
console.log('Source code:', sourceCode);
console.log('Language:', language);
```

### Issue: Slow analysis

**Symptom**: `totalExecutionTime > 1000ms` for small files

**Possible Causes**:
- First-time parser initialization
- Large AST tree
- Complex dependency graph

**Solution**:
```typescript
// Warm up parser with dummy analysis
await analyzeFile('const x = 1;', 'typescript', 'warmup.ts');

// Then run actual analysis
const result = await analyzeFile(actualCode, 'typescript', 'file.ts');
```

---

**Last Updated**: 2025-10-13
**Reading Time**: 10 minutes
**Prerequisites**: [Installation](./installation.md) complete
**Next**: [Basic Configuration](./basic-configuration.md)
