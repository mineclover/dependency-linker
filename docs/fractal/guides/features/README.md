---
id: "fractal/guides/features"
type: "catalog"
status: "active"
---

# Feature Guides

**기능별 가이드**: dependency-linker의 고급 기능 및 특화 기능

## 개요

이 카테고리는 dependency-linker의 고급 기능들을 기능별로 상세히 설명합니다. Namespace 시스템, Inference 엔진, Symbol 분석 등 특화된 기능들을 깊이 있게 다룹니다.

# Parent #Parent

* [User Guides](../README.md) - 사용자 가이드 카테고리

# Children #Children

## 📖 종합 가이드

* [Complete Feature Guide](./complete-guide.md) - 모든 기능 포괄 가이드
* [Comprehensive Guide](./comprehensive-guide.md) - 종합 기능 가이드

## 📁 Namespace 시스템

* [Namespace Guide](./namespace.md) - Glob 기반 파일 조직화
* [Namespace Configuration](./namespace-config.md) - Namespace 설정 및 최적화
* [Namespace Scenario Guide](./namespace-scenario.md) - Scenario 기반 분석

## 🔮 Inference 시스템

* [Inference Engine](./inference.md) - 의존성 추론 엔진

## 🔍 Symbol 분석

* [Symbol Analysis](./symbol-analysis.md) - 심볼 수준 의존성 추적

## 🎯 특화 기능

* [Custom Key Mapper](./custom-key-mapper.md) - 사용자 정의 쿼리 매핑
* [RDF File System](./rdf-file-system.md) - RDF 기반 파일 위치 시스템
* [Markdown Writing](./markdown-writing.md) - Markdown 작성 및 분석

## ⚡ 고급 기능

* [Advanced Features](./advanced.md) - 고급 사용 패턴

# Siblings.Related #Siblings.Related

* [Core Guides](../core/README.md) - 기본 사용법
* [CLI Commands](../cli/README.md) - 명령어 레퍼런스
* [Core Systems](../../systems/README.md) - 시스템 아키텍처

# Dependencies #Dependencies

* [Core Guides](../core/README.md) - 기본 사용법 선행 학습 권장
* [Core Systems](../../systems/README.md) - 시스템 아키텍처 이해 권장

---

## 기능별 사용 시나리오

### Namespace 시스템
**When to use**: 대규모 프로젝트에서 파일을 논리적으로 그룹화하고 배치 분석이 필요할 때
**Key benefits**: Glob 패턴 매칭, 배치 분석, 의미론적 태그

### Inference 엔진
**When to use**: 명시적 import/export 없이 간접 의존성을 추적해야 할 때
**Key benefits**: 계층적 추론, 전이적 관계, 상속 가능 관계

### Symbol 분석
**When to use**: 함수 호출, 클래스 인스턴스화 등 세밀한 심볼 수준 추적이 필요할 때
**Key benefits**: Call tracking, Type reference, Inheritance

### 고급 기능
**When to use**: 커스텀 쿼리, 성능 최적화, 확장 개발이 필요할 때
**Key benefits**: 유연한 확장성, 성능 튜닝, 고급 패턴

---

**Last Updated**: 2025-10-12
**Total Docs**: 4 (계획)
**Target Audience**: 중급 이상 사용자
