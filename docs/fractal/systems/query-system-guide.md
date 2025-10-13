---
id: "fractal/systems/query-system-guide"
type: "guide"
status: "active"
---

# Query System Guide

**실전 가이드**: Query System 활용 방법 및 모범 사례

## 개요

dependency-linker Query System을 활용하여 효율적인 AST 분석을 수행하는 실전 가이드입니다.

# Parent #Parent

* [Systems Documentation](./README.md) - 시스템 아키텍처
* [Query System](./query-system/README.md) - 쿼리 시스템

# Siblings.Related #Siblings.Related

* [Parser System](./PARSER_SYSTEM.md) - 파서 시스템
* [API Reference](../api/api.md) - API 문서

---

## Quick Start

### 기본 쿼리 실행

```typescript
import { globalQueryEngine } from '@context-action/dependency-linker';
import { TypeScriptParser } from '@context-action/dependency-linker/parsers';

// 1. 파서 생성
const parser = new TypeScriptParser();

// 2. 파싱
const parseResult = parser.parse(sourceCode, 'example.ts');

// 3. 쿼리 실행
const imports = await globalQueryEngine.execute(
  'ts-imports',
  parseResult.ast,
  {
    sourceCode,
    language: 'typescript',
    filePath: 'example.ts'
  }
);

// 4. 결과 사용
console.log('Imports found:', imports.length);
imports.forEach(imp => {
  console.log(`- ${imp.source} (line ${imp.line})`);
});
```

---

## 사용 패턴

### 패턴 1: 단일 쿼리

**목적**: 특정 타입의 노드만 추출

```typescript
// Import 문만 추출
const imports = await globalQueryEngine.execute(
  'ts-imports',
  ast,
  context
);

// 클래스 정의만 추출
const classes = await globalQueryEngine.execute(
  'ts-classes',
  ast,
  context
);
```

### 패턴 2: 다중 쿼리 (병렬)

**목적**: 여러 타입의 노드를 동시에 추출

```typescript
// 병렬 실행으로 성능 최적화
const [imports, exports, classes, functions] = await Promise.all([
  globalQueryEngine.execute('ts-imports', ast, context),
  globalQueryEngine.execute('ts-exports', ast, context),
  globalQueryEngine.execute('ts-classes', ast, context),
  globalQueryEngine.execute('ts-functions', ast, context)
]);

console.log({
  imports: imports.length,
  exports: exports.length,
  classes: classes.length,
  functions: functions.length
});
```

### 패턴 3: 조건부 쿼리

**목적**: 조건에 따라 다른 쿼리 실행

```typescript
async function analyzeByLanguage(
  language: string,
  ast: AST,
  context: QueryExecutionContext
) {
  switch (language) {
    case 'typescript':
      return {
        imports: await globalQueryEngine.execute('ts-imports', ast, context),
        classes: await globalQueryEngine.execute('ts-classes', ast, context)
      };

    case 'java':
      return {
        imports: await globalQueryEngine.execute('java-imports', ast, context),
        classes: await globalQueryEngine.execute('java-classes', ast, context)
      };

    case 'python':
      return {
        imports: await globalQueryEngine.execute('python-imports', ast, context),
        classes: await globalQueryEngine.execute('python-classes', ast, context)
      };

    default:
      throw new Error(`Unsupported language: ${language}`);
  }
}
```

### 패턴 4: 필터링 쿼리

**목적**: 쿼리 결과를 조건에 따라 필터링

```typescript
// 모든 import 추출
const allImports = await globalQueryEngine.execute('ts-imports', ast, context);

// 외부 패키지만 필터링
const externalImports = allImports.filter(imp =>
  !imp.source.startsWith('.') && !imp.source.startsWith('/')
);

// 상대 경로만 필터링
const relativeImports = allImports.filter(imp =>
  imp.source.startsWith('.')
);

console.log({
  total: allImports.length,
  external: externalImports.length,
  relative: relativeImports.length
});
```

### 패턴 5: 계층적 쿼리

**목적**: 부모-자식 관계를 가진 노드 추출

```typescript
// 1. 클래스 추출
const classes = await globalQueryEngine.execute('ts-classes', ast, context);

// 2. 각 클래스의 메서드 추출
for (const cls of classes) {
  // 클래스 내부 AST로 쿼리 실행
  const methods = await globalQueryEngine.execute(
    'ts-functions',
    cls.node, // 클래스 노드를 루트로
    context
  );

  console.log(`Class ${cls.name} has ${methods.length} methods`);
  methods.forEach(method => {
    console.log(`  - ${method.name}()`);
  });
}
```

---

## 실전 예제

### 예제 1: 의존성 그래프 생성

```typescript
async function buildDependencyGraph(filePath: string): Promise<DependencyGraph> {
  // 1. 파일 읽기 및 파싱
  const sourceCode = await fs.readFile(filePath, 'utf-8');
  const parser = new TypeScriptParser();
  const parseResult = parser.parse(sourceCode, filePath);

  // 2. Import 추출
  const imports = await globalQueryEngine.execute(
    'ts-imports',
    parseResult.ast,
    { sourceCode, language: 'typescript', filePath }
  );

  // 3. Export 추출
  const exports = await globalQueryEngine.execute(
    'ts-exports',
    parseResult.ast,
    { sourceCode, language: 'typescript', filePath }
  );

  // 4. 그래프 생성
  const graph: DependencyGraph = {
    file: filePath,
    dependencies: imports.map(imp => ({
      source: imp.source,
      line: imp.line,
      type: 'import'
    })),
    exports: exports.map(exp => ({
      name: exp.name,
      line: exp.line,
      type: exp.type
    }))
  };

  return graph;
}
```

### 예제 2: 코드 복잡도 분석

```typescript
async function analyzeComplexity(
  sourceCode: string
): Promise<ComplexityReport> {
  const parser = new TypeScriptParser();
  const parseResult = parser.parse(sourceCode, 'analysis.ts');
  const context = { sourceCode, language: 'typescript' as const };

  // 여러 지표 동시 수집
  const [classes, functions, callExpressions, newExpressions] = await Promise.all([
    globalQueryEngine.execute('ts-classes', parseResult.ast, context),
    globalQueryEngine.execute('ts-functions', parseResult.ast, context),
    globalQueryEngine.execute('ts-call-expressions', parseResult.ast, context),
    globalQueryEngine.execute('ts-new-expressions', parseResult.ast, context)
  ]);

  return {
    classCount: classes.length,
    functionCount: functions.length,
    callSiteCount: callExpressions.length,
    instantiationCount: newExpressions.length,
    avgFunctionComplexity: callExpressions.length / functions.length,
    complexity: calculateComplexity(classes, functions, callExpressions)
  };
}

function calculateComplexity(
  classes: ClassMatch[],
  functions: FunctionMatch[],
  calls: CallMatch[]
): 'low' | 'medium' | 'high' {
  const score = classes.length * 2 + functions.length + calls.length * 0.5;

  if (score < 50) return 'low';
  if (score < 150) return 'medium';
  return 'high';
}
```

### 예제 3: API 표면 분석

```typescript
async function analyzeAPIExports(
  sourceCode: string
): Promise<APIReport> {
  const parser = new TypeScriptParser();
  const parseResult = parser.parse(sourceCode, 'api.ts');
  const context = { sourceCode, language: 'typescript' as const };

  // Public API 요소 추출
  const [exports, classes, functions, interfaces, typeAliases] = await Promise.all([
    globalQueryEngine.execute('ts-exports', parseResult.ast, context),
    globalQueryEngine.execute('ts-classes', parseResult.ast, context),
    globalQueryEngine.execute('ts-functions', parseResult.ast, context),
    globalQueryEngine.execute('ts-interfaces', parseResult.ast, context),
    globalQueryEngine.execute('ts-type-aliases', parseResult.ast, context)
  ]);

  // Export된 요소만 필터링
  const exportedNames = new Set(exports.map(e => e.name));

  return {
    totalExports: exports.length,
    exportedClasses: classes.filter(c => exportedNames.has(c.name)),
    exportedFunctions: functions.filter(f => exportedNames.has(f.name)),
    exportedInterfaces: interfaces.filter(i => exportedNames.has(i.name)),
    exportedTypes: typeAliases.filter(t => exportedNames.has(t.name))
  };
}
```

### 예제 4: 사용되지 않는 Import 탐지

```typescript
async function findUnusedImports(
  sourceCode: string
): Promise<string[]> {
  const parser = new TypeScriptParser();
  const parseResult = parser.parse(sourceCode, 'check.ts');
  const context = { sourceCode, language: 'typescript' as const };

  // 1. Import 추출
  const imports = await globalQueryEngine.execute(
    'ts-imports',
    parseResult.ast,
    context
  );

  // 2. 모든 식별자 사용 추출
  const [callExpressions, memberExpressions, typeReferences] = await Promise.all([
    globalQueryEngine.execute('ts-call-expressions', parseResult.ast, context),
    globalQueryEngine.execute('ts-member-expressions', parseResult.ast, context),
    globalQueryEngine.execute('ts-type-references', parseResult.ast, context)
  ]);

  // 3. 사용된 이름 수집
  const usedNames = new Set<string>([
    ...callExpressions.map(c => c.callee),
    ...memberExpressions.map(m => m.object),
    ...typeReferences.map(t => t.name)
  ]);

  // 4. 사용되지 않은 import 찾기
  const unusedImports: string[] = [];

  for (const imp of imports) {
    const importedNames = imp.specifiers?.map(s => s.local) || [imp.source];

    for (const name of importedNames) {
      if (!usedNames.has(name)) {
        unusedImports.push(`${name} from '${imp.source}'`);
      }
    }
  }

  return unusedImports;
}
```

---

## 고급 활용

### 1. 커스텀 쿼리 정의

```typescript
import { CustomKeyMapper } from '@context-action/dependency-linker/query';

// 커스텀 키 매핑 생성
const customMapper = new CustomKeyMapper({
  'my-deps': 'ts-imports',
  'my-exports': 'ts-exports',
  'my-symbols': 'ts-classes'
});

// 커스텀 키로 쿼리
const deps = await globalQueryEngine.execute('my-deps', ast, context);
```

### 2. 쿼리 결과 캐싱

```typescript
class QueryCache {
  private cache = new Map<string, any>();

  async executeWithCache<K extends QueryKey>(
    key: K,
    ast: AST,
    context: QueryExecutionContext
  ): Promise<QueryResult<K>> {
    const cacheKey = `${key}:${context.filePath}`;

    if (this.cache.has(cacheKey)) {
      return this.cache.get(cacheKey);
    }

    const result = await globalQueryEngine.execute(key, ast, context);
    this.cache.set(cacheKey, result);

    return result;
  }

  clear(): void {
    this.cache.clear();
  }
}

// 사용
const cache = new QueryCache();
const imports1 = await cache.executeWithCache('ts-imports', ast, context);
const imports2 = await cache.executeWithCache('ts-imports', ast, context); // 캐시에서 반환
```

### 3. 배치 파일 분석

```typescript
async function analyzeBatch(
  files: string[]
): Promise<Map<string, AnalysisResult>> {
  const results = new Map<string, AnalysisResult>();

  // 병렬 분석 (최대 10개 동시)
  const chunks = chunkArray(files, 10);

  for (const chunk of chunks) {
    const chunkResults = await Promise.all(
      chunk.map(async file => {
        const sourceCode = await fs.readFile(file, 'utf-8');
        const parser = new TypeScriptParser();
        const parseResult = parser.parse(sourceCode, file);
        const context = { sourceCode, language: 'typescript' as const, filePath: file };

        const [imports, classes] = await Promise.all([
          globalQueryEngine.execute('ts-imports', parseResult.ast, context),
          globalQueryEngine.execute('ts-classes', parseResult.ast, context)
        ]);

        return {
          file,
          imports: imports.length,
          classes: classes.length
        };
      })
    );

    chunkResults.forEach(result => {
      results.set(result.file, result);
    });
  }

  return results;
}

function chunkArray<T>(array: T[], size: number): T[][] {
  const chunks: T[][] = [];
  for (let i = 0; i < array.length; i += size) {
    chunks.push(array.slice(i, i + size));
  }
  return chunks;
}
```

---

## 성능 최적화 팁

### 1. 필요한 쿼리만 실행

```typescript
// ❌ Bad: 불필요한 쿼리 실행
const [imports, exports, classes, functions, interfaces] = await Promise.all([
  globalQueryEngine.execute('ts-imports', ast, context),
  globalQueryEngine.execute('ts-exports', ast, context),
  globalQueryEngine.execute('ts-classes', ast, context),
  globalQueryEngine.execute('ts-functions', ast, context),
  globalQueryEngine.execute('ts-interfaces', ast, context)
]);
// classes, functions, interfaces는 사용 안 함

// ✅ Good: 필요한 쿼리만 실행
const [imports, exports] = await Promise.all([
  globalQueryEngine.execute('ts-imports', ast, context),
  globalQueryEngine.execute('ts-exports', ast, context)
]);
```

### 2. 병렬 실행 활용

```typescript
// ❌ Bad: 순차 실행
const imports = await globalQueryEngine.execute('ts-imports', ast, context);
const exports = await globalQueryEngine.execute('ts-exports', ast, context);
const classes = await globalQueryEngine.execute('ts-classes', ast, context);

// ✅ Good: 병렬 실행
const [imports, exports, classes] = await Promise.all([
  globalQueryEngine.execute('ts-imports', ast, context),
  globalQueryEngine.execute('ts-exports', ast, context),
  globalQueryEngine.execute('ts-classes', ast, context)
]);
```

### 3. AST 재사용

```typescript
// ❌ Bad: 매번 파싱
for (const queryKey of queryKeys) {
  const parseResult = parser.parse(sourceCode, filePath); // 반복 파싱
  await globalQueryEngine.execute(queryKey, parseResult.ast, context);
}

// ✅ Good: AST 재사용
const parseResult = parser.parse(sourceCode, filePath); // 1회 파싱

for (const queryKey of queryKeys) {
  await globalQueryEngine.execute(queryKey, parseResult.ast, context);
}
```

---

## 트러블슈팅

### 문제 1: 쿼리 결과가 비어있음

**증상**: 쿼리가 빈 배열 반환

```typescript
const imports = await globalQueryEngine.execute('ts-imports', ast, context);
console.log(imports); // []
```

**원인 및 해결**:

1. **언어 불일치**: JavaScript 파일에 TypeScript 쿼리 사용
```typescript
// ❌ Wrong
const parser = new TypeScriptParser();
const result = parser.parse(jsCode, 'file.js');
const imports = await globalQueryEngine.execute('ts-imports', result.ast, context);

// ✅ Correct
const parser = new TypeScriptParser();
const result = parser.parse(jsCode, 'file.js');
const imports = await globalQueryEngine.execute('js-imports', result.ast, context);
```

2. **AST가 비어있음**: 파싱 실패
```typescript
// 파싱 에러 확인
const parseResult = parser.parse(sourceCode, filePath);
if (!parseResult.ast) {
  console.error('Parsing failed');
}
```

### 문제 2: 타입 에러

**증상**: TypeScript 컴파일 에러

```typescript
const imports = await globalQueryEngine.execute('ts-imports', ast, context);
const wrongType: string = imports; // 타입 에러
```

**해결**: QueryResult 타입 사용

```typescript
import type { QueryResult } from '@context-action/dependency-linker/query';

const imports: QueryResult<'ts-imports'> = await globalQueryEngine.execute(
  'ts-imports',
  ast,
  context
);
// imports는 자동으로 ImportMatch[] 타입
```

### 문제 3: 성능 저하

**증상**: 대량 파일 분석 시 느림

**해결**:

1. **배치 처리 및 청크 분할**
```typescript
const CHUNK_SIZE = 10;
const chunks = chunkArray(files, CHUNK_SIZE);

for (const chunk of chunks) {
  await Promise.all(chunk.map(file => analyzeFile(file)));
}
```

2. **파서 캐시 정리**
```typescript
import { globalParserManager } from '@context-action/dependency-linker/parsers';

// 주기적으로 캐시 정리
setInterval(() => {
  globalParserManager.clearCache();
}, 60000); // 1분마다
```

---

## 관련 문서

- [Query System](./query-system/README.md) - 쿼리 시스템 아키텍처
- [Parser System](./PARSER_SYSTEM.md) - 파서 시스템
- [API Reference](../api/api.md) - API 문서
- [Type System](./type-system.md) - 타입 시스템

---

**Last Updated**: 2025-10-12
**Difficulty**: Intermediate
**Prerequisites**: TypeScript, tree-sitter basics
