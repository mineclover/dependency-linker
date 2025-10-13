---
id: fractal-document-overview
type: guide
status: stable
version: 2.0.0
---

# 프랙탈 문서 구조 - 개요

프랙탈 문서 시스템의 핵심 개념과 철학을 설명합니다.

# Parent #Parent

* [Parser Implementation](./core/parser-implementation.md) @type:specification - 파서 구현 명세

# Children #Children

* [Symbol System](./core/symbol-system.md) @type:feature - 심볼 시스템
* [Hierarchy Management](./core/hierarchy-management.md) @type:feature - 계층 관리
* [Workflow](./core/workflow.md) @type:guide - 작업 흐름
* [Core Principles](./core/core-principles.md) @type:guide - 핵심 원칙
* [Template](./core/template.md) @type:template - 실제 작성용 템플릿
* [Template Guide](./core/template-guide.md) @type:guide - 템플릿 기능 상세 설명
* [Parser Implementation](./core/parser-implementation.md) @type:specification - 파서 구현 명세
* [Convention Overview](./conventions/README.md) @type:architecture - 컨벤션 개요
* [Example](./example/README.md) @type:example - 실제 적용 예시

# Dependencies #Dependencies

* [Parser Implementation](./core/parser-implementation.md) @type:specification !required - 문서 분석 파서 명세

# Siblings.Related #Siblings.Related

* [6-Layer Structure](./conventions/6-layer-structure.md) @type:convention #relation:complementary - Software architecture용 컨벤션

# References #References

* [Markdown Specification](https://commonmark.org/) @external:specification - Markdown 명세
* [YAML Specification](https://yaml.org/spec/) @external:specification - YAML 명세

---

## WhatIsFractalDoc #WhatIsFractalDoc

**문서 간 의존성을 명시적으로 추적**할 수 있는 자기 유사적 문서 시스템입니다.

### 핵심 개념

- **계층적 구체화**: 상위는 포괄적, 하위는 구체적
- **심볼 포인트**: 이해하기 좋은 추상화 수준
- **동적 진화**: 문서도 코드처럼 리팩토링

---

## 📚 시스템 구성

프랙탈 문서는 4가지 핵심 기능으로 구성됩니다:

### 핵심 기능

**의존성**:
- [Symbol System](./core/symbol-system.md) @type:feature - 심볼 참조와 `#labs` 태그 시스템
- [Hierarchy Management](./core/hierarchy-management.md) @type:feature - 재사용성 기반 동적 계층 조정
- [Workflow](./core/workflow.md) @type:guide - 5단계 문서 작성 프로세스
- [Core Principles](./core/core-principles.md) @type:guide - 6가지 시스템 설계 원칙

### 템플릿

**참고 자료**:
- [Template](./core/template.md) @type:template - 새 문서 작성용 템플릿
- [Template Guide](./core/template-guide.md) @type:guide - 템플릿 기능 상세 설명
- [Metadata Annotations](./core/metadata-annotations.md) @type:specification - 메타데이터 어노테이션 시스템

---

## 🔧 사용 방법

### 컨벤션

**참고 자료**:
- [Convention Overview](./conventions/README.md) @type:architecture - 컨벤션 개요
- [6-Layer Structure](./conventions/6-layer-structure.md) @type:convention - Software architecture용 컨벤션

### 예시

**참고 자료**:
- [Example](./example/README.md) @type:example - 프랙탈 문서 실제 적용 예시

---

## ProblemsSolved #ProblemsSolved

### 1. 문서 간 관계 불명확
**해결**: 심볼 참조 시스템 → [Symbol System](./core/symbol-system.md) @type:feature 참고

### 2. 재사용 가능한 지식의 매몰
**해결**: 동적 계층 조정 → [Hierarchy Management](./core/hierarchy-management.md) @type:feature 참고

### 3. 탐색과 구현의 혼재
**해결**: `#labs` 태그로 구분 → [Workflow](./core/workflow.md) @type:guide 참고

### 4. 추상화 수준 불일치
**해결**: 심볼 포인트 기준 → [Core Principles](./core/core-principles.md) @type:guide 참고

### 5. 확장성 한계
**해결**: 프랙탈 구조로 무한 확장

---

## 🎓 핵심 통찰

> **"문서도 코드처럼 리팩토링된다"**

프랙탈 문서는 정적인 조직이 아닌 **동적으로 진화하는 지식 시스템**입니다.

코드의 함수 추출과 공유 모듈 분리처럼, 문서도 리팩토링을 통해 지속적으로 구조를 개선합니다.

**상세 내용**: [Core Principles](./core/core-principles.md)

---

## GettingStarted #GettingStarted

### 1. 템플릿 이해하기
[Template Guide](./core/template-guide.md) @type:guide - 템플릿 사용법 학습

### 2. 예시 살펴보기
[Example](./example/README.md) @type:example - 실제 적용 사례 확인

### 3. 첫 문서 작성하기
[Template](./core/template.md) @type:template - 복사하여 새 문서 작성

### 4. 워크플로우 적용하기
[Workflow](./core/workflow.md) @type:guide - 체계적 문서 관리

---

*Last Updated: 2025-10-13*
