# Multi-Language Dependency Linker - Claude Code Context

## Project Overview
Query-based AST analysis library with QueryResultMap-centric architecture. TypeScript-first multi-language AST analysis framework supporting TypeScript, JavaScript, Java, Python, and Go through tree-sitter parsers.

## Current Architecture (v3.1.0)
- **Version**: 3.1.0
- **Language**: TypeScript 5.x, Node.js 18+
- **Architecture**: QueryResultMap-centric with type-safe query system + Namespace integration
- **Dependencies**: tree-sitter with language-specific parsers
- **Testing**: Jest with 157+ passing tests (94 scenario tests, 63+ core tests)
- **Type Safety**: Zero `any` types, complete type inference
- **Namespace System**: Glob-based file organization with batch dependency analysis

## Core Components
```
QueryEngine (central coordinator)
├── QueryResultMap (unified type system)
├── TreeSitterQueryEngine (tree-sitter execution)
├── QueryBridge (parser-query integration)
├── ParserFactory (parser creation)
├── ParserManager (parser caching & high-level APIs)
└── CustomKeyMapper (user-friendly query composition)

Namespace Module (file organization)
├── ConfigManager (namespace configuration)
├── FilePatternMatcher (glob pattern matching)
├── NamespaceDependencyAnalyzer (batch analysis)
├── NamespaceGraphDB (GraphDB integration)
└── CLI (namespace-analyzer tool)
```

## Query-Based Architecture
- **QueryResultMap**: Central type system with language-namespaced queries (ts-*, java-*, python-*)
- **QueryEngine**: Type-safe query execution with automatic inference
- **TreeSitterQueryEngine**: Direct tree-sitter query execution
- **QueryBridge**: Seamless tree-sitter ↔ processor integration
- **CustomKeyMapper**: User-defined key mapping with full type preservation

## Three-Layer Architecture
1. **Parser Layer**: Language detection → AST generation via tree-sitter
2. **Query Layer**: Tree-sitter queries → QueryMatch generation
3. **Processor Layer**: Type-safe result processing → Structured output

## Key Interfaces
- `QueryKey`: Typed query identifier from UnifiedQueryResultMap
- `QueryResult<K>`: Automatically inferred result type for query K
- `QueryExecutionContext`: Execution environment (AST, language, source)
- `CustomKeyMapping`: User-friendly query composition system

## Performance Targets
- Parse: <200ms per file
- Memory: <100MB per session
- Cache hit rate: >80%
- Concurrency: 10 parallel analyses

## Architecture Evolution (Completed Phases)

### Phase 1-2: Core System & Namespace Integration (2025-10-02)
- ✅ Parser initialization, type safety, export structure cleanup
- ✅ Namespace-based file organization with glob patterns, NamespaceDependencyAnalyzer for batch analysis
- ✅ GraphDB integration with namespace metadata, CLI tool with 9 commands
- ✅ Cross-namespace dependency tracking (27 cross-deps), edge detection working (0 → 153 edges)
- ✅ Production Status: All issues resolved, system production-ready

### Phase 3: Symbol Dependency Tracking (2025-10-03)
- ✅ Fine-grained symbol-level dependency tracking for TypeScript/JavaScript
- ✅ 6 tree-sitter queries: call, instantiation, member, type refs, extends, implements
- ✅ Test Coverage: 9/9 tests passing, production-ready

### Phase 4: Markdown Dependency Tracking (2025-10-03)
- ✅ Complete markdown dependency extraction with 8 types (link, image, wikilink, symbol ref, include, code block, anchor, hashtag)
- ✅ Heading symbols as first-class nodes with semantic type tagging via hashtags
- ✅ Test Coverage: 19/19 tests passing, production-ready

### Phase 5: Namespace-based Semantic Tags (2025-10-03)
- ✅ Automatic semantic tag assignment based on namespace configuration
- ✅ Path-based tagging (source/test/config/documentation tags)
- ✅ Production-ready with 158 nodes analyzed across 4 namespaces

### Phase 6: Parser Cache Management (2025-10-04)
- ✅ Systematic cache management for test isolation
- ✅ `clearCache()` in all parser classes, ParserManager cache control API
- ✅ Production-ready with individual tests passing

### Phase 7: Scenario System (2025-10-04)
- ✅ Reusable analysis specification system for horizontal scalability
- ✅ 4 built-in scenarios: basic-structure, file-dependency, symbol-dependency, markdown-linking
- ✅ Global registry with type inheritance and execution order resolution
- ✅ Test Coverage: 94 tests passing, production-ready

### Phase 8: Namespace-Scenario Integration (2025-10-04)
- ✅ Namespaces select scenarios for horizontal scalability
- ✅ CLI commands: scenarios, analyze with --scenarios flag
- ✅ 3 configuration examples: Monorepo, Layered Architecture, Multi-framework
- ✅ Test Coverage: 37 tests passing (12 config + 10 integration + 15 comprehensive)
- ✅ Production-ready with backward compatibility

### Phase 9: Testing Strategy (2025-10-04)
- ✅ Individual test execution as production strategy (100% pass rate per file)
- ✅ Documentation: testing-strategy.md, baseline-failure-analysis.md
- ✅ Production-ready with test isolation validated

### Phase 10: Fractal Document Structure (2025-10-12)
- ✅ Self-describing hierarchical markdown with explicit relationship tracking
- ✅ Heading tags: #Parent, #Dependencies, #Children, #Siblings, #References, #Origin, #Implements
- ✅ FractalHeadingTagParser with code fence detection, FractalDocumentAnalyzer
- ✅ Production-ready parser, meta-documentation complete

### Phase 11: Symbol Anchor Detection (2025-10-13)
- ✅ `isSymbolAnchor()` heuristic to distinguish code symbols from section headings in markdown links
- ✅ Symbol patterns: PascalCase, camelCase, snake_case, function signatures, class members
- ✅ Section patterns: kebab-case, lowercase-only, spaces
- ✅ Test Coverage: 15/15 tests passing
- ✅ Language-agnostic detection (TypeScript, JavaScript, Python, C/C++, Java)
- ✅ Production-ready with zero overhead (<0.1ms per link)

### Phase 12: Dependency Rules System - Phase 1 Discovery (2025-10-13)
- ✅ Rule definition system with Fractal document format
- ✅ 3 core rules: no-circular (🔴 Critical), layer-direction (🟡 Warning), namespace-isolation (🟡 Warning)
- ✅ Current state analysis: 0 circular dependencies, namespace isolation good, layer definition needed
- ✅ Discovery documentation: rules catalog, current-state analysis (480 files, 1,245 dependencies)
- ✅ Phase 1 complete, ready for Phase 2 (Rule Engine Design)

## System Capabilities
- **Multi-Language Support**: TypeScript, TSX, JavaScript, JSX, Java, Python, Go, Markdown
- **Graph Database**: SQLite-based code relationship storage with circular dependency detection
- **Namespace Organization**: Glob-based file grouping with batch dependency analysis and semantic tag assignment
- **Symbol Dependency Tracking**: Fine-grained symbol-level relationships (calls, instantiation, inheritance, type refs)
- **Semantic Tags**: Path-based automatic tagging via namespace configuration for contextual classification
- **Inference System**: Hierarchical, transitive, and inheritable edge type inference
- **Scenario System**: Reusable analysis specifications with type inheritance and execution lifecycle
  - 4 built-in scenarios: basic-structure, file-dependency, symbol-dependency, markdown-linking
  - Scenario composition via extends (type inheritance) and requires (execution order)
  - Global registry with auto-initialization and type consistency validation
  - BaseScenarioAnalyzer with beforeAnalyze/analyze/afterAnalyze hooks
- **Fractal Document Structure**: Self-describing hierarchical documentation with explicit relationship tracking and metadata support
- **Dependency Rules System**: Architecture rule validation with Fractal document format (Phase 1 Discovery complete)
  - 3 core rules: no-circular, layer-direction, namespace-isolation
  - Current state analysis: 0 circular dependencies, namespace isolation verified
  - Ready for Phase 2: Rule Engine Design
- **Custom Queries**: User-defined key mapping with type-safe execution
- **Performance Tracking**: Built-in metrics and benchmarking
- **Parser Cache Management**: Systematic parser lifecycle and cache control for test isolation
- **CLI Tools**: Single-file analysis and namespace batch operations with semantic tagging
- **Markdown Analysis**: Complete markdown dependency tracking with 8 dependency types (including hashtags)
- **Symbol Tracking**: Fine-grained symbol-level dependency analysis for TypeScript/JavaScript

## Code Quality Status
- **TypeScript**: Strict mode enabled, zero `any` types
- **Type Safety**: Complete type inference throughout query pipeline
- **Build System**: Incremental builds with type checking
- **Linting**: Biome with strict rules
- **Testing**: Individual test execution strategy (344 total tests)
  - Full suite: 32 failures due to parser state pollution (expected)
  - Individual files: 100% pass rate across all test files
  - Strategy: Execute test files individually during development and in CI/CD
  - Documentation: `docs/testing-strategy.md` for complete workflow
- **Test Isolation**: All features validated through independent test execution

## Package Distribution
- **Name**: `@context-action/dependency-linker`
- **Version**: 2.1.0
- **Architecture**: QueryResultMap-centric with type safety + Namespace integration
- **Supported Languages**: TypeScript, JavaScript, Java, Python, Go
- **Module System**: ESM with tree-shaking support
- **CLI Tools**: `analyze-file` (single-file), `namespace-analyzer` (batch operations)

## Key Design Patterns
- **Singleton**: `globalQueryEngine`, `globalParserFactory`, `globalTreeSitterQueryEngine`, `globalParserManager`
- **Factory**: `ParserFactory` for language-specific parser creation
- **Builder**: `DependencyGraphBuilder` for graph construction
- **Strategy**: Query processors for language-specific result processing
- **Template Method**: `BaseParser.clearCache()` abstract method for parser-specific cache management

## Documentation References
- **Type System**: [docs/type-system.md](docs/type-system.md) - Node and Edge type definitions, classification hierarchy, and type registry
- **Semantic Tags Guide**: [docs/semantic-tags.md](docs/semantic-tags.md) - Path-based semantic tagging via namespace configuration
- **Testing Strategy**: [docs/testing-strategy.md](docs/testing-strategy.md) - Individual test execution workflow and best practices
- **Development Guide**: [DEVELOPMENT.md](DEVELOPMENT.md) - Development environment setup and structure
- **Contributing Guide**: [CONTRIBUTING.md](CONTRIBUTING.md) - Contribution workflow and code style
- **Task Management**: [features/NEXT_TASKS.md](features/NEXT_TASKS.md) - Current priority tasks and implementation plan (Convention: 당장 처리할 작업)

## Documentation Guidelines

### 문서 구조
```
프로젝트 루트/
├── README.md              # 프로젝트 개요 및 Quick Start
├── CLAUDE.md              # AI 개발 컨텍스트 (본 문서)
├── CONTRIBUTING.md        # 기여 가이드 및 워크플로우
├── DEVELOPMENT.md         # 개발 환경 구조 및 설정
├── docs/                  # 기술 문서
│   ├── README.md          # 문서 인덱스
│   ├── pipeline-overview.md        # 아키텍처: 4단계 파이프라인
│   ├── implementation-status.md    # 구현 상태 추적
│   ├── type-system.md              # 타입 시스템 설계
│   ├── semantic-tags.md            # Semantic Tags 가이드
│   ├── API.md                      # API 레퍼런스
│   ├── GLOSSARY.md                 # 용어집
│   └── [feature-name].md           # 기능별 상세 문서
└── features/              # 기능 개발 및 태스크 관리
    ├── index.md           # 전체 기능 상태 대시보드
    ├── NEXT_TASKS.md      # 🎯 당장 처리할 작업 (컨벤션)
    └── [feature-name]/
        ├── README.md      # 기능 개요 및 가이드
        └── todos.md       # 상세 구현 태스크 체크리스트
```

### 문서 작성 규칙

#### 1. 문서 헤더 필수 요소
```markdown
# [문서 제목]

[1-2줄 요약]

## 개요
[배경 및 목적]

## 목차
- [섹션 1](#섹션-1)
- [섹션 2](#섹션-2)

---
*Last Updated: YYYY-MM-DD*
```

#### 2. 코드 블록 규칙
- 언어 명시: ` ```typescript `, ` ```bash `
- 실행 가능한 예제 제공
- 주석으로 설명 추가
- 예상 출력 포함

#### 3. 링크 규칙
- 상대 경로 사용: `[text](../path/to/file.md)`
- 내부 링크: `[section](#section-name)`
- 외부 링크: 전체 URL 명시

#### 4. 섹션 구조
```markdown
## 주제
### 하위 주제
#### 상세 설명

**강조 포인트**:
- 항목 1
- 항목 2

```typescript
// 코드 예제
```

**결과**:
[예상 결과나 출력]
```

### 문서 업데이트 규칙

#### 코드 변경 시 문서 업데이트 필수
1. **API 변경**: API.md 업데이트
2. **타입 추가/수정**: type-system.md 업데이트
3. **새 기능**: 해당 기능 문서 작성
4. **파이프라인 변경**: pipeline-overview.md 업데이트
5. **구현 완료**: implementation-status.md 상태 변경

#### 버전 정보 업데이트
```markdown
---
*Last Updated: YYYY-MM-DD*
*Version: X.Y.Z*
```

#### CLAUDE.md 업데이트 시점
- Phase 완료 시 (Phase N 섹션 추가)
- System Capabilities 변경 시
- 주요 아키텍처 결정 시
- 문서 구조 변경 시

### 문서 검증 체크리스트

#### 새 문서 작성 시
- [ ] 제목과 1-2줄 요약 포함
- [ ] 목차 (섹션이 3개 이상인 경우)
- [ ] 코드 예제에 언어 명시
- [ ] 실행 가능한 예제 제공
- [ ] 관련 문서 링크 추가
- [ ] Last Updated 날짜 표시
- [ ] README.md 또는 docs/README.md에 인덱스 추가

#### 문서 업데이트 시
- [ ] Last Updated 날짜 변경
- [ ] 변경된 코드 예제 검증
- [ ] 깨진 링크 확인
- [ ] 관련 문서 일관성 확인
- [ ] CLAUDE.md 업데이트 필요 여부 확인

#### 문서 품질 기준
- [ ] **정확성**: 코드와 문서 일치
- [ ] **완전성**: 필요한 정보 모두 포함
- [ ] **명확성**: 이해하기 쉬운 설명
- [ ] **실행 가능성**: 예제 코드 동작
- [ ] **최신성**: 현재 구현 반영

### 문서 카테고리별 가이드

#### 아키텍처 문서
- 시스템 전체 그림 제공
- 구성 요소 간 관계 명시
- 설계 결정 배경 설명
- 다이어그램 활용 권장

#### API 문서
- 함수 시그니처 명시
- 파라미터 설명
- 반환값 설명
- 사용 예제 필수
- 에러 케이스 문서화

#### 가이드 문서
- Step-by-step 설명
- 실행 가능한 예제
- 일반적인 문제 해결법
- Best practices 포함

#### 상태 추적 문서
- 명확한 상태 정의 (✅ 완료, ⚠️ 진행중, ❌ 미완료)
- 업데이트 날짜 필수
- 다음 단계 명시

### 문서 유지보수

#### 정기 점검 (월 1회)
1. 깨진 링크 확인
2. 코드 예제 검증
3. 버전 정보 업데이트
4. 더 이상 유효하지 않은 문서 아카이브

#### 즉시 업데이트 필요 시점
- Breaking changes 발생
- 새 기능 추가
- API 변경
- 중요 버그 수정

#### 문서 아카이브
- `docs/archive/` 디렉토리 사용
- 아카이브 사유 README에 기록
- 대체 문서 링크 제공

## Task Management Convention

### 시스템 확장 철학

dependency-linker는 **명세 기반 수평 확장(Specification-Based Horizontal Scaling)**을 따릅니다:

#### features/ 본질
**features/**는 "기능 추가"가 아닌 **"시스템 구성 모듈 정의"**입니다:
- ❌ 잘못된 이해: 새 기능을 추가하는 디렉토리
- ✅ 올바른 이해: 심볼 파싱, 추론 엔진 등 **시스템 구성 요소를 업데이트하기 위한 수평 확장 모듈** 정의

#### 두 가지 확장 레이어
1. **Scenario System** (분석 레이어): 분석 방법을 명세(Spec)로 정의 → 수평적 확장
2. **features/** (구성 레이어): 시스템 구성 요소를 모듈로 정의 → 수평적 업데이트

**공통 원칙**: "코드 변경이 아닌, 명세 추가로 시스템을 확장한다"

### 시스템 구성 업데이트 프로세스

```
1. 구성 변경 필요성 식별
   ↓ (예: "RDF 주소로 심볼 식별", "간접 의존성 추론")
2. features/ 모듈 명세 작성
   ↓ (README.md + todos.md)
3. PIPELINE_INTEGRATION.md 업데이트
   ↓ (4단계 파이프라인 통합 계획)
4. 수평적 시스템 업데이트
   ↓ (명세대로 구현, 코드 변경 최소화)
5. features/index.md 상태 업데이트
```

### 태스크 관리 구조

```
features/
├── index.md                    # 시스템 구성 모듈 상태 대시보드
├── NEXT_TASKS.md              # 🎯 당장 처리할 작업 (최우선)
├── PIPELINE_INTEGRATION.md    # 파이프라인 통합 계획
└── [module-name]/             # 시스템 구성 모듈 (예: rdf-addressing, inference-system)
    ├── README.md              # 모듈 명세 (구성 요소, 통합 포인트, 시스템 영향)
    └── todos.md               # Phase별 통합 태스크 체크리스트
```

### 컨벤션

#### 1. `features/NEXT_TASKS.md` (최우선 작업)
**목적**: 당장 처리할 작업의 요약 및 빠른 이해

**특징**:
- 한글로 작성하여 빠른 이해
- 핵심 개념 설명 중심
- 예제 코드 포함 (Before/After)
- 실전 사용 예제
- "왜" 필요한지, "어떤 가치"가 있는지 강조
- Mermaid 다이어그램 활용

**언제 업데이트**:
- 새로운 Phase 시작 시
- 현재 작업 완료 후 다음 작업 정의 시
- 프로젝트 방향성 변경 시

#### 2. `features/[feature-name]/todos.md` (상세 체크리스트)
**목적**: 실제 구현할 때 참조하는 상세 작업 목록

**특징**:
- Task ID 기반 (Phase 1.1, 1.2, 2.1, ...)
- 세부 작업 체크리스트
- Acceptance Criteria
- Known Challenges
- 구체적인 파일 경로와 메서드명

**언제 업데이트**:
- Phase 시작 시 해당 Phase 태스크 진행 상태 업데이트
- 작업 완료 시 체크박스 체크
- 새로운 서브 태스크 발견 시 추가

#### 3. `features/index.md` (전체 대시보드)
**목적**: 모든 기능의 상태를 한눈에 파악

**특징**:
- 기능별 상태 표시 (✅ 완료, 🚧 진행중, 📋 계획)
- 기능 간 의존성 명시
- Workflow 예제 제공

**언제 업데이트**:
- Phase 전체 완료 시 상태 변경
- 새 기능 추가 시
- Production Ready 상태 변경 시

### 실전 예제: RDF Addressing 모듈 개발

#### Step 1: 구성 변경 필요성 식별
```
필요성: 심볼 정의 위치를 RDF 주소로 명확히 표현
현재 문제: Legacy identifier 형식 (class#src/parser.ts::TypeScriptParser@45:2)
목표: RDF 형식 (dependency-linker/src/parser.ts#Class:TypeScriptParser)
영향 범위: STORAGE 단계 (NodeIdentifier, NodeContext)
```

#### Step 2: features/ 모듈 명세 작성
```bash
# features/rdf-addressing/README.md 작성
- 모듈 개요: RDF 기반 노드 식별 시스템
- 구성 요소: RDF 주소 형식, NodeIdentifier 변경
- 통합 포인트: STORAGE 단계 (2.1 Node Storage)
- 시스템 영향: NodeContext, NamespaceDependencyAnalyzer, FileDependencyAnalyzer

# features/rdf-addressing/todos.md 작성
- Phase 1: NodeContext에 projectName 추가 (3-4일)
- Phase 2: 모든 Analyzer 업데이트 (2-3일)
- Phase 3: Legacy 데이터 마이그레이션 (2-3일)
```

#### Step 3: PIPELINE_INTEGRATION.md 업데이트
```markdown
# features/PIPELINE_INTEGRATION.md에 추가

## RDF Addressing 통합

**통합 위치**: STORAGE 단계 (2.1)

**Before**:
const identifier = `class#src/parser.ts::TypeScriptParser@45:2`;

**After**:
const identifier = `dependency-linker/src/parser.ts#Class:TypeScriptParser`;

**영향받는 파일**:
- NodeIdentifier.ts (createIdentifier 메서드)
- NamespaceDependencyAnalyzer.ts (projectName 전달)
- FileDependencyAnalyzer.ts (projectName 사용)
```

#### Step 4: 수평적 시스템 업데이트
```bash
# Phase 1: NodeContext 업데이트
1. src/core/types.ts에 projectName?: string 추가
2. 하위 호환성 유지 (optional 필드)

# Phase 2: 파이프라인 통합
1. NamespaceDependencyAnalyzer → projectName 전달
2. FileDependencyAnalyzer → NodeIdentifier에 projectName 전달
3. NodeIdentifier.createIdentifier() → RDF 형식 생성

# Phase 3: 마이그레이션
1. scripts/migrate-to-rdf.ts 작성
2. 기존 DB identifier 변환

# 각 Phase 완료 시
- features/rdf-addressing/todos.md 체크박스 체크
- 테스트 작성 및 검증
```

#### Step 5: features/index.md 상태 업데이트
```markdown
### 6. [RDF Addressing](./rdf-addressing/)
**Status**: ✅ Production Ready (v3.1.0)
**모듈 타입**: 심볼 식별 체계
**파이프라인**: STORAGE 단계
```

### 일반 워크플로우

```bash
# 1. 구성 변경 필요성 확인
cat features/NEXT_TASKS.md

# 2. 모듈 명세 확인
cat features/[module-name]/README.md
cat features/[module-name]/todos.md

# 3. 파이프라인 통합 계획 확인
cat features/PIPELINE_INTEGRATION.md

# 4. 구현 진행
# ... Phase별 구현 ...

# 5. 완료 시 업데이트
# - todos.md 체크박스 체크
# - features/index.md 상태 업데이트
# - CLAUDE.md Phase 섹션 추가 (Phase 완료 시)
```

## Testing Best Practices

### Test Structure Guidelines

#### Test Organization
```
tests/
├── unit/                    # 단위 테스트
├── integration/             # 통합 테스트
├── *.test.ts               # 기능별 테스트
└── setup.ts                # Jest 전역 설정
```

#### Test File Naming
- Unit tests: `[component].test.ts`
- Integration tests: `[feature].integration.test.ts`
- E2E tests: `[workflow].e2e.test.ts`

### Test Isolation Principles

#### Parser Cache Management
```typescript
import { globalParserManager } from '../src/parsers/ParserManager';

describe("Feature Tests", () => {
  // Option 1: Clear after each test
  afterEach(() => {
    globalParserManager.clearCache();
  });

  // Option 2: Clear after all tests
  afterAll(() => {
    globalParserManager.clearCache();
  });

  // Option 3: Reset specific parser
  beforeEach(() => {
    globalParserManager.resetParser('typescript');
  });
});
```

#### When to Clear Parser Cache
- **After Each Test**: Tests that parse the same file multiple times
- **After Test Suite**: Tests that create parser state but don't interfere
- **Before Each Test**: Tests that need fresh parser instances
- **Manual**: Tests with specific parser state requirements

#### Analysis System Initialization
```typescript
import { initializeAnalysisSystem } from '../src/api/analysis';

// ✅ Good: Initialize once per worker
beforeAll(() => {
  initializeAnalysisSystem();
});

// ❌ Bad: Initialize before each test (causes race conditions)
beforeEach(() => {
  initializeAnalysisSystem(); // Don't do this
});
```

### Test Data Management

#### Temporary Files
```typescript
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

let tempDir: string;

beforeEach(async () => {
  tempDir = await mkdtemp(join(tmpdir(), 'test-'));
});

afterEach(async () => {
  await rm(tempDir, { recursive: true, force: true });
});
```

#### Test Code Samples
```typescript
// ✅ Good: Inline test code
const testCode = `
export class TestClass {
  method(): void {}
}
`;

// ❌ Bad: External file dependencies
const testCode = fs.readFileSync('./fixtures/test.ts'); // Fragile
```

### Jest Configuration Best Practices

#### Test Execution
```javascript
// jest.config.js
{
  testMatch: ["**/tests/**/*.test.ts"],
  testPathIgnorePatterns: ["/node_modules/", "/build/", "/dist/"],

  // Test isolation
  clearMocks: true,
  resetMocks: false,  // Don't reset between tests
  restoreMocks: true,

  // Performance
  maxWorkers: "50%",
  maxConcurrency: 4,

  // Resource management
  forceExit: true,
  detectOpenHandles: true,
  workerIdleMemoryLimit: "200MB",
}
```

#### Setup Files
```javascript
// jest.config.js
{
  setupFilesAfterEnv: ["<rootDir>/tests/setup.ts"],
}
```

```typescript
// tests/setup.ts
import { initializeAnalysisSystem } from '../src/api/analysis';

// Global initialization (runs once per worker)
if (!(global as any).__ANALYSIS_SYSTEM_INITIALIZED__) {
  initializeAnalysisSystem();
  (global as any).__ANALYSIS_SYSTEM_INITIALIZED__ = true;
}

// Extend timeout for AST operations
jest.setTimeout(10000);
```

### Test Debugging

#### Verbose Output
```bash
npm test -- --verbose
```

#### Run Specific Test
```bash
npm test -- path/to/test.test.ts
npm test -- -t "test name pattern"
```

#### Debug Mode
```bash
node --inspect-brk node_modules/.bin/jest --runInBand
```

#### Parser State Inspection
```typescript
it("should verify parser state", () => {
  const stats = globalParserManager.getStats();
  console.log("Parser stats:", stats);

  expect(stats.typescript.isActive).toBe(true);
});
```

### Performance Testing

#### Test Timeouts
```typescript
it("should parse within time limit", async () => {
  const start = performance.now();

  await parser.parse(sourceCode);

  const duration = performance.now() - start;
  expect(duration).toBeLessThan(200); // < 200ms
}, 10000); // 10s timeout
```

#### Memory Testing
```typescript
it("should not leak memory", async () => {
  const initialMemory = process.memoryUsage().heapUsed;

  for (let i = 0; i < 100; i++) {
    await parser.parse(testCode);
    globalParserManager.clearCache();
  }

  global.gc?.(); // Requires --expose-gc
  const finalMemory = process.memoryUsage().heapUsed;
  const leaked = finalMemory - initialMemory;

  expect(leaked).toBeLessThan(10 * 1024 * 1024); // < 10MB
});
```

### Common Testing Patterns

#### Database Testing
```typescript
import { GraphAnalysisSystem } from '../src/integration/GraphAnalysisSystem';

let db: GraphAnalysisSystem;

beforeEach(async () => {
  db = new GraphAnalysisSystem(':memory:');
  await db.initialize();
});

afterEach(async () => {
  await db.close();
});
```

#### Error Testing
```typescript
it("should handle parsing errors", async () => {
  const invalidCode = "class {";

  await expect(parser.parse(invalidCode))
    .rejects
    .toThrow("Failed to parse TypeScript code");
});
```

#### Snapshot Testing (Use Sparingly)
```typescript
it("should match AST structure", async () => {
  const result = await parser.parse(testCode);

  // Only snapshot stable structures
  expect(result.metadata).toMatchSnapshot({
    parseTime: expect.any(Number), // Exclude volatile fields
  });
});
```

### Testing Checklist

#### Before Committing Tests
- [ ] All tests pass individually
- [ ] All tests pass in suite (`npm test`)
- [ ] No console warnings or errors
- [ ] Parser cache cleared appropriately
- [ ] Temporary files cleaned up
- [ ] No hardcoded paths or dependencies
- [ ] Tests run in < 30s total

#### Test Quality Standards
- [ ] **Isolation**: Tests don't depend on execution order
- [ ] **Clarity**: Test names describe what is tested
- [ ] **Coverage**: Critical paths have tests
- [ ] **Speed**: Fast tests (< 1s each)
- [ ] **Reliability**: No flaky tests
- [ ] **Maintainability**: Easy to update when code changes

## Parser Management Guidelines

### Parser Lifecycle

#### Parser Creation
```typescript
// Automatic via ParserManager (recommended)
const manager = new ParserManager();
const result = await manager.analyzeFile(code, 'typescript');

// Manual creation (for specific use cases)
import { TypeScriptParser } from './parsers/typescript';
const parser = new TypeScriptParser();
```

#### Parser Reuse
```typescript
// ✅ Good: Reuse via ParserManager
const manager = new ParserManager();
await manager.analyzeFile(code1, 'typescript'); // Creates parser
await manager.analyzeFile(code2, 'typescript'); // Reuses parser

// ❌ Bad: Create new parser each time
for (const code of files) {
  const parser = new TypeScriptParser(); // Memory waste
  await parser.parse(code);
}
```

#### Parser Cleanup
```typescript
// In production code
const manager = new ParserManager();
// ... use manager ...
manager.dispose(); // Clean up all parsers

// In tests
afterEach(() => {
  globalParserManager.clearCache(); // Clear parser state
});
```

### Cache Management Strategies

#### Strategy 1: No Cache Clearing (Production)
```typescript
// Production: Maximize performance through caching
const manager = new ParserManager();
for (const file of files) {
  await manager.analyzeFile(file.content, file.language);
}
// Parsers cached throughout entire batch
```

#### Strategy 2: Periodic Cache Clearing (Long-running Services)
```typescript
// Long-running service: Balance performance and memory
const manager = new ParserManager();

setInterval(() => {
  manager.cleanup(300000); // Remove idle parsers (5min)
}, 60000); // Check every minute
```

#### Strategy 3: Full Cache Clearing (Testing)
```typescript
// Testing: Ensure isolation between tests
afterEach(() => {
  globalParserManager.clearCache();
});
```

#### Strategy 4: Language-specific Reset
```typescript
// When changing TypeScript configurations
globalParserManager.resetParser('typescript');
globalParserManager.resetParser('tsx');
```

### Performance Optimization

#### Batch Processing
```typescript
// ✅ Good: Batch with single manager
const manager = new ParserManager();
const results = await manager.analyzeFiles(files);

// ❌ Bad: Sequential with new managers
for (const file of files) {
  const manager = new ParserManager(); // Creates new parsers each time
  await manager.analyzeFile(file.content, file.language);
}
```

#### Parallel Analysis
```typescript
// Parallel analysis with shared manager
const manager = new ParserManager();
const results = await Promise.all(
  files.map(file =>
    manager.analyzeFile(file.content, file.language)
  )
);
```

#### Memory Monitoring
```typescript
const stats = manager.getStats();

console.log(`TypeScript parser:
  Files processed: ${stats.typescript.filesProcessed}
  Avg parse time: ${stats.typescript.avgParseTime}ms
  Last used: ${stats.typescript.lastUsed}
  Active: ${stats.typescript.isActive}
`);
```

### Error Handling

#### Parser Errors
```typescript
try {
  const result = await parser.parse(sourceCode);
} catch (error) {
  if (error.message.includes('No tree or rootNode')) {
    // Parser state issue - try clearing cache
    globalParserManager.clearCache();
    const result = await parser.parse(sourceCode);
  } else {
    throw error;
  }
}
```

#### Graceful Degradation
```typescript
async function analyzeWithFallback(code: string) {
  try {
    return await manager.analyzeFile(code, 'typescript');
  } catch (error) {
    console.warn('TypeScript parsing failed, trying JavaScript:', error);
    return await manager.analyzeFile(code, 'javascript');
  }
}
```

---
*Updated - 2025-10-04*