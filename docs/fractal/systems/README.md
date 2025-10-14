---
rdfId: dependency-linker/docs/fractal/systems/README.md
id: "fractal/systems"
type: "catalog"
status: "active"
version: "1.0.0"
---

# Core Systems

**핵심 시스템**: dependency-linker의 아키텍처 및 내부 구조

## 개요

이 카테고리는 dependency-linker의 핵심 시스템 아키텍처와 내부 동작 원리를 설명합니다. 시스템을 확장하거나 기여하려는 개발자를 위한 기술 문서입니다.

# Parent #Parent

* [Documentation Hub](../README.md) - Fractal structure documentation hub

# Children #Children

## 🏗️ Architecture

* [Architecture](./architecture/README.md) - 4단계 파이프라인 아키텍처
* [Pipeline Overview](./pipeline-overview.md) - 분석 파이프라인 전체 개요

## 📐 Type System

* [Type System](./types/README.md) - 노드 및 엣지 타입 시스템
* [Edge Type Management](./edge-type-management.md) - 엣지 타입 관리
* [RDF Addressing](./rdf-addressing.md) - RDF 기반 노드 식별
* [RDF Address Architecture](./rdf-address-architecture.md) - RDF 주소 아키텍처

## 🔍 Parser System

* [Parser System](./parsers/README.md) - Tree-sitter 기반 다중 언어 파서

## 🔍 Query System

* [Query System](./query-system/README.md) - 쿼리 엔진 시스템
* [Query System Guide](./query-system-guide.md) - 쿼리 사용 가이드

## 🧠 Analysis Systems

* [Dependency Graph Analysis](./DEPENDENCY_GRAPH_ANALYSIS.md) - 의존성 그래프 분석
* [Inference System](./inference-system.md) - 관계 추론 시스템
* [Unknown Symbol System](./unknown-symbol-system.md) - 미확인 심볼 처리

## 🔧 Maintenance & Patterns

* [Analyzer Ownership Pattern](./analyzer-ownership-pattern.md) - 분석기 소유권 패턴
* [Graph Maintenance Conventions](./graph-maintenance-conventions.md) - 그래프 유지보수 규칙

# Siblings.Related

* [User Guides](../guides/README.md) - 기능별 사용 가이드
* [API Reference](../api/README.md) - 프로그래밍 인터페이스
* [Getting Started](../getting-started/README.md) - 설치 및 초기 설정

---

## 시스템 레이어

### Layer 1: Parsing (파싱 레이어)
**Parser System** → AST 생성 및 트리 구조 파싱
- 언어별 파서 (TypeScript, JavaScript, Java, Python, Go)
- Tree-sitter 통합
- 성능 최적화 및 캐싱

### Layer 2: Query (쿼리 레이어)
**Query System** → AST 노드 탐색 및 추출
- Query Engine
- Tree-sitter Query 실행
- QueryResultMap 타입 시스템

### Layer 3: Storage (저장 레이어)
**Type System + RDF Addressing** → 그래프 데이터베이스 저장
- Node 타입 정의
- Edge 타입 정의
- RDF 기반 식별자

### Layer 4: Inference (추론 레이어)
**Inference System** → 관계 추론 및 그래프 분석
- 계층적 추론 (Hierarchical)
- 전이적 추론 (Transitive)
- 상속 가능한 추론 (Inheritable)
- Unknown Node 추론

---

## 아키텍처 다이어그램

```
┌─────────────────────────────────────────────────┐
│                 Application Layer               │
├─────────────────────────────────────────────────┤
│              Inference Engine (Layer 4)         │
│  - Hierarchical Inference                       │
│  - Transitive Inference                         │
│  - Inheritable Inference                        │
├─────────────────────────────────────────────────┤
│            Graph Database (Layer 3)             │
│  - RDF Node Identification                      │
│  - Node Type System                             │
│  - Edge Type System                             │
├─────────────────────────────────────────────────┤
│              Query Engine (Layer 2)             │
│  - Tree-sitter Queries                          │
│  - QueryResultMap                               │
│  - Custom Query Mapping                         │
├─────────────────────────────────────────────────┤
│              Parser Layer (Layer 1)             │
│  - TypeScript Parser                            │
│  - JavaScript Parser                            │
│  - Java, Python, Go Parsers                     │
└─────────────────────────────────────────────────┘
```

---

## 시스템 선택 가이드

### 전체 파이프라인 이해
→ **[Architecture](./architecture/README.md)** - 4단계 분석 파이프라인 구조

### 노드/엣지 타입 정의
→ **[Type System](./types/README.md)** - Node Type 및 Edge Type 분류

### 파서 확장하기
→ **[Parser System](./parsers/README.md)** - 다중 언어 AST 파서

---

**Last Updated**: 2025-10-12
**Total System Docs**: 11 (3 subcategories: architecture, types, parsers)
**Difficulty**: Advanced
**Target Audience**: Contributors, System Architects
