---
rdfId: dependency-linker/docs/nextFractal/core/tags/README.md
id: fractal-tag-system
type: specification
status: stable
version: 1.0.0
---

# 프랙탈 태그 시스템

프랙탈 문서에서 사용 가능한 모든 관계 태그의 명세와 등록 시스템입니다.

# Parent #Parent

* [Core Systems](../README.md) @type:specification - 코어 시스템 개요

# Children #Children

* [Contracts (Layer 1)](./contracts.md) @type:specification !required - 태그 인터페이스 정의
* [Types (Layer 2)](./types.md) @type:specification !required - 데이터 모델
* [Functions (Layer 3)](./functions.md) @type:specification !required - 순수 로직
* [Effects (Layer 4)](./effects.md) @type:specification !required - 부수효과
* [Pipelines (Layer 5)](./pipelines.md) @type:specification !required - 오케스트레이션
* [Flows (Layer 6)](./flows.md) @type:specification !required - 문서화 및 설계 이유

# Dependencies #Dependencies

* [6-Layer Structure Convention](../../conventions/02-6-layer-structure.md) @type:convention !required - 6-layer 구조 원칙

# Implements #Implements

* [FractalRelationshipConfig](../../../src/parsers/markdown/FractalRelationshipConfig.ts) @type:implementation !required - 태그 시스템 구현
* [FractalDocumentAnalyzer](../../../src/parsers/markdown/FractalDocumentAnalyzer.ts) @type:implementation !required - 문서 분석 구현
* [FractalHeadingTagParser](../../../src/parsers/markdown/FractalHeadingTagParser.ts) @type:implementation !required - 헤딩 태그 파싱 구현

# Tests #Tests

* [Fractal Config Tests](../../../tests/fractal-config-extensibility.test.ts) @type:test !required - 설정 확장성 테스트

# References #References

* [Markdown Specification](https://commonmark.org/) @external:specification - Markdown 앵커 링크 명세
* [TypeScript Handbook](https://www.typescriptlang.org/docs/) @external:documentation - TypeScript 타입 시스템

---

## Overview #Overview

프랙탈 태그 시스템의 개요에 대한 상세 내용은 다음 문서를 참조하세요.

#### Children #Children

* [태그 시스템 개요 상세](./tag-system-details/overview.md) @type:specification - 목적, 6-Layer 구조, 설계 원칙

---

## 🏷️ 등록된 태그 목록

프랙탈 태그 시스템에 등록된 태그 목록에 대한 상세 내용은 다음 문서를 참조하세요.

#### Children #Children

* [등록된 태그 목록 상세](./tag-system-details/registered-tags.md) @type:specification - Core, Extended, Feature Specification, Sibling 태그

---

## 🏗️ 6-Layer 구조

프랙탈 태그 시스템의 6-Layer 구조에 대한 상세 내용은 다음 문서를 참조하세요.

#### Children #Children

* [6-Layer 구조 상세](./tag-system-details/6-layer-structure.md) @type:specification - Layer 구성, 각 레이어 설명, 6-Layer 구조의 필요성

---

## 📐 태그 카테고리

프랙탈 태그 시스템의 태그 카테고리에 대한 상세 내용은 다음 문서를 참조하세요.

#### Children #Children

* [태그 카테고리 상세](./tag-system-details/tag-categories.md) @type:specification - 계층, 의존, 검증, 형제 관계

---

## 🔧 태그 등록 프로세스

프랙탈 태그 시스템의 태그 등록 프로세스에 대한 상세 내용은 다음 문서를 참조하세요.

#### Children #Children

* [태그 등록 프로세스 상세](./tag-system-details/tag-registration-process.md) @type:guide - 태그 명세 작성, DocumentRelationships 업데이트, FractalRelationshipConfig 등록, README.md 업데이트, 검증

---

## 📊 태그 사용 통계

프랙탈 태그 시스템의 태그 사용 통계에 대한 상세 내용은 다음 문서를 참조하세요.

#### Children #Children

* [태그 사용 통계 상세](./tag-system-details/tag-usage-statistics.md) @type:guide - 필수, 권장, 선택 태그 통계

---

## 🎯 태그 선택 가이드

프랙탈 태그 시스템의 태그 선택 가이드에 대한 상세 내용은 다음 문서를 참조하세요.

#### Children #Children

* [태그 선택 가이드 상세](./tag-system-details/tag-selection-guide.md) @type:guide - 명세, 가이드, 구현 문서별 태그 선택 가이드

---

## 🔍 태그 검색

프랙탈 태그 시스템의 태그 검색 기능에 대한 상세 내용은 다음 문서를 참조하세요.

#### Children #Children

* [태그 검색 상세](./tag-system-details/tag-search.md) @type:guide - CLI, 프로그래밍 방식 태그 검색

---

## 🐛 태그 문제 해결

프랙탈 태그 시스템의 태그 문제 해결에 대한 상세 내용은 다음 문서를 참조하세요.

#### Children #Children

* [태그 문제 해결 상세](./tag-system-details/tag-troubleshooting.md) @type:guide - 태그 인식, 카디널리티 검증, 태그 중복 문제 해결

---
## FutureExpansion #FutureExpansion

프랙탈 태그 시스템의 Future Enhancements에 대한 상세 내용은 다음 문서를 참조하세요.

#### Children #Children

* [Future Expansion 상세](./tag-system-details/tag-future-expansion.md) @type:guide - 계획된 태그, 확장 절차

---

*Last Updated: 2025-10-13*
