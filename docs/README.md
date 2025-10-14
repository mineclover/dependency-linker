---
rdfId: dependency-linker/docs/README.md
id: documentation-hub
title: Documentation Hub
type: index
status: stable
version: 2.0.0
---

# Documentation Hub

Advanced TypeScript Dependency Analysis Tool의 완전한 문서 인덱스입니다.

이 프로젝트는 **지식 관리 철학**을 따르며, 문서와 코드가 1:1로 매핑되는 구조를 지향합니다.

# Parent #Parent

* [Project Root](../README.md) @type:index !required - 프로젝트 루트

# Siblings.Related #Siblings.Related

* [CLAUDE.md](../CLAUDE.md) @type:guide #relation:complementary - AI 개발 컨텍스트
* [DEVELOPMENT.md](../DEVELOPMENT.md) @type:guide #relation:complementary - 개발 환경 설정
* [CONTRIBUTING.md](../CONTRIBUTING.md) @type:guide #relation:complementary - 기여 가이드

---

## 📚 Knowledge Management Structure

### 지식 관리 원칙

이 프로젝트는 **docs-code 1:1 매핑** 원칙을 따릅니다:
- **docs/**: 의사결정 과정, 요구사항, 히스토리 문서화
- **src/**: 문서화된 설계의 구현
- **관계**: Fractal Document Structure로 명시적 관계 표현

### Docs-Code Mapping

| Documentation | Implementation | Relationship |
|---------------|----------------|--------------|
| [nextFractal/](./nextFractal/) | - | **Knowledge Base** - Fractal 문서 시스템 정의 |
| [04-core-systems/](./04-core-systems/) | [src/core/](../src/core/), [src/parsers/](../src/parsers/), [src/queries/](../src/queries/) | **1:1** - 핵심 시스템 설계 및 구현 |
| [05-advanced-features/](./05-advanced-features/) | [src/namespace/](../src/namespace/), [src/scenarios/](../src/scenarios/), [src/performance/](../src/performance/) | **1:1** - 고급 기능 설계 및 구현 |
| [03-api-reference/](./03-api-reference/) | [src/api/](../src/api/) | **1:1** - API 명세 및 구현 |
| [06-development/](./06-development/) | [tests/](../tests/), [scripts/](../scripts/) | **Supporting** - 개발 프로세스 및 도구 |
| [07-specifications/](./07-specifications/) | - | **Reference** - 기술 명세 및 규격 |
| [08-reference/](./08-reference/) | - | **Reference** - 용어 정의 및 참조 |

### 5-Layer Project Structure

이 프로젝트는 5가지 계층으로 구성됩니다:

1. **specs/**: 개발 환경 정의 (CICD, 도구 선택) → scripts/와 연계
2. **docs/**: 지식 베이스 + 기능 문서 (src/와 1:1 매핑)
3. **src/**: 구현 코드 (docs/와 1:1 매핑)
4. **tests/**: 검증 (feature → code → test 흐름)
5. **scripts/**: 개발 환경 관리 (specs/와 연계)

## 📚 문서 구조

### 🚀 [01-getting-started](./01-getting-started/README.md)
**시작하기**
- [Setup Guide](./01-getting-started/Setup-Guide.md) - 설치 및 초기 설정

### 📖 [02-user-guides](./02-user-guides/README.md)
**사용자 가이드**
- [User Guide Complete](./02-user-guides/USER-GUIDE-COMPLETE.md) - 완전한 사용자 가이드
- [Comprehensive Feature Guide](./02-user-guides/COMPREHENSIVE-FEATURE-GUIDE.md) - 종합 기능 가이드

### 🔧 [03-api-reference](./03-api-reference/README.md)
**API 문서**
- [API](./03-api-reference/API.md) - 완전한 API 문서
- [Single File Analysis API](./03-api-reference/single-file-analysis-api.md) - 단일 파일 분석 API
- [Node Listing API](./03-api-reference/NODE-LISTING-API.md) - 노드 목록 API

### 🏗️ [04-core-systems](./04-core-systems/README.md)
**핵심 시스템**
- [Query System Guide](./04-core-systems/QUERY-SYSTEM-GUIDE.md) - 쿼리 시스템 가이드
- [Parser System](./04-core-systems/PARSER_SYSTEM.md) - 파서 시스템
- [Pipeline Overview](./04-core-systems/pipeline-overview.md) - 파이프라인 개요
- [Type System](./04-core-systems/type-system.md) - 타입 시스템
- [RDF Addressing](./04-core-systems/rdf-addressing.md) - RDF 주소 체계

### 🚀 [05-advanced-features](./05-advanced-features/README.md)
**고급 기능**
- [Performance Optimization](./05-advanced-features/PERFORMANCE-OPTIMIZATION.md) - 성능 최적화
- [Namespace Scenario Guide](./05-advanced-features/namespace-scenario-guide.md) - 네임스페이스 시나리오
- [Custom Key Mapper Guide](./05-advanced-features/CustomKeyMapper-Guide.md) - 커스텀 키 매퍼
- [Edge Type Management](./05-advanced-features/edge-type-management.md) - 엣지 타입 관리

### 🛠️ [06-development](./06-development/README.md)
**개발 관련**
- [Conventions](./06-development/CONVENTIONS.md) - 개발 컨벤션
- [Testing Strategy](./06-development/testing-strategy.md) - 테스트 전략
- [Module Organization](./06-development/module-organization.md) - 모듈 구조

### 📋 [07-specifications](./07-specifications/README.md)
**명세서**
- [Core Specification](./07-specifications/CORE-SPECIFICATION.md) - 핵심 시스템 명세
- [Query Specification](./07-specifications/QUERY-SPECIFICATION.md) - 쿼리 시스템 명세

### 📖 [08-reference](./08-reference/README.md)
**참조 자료**
- [Glossary](./08-reference/GLOSSARY.md) - 용어집 및 정의
- [Package Exports](./08-reference/PACKAGE_EXPORTS.md) - 패키지 익스포트 처리

### 🧪 [test-fractal-docs](./test-fractal-docs/)
**테스트 문서 (Fractal Structure Example)**
- [Testing Guide](./test-fractal-docs/testing-guide.md) - 테스트 가이드 및 모범 사례

### 📘 [guides](./guides/)
**프로젝트 가이드**
- [Document Expansion Guide](./guides/document-expansion-guide.md) - 프랙탈 문서 확장 방법론

### 🔷 [nextFractal](./nextFractal/)
**Fractal Document System**
- [Overview](./nextFractal/README.md) - 프랙탈 문서 시스템 개요
- [Core System](./nextFractal/core/README.md) - 핵심 시스템 (태그, 파서, 검증)
- [Conventions](./nextFractal/conventions/README.md) - 문서 작성 컨벤션
- [Examples](./nextFractal/example/README.md) - 실제 적용 예시

## 🚀 빠른 시작

### 새로운 사용자
1. **[Setup Guide](./01-getting-started/Setup-Guide.md)** - 설치 및 설정
2. **[User Guide](./02-user-guides/USER-GUIDE-COMPLETE.md)** - 사용법 학습
3. **[API Reference](./03-api-reference/API.md)** - API 활용
4. **관련 문서**: [Core Systems](./04-core-systems/README.md) → [Advanced Features](./05-advanced-features/README.md)

### 개발자
1. **[Core Systems](./04-core-systems/README.md)** - 핵심 시스템 이해
2. **[Development Guide](./06-development/README.md)** - 개발 가이드
3. **[Specifications](./07-specifications/README.md)** - 기술 명세
4. **관련 문서**: [API Reference](./03-api-reference/API.md) → [Performance Optimization](./05-advanced-features/PERFORMANCE-OPTIMIZATION.md)

### 고급 사용자
1. **[Advanced Features](./05-advanced-features/README.md)** - 고급 기능
2. **[Performance Optimization](./05-advanced-features/PERFORMANCE-OPTIMIZATION.md)** - 성능 튜닝
3. **[Query System](./04-core-systems/QUERY-SYSTEM-GUIDE.md)** - 쿼리 시스템
4. **관련 문서**: [Core Systems](./04-core-systems/README.md) → [Specifications](./07-specifications/README.md) → [Reference](./08-reference/README.md)

## 🔗 문서 간 연결

### 핵심 시스템 연관성
- **[Query System](./04-core-systems/QUERY-SYSTEM-GUIDE.md)** ↔ **[Query Specification](./07-specifications/QUERY-SPECIFICATION.md)**
- **[Parser System](./04-core-systems/PARSER_SYSTEM.md)** ↔ **[API Reference](./03-api-reference/API.md)**
- **[Type System](./04-core-systems/type-system.md)** ↔ **[Core Specification](./07-specifications/CORE-SPECIFICATION.md)**

### 고급 기능 연관성
- **[Performance Optimization](./05-advanced-features/PERFORMANCE-OPTIMIZATION.md)** ↔ **[API Reference](./03-api-reference/API.md)**
- **[Namespace Scenario](./05-advanced-features/namespace-scenario-guide.md)** ↔ **[User Guide](./02-user-guides/USER-GUIDE-COMPLETE.md)**
- **[Edge Type Management](./05-advanced-features/edge-type-management.md)** ↔ **[Core Specification](./07-specifications/CORE-SPECIFICATION.md)**

### 개발 관련 연관성
- **[Conventions](./06-development/CONVENTIONS.md)** ↔ **[Module Organization](./06-development/module-organization.md)**
- **[Testing Strategy](./06-development/testing-strategy.md)** ↔ **[Development Guide](./06-development/README.md)**
- **[Graph Maintenance](./06-development/graph-maintenance-conventions.md)** ↔ **[Core Systems](./04-core-systems/README.md)**

## 📊 문서 통계

- **총 문서 수**: 35개
- **카테고리**: 10개
- **시작하기**: 1개 문서
- **사용자 가이드**: 2개 문서
- **API 문서**: 3개 문서
- **핵심 시스템**: 7개 문서
- **고급 기능**: 5개 문서
- **개발 관련**: 6개 문서
- **명세서**: 2개 문서
- **참조 자료**: 2개 문서
- **테스트 문서**: 1개 문서
- **프로젝트 가이드**: 1개 문서

## 🔗 외부 링크

- **[Main README](../README.md)** - 프로젝트 개요
- **[Usage Guide](../USAGE.md)** - 빠른 사용법
- **[Architecture](../ARCHITECTURE.md)** - 시스템 아키텍처

## #Children
* [Getting Started](./01-getting-started/README.md)
* [User Guides](./02-user-guides/README.md)
* [API Reference](./03-api-reference/README.md)
* [Core Systems](./04-core-systems/README.md)
* [Advanced Features](./05-advanced-features/README.md)
* [Development Guide](./06-development/README.md)
* [Specifications](./07-specifications/README.md)
* [Reference](./08-reference/README.md)
* [Testing Guide](./test-fractal-docs/testing-guide.md)
* [Project Guides](./guides/README.md)
* [Fractal Document System](./nextFractal/README.md)