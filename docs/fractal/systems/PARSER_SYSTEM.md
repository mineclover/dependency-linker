---
id: "fractal/systems/parser-system"
type: "guide"
status: "active"
---

# Parser System

**파서 시스템**: Tree-sitter 기반 다중 언어 AST 파싱 아키텍처

## 개요

Parser System은 dependency-linker의 핵심 구성 요소로, 8개 언어의 소스 코드를 AST(Abstract Syntax Tree)로 변환하는 통합 파싱 인프라입니다. Tree-sitter를 기반으로 일관된 인터페이스와 효율적인 리소스 관리를 제공합니다.

# Parent #Parent

* [Core Systems](./README.md) - 핵심 시스템 카테고리
* [Pipeline Overview](./pipeline-overview.md) - 파이프라인 통합

# Siblings.Related #Siblings.Related

* [Extraction Stage](./architecture/extraction.md) - 1단계: 정보 추출
* [Type System](./type-system.md) - 타입 시스템

---

## 아키텍처

### 시스템 구성

```
Parser System
├── BaseParser (추상 베이스 클래스)
│   ├── 공통 인터페이스 정의
│   ├── 파일 확장자 매핑
│   └── 파서 캐시 관리
│
├── Language Parsers (언어별 구현)
│   ├── TypeScriptParser (.ts, .tsx, .js, .jsx)
│   ├── JavaParser (.java)
│   ├── PythonParser (.py, .pyi)
│   ├── GoParser (.go)
│   └── MarkdownParser (.md, .markdown, .mdx)
│
├── ParserFactory (파서 생성)
│   ├── 싱글톤 인스턴스
│   ├── 언어별 파서 생성
│   └── 파일 확장자 자동 감지
│
└── ParserManager (파서 관리)
    ├── 파서 인스턴스 재사용
    ├── 배치 파일 처리
    └── 파싱 통계 수집
```

**위치**: `src/parsers/`

---

## 핵심 컴포넌트

### 1. BaseParser (추상 베이스 클래스)

모든 언어 파서의 공통 인터페이스를 정의합니다.

```typescript
abstract class BaseParser {
  // 언어 정보
  protected abstract language: SupportedLanguage;
  protected abstract fileExtensions: string[];

  // 필수 구현 메서드
  abstract getParser(): Parser;
  abstract parse(sourceCode: string, options?: ParserOptions): Promise<ParseResult>;
  abstract parseFile(filePath: string, options?: ParserOptions): Promise<ParseResult>;
  abstract clearCache(): void;

  // 공통 유틸리티
  supportsFile(filePath: string): boolean;
  getLanguage(): SupportedLanguage;
  getSupportedExtensions(): string[];
}
```

**핵심 타입**:

```typescript
interface ParseResult {
  tree: Parser.Tree;              // tree-sitter Tree 객체
  context: QueryExecutionContext; // 쿼리 실행 컨텍스트
  metadata: {
    language: SupportedLanguage;
    filePath?: string;
    parseTime: number;
    nodeCount: number;
  };
}

interface ParserOptions {
  filePath?: string;
  parseOptions?: Record<string, any>;
}
```

### 2. ParserFactory (파서 생성 팩토리)

파서 인스턴스를 생성하고 파일 확장자 기반 자동 감지를 제공합니다.

```typescript
class ParserFactory {
  // 싱글톤 패턴
  static getInstance(): ParserFactory;

  // 파서 생성
  createParser(language: SupportedLanguage): BaseParser;
  createParserForFile(filePath: string): BaseParser | null;

  // 지원 정보
  getSupportedLanguages(): SupportedLanguage[];
  getSupportedExtensions(): string[];
  isFileSupported(filePath: string): boolean;
}
```

**파일 확장자 매핑**:

| Language | Extensions | Parser Class |
|----------|-----------|--------------|
| TypeScript | .ts, .tsx | TypeScriptParser |
| JavaScript | .js, .jsx | TypeScriptParser |
| Java | .java | JavaParser |
| Python | .py, .pyi | PythonParser |
| Go | .go | GoParser |
| Markdown | .md, .markdown, .mdx | MarkdownParser |

**사용 예제**:

```typescript
// 싱글톤 인스턴스 가져오기
const factory = ParserFactory.getInstance();

// 언어로 파서 생성
const tsParser = factory.createParser('typescript');

// 파일 확장자로 자동 감지
const parser = factory.createParserForFile('src/app.ts');
if (parser) {
  const result = await parser.parseFile('src/app.ts');
}

// 지원 여부 확인
if (factory.isFileSupported('test.py')) {
  // Python 파일 처리
}
```

### 3. ParserManager (파서 인스턴스 관리)

파서 인스턴스를 재사용하여 여러 파일을 효율적으로 처리합니다.

```typescript
class ParserManager {
  // 단일 파일 분석
  async analyzeFile(
    content: string,
    language: SupportedLanguage,
    options?: ParserOptions
  ): Promise<ParseResult>;

  // 배치 파일 분석
  async analyzeFiles(
    files: Array<{
      content: string;
      language: SupportedLanguage;
      filePath?: string;
      options?: ParserOptions;
    }>
  ): Promise<Array<{
    file: string;
    language: SupportedLanguage;
    result: ParseResult;
    parseTime: number;
  }>>;

  // 파서 관리
  cleanup(idleTimeThreshold?: number): void;
  dispose(): void;
  clearCache(): void;
  resetParser(language: SupportedLanguage): void;

  // 통계
  getStats(): Map<SupportedLanguage, ParserStats>;
}
```

**핵심 기능**:

1. **파서 재사용**: 언어별 파서 인스턴스를 캐싱하여 재사용
2. **지연 초기화**: 필요한 시점에 파서 생성 (Lazy Loading)
3. **통계 수집**: 파싱 시간, 파일 수, 마지막 사용 시간 추적
4. **배치 처리**: 여러 파일을 효율적으로 순차 처리

**사용 예제**:

```typescript
const manager = new ParserManager();

// 단일 파일 분석
const result = await manager.analyzeFile(
  sourceCode,
  'typescript',
  { filePath: 'src/app.ts' }
);

// 배치 파일 분석
const results = await manager.analyzeFiles([
  { content: code1, language: 'typescript', filePath: 'src/a.ts' },
  { content: code2, language: 'java', filePath: 'src/B.java' },
  { content: code3, language: 'python', filePath: 'src/c.py' }
]);

// 통계 확인
const stats = manager.getStats();
for (const [lang, stat] of stats) {
  console.log(`${lang}: ${stat.filesProcessed} files, ${stat.avgParseTime}ms avg`);
}

// 정리
manager.dispose();
```

---

## 언어별 파서 구현

### TypeScriptParser

TypeScript, TSX, JavaScript, JSX를 처리합니다.

**특징**:
- 듀얼 파서 캐시 시스템 (`tsParser`, `tsxParser`)
- React JSX 지원
- 자동 언어 감지 (.ts → TypeScript, .tsx → TSX)

```typescript
class TypeScriptParser extends BaseParser {
  protected language: SupportedLanguage = 'typescript';
  protected fileExtensions = ['ts', 'tsx', 'js', 'jsx'];

  async parse(sourceCode: string, options?: ParserOptions): Promise<ParseResult> {
    const parser = this.getParser();
    const tree = parser.parse(sourceCode);
    return {
      tree,
      context: { ast: tree, language: this.language, sourceCode },
      metadata: { language: this.language, parseTime, nodeCount }
    };
  }
}
```

### JavaParser

Java 소스 코드를 처리합니다.

**특징**:
- 단일 파서 인스턴스 캐싱
- 클래스, 메서드, 필드 파싱

```typescript
class JavaParser extends BaseParser {
  protected language: SupportedLanguage = 'java';
  protected fileExtensions = ['java'];
}
```

### PythonParser

Python 소스 코드를 처리합니다.

**특징**:
- `.py`, `.pyi` (stub files) 지원
- 함수, 클래스, import 파싱

```typescript
class PythonParser extends BaseParser {
  protected language: SupportedLanguage = 'python';
  protected fileExtensions = ['py', 'pyi'];
}
```

### GoParser

Go 소스 코드를 처리합니다.

**특징**:
- 패키지, 함수, 구조체 파싱
- Go 모듈 시스템 지원

```typescript
class GoParser extends BaseParser {
  protected language: SupportedLanguage = 'go';
  protected fileExtensions = ['go'];
}
```

### MarkdownParser

마크다운 문서를 처리합니다.

**특징**:
- 링크, 이미지, 헤딩 추출
- 위키링크, 심볼 참조 지원
- `.md`, `.markdown`, `.mdx` 지원

```typescript
class MarkdownParser extends BaseParser {
  protected language: SupportedLanguage = 'markdown';
  protected fileExtensions = ['md', 'markdown', 'mdx'];
}
```

---

## 파싱 워크플로우

### 1. 단일 파일 파싱

```typescript
// Step 1: ParserFactory로 파서 생성
const factory = ParserFactory.getInstance();
const parser = factory.createParserForFile('src/app.ts');

// Step 2: 파일 파싱
if (parser) {
  const result = await parser.parseFile('src/app.ts');

  // Step 3: 결과 활용
  console.log(`Language: ${result.metadata.language}`);
  console.log(`Parse time: ${result.metadata.parseTime}ms`);
  console.log(`Node count: ${result.metadata.nodeCount}`);

  // Tree-sitter Tree 객체 사용
  const rootNode = result.tree.rootNode;
  console.log(`Root node type: ${rootNode.type}`);
}
```

### 2. 배치 파일 파싱 (ParserManager 사용)

```typescript
// Step 1: ParserManager 인스턴스 생성
const manager = new ParserManager();

// Step 2: 파일 목록 준비
const files = [
  { content: tsCode, language: 'typescript', filePath: 'a.ts' },
  { content: javaCode, language: 'java', filePath: 'B.java' },
  { content: pyCode, language: 'python', filePath: 'c.py' }
];

// Step 3: 배치 파싱
const results = await manager.analyzeFiles(files);

// Step 4: 결과 처리
for (const result of results) {
  console.log(`${result.file} (${result.language}): ${result.parseTime}ms`);
  // result.result.tree 사용
}

// Step 5: 정리
manager.dispose();
```

### 3. 파서 캐시 관리

```typescript
const manager = new ParserManager();

// 여러 파일 처리 (파서 재사용)
await manager.analyzeFile(code1, 'typescript');
await manager.analyzeFile(code2, 'typescript'); // 같은 파서 재사용
await manager.analyzeFile(code3, 'java');       // 새 파서 생성

// 통계 확인
const stats = manager.getStats();
console.log(`TypeScript: ${stats.get('typescript').filesProcessed} files processed`);

// 특정 언어 파서 리셋
manager.resetParser('typescript');

// 모든 파서 캐시 클리어
manager.clearCache();

// 오래된 파서 정리 (5분 이상 미사용)
manager.cleanup(300000);
```

---

## 성능 최적화

### 1. 파서 인스턴스 재사용

**문제**: 매번 새 파서 생성 시 초기화 오버헤드

**해결**: ParserManager의 파서 캐싱

```typescript
// ❌ Bad: 매번 새 파서 생성
for (const file of files) {
  const parser = new TypeScriptParser();
  await parser.parse(file.content);
}

// ✅ Good: ParserManager로 파서 재사용
const manager = new ParserManager();
for (const file of files) {
  await manager.analyzeFile(file.content, 'typescript');
}
```

### 2. 지연 초기화 (Lazy Loading)

파서는 첫 사용 시점에 생성됩니다.

```typescript
// ParserManager 내부
private getParser(language: SupportedLanguage): BaseParser {
  if (!this.parsers.has(language)) {
    const parser = this.createParserInstance(language);
    this.parsers.set(language, parser);
    console.log(`🔧 Created new ${language} parser instance`);
  }
  return this.parsers.get(language)!;
}
```

### 3. 언어별 파서 캐싱

TypeScriptParser는 듀얼 캐시 시스템을 사용합니다.

```typescript
class TypeScriptParser extends BaseParser {
  private static tsParser: Parser | null = null;
  private static tsxParser: Parser | null = null;

  getParser(): Parser {
    if (this.language === 'tsx') {
      if (!TypeScriptParser.tsxParser) {
        TypeScriptParser.tsxParser = new Parser();
        TypeScriptParser.tsxParser.setLanguage(TSX);
      }
      return TypeScriptParser.tsxParser;
    }

    if (!TypeScriptParser.tsParser) {
      TypeScriptParser.tsParser = new Parser();
      TypeScriptParser.tsParser.setLanguage(TypeScript);
    }
    return TypeScriptParser.tsParser;
  }
}
```

### 4. 통계 기반 최적화

```typescript
const stats = manager.getStats();

for (const [language, stat] of stats) {
  console.log(`${language}:
    Files: ${stat.filesProcessed}
    Avg time: ${stat.avgParseTime}ms
    Total time: ${stat.totalParseTime}ms
    Last used: ${stat.lastUsed}
  `);
}

// 사용 빈도 낮은 파서 정리
manager.cleanup(300000); // 5분 이상 미사용 시 제거
```

---

## 테스트 격리

### clearCache() 메서드

각 테스트 후 파서 상태를 초기화합니다.

```typescript
// 테스트 설정
import { globalParserManager } from '../src/parsers/ParserManager';

afterEach(() => {
  globalParserManager.clearCache();
});

it('should parse TypeScript code', async () => {
  const result = await manager.analyzeFile(code, 'typescript');
  expect(result.tree).toBeDefined();
});
```

### 언어별 캐시 클리어

```typescript
// BaseParser 구현
abstract class BaseParser {
  abstract clearCache(): void;
}

// TypeScriptParser 구현
class TypeScriptParser extends BaseParser {
  clearCache(): void {
    TypeScriptParser.tsParser = null;
    TypeScriptParser.tsxParser = null;
  }
}

// JavaParser 구현
class JavaParser extends BaseParser {
  clearCache(): void {
    JavaParser.parser = null;
  }
}
```

---

## API 레퍼런스

### ParserFactory

| 메서드 | 설명 | 반환 타입 |
|--------|------|-----------|
| `getInstance()` | 싱글톤 인스턴스 가져오기 | `ParserFactory` |
| `createParser(language)` | 언어별 파서 생성 | `BaseParser` |
| `createParserForFile(filePath)` | 파일 확장자로 파서 자동 선택 | `BaseParser \| null` |
| `getSupportedLanguages()` | 지원 언어 목록 | `SupportedLanguage[]` |
| `getSupportedExtensions()` | 지원 파일 확장자 목록 | `string[]` |
| `isFileSupported(filePath)` | 파일 지원 여부 확인 | `boolean` |

### ParserManager

| 메서드 | 설명 | 반환 타입 |
|--------|------|-----------|
| `analyzeFile(content, language, options?)` | 단일 파일 분석 | `Promise<ParseResult>` |
| `analyzeFiles(files)` | 배치 파일 분석 | `Promise<Array<AnalysisResult>>` |
| `getStats()` | 파싱 통계 조회 | `Map<SupportedLanguage, ParserStats>` |
| `clearCache()` | 모든 파서 캐시 클리어 | `void` |
| `resetParser(language)` | 특정 언어 파서 리셋 | `void` |
| `cleanup(idleTimeThreshold?)` | 오래된 파서 정리 | `void` |
| `dispose()` | 모든 리소스 정리 | `void` |

### BaseParser

| 메서드 | 설명 | 반환 타입 |
|--------|------|-----------|
| `parse(sourceCode, options?)` | 소스 코드 파싱 | `Promise<ParseResult>` |
| `parseFile(filePath, options?)` | 파일 파싱 | `Promise<ParseResult>` |
| `getParser()` | tree-sitter Parser 인스턴스 | `Parser` |
| `getLanguage()` | 언어 정보 조회 | `SupportedLanguage` |
| `getSupportedExtensions()` | 지원 확장자 목록 | `string[]` |
| `supportsFile(filePath)` | 파일 지원 여부 | `boolean` |
| `clearCache()` | 파서 캐시 클리어 | `void` |

---

## 관련 파일

### 소스 코드

| 파일 | 설명 |
|------|------|
| `src/parsers/base.ts` | BaseParser 추상 클래스 및 인터페이스 |
| `src/parsers/ParserFactory.ts` | 파서 팩토리 및 전역 함수 |
| `src/parsers/ParserManager.ts` | 파서 관리자 |
| `src/parsers/typescript.ts` | TypeScript/JavaScript 파서 |
| `src/parsers/java.ts` | Java 파서 |
| `src/parsers/python.ts` | Python 파서 |
| `src/parsers/go.ts` | Go 파서 |
| `src/parsers/markdown.ts` | Markdown 파서 |

### 문서

| 문서 | 설명 |
|------|------|
| [Type System](./type-system.md) | 노드 및 엣지 타입 정의 |
| [Pipeline Overview](./pipeline-overview.md) | 파이프라인 통합 |
| [Extraction Stage](./architecture/extraction.md) | 정보 추출 단계 |

---

## Best Practices

### 1. ParserManager 사용

**✅ Good**: 여러 파일 처리 시 ParserManager 사용

```typescript
const manager = new ParserManager();
for (const file of files) {
  await manager.analyzeFile(file.content, file.language);
}
manager.dispose();
```

**❌ Bad**: 매번 새 파서 생성

```typescript
for (const file of files) {
  const parser = new TypeScriptParser();
  await parser.parse(file.content);
}
```

### 2. 리소스 정리

항상 `dispose()` 호출하여 리소스 정리:

```typescript
const manager = new ParserManager();
try {
  const results = await manager.analyzeFiles(files);
  // 결과 처리
} finally {
  manager.dispose();
}
```

### 3. 파일 확장자 자동 감지

```typescript
// ✅ Good: 자동 감지
const parser = factory.createParserForFile('src/app.ts');
if (parser) {
  await parser.parseFile('src/app.ts');
}

// ❌ Bad: 하드코딩
const parser = new TypeScriptParser();
await parser.parse(code);
```

### 4. 에러 처리

```typescript
try {
  const parser = factory.createParserForFile(filePath);
  if (!parser) {
    console.warn(`No parser available for: ${filePath}`);
    return;
  }
  const result = await parser.parseFile(filePath);
} catch (error) {
  console.error(`Failed to parse ${filePath}:`, error);
}
```

---

## Troubleshooting

### 문제 1: 파서가 생성되지 않음

**원인**: 지원되지 않는 파일 확장자

**해결**:
```typescript
if (!factory.isFileSupported(filePath)) {
  console.warn(`File not supported: ${filePath}`);
  console.log('Supported extensions:', factory.getSupportedExtensions());
  return;
}
```

### 문제 2: 파싱 성능 저하

**원인**: 파서 재사용 없이 매번 새로 생성

**해결**: ParserManager 사용

```typescript
// ❌ Bad
for (const file of files) {
  const parser = factory.createParser('typescript');
  await parser.parse(file.content);
}

// ✅ Good
const manager = new ParserManager();
for (const file of files) {
  await manager.analyzeFile(file.content, 'typescript');
}
```

### 문제 3: 테스트 간 파서 상태 오염

**원인**: 파서 캐시가 테스트 간 공유됨

**해결**: 테스트 후 캐시 클리어

```typescript
afterEach(() => {
  globalParserManager.clearCache();
});
```

---

**마지막 업데이트**: 2025-10-12
**작성자**: System Documentation Team
**버전**: 3.0.0
