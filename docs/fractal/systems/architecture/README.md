---
id: "fractal/systems/architecture"
type: "catalog"
status: "active"
---

# Architecture

**아키텍처**: 4단계 분석 파이프라인 구조

## 개요

이 카테고리는 dependency-linker의 4단계 파이프라인 아키텍처를 설명합니다. 각 단계는 명확한 책임과 입출력을 가지며, 순차적으로 실행됩니다.

# Parent #Parent

* [Core Systems](../README.md) - 핵심 시스템 카테고리

# Children #Children

## 📦 파이프라인 단계

* [Extraction Stage](./extraction.md) - 1단계: 소스 코드에서 데이터 추출
* [Storage Stage](./storage.md) - 2단계: 그래프 데이터베이스 저장
* [Analysis Stage](./analysis.md) - 3단계: 의존성 분석 및 쿼리
* [Inference Stage](./inference.md) - 4단계: 고급 추론 및 관계 도출

# Siblings.Related #Siblings.Related

* [Type System](../types/README.md) - 타입 시스템
* [Parser System](../parsers/README.md) - 파서 시스템

---

## 4단계 파이프라인

Dependency Linker는 4단계 파이프라인으로 코드베이스를 분석합니다:

```
1. EXTRACTION (추출)
   ↓
2. STORAGE (저장)
   ↓
3. ANALYSIS (분석)
   ↓
4. INFERENCE (추론)
```

### 1. EXTRACTION (추출)
**목적**: 소스 코드에서 구조화된 데이터 추출

- **입력**: 소스 코드 파일
- **처리**: Tree-sitter 파서 → AST → Symbol/Dependency 추출
- **출력**: SymbolInfo[], Dependency[]

자세한 내용: [Extraction Stage](./extraction.md)

### 2. STORAGE (저장)
**목적**: 추출된 데이터를 그래프 데이터베이스에 저장

- **입력**: SymbolInfo[], Dependency[]
- **처리**: Node 저장 → Edge 저장 → Semantic Tag 생성
- **출력**: 그래프 데이터베이스 (nodes, edges)

자세한 내용: [Storage Stage](./storage.md)

### 3. ANALYSIS (분석)
**목적**: 저장된 데이터를 쿼리하고 패턴 분석

- **입력**: 그래프 데이터베이스
- **처리**: Direct Query → Pattern Analysis → Domain Analysis
- **출력**: 필터링된 노드 및 엣지

자세한 내용: [Analysis Stage](./analysis.md)

### 4. INFERENCE (추론)
**목적**: 명시적 관계에서 암시적 관계 도출

- **입력**: 기본 그래프 구조
- **처리**: Hierarchical → Transitive → Inheritable Inference
- **출력**: 추론된 관계 및 확장된 그래프

자세한 내용: [Inference Stage](./inference.md)

---

## 데이터 흐름도

```
┌─────────────────────────────────────────────────┐
│  1. EXTRACTION (추출)                            │
│                                                 │
│  Source Code                                    │
│       ↓                                         │
│  Tree-sitter Parser                             │
│       ↓                                         │
│  AST (Abstract Syntax Tree)                     │
│       ↓                                         │
│  Symbol Extractor                               │
│       ↓                                         │
│  SymbolInfo[] + Dependency[]                    │
│                                                 │
│  Type 결정: AST → "class", "function" 등        │
└─────────────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────────────┐
│  2. STORAGE (저장)                               │
│                                                 │
│  GraphDatabase.upsertNode()                     │
│       ↓                                         │
│  nodes table                                    │
│  - type: "class" (대상 식별, 필수)              │
│  - semantic_tags: [] (복합적 의미, 선택적)      │
│       ↓                                         │
│  GraphDatabase.upsertEdge()                     │
│       ↓                                         │
│  edges table                                    │
│  - type: "imports" (관계 유형, 필수)            │
│       ↓                                         │
│  Edge Type 관리 (계층 구조)                      │
│       ↓                                         │
│  [선택사항] Semantic Tag 생성                    │
│  - 필요시 추출 룰 적용                           │
└─────────────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────────────┐
│  3. ANALYSIS (분석)                              │
│                                                 │
│  Direct Queries:                                │
│  - findNodes({ type, semanticTags })            │
│  - findEdges({ edgeType })                      │
│       ↓                                         │
│  Pattern Analysis:                              │
│  - Architecture layers (service, controller)    │
│  - Domain boundaries (auth, database)           │
│       ↓                                         │
│  Results: Filtered nodes + edges                │
└─────────────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────────────┐
│  4. INFERENCE (추론)                             │
│                                                 │
│  Hierarchical:                                  │
│  - Parent type → includes children              │
│  - "imports" → imports_library + imports_file   │
│       ↓                                         │
│  Transitive (SQL Recursive CTE):                │
│  - A→B, B→C ⇒ A→C                               │
│  - 전체 의존성 트리                              │
│       ↓                                         │
│  Inheritable:                                   │
│  - Parent-child propagation                     │
│  - File→Class→Method containment                │
│       ↓                                         │
│  Results: Inferred relationships                │
└─────────────────────────────────────────────────┘
```

---

## 핵심 개념

### Node Type (대상 식별, 필수)
- **정의**: 노드가 무엇을 수식하는지 식별
- **예시**: `file`, `class`, `method`, `function`, `interface`
- **결정 시점**: EXTRACTION 단계에서 AST로부터 자동 추출
- **저장 위치**: `nodes.type` 컬럼

### Edge Type (관계 유형, 필수)
- **정의**: 노드 간의 관계 유형 식별
- **예시**: `imports`, `calls`, `extends`, `depends_on`
- **계층 구조**: 부모-자식 관계로 조직화
- **저장 위치**: `edges.type` 컬럼

### Semantic Tags (복합적 의미 표현, 선택적)
- **정의**: 노드가 담고 있는 복잡한 정보와 복합적인 의미를 표현
- **예시**: `service-layer`, `auth-domain`, `public-api`, `react-component`
- **결정 시점**: STORAGE 단계에서 필요시 추출 룰 적용
- **저장 위치**: `nodes.semantic_tags` 컬럼 (JSON array)

### Inference (추론)
- **Hierarchical**: 타입 계층을 통한 포괄적 쿼리
- **Transitive**: 직접 관계에서 간접 관계 도출
- **Inheritable**: 포함 관계를 통한 전파

---

**Last Updated**: 2025-10-12
**Total Stages**: 4
**Target Audience**: System Architects, Contributors
