# Multi-Language Dependency Linker - Claude Code Context

## Project Overview
Query-based AST analysis library with QueryResultMap-centric architecture. TypeScript-first multi-language AST analysis framework supporting TypeScript, JavaScript, Java, Python, and Go through tree-sitter parsers.

## Project Purpose and Philosophy

### Why This Project Exists

**Core Problem**: Traditional code analysis tools require deep integration with language-specific compilers and struggle to scale across multiple languages and diverse analysis scenarios. Each new analysis type often requires significant code changes, leading to brittle, hard-to-maintain systems.

**Our Solution**: A specification-based horizontal scaling approach where:
- **Analysis is defined by specifications, not code changes**: New analysis types are added through scenario definitions
- **Language support is unified through tree-sitter**: Single query system across all languages
- **Type safety is preserved throughout**: Full TypeScript inference from query to result
- **Flexibility without fragmentation**: Namespace-scenario composition enables context-specific analysis without code duplication

### Design Philosophy

**1. Specification Over Implementation**
- **Why**: Code changes are expensive and error-prone. Specifications are declarative, testable, and composable.
- **How**: Scenario system defines analysis behavior through specs; namespace configuration selects scenarios per context
- **Benefit**: Add markdown analysis to documentation namespace without touching source code analysis

**2. Type Safety as Foundation**
- **Why**: Runtime errors in analysis tools cascade into developer workflows. Type safety catches errors at compile time.
- **How**: Zero `any` types, complete type inference from query key to result type
- **Benefit**: Refactoring is safe, IDE support is comprehensive, bugs are caught early

**3. Horizontal Scalability**
- **Why**: Vertical scaling (adding features to monolithic code) leads to complexity explosion and tight coupling.
- **How**: Scenarios compose through `extends` (type inheritance) and `requires` (execution order); namespaces select scenario combinations
- **Benefit**: Same file can be analyzed differently in different contexts (source vs test vs docs) without conditional logic

**4. Query-Based Architecture**
- **Why**: Direct AST manipulation is fragile and language-specific. Queries are declarative and portable.
- **How**: tree-sitter queries → QueryResultMap → type-safe processors
- **Benefit**: Same query patterns work across TypeScript, Python, Go, etc.

**5. RDF Addressing for Semantic Clarity**
- **Why**: Traditional identifiers (`class#file.ts::ClassName@45:2`) are opaque and fragile to file changes.
- **How**: RDF format (`project-name/file/path#SymbolType:SymbolName`) provides clear, semantic, project-relative addressing
- **Benefit**: Relationships are human-readable, portable across environments, resilient to line number changes

### Problems Solved

**1. Multi-Language Analysis Fragmentation**
- **Before**: Separate tools for each language, duplicate logic, inconsistent results
- **After**: Unified query system with language-specific processors, consistent analysis across all languages

**2. Analysis Scenario Explosion**
- **Before**: Source code needs all analysis (expensive), documentation needs only links (but runs symbol analysis too)
- **After**: Namespace-scenario composition - docs get markdown-linking only, source gets full symbol analysis

**3. Type Safety Gaps**
- **Before**: String-based query keys, untyped results, runtime errors
- **After**: TypeScript inference from query key to result type, compile-time safety

**4. Code Reuse Without Flexibility**
- **Before**: Shared code requires same configuration everywhere, or conditional logic proliferates
- **After**: Scenarios define reusable analysis; namespaces apply scenarios contextually

**5. Symbol Identity Fragility**
- **Before**: Line numbers change, identifiers break, relationships lost
- **After**: RDF addresses semantic and resilient, relationships survive refactoring

### Core Principles

**Evidence Over Assumptions**: All analysis conclusions must be traceable to AST evidence or explicit configuration

**Composition Over Inheritance**: Scenarios compose horizontally through specifications, not vertical inheritance hierarchies

**Explicitness Over Implicit Magic**: Relationships, dependencies, and behaviors are explicitly declared in specifications

**Progressive Enhancement**: Start with basic-structure scenario, progressively add file-dependency, symbol-dependency, markdown-linking as needed

**Context-Aware Analysis**: Same file analyzed differently based on namespace context (source vs test vs documentation)

## Knowledge Management Philosophy

### Knowledge Definition

**지식**은 아이디어, 정의, 예시, 설명, 상황, 유저 시나리오의 조합입니다:
- 지식은 계층적이고 근본이 되는 원인과 파생이 인과관계를 가집니다
- 다양한 관계 정의를 통해 정보가 구조화됩니다
- **지식 자체에는 계층이 없고**, 진입점(Entry Point)에 의해 계층이 생성됩니다

### Entry Point Concept

프로젝트의 모든 구성 요소는 **엔트리 포인트**입니다:

**1. 기능 문서 (Feature Docs)**: 설계에 대한 저장 매체
- 의사결정 과정과 히스토리를 문서로 관리
- GitHub 커밋보다 상세하게 의도를 담음

**2. 산출물 (Artifacts)**: 기능을 구현한 코드
- docs와 1:1 매핑 관계 유지
- 코드의 히스토리와 의사결정 과정을 문서가 추적

**3. 지식 (Knowledge)**: 참조 가능한 엔트리 포인트
- 서로가 서로를 참조하며 복합적인 관계 표현
- 지식들을 결합한 엔트리 포인트가 또 다른 지식을 정의

### Knowledge Hierarchy & Relationships

**구조화된 섹션**을 통해 지식의 정의와 확장 방식을 일관되게 유지:
- **헤딩 섹션**: 기본적인 구조로 관계 유추 (예: Fractal Heading Tags)
- **명시적 관계**: Parent, Children, Dependencies, Siblings로 문서 간 연결
- **SSOT (Single Source of Truth)**: 점진적으로 깊이 있는 지식 구축

**예시 - CLI 구현**:
```
cli (최상위)
├── 문제: 어떤 문제를 해결하기 위해 구현?
├── 구성: a, b, c 컴포넌트
│   ├── a (역할 정의)
│   │   ├── aa, ab, ac (구현 상세)
│   │   │   └── aaa, aab, aac (하위 기능)
│   │   └── 의존성: ba, bb, bc 지식 활용
│   ├── b (역할 정의)
│   └── c (역할 정의)
└── 연관: test, spec, example
```

**관계 표현**:
- 하위 지식 → 상위 카테고리 지식을 위해 구체적 정보 제공
- 상위 지식 → 하위 지식에게 인터페이스 노출 및 인덱싱 정의
- **점진적 깊이**: aaa 에서 bb를 참조 가능 (계층 넘어 연결)

### Project Structure Philosophy

**최상위 5가지 구조** (spec, docs, code, test, script):

#### 1. `specs/` - Development Environment Specification
- **목적**: 개발 환경에 대한 정의
- **내용**: 어떻게 개발하고, CICD가 운용되고, 어떤 도구로 개발할 것인가
- **연계**: `scripts/`와 밀접하게 연계

#### 2. `docs/` - Knowledge & Feature Documentation
- **구조**: `feature/`, `plan/`으로 분할
- **feature**: `src/` (code)와 1:1 매핑 관계 유지
- **목적**: 의사결정 과정, 히스토리, 요구사항 상세 문서화
- **컨벤션**: Fractal Document Structure 적용

#### 3. `src/` - Implementation (Code)
- **아키텍처**: Context Boundary 준수
- **구조**: `shared/` (유틸리티) + Context-specific modules
- **연계**: `docs/feature/`와 매핑, `tests/`와 연계

#### 4. `tests/` - Test & Verification
- **흐름**: `feature (docs)` → `code (src)` → `test`
- **연계**: docs 요구사항과 code 구현을 검증

#### 5. `scripts/` - Development & Maintenance Scripts
- **목적**: 개발 환경 구성 및 관리
- **연계**: `specs/`와 밀접하게 연동
- **독립성**: 독립적인 객체로 존재

### Docs-Code Integration

**1:1 매핑 원칙**:
- `docs/feature/cli.md` ↔ `src/cli/`
- `docs/feature/parsers.md` ↔ `src/parsers/`

**문서 역할**:
- 코드의 히스토리와 의사결정 과정을 상세히 기록
- 요구사항 결정까지의 의사결정 추적
- 공유 리소스 파악 및 의존성 명시

### Context Engineering with Docs

**활용 목적**:
1. **요구사항 파악**: 관계 기반으로 코드 구현 요구사항 추적
2. **의사결정 과정**: 요구사항이 결정되기까지의 과정 문서화
3. **공유 리소스**: 코드가 사용하는 공유 리소스 및 의존성 파악
4. **컨텍스트 수집**: 분할된 구현에서도 원활하게 맥락 통합

**CLAUDE.md의 역할**:
- 개발 운영 시스템 가이드
- 폴더들의 역할 정의
- 코드와 문서 확장 방법 가이드

### Implemented Systems

이 프로젝트는 지식 관리 철학을 구현하기 위한 시스템들을 제공합니다:

#### 1. Graph DB
- **목적**: 관계 정보 저장 및 부분 업데이트
- **특징**: 부분 업데이트로도 전체 의존성 최신 상태 유지
- **활용**: 최소한의 업데이트로 항상 최신 데이터 분석

#### 2. Code Parser
- **목적**: 코드 문법이 담은 의도 파싱
- **방법**: tree-sitter 기반 AST 분석
- **결과**: Graph DB에 관계 정보 저장

#### 3. Docs Parser
- **목적**: 약속된 작성 방법 (Fractal Convention) 파싱
- **방법**: 정의된 작성법 기반 관계 추출
- **결과**: Graph DB에 문서 관계 정보 저장

#### 4. Analysis System
- **목적**: Graph DB 기반 목적별 정보 조회
- **특징**: 필요한 정보만 선택적 파싱 및 조회
- **활용**: 맥락 수집 및 통합 정보 제공

#### 5. Fractal Convention
- **목적**: 일관된 작성 방식으로 정보 분할과 추론 용이
- **특징**: 구조화된 섹션으로 지식 정의 및 확장
- **활용**: 자동 분석 가능한 자기 설명적 문서

### Knowledge Management Workflow

```
1. 요구사항 발생
   ↓
2. docs/feature/ 에 문서 작성 (Fractal)
   ↓ (Parent, Dependencies, Children 관계 정의)
3. src/ 에 코드 구현
   ↓ (docs와 1:1 매핑)
4. tests/ 에 테스트 작성
   ↓ (feature → code → test 연계)
5. Graph DB에 관계 저장
   ↓ (Code Parser + Docs Parser)
6. 분석 시스템으로 맥락 수집
   ↓ (필요한 정보만 조회)
7. 문서 업데이트 및 점진적 개선
   ↓ (SSOT 유지, 관계 추론)
```

이 시스템은 **분할된 구현에도 기능이 원활하게 합쳐지도록** 하며, **참조한 지식을 포함해서 한 눈에 보이도록** 하는 것이 목표입니다.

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

## Development History

For detailed information about completed development phases, see [tasks/completed/phases.md](tasks/completed/phases.md).

**Current Status**: 12 phases completed (Phase 1-12), production-ready with all core features implemented.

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
  - 공식 문서 컨벤션으로 채택 (docs/nextFractal/)
  - Frontmatter (YAML), Relationship Tags (#Parent, #Children, etc.), Metadata Annotations (@type:, !strength)
  - CLI 도구: Health check, orphan detection, RDF storage, dependency queries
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

### 문서 시스템
- **Fractal Document Structure** ⭐: [docs/nextFractal/overview.md](docs/nextFractal/overview.md) - 공식 문서 컨벤션 (필수)
  - [Core System](docs/nextFractal/core/README.md) - 템플릿, 워크플로우, 태그 시스템
  - [Conventions](docs/nextFractal/conventions/README.md) - 작성 규칙 및 컨벤션
  - [Glossary](docs/nextFractal/glossary/README.md) - 용어 정의 (35개)

### 기술 문서
- **Type System**: [docs/type-system.md](docs/type-system.md) - Node and Edge type definitions, classification hierarchy, and type registry
- **Semantic Tags Guide**: [docs/semantic-tags.md](docs/semantic-tags.md) - Path-based semantic tagging via namespace configuration
- **Testing Strategy**: [docs/testing-strategy.md](docs/testing-strategy.md) - Individual test execution workflow and best practices

### 개발 가이드
- **Development Guide**: [DEVELOPMENT.md](DEVELOPMENT.md) - Development environment setup and structure
- **Contributing Guide**: [CONTRIBUTING.md](CONTRIBUTING.md) - Contribution workflow and code style
- **Task Management**: [features/NEXT_TASKS.md](features/NEXT_TASKS.md) - Current priority tasks and implementation plan (Convention: 당장 처리할 작업)
- **Development Phases**: [tasks/completed/phases.md](tasks/completed/phases.md) - Historical record of completed development phases (Phase 1-12)

## Documentation Guidelines

**공식 컨벤션**: 이 프로젝트는 **Fractal Document Structure**를 공식 문서 컨벤션으로 채택합니다.

완전한 가이드는 [docs/nextFractal/overview.md](docs/nextFractal/overview.md)를 참조하세요.

### 문서 구조
```
프로젝트 루트/
├── README.md              # 프로젝트 개요 및 Quick Start
├── CLAUDE.md              # AI 개발 컨텍스트 (본 문서) - 프로젝트 의도와 철학
├── CONTRIBUTING.md        # 기여 가이드 및 워크플로우
├── DEVELOPMENT.md         # 개발 환경 구조 및 설정
├── docs/                  # 기술 문서 (Fractal Structure)
│   ├── nextFractal/       # Fractal 문서 시스템 (공식 컨벤션)
│   │   ├── overview.md    # 시스템 개요
│   │   ├── core/          # 핵심 시스템 (템플릿, 워크플로우, 태그)
│   │   ├── conventions/   # 문서 작성 컨벤션
│   │   └── glossary/      # 용어 정의 (35개)
│   ├── README.md          # 문서 인덱스
│   ├── pipeline-overview.md        # 아키텍처: 4단계 파이프라인
│   ├── type-system.md              # 타입 시스템 설계
│   └── [feature-name].md           # 기능별 상세 문서
├── tasks/                 # 개발 태스크 관리
│   ├── completed/         # 완료된 개발 단계
│   │   └── phases.md      # Phase 1-12 완료 내역
│   ├── current/           # 진행 중인 작업
│   └── planned/           # 계획된 작업
└── features/              # 기능 개발 및 태스크 관리
    ├── index.md           # 전체 기능 상태 대시보드
    ├── NEXT_TASKS.md      # 🎯 당장 처리할 작업 (컨벤션)
    └── [feature-name]/
        ├── README.md      # 기능 개요 및 가이드
        └── todos.md       # 상세 구현 태스크 체크리스트
```

### Fractal Document 핵심 컨벤션

#### 1. Frontmatter (YAML 메타데이터)
모든 Fractal 문서는 YAML frontmatter로 시작합니다:

```markdown
---
rdfId: dependency-linker/docs/path/to/document.md
id: document-identifier
type: guide | specification | implementation | convention
status: draft | stable | deprecated
version: 1.0.0
---
```

**필수 필드**:
- `rdfId`: 프로젝트 상대 경로 (RDF 주소 형식)
- `id`: 문서 식별자
- `type`: 문서 타입 (guide, specification, implementation, convention, etc.)

**선택 필드**:
- `status`: 문서 상태 (draft, stable, deprecated)
- `version`: 문서 버전 (semver)

#### 2. Heading Tag Convention
**Level 1 (H1)**: 문서 제목 + Relationship Tags (Parent, Dependencies, etc.)

**Level 2 (H2)**: **모든 주요 섹션은 Fractal 태그 형식 사용 필수**

```markdown
# Document Title

[Brief description]

# Parent #Parent

* [Parent Document](../parent.md) @type:guide !required - Parent description

# Children #Children

* [Child Document 1](./child1.md) @type:implementation - Implementation details
* [Child Document 2](./child2.md) @type:specification - Specification

# Dependencies #Dependencies

* [Required Symbol](./types.md#symbol) @type:interface !required - Description
* [External API](https://api.example.com) @external:api !required - API description

---

## Overview #Overview

Main content overview.

## Specification #Specification

Technical specification details.

## Examples #Examples

Usage examples.
```

**태그 명명 규칙**: PascalCase, 공백 없음, 영문만 사용
- ✅ Correct: `#Overview`, `#FunctionalSpecification`, `#ValidationRules`
- ❌ Incorrect: `#overview`, `#Functional Specification`, `#related-tag`

#### 3. Relationship Tags (Level 1)
문서 간 관계를 명시적으로 표현:

| Tag | Purpose | Cardinality |
|-----|---------|-------------|
| `#Parent` | 상위 문서 (계층 구조) | 0-1 |
| `#Children` | 하위 문서 (포함 관계) | 0-N |
| `#Dependencies` | 의존 관계 (필수/선택) | 0-N |
| `#Siblings.Related` | 형제 문서 (보완 관계) | 0-N |
| `#Origin` | 원본/파생 관계 | 0-1 |
| `#Implements` | 구현 관계 (명세 → 구현) | 0-N |
| `#References` | 참조 문서 (외부 링크) | 0-N |

#### 4. Metadata Annotations
링크에 메타데이터를 추가하여 관계를 명확히:

```markdown
* [Document](./path.md) @type:guide !required - Description
  └─────────┬──────────┘  └──┬──┘  └──┬──┘   └─────┬─────┘
            │               │       │             │
         Link path      Type    Strength    Description

* [External](https://example.com) @external:api #relation:complementary
                                   └────┬────┘  └─────────┬─────────┘
                                   External     Relation type
                                   domain
```

**Type Annotation** (`@type:`): 문서/심볼 타입 명시
- `@type:guide`, `@type:specification`, `@type:implementation`, `@type:interface`

**Strength Annotation** (`!strength`): 의존성 강도
- `!required`: 필수 의존성
- `!recommended`: 권장 의존성
- `!optional`: 선택적 의존성

**External Annotation** (`@external:domain`): 외부 링크 도메인
- `@external:api`, `@external:specification`, `@external:library`

**Relation Annotation** (`#relation:type`): 관계 타입
- `#relation:complementary`, `#relation:alternative`, `#relation:sequential`

#### 5. Directory README Convention
**모든 디렉토리는 반드시 `README.md` 파일을 포함해야 합니다.**

이는 Fractal 문서 시스템의 필수 컨벤션입니다:
- 계층 구조 추적 가능
- 자동 링크 해석 지원 (`./dir/` → `./dir/README.md`)
- 탐색 진입점 제공
- Health check 검증 가능

**최소 구성**:
```markdown
# Category Name

Brief description

## Items / Children

- [Item 1](./item1.md) - Description
- [Item 2](./item2.md) - Description

# Parent #Parent

* [Parent Document](../README.md) @type:reference
```

### 문서 업데이트 규칙

#### 코드 변경 시 문서 업데이트 필수
1. **API 변경**: API.md 업데이트, frontmatter version 증가
2. **타입 추가/수정**: type-system.md 업데이트
3. **새 기능**: Fractal 문서 작성 (frontmatter + relationship tags)
4. **파이프라인 변경**: pipeline-overview.md 업데이트
5. **구현 완료**: implementation-status.md 상태 변경

#### Frontmatter & 버전 정보 업데이트
Fractal 문서는 YAML frontmatter와 Last Updated 정보 모두 유지:

```markdown
---
rdfId: dependency-linker/docs/path/to/document.md
id: document-id
type: guide
status: stable
version: 2.0.0  # 변경 시 증가
---

# Document Title

...

---
*Last Updated: 2025-10-14*  # 변경 시 업데이트
```

**버전 규칙**:
- Major (1.0.0 → 2.0.0): Breaking changes, 구조 변경
- Minor (1.0.0 → 1.1.0): 새 섹션 추가, 기능 확장
- Patch (1.0.0 → 1.0.1): 오타 수정, 설명 개선

#### CLAUDE.md 업데이트 시점
- System Capabilities 변경 시
- 주요 아키텍처 결정 시 (설계 철학이나 원칙이 바뀔 때)
- 프로젝트 목적이나 방향성이 변경될 때
- 문서 구조 변경 시

**참고**: Phase 완료 내역은 `tasks/completed/phases.md`에서 관리합니다.

#### Relationship 업데이트
문서 간 관계가 변경되면 양방향 업데이트:

```markdown
# 예: 새 Child 문서 추가 시
# 1. 부모 문서에 Children 추가
# Children #Children
* [New Child](./new-child.md) @type:implementation - Description

# 2. 자식 문서에 Parent 추가
# Parent #Parent
* [Parent Document](../parent.md) @type:guide !required - Description
```

### 문서 검증 체크리스트

#### 새 Fractal 문서 작성 시
- [ ] **Frontmatter 완성**: rdfId, id, type, status, version 포함
- [ ] **제목과 설명**: H1 제목 + 간단한 설명
- [ ] **Relationship Tags**: Parent 태그 추가 (root 문서가 아닌 경우)
- [ ] **Level 2 헤딩**: 모든 주요 섹션에 Fractal 태그 사용 (`## Section #Tag`)
- [ ] **Metadata Annotations**: @type:, !strength, #relation: 적절히 사용
- [ ] **코드 예제**: 언어 명시, 실행 가능, 주석 포함
- [ ] **Last Updated**: 하단에 날짜 표시
- [ ] **부모 문서 업데이트**: Children 섹션에 링크 추가

#### 문서 업데이트 시
- [ ] **Frontmatter version**: 변경 범위에 따라 증가 (major/minor/patch)
- [ ] **Last Updated**: 날짜 변경
- [ ] **코드 예제**: 변경된 예제 검증
- [ ] **Relationship 일관성**: 양방향 링크 확인 (Parent ↔ Children)
- [ ] **Health Check**: 깨진 링크 검증 (`npm run cli -- fractal --health-check`)

#### Fractal 문서 품질 기준
- [ ] **정확성**: 코드와 문서 일치, RDF ID 정확
- [ ] **완전성**: Frontmatter, Relationship Tags, 본문 모두 완성
- [ ] **명확성**: 이해하기 쉬운 설명, 적절한 메타데이터
- [ ] **관계 명시성**: Parent, Children, Dependencies 명확히 표현
- [ ] **검증 가능성**: Health check 통과, 모든 링크 유효
- [ ] **최신성**: version과 Last Updated 일치

### 문서 카테고리별 가이드 (Fractal)

#### 아키텍처 문서 (type: specification)
```markdown
---
type: specification
status: stable
---

# Architecture Name

# Parent #Parent
* [System Overview](../README.md) @type:guide !required

# Children #Children
* [Component 1](./component1.md) @type:implementation
* [Component 2](./component2.md) @type:implementation

# Dependencies #Dependencies
* [Core Types](./types.md) @type:interface !required

---

## Architecture #Architecture
시스템 전체 그림, 구성 요소 간 관계, 설계 결정 배경
```

#### API 문서 (type: interface)
```markdown
---
type: interface
status: stable
---

# API Name

# Dependencies #Dependencies
* [Core Types](./types.md) @type:interface !required

---

## Specification #Specification
함수 시그니처, 파라미터, 반환값

## Examples #Examples
사용 예제 (실행 가능)

## ErrorHandling #ErrorHandling
에러 케이스 문서화
```

#### 가이드 문서 (type: guide)
```markdown
---
type: guide
status: stable
---

# Guide Name

# Parent #Parent
* [Documentation Hub](../README.md) @type:index !required

# Dependencies #Dependencies
* [Prerequisites](./prereqs.md) @type:guide !required

---

## GettingStarted #GettingStarted
Step-by-step 설명

## Examples #Examples
실행 가능한 예제

## Troubleshooting #Troubleshooting
일반적인 문제 해결법

## BestPractices #BestPractices
권장 사항
```

### Fractal CLI 도구

프로젝트는 Fractal 문서 검증 및 분석을 위한 CLI 도구를 제공합니다:

#### Health Check (문서 검증)
```bash
# 문서 건강도 검사
npm run cli -- fractal --health-check docs/nextFractal/overview.md

# 결과:
# ✅ Checks (Score: 100/100)
#   [frontmatter] Valid frontmatter with all required fields
#   [relationships] All relationship tags valid
#   [links] All links resolved successfully
```

#### 고아 문서 찾기
```bash
# 관계가 없는 고립된 문서 발견
npm run cli -- fractal --find-orphans docs/

# 결과: 0 incoming edges, 0 outgoing edges인 문서 목록
```

#### 문서 분석
```bash
# RDF 관계 저장 및 분석
npm run cli -- fractal --store-rdf docs/nextFractal/

# 결과: GraphDB에 101 nodes, 326 edges 저장
```

#### 의존성 조회
```bash
# 특정 문서를 참조하는 문서들 조회
npm run cli -- fractal --query-referenced-by \
  "dependency-linker/docs/nextFractal/core/README.md"

# 특정 문서가 의존하는 문서들 조회
npm run cli -- fractal --query-depends-on \
  "dependency-linker/docs/nextFractal/overview.md"
```

### 문서 유지보수

#### 정기 점검 (월 1회)
1. **Health Check 실행**: `npm run cli -- fractal --health-check docs/`
2. **고아 문서 확인**: `npm run cli -- fractal --find-orphans docs/`
3. **깨진 링크 수정**: Health check 결과 기반
4. **버전 정보 업데이트**: Frontmatter version 및 Last Updated
5. **더 이상 유효하지 않은 문서 아카이브**

#### 즉시 업데이트 필요 시점
- Breaking changes 발생 → Frontmatter version major 증가
- 새 기능 추가 → Children 추가, version minor 증가
- API 변경 → Dependencies 업데이트
- 중요 버그 수정 → version patch 증가

#### 문서 아카이브 (Fractal)
```markdown
# 1. 문서를 archive/ 디렉토리로 이동
mv docs/old-feature.md docs/archive/

# 2. Frontmatter 업데이트
---
status: deprecated
version: 1.0.0
---

# 3. 부모 문서에서 Children 제거 또는 상태 표시
# Children #Children
* [Old Feature](./archive/old-feature.md) @type:specification - ⚠️ Deprecated

# 4. 대체 문서 링크 추가
# Siblings.Related #Siblings.Related
* [New Feature](./new-feature.md) @type:specification #relation:replaces
```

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
# - tasks/completed/phases.md 업데이트 (Phase 완료 시)
# - CLAUDE.md 업데이트 (주요 아키텍처 결정이나 철학 변경 시)
```

## Development Best Practices

For comprehensive development guides including testing strategies, parser management, and implementation patterns, see:

- **Development Guide**: [docs/development-guide.md](docs/development-guide.md) - Complete testing best practices and parser management
- **Testing Strategy**: [docs/testing-strategy.md](docs/testing-strategy.md) - Individual test execution workflow

### Testing Quick Reference

This project uses **individual test execution strategy** for test isolation:

```bash
# Run specific test file (recommended during development)
npm test -- tests/specific-feature.test.ts

# Run all tests (may have 32 failures due to parser state pollution - expected)
npm test

# Run tests with specific pattern
npm test -- -t "pattern"
```

**Key Testing Principles**:
- Execute test files individually for reliable results
- Clear parser cache with `globalParserManager.clearCache()` for isolation
- All 344 tests pass when run individually (100% pass rate)
- Full suite execution: 32 failures expected due to parser state pollution

**Parser Cache Management**:
```typescript
import { globalParserManager } from '../src/parsers/ParserManager';

// Clear cache in tests for isolation
afterEach(() => {
  globalParserManager.clearCache();
});
```

See [docs/development-guide.md](docs/development-guide.md) for complete details on test structure, isolation principles, Jest configuration, debugging, performance testing, and parser lifecycle management.

---
*Updated - 2025-10-14*