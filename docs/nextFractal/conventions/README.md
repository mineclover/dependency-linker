---
rdfId: dependency-linker/docs/nextFractal/conventions/README.md
id: fractal-conventions
type: convention
status: stable
version: 1.0.0
---

# 프랙탈 문서 구조 - 컨벤션 개요

프랙탈 구조를 실현하기 위한 다양한 컨벤션들을 탐색하고 정의합니다.

## Parent #Parent

* [Fractal Document Overview](../overview.md) @type:guide !required - 프랙탈 문서 시스템 개요

## Children #Children

* [Heading Tag Convention](./01-heading-tag-convention.md) @type:convention !required - 헤딩 태그 작성 규칙
* [6-Layer Structure](./02-6-layer-structure.md) @type:convention !required - 소프트웨어 아키텍처용 6-layer 구조
* [Entry Point-Knowledge Separation](./03-entrypoint-knowledge-separation.md) @type:convention !required - 진입점-지식 분리 패턴
* [Numbering Convention](./04-numbering-convention.md) @type:convention !required - 파일명 넘버링 규칙 (XX-YY-ZZ)
* [Implementation Reference](./05-implementation-reference.md) @type:convention !required - 구현 참조 및 문서 중복 최소화
* [Document Quality Convention](./06-document-quality-convention.md) @type:convention !required - 문서 품질 검증 가이드라인
* [컨벤션 목록 상세](./convention-list.md) @type:guide - 헤딩 태그, 진입점-지식 분리, 6-Layer 구조 컨벤션
* [컨벤션 선택 가이드 상세](./convention-selection-guide.md) @type:guide - 프로젝트 유형별 권장 컨벤션
* [컨벤션 간 관계 상세](./convention-relationships.md) @type:guide - 공통 기반 및 차별화 요소
* [컨벤션 설계 원칙 상세](./convention-design-principles.md) @type:guide - 목적 적합성, 학습 용이성, 도구 지원 가능성, 확장 가능성, 일관성 유지
* [디렉토리 README 컨벤션 상세](./directory-readme-convention.md) @type:convention - 핵심 규칙 및 구조 가이드
* [컨벤션 진화 프로세스 상세](./convention-evolution-process.md) @type:guide - 탐색, 정제, 검증, 표준화 단계
* [컨벤션 사용 가이드 상세](./convention-usage-guide.md) @type:guide - 새 프로젝트 시작 시, 기존 프로젝트 전환 시

## Dependencies #Dependencies

* [Tag System](../core/01-tags/README.md) @type:specification !required - 태그 시스템 명세

## Siblings.Related #Siblings.Related

* [Core System](../core/README.md) @type:architecture #relation:complementary - 핵심 시스템
* [Examples](../example/README.md) @type:example #relation:complementary - 실제 적용 예시

---

## 🎯 컨벤션의 목적

프랙탈 문서 구조의 핵심 원칙([Overview](../overview.md) 참조)을 구체적인 실천 방법으로 변환합니다.

### 컨벤션이란?

- **원칙 → 실천**: 추상적 원칙을 구체적 규칙으로
- **일관성 보장**: 모든 레벨에서 동일한 패턴 적용
- **도구 지원**: 자동화와 검증이 가능한 형태

---

## 📚 컨벤션 목록

프랙탈 문서 시스템의 주요 컨벤션 목록은 다음 문서를 참조하세요.

#### Children #Children

* [컨벤션 목록 상세](./convention-list.md) @type:guide - 헤딩 태그, 진입점-지식 분리, 6-Layer 구조 컨벤션

---

## 🔑 컨벤션 선택 가이드

프랙탈 문서 시스템의 컨벤션 선택 가이드에 대한 상세 내용은 다음 문서를 참조하세요.

#### Children #Children

* [컨벤션 선택 가이드 상세](./convention-selection-guide.md) @type:guide - 프로젝트 유형별 권장 컨벤션

---

## 🧩 컨벤션 간 관계

프랙탈 문서 시스템의 컨벤션 간 관계에 대한 상세 내용은 다음 문서를 참조하세요.

#### Children #Children

* [컨벤션 간 관계 상세](./convention-relationships.md) @type:guide - 공통 기반 및 차별화 요소

---

## 📐 컨벤션 설계 원칙

프랙탈 문서 시스템의 컨벤션 설계 원칙에 대한 상세 내용은 다음 문서를 참조하세요.

#### Children #Children

* [컨벤션 설계 원칙 상세](./convention-design-principles.md) @type:guide - 목적 적합성, 학습 용이성, 도구 지원 가능성, 확장 가능성, 일관성 유지

---

## 📁 디렉토리 README 컨벤션

프랙탈 문서 시스템의 디렉토리 README 컨벤션에 대한 상세 내용은 다음 문서를 참조하세요.

#### Children #Children

* [디렉토리 README 컨벤션 상세](./directory-readme-convention.md) @type:convention - 핵심 규칙 및 구조 가이드

---

## 🔄 컨벤션 진화 프로세스

프랙탈 문서 시스템의 컨벤션 진화 프로세스에 대한 상세 내용은 다음 문서를 참조하세요.

#### Children #Children

* [컨벤션 진화 프로세스 상세](./convention-evolution-process.md) @type:guide - 탐색, 정제, 검증, 표준화 단계

---

## 🎓 컨벤션 사용 가이드

프랙탈 문서 시스템의 컨벤션 사용 가이드에 대한 상세 내용은 다음 문서를 참조하세요.

#### Children #Children

* [컨벤션 사용 가이드 상세](./convention-usage-guide.md) @type:guide - 새 프로젝트 시작 시, 기존 프로젝트 전환 시

---

## RelatedDocuments #RelatedDocuments

- **상위**: [Overview](../overview.md) - 프랙탈 문서 구조의 핵심 개념과 원칙
- **하위**:
  - [6-Layer 구조](./02-6-layer-structure.md) - Software architecture 최적화

---

## 📝 컨벤션 제안

새로운 컨벤션 아이디어 제안에 대한 상세 내용은 다음 문서를 참조하세요.

#### Children #Children

* [컨벤션 제안 상세](./convention-proposal.md) @type:guide - Issue 생성, 프로토타입, 피드백, 문서화

---

*Last Updated: 2025-10-13*
