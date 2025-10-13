---
id: "fractal/api/module-organization"
type: "guide"
status: "active"
---

# Module Organization

**모듈 구조**: dependency-linker 코드베이스 조직화 패턴

## 개요

dependency-linker는 명확한 책임 분리와 확장 가능성을 위한 모듈화 아키텍처를 따릅니다.

# Parent #Parent

* [API Documentation](./README.md) - API 카테고리

# Siblings.Related #Siblings.Related

* [Single File Analysis API](./single-file-analysis-api.md) - 단일 파일 분석 API
* [API Reference](./api.md) - 통합 API 레퍼런스

---

## 핵심 모듈 구조

### 1. Core Modules (src/core/)

**목적**: 시스템 전반의 공통 타입과 유틸리티

```
src/core/
├── types.ts              # 공통 타입 정의 (AnalysisResult, NodeContext, etc.)
├── constants.ts          # 시스템 상수
└── utils.ts              # 공통 유틸리티 함수
```

**주요 책임**:
- 시스템 전역 타입 정의
- 공통 인터페이스 (ParseResult, AnalysisOptions)
- 유틸리티 함수 (파일 경로, 문자열 처리)

### 2. Parser Modules (src/parsers/)

**목적**: 언어별 AST 파싱 엔진

```
src/parsers/
├── base.ts               # BaseParser 추상 클래스
├── ParserFactory.ts      # Parser 인스턴스 생성
├── ParserManager.ts      # Parser 캐싱 및 관리
├── typescript.ts         # TypeScript/JavaScript 파서
├── java.ts               # Java 파서
├── python.ts             # Python 파서
├── go.ts                 # Go 파서
└── markdown.ts           # Markdown 파서
```

**주요 패턴**:
- **Abstract Factory**: ParserFactory를 통한 언어별 파서 생성
- **Singleton**: 파서 인스턴스 재사용 (ParserManager)
- **Template Method**: BaseParser 추상 메서드

### 3. Analysis Modules (src/analysis/)

**목적**: AST 기반 의존성 분석

```
src/analysis/
├── FileDependencyAnalyzer.ts    # 파일 레벨 의존성
├── SymbolDependencyAnalyzer.ts  # 심볼 레벨 의존성
└── MarkdownDependencyAnalyzer.ts # 마크다운 의존성
```

**주요 책임**:
- Import/require 추출 (FileDependencyAnalyzer)
- 심볼 호출/참조 추적 (SymbolDependencyAnalyzer)
- 마크다운 링크 추출 (MarkdownDependencyAnalyzer)

### 4. Database Modules (src/database/)

**목적**: 그래프 데이터베이스 관리

```
src/database/
├── GraphDatabase.ts             # SQLite 기반 그래프 DB
├── GraphAnalyzer.ts             # 그래프 분석 (순환 의존성, 허브 파일)
├── DependencyGraphBuilder.ts    # 그래프 구축
└── services/
    ├── EdgeTypeManager.ts       # Edge 타입 관리
    ├── InferenceEngine.ts       # 추론 엔진
    └── NodeIdentifier.ts        # RDF 주소 생성
```

**주요 패턴**:
- **Repository**: GraphDatabase (데이터 접근 레이어)
- **Builder**: DependencyGraphBuilder (복잡한 객체 생성)
- **Service**: EdgeTypeManager, InferenceEngine (비즈니스 로직)

### 5. Namespace Modules (src/namespace/)

**목적**: 네임스페이스 기반 파일 조직화

```
src/namespace/
├── types.ts                     # 네임스페이스 타입
├── ConfigManager.ts             # 설정 관리
├── FilePatternMatcher.ts        # Glob 패턴 매칭
├── NamespaceDependencyAnalyzer.ts # 배치 분석
└── NamespaceGraphDB.ts          # 네임스페이스 메타데이터 저장
```

**주요 책임**:
- 네임스페이스 설정 관리 (JSON 파일)
- Glob 패턴 기반 파일 매칭
- 네임스페이스별 배치 분석

### 6. Scenario Modules (src/scenarios/)

**목적**: 재사용 가능한 분석 시나리오

```
src/scenarios/
├── types.ts                     # 시나리오 타입 정의
├── ScenarioRegistry.ts          # 시나리오 등록/관리
├── BaseScenarioAnalyzer.ts      # 추상 분석기
└── built-in/
    ├── BasicStructureScenario.ts    # 파일/디렉토리 노드
    ├── FileDependencyScenario.ts    # Import 추적
    ├── SymbolDependencyScenario.ts  # 심볼 의존성
    └── MarkdownLinkingScenario.ts   # 마크다운 링크
```

**주요 패턴**:
- **Registry**: ScenarioRegistry (시나리오 등록/조회)
- **Template Method**: BaseScenarioAnalyzer (실행 생명주기)
- **Strategy**: 각 시나리오는 독립적인 분석 전략

### 7. Query Modules (src/query/)

**목적**: 타입 안전 쿼리 시스템

```
src/query/
├── QueryEngine.ts               # 쿼리 실행 엔진
├── TreeSitterQueryEngine.ts     # tree-sitter 쿼리
├── QueryBridge.ts               # 파서-쿼리 브릿지
└── types.ts                     # 쿼리 타입
```

### 8. CLI Modules (src/cli/)

**목적**: 명령줄 인터페이스

```
src/cli/
├── analyze-file.ts              # 단일 파일 분석 CLI
└── namespace-analyzer.ts        # 네임스페이스 배치 분석 CLI
```

---

## 모듈 간 의존성 흐름

### 분석 파이프라인 흐름

```
CLI (analyze-file.ts)
  ↓
API (analysis.ts)
  ↓
ParserManager → Parser (typescript.ts, java.ts, etc.)
  ↓
Analyzer (FileDependencyAnalyzer, SymbolDependencyAnalyzer)
  ↓
GraphDatabase → NodeIdentifier, EdgeTypeManager
  ↓
InferenceEngine → GraphAnalyzer
```

### 네임스페이스 파이프라인 흐름

```
CLI (namespace-analyzer.ts)
  ↓
ConfigManager → FilePatternMatcher
  ↓
NamespaceDependencyAnalyzer
  ↓
ScenarioRegistry → BaseScenarioAnalyzer (built-in scenarios)
  ↓
NamespaceGraphDB → GraphDatabase
```

---

## 모듈 설계 원칙

### 1. Single Responsibility Principle (SRP)

각 모듈은 하나의 명확한 책임을 가짐:
- **Parsers**: AST 생성만
- **Analyzers**: 의존성 추출만
- **Database**: 데이터 저장/조회만
- **Scenarios**: 분석 로직 조합만

### 2. Dependency Inversion Principle (DIP)

고수준 모듈은 저수준 모듈에 의존하지 않음:
```typescript
// ✅ Good: 인터페이스 의존
class Analyzer {
  constructor(private db: GraphDatabase) {}
}

// ❌ Bad: 구체 클래스 의존
class Analyzer {
  constructor() {
    this.db = new SQLiteDatabase();
  }
}
```

### 3. Open/Closed Principle (OCP)

확장에는 열려있고 수정에는 닫혀있음:
- 새 언어 추가: BaseParser 상속
- 새 시나리오 추가: BaseScenarioAnalyzer 상속
- 새 분석기 추가: 기존 코드 수정 불필요

### 4. Interface Segregation Principle (ISP)

클라이언트는 사용하지 않는 인터페이스에 의존하지 않음:
```typescript
// ✅ Good: 작은 인터페이스
interface Parser {
  parse(code: string): AST;
}

interface Analyzer {
  analyze(ast: AST): Dependencies;
}

// ❌ Bad: 거대한 인터페이스
interface ParserAnalyzer {
  parse(code: string): AST;
  analyze(ast: AST): Dependencies;
  store(deps: Dependencies): void;
  query(id: string): Result;
}
```

---

## 확장 가이드

### 새 언어 파서 추가

1. `src/parsers/` 에 새 파서 파일 생성
2. BaseParser 상속
3. ParserFactory에 등록
4. 언어별 쿼리 정의 (QueryResultMap)

```typescript
// src/parsers/rust.ts
export class RustParser extends BaseParser {
  protected languageName = 'rust';

  parse(sourceCode: string, filePath: string): ParseResult {
    // Rust AST 파싱 구현
  }
}

// ParserFactory.ts에 등록
case 'rust':
  return new RustParser();
```

### 새 시나리오 추가

1. `src/scenarios/custom/` 에 새 시나리오 생성
2. BaseScenarioAnalyzer 상속
3. ScenarioSpec 정의
4. globalScenarioRegistry에 등록

```typescript
// src/scenarios/custom/SecurityScenario.ts
export class SecurityScenario extends BaseScenarioAnalyzer {
  async analyze(context: AnalysisContext): Promise<ScenarioResult> {
    // 보안 분석 로직
  }
}

// 등록
globalScenarioRegistry.registerScenario({
  id: 'security-scan',
  name: 'Security Scan',
  version: '1.0.0',
  nodeTypes: [/* 노드 타입 정의 */],
  edgeTypes: [/* 엣지 타입 정의 */]
});
```

### 새 분석기 추가

1. `src/analysis/` 에 새 분석기 생성
2. 기존 Analyzer 패턴 따르기
3. API 레이어에서 노출

```typescript
// src/analysis/SecurityAnalyzer.ts
export class SecurityAnalyzer {
  analyze(ast: AST): SecurityIssue[] {
    // 보안 취약점 분석
  }
}

// src/api/security-analysis.ts에서 노출
export async function analyzeSecurity(
  sourceCode: string,
  language: SupportedLanguage
): Promise<SecurityResult> {
  const analyzer = new SecurityAnalyzer();
  // ...
}
```

---

## 모듈 명명 규칙

### 파일 명명

- **Classes**: PascalCase (TypeScriptParser.ts, GraphDatabase.ts)
- **APIs**: kebab-case (analyze-file.ts, robust-analysis.ts)
- **Types**: PascalCase or camelCase (types.ts, constants.ts)

### 디렉토리 명명

- 복수형 사용: `parsers/`, `analyzers/`, `scenarios/`
- 카테고리별 그룹화: `database/services/`, `scenarios/built-in/`

### 클래스 명명

- **Suffix 패턴**:
  - `*Parser`: 파싱 클래스
  - `*Analyzer`: 분석 클래스
  - `*Manager`: 관리 클래스
  - `*Engine`: 실행 엔진
  - `*Builder`: 빌더 패턴

---

## 테스트 구조

```
tests/
├── unit/                    # 단위 테스트
│   ├── parsers/
│   ├── analyzers/
│   └── database/
├── integration/             # 통합 테스트
│   ├── namespace/
│   └── scenarios/
└── *.test.ts               # 기능별 테스트
```

---

## 관련 문서

- [Parser System](../systems/PARSER_SYSTEM.md) - 파서 아키텍처
- [Graph Database](../src/database/README.md) - 데이터베이스 설계
- [Scenario System](../systems/README.md) - 시나리오 아키텍처
- [API Reference](./api.md) - API 문서

---

**Last Updated**: 2025-10-12
**Module Count**: 8 core modules
**Extension Points**: Parser, Analyzer, Scenario, CLI
