---
rdfId: dependency-linker/docs/fractal/reference/README.md
id: "fractal/reference"
type: "catalog"
status: "active"
version: "1.0.0"
---

# Reference

**참조 자료**: dependency-linker의 용어집 및 명세

## 개요

이 카테고리는 dependency-linker의 참조 자료와 용어집을 제공합니다. 프로젝트 전체에서 사용되는 용어와 개념을 명확히 정의합니다.

# Parent #Parent

* [Documentation Hub](../README.md) - Fractal structure documentation hub

# Children #Children

## 📖 Terminology

* [Glossary](./glossary.md) - 용어집 및 정의

## 📦 Package Reference

* [Package Exports](./package-exports.md) - 패키지 익스포트 처리

# Siblings.Related

* [Core Systems](../systems/README.md) - 시스템 아키텍처
* [API Reference](../api/README.md) - 프로그래밍 인터페이스
* [User Guides](../guides/README.md) - 기능별 사용 가이드

---

## 주요 개념

### 핵심 용어
- **Node**: 그래프의 노드 (파일, 클래스, 함수, 심볼 등)
- **Edge**: 노드 간의 관계 (의존성, 호출, 상속 등)
- **RDF Addressing**: RDF 기반 노드 식별 체계
- **Namespace**: 논리적 파일 그룹화 시스템
- **Query**: Tree-sitter 기반 코드 분석 쿼리

### 타입 시스템
- **Node Types**: 파일, 클래스, 함수, 인터페이스, 타입, 심볼 등
- **Edge Types**: imports, calls, extends, implements, contains 등
- **Semantic Tags**: 컨텍스트 기반 분류 태그

### 분석 개념
- **Query Categories**: imports, classes, functions, symbols, dependencies
- **Inference Rules**: Hierarchical, Transitive, Inheritable
- **Parser System**: Tree-sitter 기반 다중 언어 파서

---

## 빠른 검색

### 용어 찾기
→ **[Glossary](./glossary.md)**

### 패키지 시스템 이해
→ **[Package Exports](./package-exports.md)**

### 타입 시스템 참조
→ **[Type System](../systems/type-system.md)**

### 쿼리 시스템 참조
→ **[Query System Guide](../systems/query-system-guide.md)**

---

## 참조 자료 활용

### 신규 기여자
1. Glossary에서 주요 용어 학습
2. Type System으로 데이터 구조 이해
3. API Reference로 인터페이스 파악
4. User Guides로 사용법 숙지

### 시스템 확장
1. Type System에서 타입 정의 확인
2. Query System에서 쿼리 구조 학습
3. Parser System에서 파서 인터페이스 이해
4. API Reference에서 통합 방법 확인

### 문제 해결
1. Glossary에서 용어 정의 확인
2. 관련 시스템 문서 참조
3. API Reference에서 사용법 확인
4. Troubleshooting 가이드 참조

---

**Last Updated**: 2025-10-12
**Total Reference Docs**: 2
**Target Audience**: All Users, Contributors
