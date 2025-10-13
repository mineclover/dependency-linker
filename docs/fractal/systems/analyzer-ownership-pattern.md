---
id: "fractal/systems/analyzer-ownership-pattern"
type: "guide"
status: "active"
---

# Analyzer Ownership Pattern

**Analyzer 소유권 패턴**: 분석기 컴포넌트의 책임 범위와 생명주기 관리 패턴

## 개요

dependency-linker의 Analyzer 컴포넌트들은 명확한 소유권(Ownership) 패턴을 따라 리소스 관리, 의존성 주입, 생명주기를 체계적으로 관리합니다.

# Parent #Parent

* [Systems Documentation](./README.md) - 시스템 아키텍처
* [Pipeline Overview](./pipeline-overview.md) - 파이프라인 개요

# Siblings.Related #Siblings.Related

* [Graph Maintenance Conventions](./graph-maintenance-conventions.md) - 그래프 유지보수 규칙
* [Parser System](./PARSER_SYSTEM.md) - 파서 시스템 아키텍처

---

## 1. Ownership 개념

### 1.1 소유권 정의

**단일 소유자 원칙**: 각 리소스(Parser, Database, Session)는 명확한 소유자를 가짐

```typescript
// ✅ Clear Ownership: FileDependencyAnalyzer가 parser를 소유
class FileDependencyAnalyzer {
  private parser: TypeScriptParser;

  constructor() {
    this.parser = new TypeScriptParser(); // 소유
  }

  dispose() {
    this.parser.clearCache(); // 정리 책임
  }
}

// ❌ Unclear Ownership: 누가 parser를 정리할지 불명확
function analyze(code: string) {
  const parser = new TypeScriptParser();
  // ... parser 사용
  // parser.clearCache()를 누가 호출?
}
```

### 1.2 소유권 레벨

**3-레벨 소유권 구조**

```
Level 1: Application (CLI/API)
  ↓ owns
Level 2: Coordinator (NamespaceDependencyAnalyzer)
  ↓ owns
Level 3: Worker (FileDependencyAnalyzer, SymbolDependencyAnalyzer)
```

---

## 2. Analyzer 소유권 패턴

### 2.1 FileDependencyAnalyzer

**소유**: ParserManager 인스턴스

```typescript
export class FileDependencyAnalyzer {
  // ParserManager를 소유하지 않음 (공유 리소스)
  constructor(private parserManager: ParserManager) {}

  async analyze(filePath: string): Promise<FileDependency[]> {
    // ParserManager 사용만 함, 생명주기 관리 안 함
    const parser = await this.parserManager.getParser('typescript');
    const ast = parser.parse(code);
    return this.extractDependencies(ast);
  }

  // dispose 불필요: 소유한 리소스 없음
}
```

**패턴**: **Shared Resource** (공유 리소스 패턴)
- ParserManager는 전역 싱글톤 (globalParserManager)
- Analyzer는 사용만 하고 생명주기 관리하지 않음

### 2.2 SymbolDependencyAnalyzer

**소유**: 없음 (Stateless)

```typescript
export class SymbolDependencyAnalyzer {
  // 내부 상태 없음, 완전 stateless
  analyze(ast: AST): SymbolDependency[] {
    return this.extractSymbolDependencies(ast);
  }

  // dispose 불필요: 상태 없음
}
```

**패턴**: **Stateless Worker** (무상태 워커 패턴)
- 내부 상태 없음
- 동일 입력 → 동일 출력 (순수 함수)
- 스레드 안전

### 2.3 NamespaceDependencyAnalyzer

**소유**: GraphDatabase, ConfigManager, FilePatternMatcher, ScenarioRegistry

```typescript
export class NamespaceDependencyAnalyzer {
  private db: NamespaceGraphDB;
  private configManager: ConfigManager;
  private filePatternMatcher: FilePatternMatcher;

  constructor(
    configPath: string,
    dbPath: string = ':memory:'
  ) {
    // 리소스 생성 및 소유
    this.db = new NamespaceGraphDB(dbPath);
    this.configManager = new ConfigManager(configPath);
    this.filePatternMatcher = new FilePatternMatcher();
  }

  async initialize(): Promise<void> {
    await this.db.initialize();
  }

  async dispose(): Promise<void> {
    // 소유한 리소스 정리
    await this.db.close();
    // configManager, filePatternMatcher는 stateless라 정리 불필요
  }
}
```

**패턴**: **Resource Owner** (리소스 소유자 패턴)
- 생성한 리소스에 대한 완전한 책임
- dispose() 메서드로 정리 보장

### 2.4 GraphAnalyzer

**소유**: GraphDatabase 참조 (소유 안 함)

```typescript
export class GraphAnalyzer {
  // GraphDatabase를 참조만 함 (소유 안 함)
  constructor(private db: GraphDatabase) {}

  async detectCircularDependencies(): Promise<Cycle[]> {
    // db 사용만 함
    const nodes = await this.db.getAllNodes();
    return this.findCycles(nodes);
  }

  // dispose 불필요: 소유한 리소스 없음
}
```

**패턴**: **Borrowed Reference** (빌린 참조 패턴)
- 외부에서 주입받은 리소스 사용
- 생명주기 관리 책임 없음

---

## 3. 생명주기 관리

### 3.1 초기화 패턴

**Lazy Initialization**: 필요할 때 생성

```typescript
class LazyAnalyzer {
  private _parser?: TypeScriptParser;

  private get parser(): TypeScriptParser {
    if (!this._parser) {
      this._parser = new TypeScriptParser();
    }
    return this._parser;
  }
}
```

**Eager Initialization**: 생성 시 초기화

```typescript
class EagerAnalyzer {
  private parser: TypeScriptParser;

  constructor() {
    this.parser = new TypeScriptParser();
  }
}
```

**Async Initialization**: 비동기 초기화

```typescript
class AsyncAnalyzer {
  private db?: GraphDatabase;

  async initialize(): Promise<void> {
    this.db = new GraphDatabase(':memory:');
    await this.db.initialize();
  }

  // 사용 전 initialize() 호출 필수
}
```

### 3.2 정리 패턴

**Explicit Disposal**: 명시적 dispose 호출

```typescript
const analyzer = new NamespaceDependencyAnalyzer(configPath, dbPath);
try {
  await analyzer.initialize();
  await analyzer.analyzeAll();
} finally {
  await analyzer.dispose(); // 명시적 정리
}
```

**RAII (Resource Acquisition Is Initialization)**: 스코프 기반

```typescript
async function analyzeWithRAII() {
  await using(
    new NamespaceDependencyAnalyzer(configPath, dbPath),
    async (analyzer) => {
      await analyzer.analyzeAll();
      // 자동 dispose
    }
  );
}

// using 헬퍼
async function using<T extends { dispose(): Promise<void> }>(
  resource: T,
  fn: (resource: T) => Promise<void>
): Promise<void> {
  try {
    await fn(resource);
  } finally {
    await resource.dispose();
  }
}
```

### 3.3 에러 처리와 정리

**Try-Finally 보장**

```typescript
async function safeAnalysis() {
  const analyzer = new NamespaceDependencyAnalyzer(configPath, dbPath);

  try {
    await analyzer.initialize();
    await analyzer.analyzeNamespace('frontend');
  } catch (error) {
    logger.error('Analysis failed:', error);
    throw error; // 재throw
  } finally {
    await analyzer.dispose(); // 항상 실행
  }
}
```

---

## 4. 의존성 주입 패턴

### 4.1 Constructor Injection

**명시적 의존성**

```typescript
class Analyzer {
  constructor(
    private db: GraphDatabase,
    private parser: TypeScriptParser,
    private logger: Logger
  ) {
    // 의존성 명확히 드러남
  }
}

// 사용
const analyzer = new Analyzer(db, parser, logger);
```

### 4.2 Factory Injection

**복잡한 객체 생성**

```typescript
class AnalyzerFactory {
  create(type: 'file' | 'symbol'): Analyzer {
    const db = this.createDatabase();
    const parser = this.createParser();

    if (type === 'file') {
      return new FileDependencyAnalyzer(db, parser);
    } else {
      return new SymbolDependencyAnalyzer(db, parser);
    }
  }

  private createDatabase(): GraphDatabase {
    return new GraphDatabase(':memory:');
  }

  private createParser(): TypeScriptParser {
    return new TypeScriptParser();
  }
}
```

### 4.3 Service Locator (Anti-Pattern)

**피해야 할 패턴**

```typescript
// ❌ Bad: 전역 서비스 로케이터
class ServiceLocator {
  private static services = new Map();

  static get<T>(key: string): T {
    return this.services.get(key);
  }
}

class Analyzer {
  analyze() {
    // 숨겨진 의존성
    const db = ServiceLocator.get('database');
    const parser = ServiceLocator.get('parser');
  }
}
```

**Why Bad?**:
- 의존성이 숨겨짐 (테스트 어려움)
- 타입 안전성 없음
- 순환 의존성 위험

---

## 5. 리소스 공유 전략

### 5.1 Singleton 패턴

**전역 공유 리소스**

```typescript
// ParserManager는 싱글톤
export const globalParserManager = new ParserManager();

// 모든 Analyzer가 공유
class FileDependencyAnalyzer {
  analyze(code: string) {
    const parser = globalParserManager.getParser('typescript');
    // ...
  }
}

class SymbolDependencyAnalyzer {
  analyze(ast: AST) {
    // 동일한 globalParserManager 사용
  }
}
```

**적용 기준**:
- ✅ 파서 인스턴스 (비용 높음, 상태 없음)
- ✅ 쿼리 엔진 (재사용 가능)
- ❌ 데이터베이스 연결 (상태 있음)

### 5.2 Pooling 패턴

**리소스 풀 관리**

```typescript
class DatabasePool {
  private pool: GraphDatabase[] = [];
  private maxSize = 10;

  async acquire(): Promise<GraphDatabase> {
    if (this.pool.length > 0) {
      return this.pool.pop()!;
    }
    if (this.pool.length < this.maxSize) {
      return new GraphDatabase(':memory:');
    }
    // 대기
    await this.waitForAvailable();
    return this.acquire();
  }

  release(db: GraphDatabase): void {
    this.pool.push(db);
  }
}
```

### 5.3 Copy-on-Write

**불변 데이터 공유**

```typescript
class Analyzer {
  // 읽기 전용 공유
  constructor(private readonly config: AnalysisConfig) {}

  // 변경 필요 시 복사
  withNewConfig(config: Partial<AnalysisConfig>): Analyzer {
    return new Analyzer({ ...this.config, ...config });
  }
}
```

---

## 6. 동시성 패턴

### 6.1 Thread-Safe Analyzer

**불변 상태**

```typescript
class StatelessAnalyzer {
  // 상태 없음 → 동시 호출 안전
  analyze(code: string): Result {
    // 지역 변수만 사용
    const ast = this.parse(code);
    return this.extract(ast);
  }
}

// 안전한 병렬 실행
await Promise.all(
  files.map(file => analyzer.analyze(file))
);
```

### 6.2 Isolated State

**요청별 격리**

```typescript
class IsolatedAnalyzer {
  async analyze(code: string): Promise<Result> {
    // 요청별 새 인스턴스 생성
    const session = new AnalysisSession();
    try {
      return await session.analyze(code);
    } finally {
      await session.dispose();
    }
  }
}
```

### 6.3 Mutex Pattern

**상태 보호**

```typescript
class StatefulAnalyzer {
  private lock = new Mutex();
  private cache = new Map();

  async analyze(code: string): Promise<Result> {
    return this.lock.runExclusive(async () => {
      // 크리티컬 섹션
      if (this.cache.has(code)) {
        return this.cache.get(code);
      }
      const result = await this.doAnalyze(code);
      this.cache.set(code, result);
      return result;
    });
  }
}
```

---

## 7. 테스트 패턴

### 7.1 Mock Injection

**의존성 모킹**

```typescript
// 테스트용 Mock
class MockDatabase implements GraphDatabase {
  addNode = jest.fn();
  findNode = jest.fn();
}

// 테스트
test('analyzer adds nodes to database', async () => {
  const mockDb = new MockDatabase();
  const analyzer = new FileDependencyAnalyzer(mockDb);

  await analyzer.analyze(code);

  expect(mockDb.addNode).toHaveBeenCalledWith(
    expect.objectContaining({ type: 'file' })
  );
});
```

### 7.2 Test Fixture

**재사용 가능한 설정**

```typescript
class AnalyzerTestFixture {
  db: GraphDatabase;
  analyzer: FileDependencyAnalyzer;

  async setup() {
    this.db = new GraphDatabase(':memory:');
    await this.db.initialize();
    this.analyzer = new FileDependencyAnalyzer(this.db);
  }

  async teardown() {
    await this.db.close();
  }
}

// 테스트
describe('FileDependencyAnalyzer', () => {
  const fixture = new AnalyzerTestFixture();

  beforeEach(() => fixture.setup());
  afterEach(() => fixture.teardown());

  test('analysis', async () => {
    const result = await fixture.analyzer.analyze(code);
    expect(result).toBeDefined();
  });
});
```

---

## 8. 안티패턴

### 8.1 피해야 할 패턴

**❌ God Analyzer**: 모든 책임을 가진 거대 Analyzer

```typescript
// ❌ Bad: 너무 많은 책임
class GodAnalyzer {
  analyzeFile() {}
  analyzeSymbols() {}
  analyzeMarkdown() {}
  buildGraph() {}
  runInference() {}
  generateReport() {}
}
```

**✅ 해결**: Single Responsibility Principle

```typescript
// ✅ Good: 책임 분리
class FileDependencyAnalyzer {
  analyzeFile() {}
}

class SymbolDependencyAnalyzer {
  analyzeSymbols() {}
}

class MarkdownDependencyAnalyzer {
  analyzeMarkdown() {}
}
```

**❌ Leaky Abstraction**: 내부 구현 노출

```typescript
// ❌ Bad: 내부 parser 노출
class Analyzer {
  getParser(): TypeScriptParser {
    return this.parser; // 외부에서 직접 조작 가능
  }
}
```

**✅ 해결**: 캡슐화

```typescript
// ✅ Good: 고수준 API만 노출
class Analyzer {
  analyze(code: string): Result {
    // parser는 내부에서만 사용
    const ast = this.parser.parse(code);
    return this.extract(ast);
  }
}
```

**❌ Circular Ownership**: 순환 소유권

```typescript
// ❌ Bad: A가 B를 소유, B가 A를 소유
class AnalyzerA {
  constructor(private b: AnalyzerB) {}
}

class AnalyzerB {
  constructor(private a: AnalyzerA) {}
}
```

**✅ 해결**: 계층적 소유권

```typescript
// ✅ Good: Coordinator가 둘 다 소유
class Coordinator {
  private a: AnalyzerA;
  private b: AnalyzerB;

  constructor() {
    this.a = new AnalyzerA();
    this.b = new AnalyzerB();
  }
}
```

---

## 9. Best Practices

### 체크리스트

**설계 단계**:
- [ ] 각 Analyzer의 소유 리소스 명확히 정의
- [ ] 생명주기 관리 책임 문서화
- [ ] 공유 리소스 식별 및 전략 수립

**구현 단계**:
- [ ] Constructor injection 사용
- [ ] dispose() 메서드 구현 (리소스 소유 시)
- [ ] try-finally로 정리 보장

**테스트 단계**:
- [ ] Mock으로 의존성 대체 가능한지 검증
- [ ] 리소스 누수 테스트
- [ ] 동시성 안전성 검증

---

## 관련 문서

- [Parser System](./PARSER_SYSTEM.md) - 파서 소유권 패턴
- [Graph Maintenance](./graph-maintenance-conventions.md) - DB 리소스 관리
- [Module Organization](../api/module-organization.md) - 모듈 아키텍처

---

**Last Updated**: 2025-10-12
**Pattern Level**: Production
**Review Cycle**: Quarterly
