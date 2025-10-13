---
id: "fractal/systems/query-system"
type: "guide"
status: "active"
---

# Query System

**쿼리 시스템**: 타입 안전 AST 쿼리 및 실행 엔진

## 개요

dependency-linker의 Query System은 tree-sitter 기반의 타입 안전 쿼리 실행 엔진으로, 다양한 프로그래밍 언어의 AST를 효율적으로 쿼리합니다.

# Parent #Parent

* [Systems Documentation](../README.md) - 시스템 아키텍처

# Children #Children

* [Query System Guide](../query-system-guide.md) - 쿼리 시스템 사용 가이드

# Siblings.Related #Siblings.Related

* [Parser System](../PARSER_SYSTEM.md) - 파서 시스템
* [Type System](../type-system.md) - 타입 시스템

---

## 아키텍처

### 핵심 컴포넌트

```
QueryEngine (중앙 조정자)
├── QueryResultMap (통합 타입 시스템)
├── TreeSitterQueryEngine (tree-sitter 실행)
├── QueryBridge (파서-쿼리 통합)
└── CustomKeyMapper (사용자 정의 키 매핑)
```

### 데이터 흐름

```
Query Request
  ↓
QueryEngine (타입 추론)
  ↓
TreeSitterQueryEngine (tree-sitter 실행)
  ↓
QueryMatch[] (매칭 결과)
  ↓
Processor (타입 안전 처리)
  ↓
QueryResult<K> (자동 추론된 결과)
```

---

## 1. QueryEngine (중앙 조정자)

**목적**: 타입 안전 쿼리 실행 및 결과 관리

### 1.1 기본 사용법

```typescript
import { globalQueryEngine } from './query/QueryEngine';

// 쿼리 실행
const result = await globalQueryEngine.execute(
  'ts-imports',  // QueryKey (타입 추론됨)
  ast,           // AST
  context        // ExecutionContext
);

// result는 자동으로 ImportMatch[] 타입으로 추론
```

### 1.2 타입 추론 시스템

```typescript
// QueryResultMap 기반 타입 추론
type QueryResult<K extends QueryKey> =
  K extends 'ts-imports' ? ImportMatch[] :
  K extends 'ts-classes' ? ClassMatch[] :
  K extends 'ts-functions' ? FunctionMatch[] :
  // ... 모든 쿼리 타입 정의
  never;

// 컴파일 타임 타입 안전성
const imports = await engine.execute('ts-imports', ast, ctx);
// imports: ImportMatch[] (자동 추론)

const classes = await engine.execute('ts-classes', ast, ctx);
// classes: ClassMatch[] (자동 추론)
```

---

## 2. TreeSitterQueryEngine

**목적**: tree-sitter 쿼리 직접 실행

### 2.1 쿼리 실행

```typescript
import { globalTreeSitterQueryEngine } from './query/TreeSitterQueryEngine';

// tree-sitter 쿼리 직접 실행
const matches = await globalTreeSitterQueryEngine.execute(
  treeitterQuery,  // Query 객체
  rootNode,        // AST 루트 노드
  sourceCode       // 소스 코드
);

// matches: QueryMatch[] (로우 매칭 결과)
```

### 2.2 QueryMatch 구조

```typescript
interface QueryMatch {
  pattern: number;           // 패턴 인덱스
  captures: QueryCapture[];  // 캡처된 노드들
}

interface QueryCapture {
  name: string;              // 캡처 이름 (예: 'function', 'name')
  node: SyntaxNode;          // AST 노드
  text?: string;             // 노드 텍스트
}
```

---

## 3. QueryResultMap (통합 타입 시스템)

**목적**: 언어별 쿼리 결과 타입 정의

### 3.1 타입 맵 구조

```typescript
interface QueryResultMap {
  // TypeScript 쿼리
  'ts-imports': ImportMatch[];
  'ts-classes': ClassMatch[];
  'ts-functions': FunctionMatch[];
  'ts-call-expressions': CallMatch[];
  'ts-new-expressions': InstantiationMatch[];

  // Java 쿼리
  'java-imports': ImportMatch[];
  'java-classes': ClassMatch[];

  // Python 쿼리
  'python-imports': ImportMatch[];
  'python-classes': ClassMatch[];

  // Go 쿼리
  'go-imports': ImportMatch[];
  'go-functions': FunctionMatch[];
}
```

### 3.2 언어 네임스페이스

- **TypeScript/JavaScript**: `ts-*`, `js-*`, `tsx-*`, `jsx-*`
- **Java**: `java-*`
- **Python**: `python-*`
- **Go**: `go-*`
- **Markdown**: `md-*`

---

## 4. QueryBridge (파서-쿼리 통합)

**목적**: Parser와 QueryEngine 간 원활한 통합

### 4.1 브릿지 역할

```typescript
class QueryBridge {
  // Parser 결과를 QueryEngine에 전달
  async executeQuery<K extends QueryKey>(
    parser: BaseParser,
    queryKey: K,
    sourceCode: string
  ): Promise<QueryResult<K>> {
    // 1. 파싱
    const parseResult = parser.parse(sourceCode);

    // 2. 쿼리 실행
    const result = await globalQueryEngine.execute(
      queryKey,
      parseResult.ast,
      { sourceCode, language: parser.language }
    );

    return result;
  }
}
```

---

## 5. CustomKeyMapper

**목적**: 사용자 정의 쿼리 키 매핑

### 5.1 커스텀 키 정의

```typescript
// 사용자 정의 키 매핑
const customMapper = new CustomKeyMapper({
  'my-imports': 'ts-imports',
  'my-classes': 'ts-classes'
});

// 커스텀 키로 쿼리
const imports = await engine.execute('my-imports', ast, ctx);
// imports: ImportMatch[] (타입 추론 유지)
```

### 5.2 타입 보존

```typescript
// CustomKeyMapping은 원본 타입 보존
type CustomQueryResult<K extends CustomKey> =
  QueryResult<CustomKeyMapping[K]>;

// 타입 안전성 유지
const result = await engine.execute('my-imports', ast, ctx);
// result: ImportMatch[] (타입 추론됨)
```

---

## 쿼리 종류

### TypeScript/JavaScript 쿼리

| Query Key | 설명 | 결과 타입 |
|-----------|------|-----------|
| `ts-imports` | Import 문 추출 | `ImportMatch[]` |
| `ts-exports` | Export 문 추출 | `ExportMatch[]` |
| `ts-classes` | 클래스 정의 | `ClassMatch[]` |
| `ts-functions` | 함수 정의 | `FunctionMatch[]` |
| `ts-interfaces` | 인터페이스 정의 | `InterfaceMatch[]` |
| `ts-type-aliases` | 타입 별칭 | `TypeAliasMatch[]` |
| `ts-call-expressions` | 함수 호출 | `CallMatch[]` |
| `ts-new-expressions` | new 표현식 | `InstantiationMatch[]` |
| `ts-member-expressions` | 속성 접근 | `MemberAccessMatch[]` |
| `ts-type-references` | 타입 참조 | `TypeReferenceMatch[]` |

### Java 쿼리

| Query Key | 설명 | 결과 타입 |
|-----------|------|-----------|
| `java-imports` | Import 문 | `ImportMatch[]` |
| `java-classes` | 클래스 정의 | `ClassMatch[]` |
| `java-methods` | 메서드 정의 | `MethodMatch[]` |
| `java-interfaces` | 인터페이스 정의 | `InterfaceMatch[]` |

### Python 쿼리

| Query Key | 설명 | 결과 타입 |
|-----------|------|-----------|
| `python-imports` | Import 문 | `ImportMatch[]` |
| `python-classes` | 클래스 정의 | `ClassMatch[]` |
| `python-functions` | 함수 정의 | `FunctionMatch[]` |

### Go 쿼리

| Query Key | 설명 | 결과 타입 |
|-----------|------|-----------|
| `go-imports` | Import 문 | `ImportMatch[]` |
| `go-functions` | 함수 정의 | `FunctionMatch[]` |
| `go-structs` | 구조체 정의 | `StructMatch[]` |

### Markdown 쿼리

| Query Key | 설명 | 결과 타입 |
|-----------|------|-----------|
| `md-links` | 마크다운 링크 | `LinkMatch[]` |
| `md-images` | 이미지 링크 | `ImageMatch[]` |
| `md-headings` | 제목 | `HeadingMatch[]` |

---

## 성능 최적화

### 1. 쿼리 캐싱

```typescript
// QueryEngine 내부 캐싱
class QueryEngine {
  private queryCache = new Map<string, QueryResult>();

  async execute<K extends QueryKey>(
    key: K,
    ast: AST,
    ctx: Context
  ): Promise<QueryResult<K>> {
    const cacheKey = `${key}:${ast.hash}`;

    if (this.queryCache.has(cacheKey)) {
      return this.queryCache.get(cacheKey);
    }

    const result = await this.executeQuery(key, ast, ctx);
    this.queryCache.set(cacheKey, result);
    return result;
  }
}
```

### 2. 배치 쿼리

```typescript
// 여러 쿼리를 한 번에 실행
const [imports, classes, functions] = await Promise.all([
  engine.execute('ts-imports', ast, ctx),
  engine.execute('ts-classes', ast, ctx),
  engine.execute('ts-functions', ast, ctx)
]);
```

### 3. Lazy Evaluation

```typescript
// 필요할 때만 쿼리 실행
class LazyQuery<K extends QueryKey> {
  private result?: QueryResult<K>;

  async get(): Promise<QueryResult<K>> {
    if (!this.result) {
      this.result = await engine.execute(this.key, this.ast, this.ctx);
    }
    return this.result;
  }
}
```

---

## 에러 처리

### 1. 쿼리 실패

```typescript
try {
  const result = await engine.execute('ts-imports', ast, ctx);
} catch (error) {
  if (error instanceof QueryExecutionError) {
    console.error('Query execution failed:', error.message);
    console.error('Query key:', error.queryKey);
    console.error('AST node:', error.node);
  }
}
```

### 2. 타입 불일치

```typescript
// 컴파일 타임 타입 체크
const imports = await engine.execute('ts-imports', ast, ctx);
// imports: ImportMatch[]

// ❌ 타입 에러: string은 ImportMatch[]에 할당 불가
const wrong: string = imports;
```

---

## 확장 가이드

### 새 쿼리 추가

1. **QueryResultMap 확장**

```typescript
// src/query/types.ts
interface QueryResultMap {
  // 기존 쿼리
  'ts-imports': ImportMatch[];

  // 새 쿼리 추가
  'ts-decorators': DecoratorMatch[];
}
```

2. **tree-sitter 쿼리 정의**

```typescript
// src/query/queries/typescript.ts
const decoratorQuery = `
  (decorator
    name: (identifier) @decorator.name
    arguments: (arguments)? @decorator.args
  )
`;
```

3. **Processor 구현**

```typescript
// src/query/processors/DecoratorProcessor.ts
export class DecoratorProcessor {
  process(matches: QueryMatch[]): DecoratorMatch[] {
    return matches.map(m => ({
      name: m.captures.find(c => c.name === 'decorator.name')?.text,
      args: m.captures.find(c => c.name === 'decorator.args')?.text
    }));
  }
}
```

---

## 관련 문서

- [Query System Guide](../query-system-guide.md) - 쿼리 시스템 사용 가이드
- [Parser System](../PARSER_SYSTEM.md) - 파서 시스템 아키텍처
- [Type System](../type-system.md) - 타입 시스템 설계
- [API Reference](../../api/api.md) - API 문서

---

**Last Updated**: 2025-10-12
**Query Types**: 40+ language-specific queries
**Type Safety**: 100% compile-time type inference
