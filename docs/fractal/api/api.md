---
id: "fractal/api/api-reference"
type: "reference"
status: "active"
---

# API Reference

**Complete API reference for dependency-linker**

## 개요

dependency-linker는 다중 언어 코드 분석을 위한 포괄적인 API를 제공합니다. 이 문서는 모든 공개 API의 레퍼런스를 제공합니다.

# Parent #Parent

* [API Documentation](./README.md) - API 문서 카테고리

# Children #Children

* [Single File Analysis API](./single-file-analysis-api.md) - 단일 파일 분석 API 상세 가이드

# Siblings.Related #Siblings.Related

* [Type System](../systems/type-system.md) - 타입 시스템 정의
* [Query System](../systems/query-system/README.md) - 쿼리 시스템

---

## API 카테고리

### 1. Analysis APIs
- **analyzeFile**: 단일 파일 분석 (기본)
- **analyzeFilesRobust**: 강건한 파일 분석 (regex fallback)
- **analyzeFileTypeSafe**: 타입 안전 분석 (compliance checking)

### 2. Graph Analysis APIs
- **analyzeGraph**: 그래프 데이터베이스 기반 의존성 분석
- **analyzeAdvancedGraph**: 고급 그래프 분석 (순환 의존성, 허브 파일)
- **analyzeGraphDatabase**: 그래프 데이터베이스 통계 분석

### 3. Query System APIs
- **getQueriesForCategories**: 카테고리별 쿼리 조회
- **getActiveQueriesForNamespace**: 네임스페이스별 활성 쿼리 조회

### 4. Namespace APIs
- **AnalysisNamespaceManager**: 네임스페이스 기반 배치 분석 관리

### 5. RDF APIs
- **RDF Addressing**: 프로젝트 기반 노드 식별 시스템

### 6. Markdown Analysis APIs
- **Markdown Parsing**: 마크다운 의존성 추출 및 분석

### 7. Performance APIs
- **OptimizedGraphAnalysis**: 캐싱 및 배치 처리 최적화

---

## 1. Analysis APIs

### 1.1 analyzeFile

**목적**: 단일 소스 코드 파일을 분석하여 심볼 및 의존성 정보 추출

**Signature**:
```typescript
export async function analyzeFile(
  sourceCode: string,
  language: SupportedLanguage,
  filePath: string = "unknown",
  options: AnalysisOptions = {}
): Promise<AnalysisResult>
```

**Parameters**:
- `sourceCode` (string): 분석할 소스 코드 문자열
- `language` (SupportedLanguage): 언어 타입 (`'typescript' | 'javascript' | 'java' | 'python' | 'go' | 'markdown'`)
- `filePath` (string, optional): 파일 경로 (기본값: `"unknown"`)
- `options` (AnalysisOptions, optional): 분석 옵션 객체

**Returns**: `Promise<AnalysisResult>`

**Example**:
```typescript
import { analyzeFile } from '@context-action/dependency-linker';

const result = await analyzeFile(sourceCode, 'typescript', 'services/UserService.ts');
console.log(`분석된 심볼: ${result.parseMetadata.nodeCount}`);
```

---

## 2. Graph Analysis APIs

### 2.1 analyzeGraph

**목적**: 그래프 데이터베이스 기반 의존성 분석

**Signature**:
```typescript
export async function analyzeGraph(
  filePath: string,
  projectRoot: string,
  projectName: string = "unknown-project",
  options: GraphAnalysisOptions = {}
): Promise<GraphAnalysisResult>
```

**Example**:
```typescript
const result = await analyzeGraph('src/index.ts', '/Users/project/my-app', 'my-app');
console.log(`총 파일: ${result.totalFiles}`);
console.log(`순환 의존성: ${result.circularDependencies.length}개`);
```

### 2.2 analyzeAdvancedGraph

**목적**: 고급 그래프 분석 (허브 파일, 고립 파일, 깊이 분석)

**Signature**:
```typescript
export async function analyzeAdvancedGraph(
  filePath: string,
  projectRoot: string,
  projectName: string = "unknown-project",
  options: AdvancedAnalysisOptions = {}
): Promise<AdvancedGraphAnalysisResult>
```

**Example**:
```typescript
const result = await analyzeAdvancedGraph('src/index.ts', projectRoot, 'my-app');
console.log('허브 파일 (Top 5):');
result.hubs.slice(0, 5).forEach(hub => {
  console.log(`  ${hub.file}: 스코어 ${hub.score}`);
});
```

---

## High-Performance Analysis API

### Robust Analysis Functions

#### `analyzeFile(sourceCode, language, filePath?)`

High-performance analysis with regex-based fallback for 100% parsing success.

```typescript
async function analyzeFile(
  sourceCode: string,
  language: SupportedLanguage,
  filePath?: string
): Promise<AnalysisResult>
```

**Features:**
- 100% parsing success rate with regex fallback
- Comprehensive symbol extraction (classes, interfaces, functions, methods, properties, enums)
- Rich metadata including access modifiers, async status, inheritance info
- Performance metrics and error tracking

**Example:**
```typescript
import { analyzeFilesRobust } from '@context-action/dependency-linker';

const results = await analyzeFilesRobust(['src/**/*.ts']);
console.log(`Analyzed ${results.totalFiles} files, found ${results.totalSymbols} symbols`);
```

#### `analyzeFilesWithPerformance(files, language?, config?)`

Performance-optimized analysis with caching, batch processing, and monitoring.

```typescript
async function analyzeFilesWithPerformance(
  files: string[],
  language: SupportedLanguage = 'typescript',
  config: PerformanceConfig = DEFAULT_PERFORMANCE_CONFIG
): Promise<{
  results: any[];
  metrics: any;
  cacheStats: { hits: number; misses: number };
  summary: {
    totalFiles: number;
    totalSymbols: number;
    totalErrors: number;
    successRate: number;
  };
}>
```

**Performance Features:**
- 6x performance improvement with intelligent caching
- Batch processing (50+ files simultaneously)
- Memory management and cleanup
- Real-time performance monitoring
- Configurable concurrency and memory limits

**Example:**
```typescript
import { analyzeFilesWithPerformance, DEFAULT_PERFORMANCE_CONFIG } from '@context-action/dependency-linker';

const config = {
  ...DEFAULT_PERFORMANCE_CONFIG,
  maxConcurrency: 16,
  batchSize: 100,
  memoryLimit: 2048
};

const results = await analyzeFilesWithPerformance(files, 'typescript', config);
console.log(`Performance: ${results.metrics.filesPerSecond} files/sec`);
console.log(`Cache: ${results.cacheStats.hits} hits, ${results.cacheStats.misses} misses`);
```

## Query System API

### Query Categories

#### `QueryCategory`
```typescript
type QueryCategory = 
  | "basic-analysis"
  | "symbol-definitions" 
  | "dependency-tracking"
  | "advanced-analysis";
```

#### `QUERY_CATEGORY_MAPPING`
```typescript
const QUERY_CATEGORY_MAPPING: Record<QueryCategory, string[]> = {
  "basic-analysis": [
    "ts-import-sources",
    "ts-export-declarations", 
    "ts-export-assignments"
  ],
  "symbol-definitions": [
    "ts-class-definitions",
    "ts-interface-definitions",
    "ts-function-definitions",
    "ts-method-definitions",
    "ts-type-definitions",
    "ts-enum-definitions",
    "ts-variable-definitions",
    "ts-arrow-function-definitions",
    "ts-property-definitions"
  ],
  "dependency-tracking": [
    "ts-call-expressions",
    "ts-new-expressions",
    "ts-member-expressions",
    "ts-type-references",
    "ts-extends-clause",
    "ts-implements-clause"
  ],
  "advanced-analysis": [
    "ts-named-imports",
    "ts-default-imports",
    "ts-type-imports"
  ]
};
```

### Query Management Functions

#### `getQueriesForCategories(categories: QueryCategory[]): string[]`
Get query IDs for specified categories.

```typescript
const queries = getQueriesForCategories(["basic-analysis", "symbol-definitions"]);
// Returns: ["ts-import-sources", "ts-export-declarations", "ts-export-assignments", ...]
```

#### `getActiveQueriesForNamespace(namespace: string): Promise<string[]>`
Get active queries for a specific namespace.

```typescript
const activeQueries = await getActiveQueriesForNamespace("source");
// Returns: ["ts-import-sources", "ts-export-declarations", ...]
```

#### `getQueryCategories(): Record<QueryCategory, QueryCategoryInfo>`
Get information about all query categories.

```typescript
interface QueryCategoryInfo {
  name: string;
  description: string;
  queryCount: number;
}

const categories = getQueryCategories();
// Returns: {
//   "basic-analysis": { name: "Basic Analysis", description: "Import/Export 기본 분석", queryCount: 3 },
//   "symbol-definitions": { name: "Symbol Definitions", description: "심볼 정의 분석", queryCount: 9 },
//   ...
// }
```

### Query Configuration

#### `NamespaceConfig.queries`
```typescript
interface NamespaceConfig {
  queries: {
    categories: QueryCategory[];           // 활성화된 쿼리 카테고리
    custom: {                             // 커스텀 쿼리 설정
      enabled: boolean;
      queryIds: string[];
    };
    options: {                            // 쿼리 실행 옵션
      enableParallelExecution: boolean;
      enableCaching: boolean;
      maxConcurrency: number;
    };
  };
}
```

**Example Configuration:**
```json
{
  "namespaces": {
    "source": {
      "queries": {
        "categories": ["basic-analysis", "symbol-definitions", "dependency-tracking"],
        "custom": {
          "enabled": false,
          "queryIds": []
        },
        "options": {
          "enableParallelExecution": true,
          "enableCaching": true,
          "maxConcurrency": 4
        }
      }
    }
  }
}
```

### Query Execution

#### `analyzeFile(sourceCode: string, language: SupportedLanguage, filePath?: string): Promise<AnalysisResult>`
Execute all registered queries on source code.

```typescript
const result = await analyzeFile(sourceCode, "typescript", "file.ts");
console.log(result.queryResults);
// Returns: {
//   "ts-import-sources": [...],
//   "ts-export-declarations": [...],
//   "ts-class-definitions": [...],
//   ...
// }
```

### Query Results

#### Query Result Structure
```typescript
interface QueryResult {
  queryName: string;
  location: {
    line: number;
    column: number;
    startLine: number;
    endLine: number;
    startColumn: number;
    endColumn: number;
  };
  nodeText: string;
  // Additional fields depend on query type
}
```

**Example Results:**

**Import Sources Query:**
```typescript
{
  "queryName": "ts-import-sources",
  "location": { "line": 1, "column": 25 },
  "nodeText": "\"react\"",
  "source": "react"
}
```

**Export Declarations Query:**
```typescript
{
  "queryName": "ts-export-declarations",
  "location": { "line": 5, "column": 14 },
  "nodeText": "export const myFunction",
  "exportName": "myFunction"
}
```

**Class Definitions Query:**
```typescript
{
  "queryName": "ts-class-definitions",
  "location": { "line": 10, "column": 6 },
  "nodeText": "class MyClass extends BaseClass",
  "class_name": "MyClass",
  "base_class": "BaseClass"
}
```

## Namespace Management API

### Namespace Configuration

#### `AnalysisNamespaceManager`

Complete namespace management with configuration, execution, and monitoring.

```typescript
class AnalysisNamespaceManager {
  constructor(configPath?: string);
  
  async loadConfig(): Promise<ProjectNamespaces>;
  async saveConfig(): Promise<void>;
  async addNamespace(namespace: NamespaceConfig): Promise<void>;
  async removeNamespace(name: string): Promise<void>;
  async updateNamespace(name: string, updates: Partial<NamespaceConfig>): Promise<void>;
  async runNamespace(name: string): Promise<AnalysisReport>;
  async runAllNamespaces(): Promise<Record<string, AnalysisReport>>;
  async runScheduledAnalysis(): Promise<void>;
}
```

**Namespace Configuration:**
```typescript
interface NamespaceConfig {
  name: string;
  description: string;
  patterns: {
    include: string[];
    exclude: string[];
  };
  analysis: {
    enabled: boolean;
    options: {
      enableParallelExecution: boolean;
      enableCaching: boolean;
    };
  };
  compliance: {
    enabled: boolean;
    rules: string[];
    customRules?: ComplianceRule[];
  };
  output: {
    format: 'json' | 'csv' | 'table';
    destination: string;
    includeMetadata: boolean;
    includeStatistics: boolean;
  };
  schedule?: {
    enabled: boolean;
    interval: number;
    cron?: string;
  };
}
```

**Example:**
```typescript
import { AnalysisNamespaceManager, createNamespaceConfig } from '@context-action/dependency-linker';

const manager = new AnalysisNamespaceManager('./dependency-linker.config.json');

// Add new namespace
const componentsNamespace = createNamespaceConfig(
  'components',
  'React components analysis',
  ['src/components/**/*.tsx'],
  ['src/components/**/*.test.tsx']
);

await manager.addNamespace(componentsNamespace);

// Run analysis
const report = await manager.runNamespace('components');
console.log(`Found ${report.summary.totalSymbols} symbols`);
```

## Type-Safe Analysis API

### Type-Safe Symbol Extraction

#### `analyzeFileTypeSafe(sourceCode, language, filePath, options?)`

Type-safe analysis with comprehensive error handling and metadata extraction.

```typescript
async function analyzeFileTypeSafe(
  sourceCode: string,
  language: SupportedLanguage,
  filePath: string,
  options: AnalysisOptions = {}
): Promise<{
  result: AnalysisResult;
  symbols: SymbolInfo[];
  errors: string[];
}>
```

**Symbol Information:**
```typescript
interface SymbolInfo {
  name: string;
  type: 'class' | 'interface' | 'function' | 'method' | 'property' | 'enum' | 'arrow_function';
  filePath: string;
  startLine: number;
  endLine: number;
  isExported: boolean;
  metadata: {
    isAbstract?: boolean;
    isStatic?: boolean;
    isAsync?: boolean;
    isReadonly?: boolean;
    accessModifier?: 'public' | 'private' | 'protected';
    superClass?: string;
    implements?: string[];
    extends?: string[];
    parameters?: Array<{ name: string; type?: string; isOptional?: boolean }>;
    returnType?: string;
    propertyType?: string;
    values?: string[];
  };
}
```

## Performance Optimization API

### Performance Monitoring

#### `PerformanceMonitor`

Real-time performance monitoring with metrics collection and analysis.

```typescript
class PerformanceMonitor {
  start(): void;
  recordMemoryUsage(): void;
  recordFileProcessed(symbols: number, errors: number): void;
  getMetrics(): {
    totalTime: number;
    averageMemoryUsage: number;
    peakMemoryUsage: number;
    filesPerSecond: number;
    symbolsPerSecond: number;
    throughput: {
      files: number;
      symbols: number;
      errors: number;
    };
  };
}
```

### Caching System

#### `AnalysisCache`

Intelligent caching system with file-based and memory caching.

```typescript
class AnalysisCache {
  constructor(cacheDirectory: string);
  get(filePath: string, sourceCode: string): any | null;
  set(filePath: string, sourceCode: string, result: any): void;
  clear(): void;
}
```

### Batch Processing

#### `BatchProcessor`

High-performance batch processing with configurable concurrency and memory management.

```typescript
class BatchProcessor {
  constructor(config: PerformanceConfig);
  async processFiles(files: string[], language: SupportedLanguage): Promise<{
    results: any[];
    metrics: any;
    cacheStats: { hits: number; misses: number };
  }>;
}
```

## Compliance Checking API

### Compliance Rules

#### `checkCompliance(symbols, rules)`

Comprehensive compliance checking with built-in and custom rules.

```typescript
function checkCompliance(
  symbols: SymbolInfo[],
  rules: ComplianceRule[]
): ComplianceResult[]
```

**Built-in Rules:**
- **PascalCase Naming**: Exported symbols should follow PascalCase
- **camelCase Properties**: Interface properties should follow camelCase
- **Async Function Naming**: Async functions should have descriptive names

**Custom Rules:**
```typescript
interface ComplianceRule {
  id: string;
  name: string;
  description: string;
  severity: 'error' | 'warning' | 'info';
  check: (symbols: SymbolInfo[]) => ComplianceResult;
}
```

**Example:**
```typescript
import { checkCompliance, DEFAULT_COMPLIANCE_RULES } from '@context-action/dependency-linker';

const customRule: ComplianceRule = {
  id: 'custom-naming',
  name: 'Custom Naming Convention',
  description: 'All functions should start with verb',
  severity: 'warning',
  check: (symbols) => {
    const violations = symbols.filter(s => 
      s.type === 'function' && !s.name.match(/^(get|set|is|has|can|should)/)
    );
    return {
      ruleId: 'custom-naming',
      passed: violations.length === 0,
      message: `${violations.length} functions violate naming convention`,
      affectedSymbols: violations.map(v => v.name),
      suggestions: violations.map(v => `Consider renaming ${v.name} to start with a verb`)
    };
  }
};

const results = checkCompliance(symbols, [...DEFAULT_COMPLIANCE_RULES, customRule]);
```

## CLI Interface

### Command Structure

```bash
dependency-linker <command> [options]
```

### Available Commands

#### `analyze` - Direct File Analysis
```bash
# Basic analysis
dependency-linker analyze --pattern "src/**/*.ts"

# Performance-optimized analysis
dependency-linker analyze --pattern "src/**/*.ts" --performance \
  --max-concurrency 16 --batch-size 100 --memory-limit 2048

# Output to file
dependency-linker analyze --pattern "src/**/*.ts" --output report.json --format json
```

#### `namespace` - Namespace Management
```bash
# List namespaces
dependency-linker namespace --list

# Run specific namespace
dependency-linker namespace --name source

# Run all namespaces
dependency-linker namespace --all
```

#### `watch` - File Watching
```bash
# Watch specific namespace
dependency-linker watch --namespace source --interval 5000

# Watch all namespaces
dependency-linker watch --interval 1000
```

#### `schedule` - Scheduled Analysis
```bash
# Run scheduled analysis
dependency-linker schedule

# Run as daemon
dependency-linker schedule --daemon
```

#### `compliance` - Compliance Checking
```bash
# Check compliance
dependency-linker compliance --pattern "src/**/*.ts"

# Custom rules
dependency-linker compliance --pattern "src/**/*.ts" \
  --rules custom-rules.json --severity warning
```

#### `init` - Project Initialization
```bash
# Initialize project
dependency-linker init --project my-app --directory ./src
```

## Core Analysis API

### High-Level Analysis Functions

#### `analyzeFile(sourceCode, language, filePath?, options?)`

General file analysis function that works with any supported language.

```typescript
async function analyzeFile(
  sourceCode: string,
  language: SupportedLanguage,
  filePath?: string,
  options?: AnalysisOptions
): Promise<AnalysisResult>
```

**Parameters:**
- `sourceCode`: The source code to analyze
- `language`: Target language (`"typescript"`, `"tsx"`, `"javascript"`, `"jsx"`, `"java"`, `"python"`)
- `filePath`: Optional file path for context (default: `"unknown"`)
- `options`: Optional analysis configuration

**Returns:** Complete analysis result with query results, performance metrics, and optional custom mapping results.

**Example:**
```typescript
import { analyzeFile } from '@context-action/dependency-linker';

const result = await analyzeFile(`
import React from 'react';
export const App = () => <div>Hello</div>;
`, "tsx", "App.tsx");

console.log(result.queryResults);        // All query results
console.log(result.performanceMetrics); // Execution timing
console.log(result.parseMetadata);      // AST parsing info
```

#### `analyzeTypeScriptFile(sourceCode, filePath?, options?)`

TypeScript-specific analysis with automatic language detection (.ts vs .tsx).

```typescript
async function analyzeTypeScriptFile(
  sourceCode: string,
  filePath?: string,
  options?: Omit<AnalysisOptions, 'language'>
): Promise<AnalysisResult>
```

**Auto-detection:**
- Files ending with `.tsx` → `"tsx"` language
- All others → `"typescript"` language

**Example:**
```typescript
import { analyzeTypeScriptFile } from '@context-action/dependency-linker';

const result = await analyzeTypeScriptFile(`
import type { User } from './types';
import { ApiClient } from '@/lib/api';
export const UserService = new ApiClient();
`, "UserService.tsx");

// Automatically uses 'tsx' language due to .tsx extension
```

#### `analyzeJavaScriptFile(sourceCode, filePath?, options?)`

JavaScript-specific analysis with JSX support detection.

```typescript
async function analyzeJavaScriptFile(
  sourceCode: string,
  filePath?: string,
  options?: Omit<AnalysisOptions, 'language'>
): Promise<AnalysisResult>
```

#### `analyzeJavaFile(sourceCode, filePath?, options?)`

Java-specific analysis optimized for Java language patterns.

```typescript
async function analyzeJavaFile(
  sourceCode: string,
  filePath?: string,
  options?: Omit<AnalysisOptions, 'language'>
): Promise<AnalysisResult>
```

#### `analyzePythonFile(sourceCode, filePath?, options?)`

Python-specific analysis optimized for Python language patterns.

```typescript
async function analyzePythonFile(
  sourceCode: string,
  filePath?: string,
  options?: Omit<AnalysisOptions, 'language'>
): Promise<AnalysisResult>
```

### Specialized Analysis Functions

#### `analyzeImports(sourceCode, language, filePath?)`

Focused import analysis with detailed breakdown.

```typescript
async function analyzeImports(
  sourceCode: string,
  language: SupportedLanguage,
  filePath?: string
): Promise<{
  sources: QueryResult<QueryKey>[];
  named: QueryResult<QueryKey>[];
  defaults: QueryResult<QueryKey>[];
  types?: QueryResult<QueryKey>[];  // TypeScript only
}>
```

**Returns:**
- `sources`: Import source paths (`'react'`, `'./utils'`)
- `named`: Named imports (`{ useState, useEffect }`)
- `defaults`: Default imports (`React`, `Component`)
- `types`: Type-only imports (TypeScript/TSX only)

**Example:**
```typescript
import { analyzeImports } from '@context-action/dependency-linker';

const imports = await analyzeImports(`
import React, { useState, useEffect } from 'react';
import type { User } from './types';
import { ApiClient } from '@/lib/api';
`, "tsx", "Component.tsx");

console.log(`Found ${imports.sources.length} import sources`);
console.log(`Found ${imports.named.length} named imports`);
console.log(`Found ${imports.types?.length || 0} type imports`);
```

#### `analyzeDependencies(sourceCode, language, filePath?)`

Dependency classification into internal, external, and builtin modules.

```typescript
async function analyzeDependencies(
  sourceCode: string,
  language: SupportedLanguage,
  filePath?: string
): Promise<{
  internal: string[];   // Relative path imports
  external: string[];   // npm packages
  builtin: string[];    // Node.js built-ins
}>
```

**Classification Rules:**
- **Internal**: Starts with `./` or `../`
- **External**: npm packages (doesn't start with `./` or `../`, not builtin)
- **Builtin**: Node.js built-in modules (`fs`, `path`, `os`, etc.)

**Example:**
```typescript
import { analyzeDependencies } from '@context-action/dependency-linker';

const deps = await analyzeDependencies(`
import fs from 'fs';
import axios from 'axios';
import { utils } from './utils';
import { Config } from '../config';
`, "typescript");

console.log('Internal:', deps.internal);  // ['./utils', '../config']
console.log('External:', deps.external);  // ['axios']
console.log('Builtin:', deps.builtin);    // ['fs']
```

---

## CustomKeyMapper API

### Core Functions

#### `createCustomKeyMapper(mapping)`

Creates a new CustomKeyMapper instance with user-defined key mappings.

```typescript
function createCustomKeyMapper<T extends CustomKeyMapping>(
  mapping: T
): CustomKeyMapper<T>
```

**Parameters:**
- `mapping`: Object mapping user-friendly keys to actual query keys

**Returns:** CustomKeyMapper instance with validation and execution methods

**Example:**
```typescript
import { createCustomKeyMapper } from '@context-action/dependency-linker';

const mapper = createCustomKeyMapper({
  "모든_임포트": "ts-import-sources",
  "네임드_임포트": "ts-named-imports",
  "타입_임포트": "ts-type-imports"
});
```

### CustomKeyMapper Methods

#### `mapper.validate()`

Validates the mapping against currently registered queries.

```typescript
validate(): ValidationResult
```

**Returns:**
```typescript
interface ValidationResult {
  isValid: boolean;
  errors: string[];
  validKeys: string[];
  invalidKeys: string[];
}
```

**Example:**
```typescript
const validation = mapper.validate();
if (!validation.isValid) {
  console.error('Invalid mappings:', validation.errors);
  console.log('Valid keys:', validation.validKeys);
}
```

#### `mapper.getUserKeys()`

Returns array of user-defined keys.

```typescript
getUserKeys(): string[]
```

#### `mapper.getQueryKeys()`

Returns array of mapped query keys.

```typescript
getQueryKeys(): QueryKey[]
```

#### `mapper.execute(matches, context)`

Executes all mapped queries and returns results with user-friendly keys.

```typescript
async execute(
  matches: QueryMatch[],
  context: QueryExecutionContext
): Promise<Record<string, QueryResult<QueryKey>[]>>
```

#### `mapper.executeConditional(conditions, matches, context)`

Executes only queries where the corresponding condition is `true`.

```typescript
async executeConditional(
  conditions: Record<string, boolean>,
  matches: QueryMatch[],
  context: QueryExecutionContext
): Promise<Record<string, QueryResult<QueryKey>[]>>
```

**Example:**
```typescript
const conditions = {
  "모든_임포트": true,     // Execute
  "네임드_임포트": true,   // Execute
  "타입_임포트": false     // Skip
};

const results = await mapper.executeConditional(conditions, matches, context);
// Only contains results for "모든_임포트" and "네임드_임포트"
```

### Predefined Mappings

#### `predefinedCustomMappings`

Pre-configured mappings for common analysis scenarios.

```typescript
export const predefinedCustomMappings = {
  typeScriptAnalysis: {
    "sources": "ts-import-sources",
    "namedImports": "ts-named-imports",
    "defaultImports": "ts-default-imports",
    "typeImports": "ts-type-imports",
    "exports": "ts-export-declarations",
    "assignments": "ts-export-assignments"
  },

  reactAnalysis: {
    "hooks": "ts-named-imports",
    "components": "ts-default-imports",
    "exports": "ts-export-declarations"
  },

  generalAnalysis: {
    "imports": "ts-import-sources",
    "exports": "ts-export-declarations"
  }
} as const;
```

**Usage:**
```typescript
import { predefinedCustomMappings, createCustomKeyMapper } from '@context-action/dependency-linker';

const tsMapper = createCustomKeyMapper(predefinedCustomMappings.typeScriptAnalysis);
const reactMapper = createCustomKeyMapper(predefinedCustomMappings.reactAnalysis);
```

---

## Query Engine API

### Core QueryEngine

#### `globalQueryEngine`

The global singleton QueryEngine instance with all queries pre-registered.

```typescript
import { globalQueryEngine } from '@context-action/dependency-linker';
```

### Registration Functions

#### `registerTypeScriptQueries(engine)`

Registers all TypeScript/TSX queries with the engine.

```typescript
function registerTypeScriptQueries(engine: QueryEngine): void
```

#### `registerJavaQueries(engine)`

Registers all Java queries with the engine.

```typescript
function registerJavaQueries(engine: QueryEngine): void
```

#### `registerPythonQueries(engine)`

Registers all Python queries with the engine.

```typescript
function registerPythonQueries(engine: QueryEngine): void
```

**Example:**
```typescript
import {
  QueryEngine,
  registerTypeScriptQueries,
  registerJavaQueries
} from '@context-action/dependency-linker';

const engine = new QueryEngine();
registerTypeScriptQueries(engine);
registerJavaQueries(engine);
```

### Query Execution

#### `executeQuery(queryKey, matches, context)`

Execute a single query by key.

```typescript
async function executeQuery<K extends QueryKey>(
  queryKey: K,
  matches: QueryMatch[],
  context: QueryExecutionContext
): Promise<QueryResult<K>[]>
```

#### `executeQueries(queryKeys, matches, context)`

Execute multiple queries in parallel.

```typescript
async function executeQueries(
  queryKeys: QueryKey[],
  matches: QueryMatch[],
  context: QueryExecutionContext
): Promise<Record<QueryKey, QueryResult<QueryKey>[]>>
```

---

## Tree-sitter Integration

### Query Bridge Functions

#### `executeTreeSitterQuery(queryKey, context)`

Execute a Tree-sitter query and process results through the query bridge.

```typescript
async function executeTreeSitterQuery(
  queryKey: QueryKey,
  context: QueryExecutionContext
): Promise<QueryResult<QueryKey>[]>
```

#### `executeMultipleTreeSitterQueries(queryKeys, context)`

Execute multiple Tree-sitter queries in parallel.

```typescript
async function executeMultipleTreeSitterQueries(
  queryKeys: QueryKey[],
  context: QueryExecutionContext
): Promise<Record<QueryKey, QueryResult<QueryKey>[]>>
```

#### `executeAllLanguageQueries(context)`

Execute all queries available for the context's language.

```typescript
async function executeAllLanguageQueries(
  context: QueryExecutionContext
): Promise<Record<QueryKey, QueryResult<QueryKey>[]>>
```

### Tree-sitter Query Engine

#### `globalTreeSitterQueryEngine`

The global Tree-sitter query execution engine.

```typescript
import { globalTreeSitterQueryEngine } from '@context-action/dependency-linker';

// Get supported languages
const languages = globalTreeSitterQueryEngine.getSupportedLanguages();
console.log('Supported:', languages); // ['typescript', 'tsx', 'javascript', 'jsx', 'java', 'python']
```

---

## Type Definitions

### Core Types

#### `SupportedLanguage`

```typescript
type SupportedLanguage =
  | "typescript"
  | "tsx"
  | "javascript"
  | "jsx"
  | "java"
  | "python";
```

#### `QueryExecutionContext`

```typescript
interface QueryExecutionContext {
  sourceCode: string;
  language: SupportedLanguage;
  filePath: string;
  tree: Parser.Tree;  // Tree-sitter AST
}
```

#### `AnalysisResult`

```typescript
interface AnalysisResult {
  // Basic info
  language: SupportedLanguage;
  filePath: string;
  sourceCode: string;

  // Parse results
  parseMetadata: {
    nodeCount: number;
    parseTime: number;
  };

  // Query results
  queryResults: Record<QueryKey, QueryResult<QueryKey>[]>;

  // Custom mapping results (if provided)
  customResults?: Record<string, QueryResult<QueryKey>[]>;

  // Performance metrics
  performanceMetrics: {
    totalExecutionTime: number;
    queryExecutionTime: number;
    customMappingTime?: number;
  };
}
```

#### `AnalysisOptions`

```typescript
interface AnalysisOptions {
  // Query selection
  queryKeys?: QueryKey[];

  // Custom key mapping
  customMapping?: CustomKeyMapping;
  customConditions?: Record<string, boolean>;

  // Performance options
  enableParallelExecution?: boolean;
  enableCaching?: boolean;
}
```

### Query Types

#### `QueryKey`

All available query keys across all languages:

```typescript
type QueryKey =
  // TypeScript/TSX
  | "ts-import-sources"
  | "ts-named-imports"
  | "ts-default-imports"
  | "ts-type-imports"
  | "ts-export-declarations"
  | "ts-export-assignments"

  // JavaScript/JSX
  | "js-import-sources"
  | "js-named-imports"
  | "js-default-imports"
  | "js-export-declarations"
  | "js-export-assignments"

  // Java
  | "java-import-sources"
  | "java-import-statements"
  | "java-wildcard-imports"
  | "java-static-imports"
  | "java-class-declarations"
  | "java-interface-declarations"
  | "java-enum-declarations"
  | "java-method-declarations"

  // Python
  | "python-import-sources"
  | "python-import-statements"
  | "python-from-imports"
  | "python-import-as"
  | "python-function-definitions"
  | "python-class-definitions"
  | "python-variable-definitions"
  | "python-method-definitions";
```

#### `QueryResult<K>`

Base result type for all queries:

```typescript
interface QueryResult<K extends QueryKey> {
  queryName: K;
  location: Location;
  nodeText: string;
  // Additional properties specific to query type
}
```

#### `CustomKeyMapping`

```typescript
type CustomKeyMapping = Record<string, QueryKey>;
```

### Specific Result Types

#### `ImportSourceResult`

```typescript
interface ImportSourceResult extends QueryResult<"ts-import-sources"> {
  source: string;  // e.g., "react", "./utils"
}
```

#### `NamedImportResult`

```typescript
interface NamedImportResult extends QueryResult<"ts-named-imports"> {
  name: string;      // e.g., "useState"
  alias?: string;    // e.g., "useState as useStateHook"
}
```

#### `ExportDeclarationResult`

```typescript
interface ExportDeclarationResult extends QueryResult<"ts-export-declarations"> {
  name: string;          // e.g., "UserComponent"
  exportType: "const" | "function" | "class" | "interface" | "type";
}
```

---

## System Initialization

### `initializeAnalysisSystem()`

Initialize the complete analysis system with all components.

```typescript
function initializeAnalysisSystem(): void
```

**What it does:**
- Initializes the Query Bridge
- Registers all language queries
- Sets up Tree-sitter query engine
- Prepares the system for analysis

**Example:**
```typescript
import { initializeAnalysisSystem } from '@context-action/dependency-linker';

// Initialize once at application startup
initializeAnalysisSystem();

// Now all analysis functions are ready to use
```

---

## Error Handling

### Common Error Types

#### `AnalysisError`

Thrown when analysis fails due to parsing or execution issues.

```typescript
try {
  const result = await analyzeTypeScriptFile(sourceCode, "Component.tsx");
} catch (error) {
  if (error instanceof AnalysisError) {
    console.error('Analysis failed:', error.message);
    console.error('File:', error.filePath);
    console.error('Language:', error.language);
  }
}
```

#### `ValidationError`

Thrown when CustomKeyMapper validation fails.

```typescript
try {
  const mapper = createCustomKeyMapper({
    "invalid": "non-existent-query"
  });

  const validation = mapper.validate();
  if (!validation.isValid) {
    throw new ValidationError(`Invalid mapping: ${validation.errors.join(', ')}`);
  }
} catch (error) {
  if (error instanceof ValidationError) {
    console.error('Validation failed:', error.message);
  }
}
```

### Error Recovery

#### Graceful Degradation

```typescript
import { analyzeTypeScriptFile } from '@context-action/dependency-linker';

async function safeAnalyze(sourceCode: string, filePath: string) {
  try {
    return await analyzeTypeScriptFile(sourceCode, filePath);
  } catch (error) {
    console.warn(`Analysis failed for ${filePath}:`, error.message);

    // Return minimal result
    return {
      success: false,
      error: error.message,
      filePath,
      fallbackResults: []
    };
  }
}
```

#### Partial Success Handling

```typescript
async function analyzeWithFallback(sourceCode: string, filePath: string) {
  try {
    // Try full analysis with custom mapping
    return await analyzeTypeScriptFile(sourceCode, filePath, {
      customMapping: predefinedCustomMappings.typeScriptAnalysis
    });
  } catch (error) {
    console.warn('Custom mapping failed, trying basic analysis');

    // Fallback to basic analysis
    return await analyzeTypeScriptFile(sourceCode, filePath);
  }
}
```

---

## Usage Patterns

### Initialization Pattern

```typescript
import { initializeAnalysisSystem } from '@context-action/dependency-linker';

// Initialize once at application startup
initializeAnalysisSystem();

// Now all analysis functions are ready to use
```

### Batch Processing Pattern

```typescript
import { analyzeTypeScriptFile } from '@context-action/dependency-linker';

async function analyzeBatch(files: Array<{code: string, path: string}>) {
  const results = await Promise.allSettled(
    files.map(file => analyzeTypeScriptFile(file.code, file.path))
  );

  const successful = results
    .filter(r => r.status === 'fulfilled')
    .map(r => r.value);

  const failed = results
    .filter(r => r.status === 'rejected')
    .map(r => r.reason);

  return { successful, failed };
}
```

### Custom Analysis Pipeline

```typescript
import {
  analyzeFile,
  createCustomKeyMapper,
  globalQueryEngine
} from '@context-action/dependency-linker';

class CustomAnalyzer {
  private mapping = {
    "user_imports": "ts-import-sources",
    "user_exports": "ts-export-declarations"
  };

  private mapper = createCustomKeyMapper(this.mapping);

  async analyze(sourceCode: string, language: SupportedLanguage) {
    // Validate mapping
    const validation = this.mapper.validate();
    if (!validation.isValid) {
      throw new Error(`Invalid mapping: ${validation.errors.join(', ')}`);
    }

    // Execute analysis
    const result = await analyzeFile(sourceCode, language, "file", {
      customMapping: this.mapping
    });

    return {
      imports: result.customResults?.user_imports || [],
      exports: result.customResults?.user_exports || [],
      performance: result.performanceMetrics
    };
  }
}
```

---

## Performance Considerations

### Optimization Tips

1. **Initialize Once**: Call `initializeAnalysisSystem()` only once at startup
2. **Reuse Mappers**: Create CustomKeyMapper instances once and reuse them
3. **Parallel Processing**: Use `Promise.all()` for analyzing multiple files
4. **Query Selection**: Use `queryKeys` option to run only needed queries
5. **Conditional Execution**: Use `customConditions` to skip unnecessary queries

### Performance Monitoring

```typescript
import { analyzeTypeScriptFile } from '@context-action/dependency-linker';

const result = await analyzeTypeScriptFile(sourceCode, "Component.tsx");

console.log('Performance Metrics:');
console.log(`Total time: ${result.performanceMetrics.totalExecutionTime}ms`);
console.log(`Query time: ${result.performanceMetrics.queryExecutionTime}ms`);
console.log(`Parse time: ${result.parseMetadata.parseTime}ms`);
console.log(`AST nodes: ${result.parseMetadata.nodeCount}`);
```

---

## Complete Examples

### Basic Usage with Korean Keys

```typescript
import {
  analyzeTypeScriptFile,
  createCustomKeyMapper,
  initializeAnalysisSystem
} from '@context-action/dependency-linker';

// Initialize system
initializeAnalysisSystem();

// Create Korean key mapping
const koreanMapping = {
  "모든_임포트": "ts-import-sources",
  "네임드_임포트": "ts-named-imports",
  "타입_임포트": "ts-type-imports",
  "익스포트_선언": "ts-export-declarations"
};

// Validate mapping
const mapper = createCustomKeyMapper(koreanMapping);
const validation = mapper.validate();

if (validation.isValid) {
  const sourceCode = `
  import React, { useState } from 'react';
  import type { User } from './types';
  export const UserComponent = () => <div>Hello</div>;
  `;

  const result = await analyzeTypeScriptFile(sourceCode, "Component.tsx", {
    customMapping: koreanMapping
  });

  // Results with Korean keys
  console.log("모든_임포트:", result.customResults?.["모든_임포트"]);
  console.log("네임드_임포트:", result.customResults?.["네임드_임포트"]);
}
```

### Production Class Example

```typescript
import {
  analyzeTypeScriptFile,
  createCustomKeyMapper,
  predefinedCustomMappings,
  initializeAnalysisSystem
} from '@context-action/dependency-linker';

class ProjectAnalyzer {
  private mapper: ReturnType<typeof createCustomKeyMapper>;

  constructor() {
    initializeAnalysisSystem();

    this.mapper = createCustomKeyMapper(
      predefinedCustomMappings.typeScriptAnalysis
    );

    const validation = this.mapper.validate();
    if (!validation.isValid) {
      throw new Error(`Invalid mapping: ${validation.errors.join(', ')}`);
    }
  }

  async analyzeComponent(sourceCode: string, filePath: string) {
    try {
      const result = await analyzeTypeScriptFile(sourceCode, filePath, {
        customMapping: predefinedCustomMappings.typeScriptAnalysis,
        enableParallelExecution: true
      });

      return {
        success: true,
        data: {
          imports: result.customResults?.sources || [],
          exports: result.customResults?.exports || [],
          types: result.customResults?.typeImports || [],
          performance: result.performanceMetrics
        }
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        filePath
      };
    }
  }
}
```

---

**🎯 Complete API reference for CustomKeyMapper query composition and Tree-sitter AST analysis**

# Dependencies #Dependencies

* [Core Systems](../systems/README.md) - 시스템 아키텍처 이해
* [Type System](../systems/type-system.md) - 타입 시스템 이해

# Siblings.Related #Siblings.Related

* [Single File Analysis API](./single-file-analysis-api.md) - 단일 파일 분석 API
* [Node Listing API](./node-listing-api.md) - 노드 조회 API
* [User Guide Complete](../guides/user-guide-complete.md) - 사용 가이드