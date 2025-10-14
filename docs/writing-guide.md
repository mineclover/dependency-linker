---
id: writing-guide
type: entrypoint
status: stable
version: 1.0.0
convention: entrypoint-knowledge-separation
---

# 문서 작성 가이드 (Writing Guide)

## 목적 #Purpose

문서 작성 시 참조해야 할 모든 원칙과 컨벤션의 통합 진입점입니다.

**대상**: 문서를 작성하거나 리뷰하는 모든 개발자

**제공**:
- 작성 원칙 체계 (기본 → 프랙탈 → 컨벤션)
- 상황별 참조 순서
- 실천 체크리스트

## Parent #Parent

* [Documentation Index](./README.md) @type:index !required - 문서 인덱스

## Dependencies #Dependencies

* [Writing Principles](./writing-principles.md) @type:reference !required
  - Doumont의 5가지 작성 원칙 (Simplicity, Clarity, Structure, Precision, Examples)
* [Fractal Core Principles](./nextFractal/core/04-core-principles.md) @type:reference !required
  - 프랙탈 문서 시스템의 7가지 핵심 원칙
* [Conventions Overview](./nextFractal/conventions/README.md) @type:reference !required
  - 실천 가능한 컨벤션 모음 (Heading Tag, Entry Point-Knowledge Separation, 6-Layer Structure)
* [Heading Tag Convention](./nextFractal/conventions/01-heading-tag-convention.md) @type:reference !required
  - 헤딩 태그 작성 규칙 (`## Heading #Tag` 형식)

---

## 📚 작성 원칙 체계

### 1. 기본 작성 원칙
→ [Writing Principles](./writing-principles.md)

**출처**: Jean-luc Doumont "Trees, maps, and theorems"

**핵심**:
- Simplicity (간결성)
- Clarity (명확성)
- Structure (구조)
- Precision (정확성)
- Examples (예제 최소화)

**언제 사용**: 모든 문서 작성 시 기본 원칙

---

### 2. 프랙탈 문서 원칙
→ [Fractal Core Principles](./nextFractal/core/04-core-principles.md)

**핵심 7가지**:
1. 자기 유사성 (Self-Similarity)
2. 계층적 구체화 (Hierarchical Refinement)
3. 심볼 중심 (Symbol-Centric)
4. 동적 계층 조정 (Dynamic Hierarchy)
5. Lab-Symbol 흐름 (Lab-Symbol Flow)
6. 명시적 의존성 (Explicit Dependency)
7. 간결성과 명확성 (Conciseness & Clarity)

**언제 사용**: 프랙탈 문서 시스템으로 구조화할 때

---

### 3. 컨벤션 (실천 규칙)
→ [Conventions Overview](./nextFractal/conventions/README.md)

**필수 컨벤션**:
- [Heading Tag Convention](./nextFractal/conventions/01-heading-tag-convention.md) - `## Heading #Tag` 형식
- 디렉토리 README 필수 - 모든 디렉토리에 README.md

**선택 컨벤션**:
- [6-Layer Structure](./nextFractal/conventions/6-layer-structure.md) - Software architecture용

**언제 사용**: 구체적인 작성 규칙이 필요할 때

---

## ✅ 문서 작성 체크리스트

### 새 문서 작성 시

**1. 기본 구조**
- [ ] Frontmatter 작성 (id, type, status, version)
- [ ] Parent 관계 정의
- [ ] 필요시 Dependencies/Children 정의

**2. Writing Principles 준수**
- [ ] 불필요한 단어 제거 (Simplicity)
- [ ] 한 문단 = 한 개념 (Clarity)
- [ ] 계층적 헤딩 구조 (Structure)
- [ ] 구체적 동사 사용 (Precision)
- [ ] 코드/테스트 있으면 예제 삭제 (Examples)

**3. Fractal Principles 적용**
- [ ] 적절한 추상화 수준 선택 (Hierarchical Refinement)
- [ ] Heading으로 심볼 정의 (Symbol-Centric)
- [ ] 명시적 의존성 표시 (Explicit Dependency)

**4. Convention 준수**
- [ ] Level 2 헤딩에 Fractal 태그 사용 (`## Heading #Tag`)
- [ ] 디렉토리 생성 시 README.md 포함

---

## 🔄 문서 리뷰 체크리스트

### 기존 문서 개선 시

**1. 간소화 (Simplicity)**
- [ ] 장황한 설명 → 핵심만 남기기
- [ ] 불필요한 예제 삭제 (코드/테스트 있으면)
- [ ] 중복 섹션 통합

**2. 명확화 (Clarity)**
- [ ] 모호한 표현 → 구체적 표현
- [ ] 긴 문단 → 짧은 문단
- [ ] 복잡한 구조 → 단순한 구조

**3. 구조화 (Structure)**
- [ ] 헤딩 계층 정리 (최대 3단계)
- [ ] 관련 내용 그룹핑
- [ ] 논리적 순서 배치

**4. 관계 명확화 (Explicit Dependency)**
- [ ] Dependencies 섹션 업데이트
- [ ] Broken links 수정
- [ ] 참조 대상 명확히

---

## 🎓 사용 시나리오

### Scenario 1: 새 기능 문서 작성

**상황**: CLI 새 명령어 문서 작성

**참조 순서**:
1. [Writing Principles](./writing-principles.md) → 기본 작성법
2. [Heading Tag Convention](./nextFractal/conventions/01-heading-tag-convention.md) → 헤딩 형식
3. [Fractal Core Principles](./nextFractal/core/04-core-principles.md) → 관계 정의

**결과**: 간결하고 명확한 CLI 문서

---

### Scenario 2: 기존 문서 간소화

**상황**: 215줄 문서 → 92줄로 축소

**참조 순서**:
1. [Writing Principles](./writing-principles.md#examples) → 예제 삭제 기준
2. [Fractal Core Principles](./nextFractal/core/core-principles.md#7-간결성과-명확성) → 간소화 프로세스

**결과**: 57% 감소, 가독성 향상

---

### Scenario 3: 아키텍처 문서 구조화

**상황**: 소프트웨어 시스템 문서화

**참조 순서**:
1. [6-Layer Structure](./nextFractal/conventions/6-layer-structure.md) → Layer 정의
2. [Fractal Core Principles](./nextFractal/core/core-principles.md#1-자기-유사성) → 컨테이너 구조
3. [Conventions](./nextFractal/conventions/README.md#디렉토리-readme-컨벤션) → README 규칙

**결과**: 확장 가능한 계층적 문서 시스템

---

## 🔗 빠른 참조

| 질문 | 참조 문서 | 섹션 |
|------|----------|------|
| 문장을 어떻게 간결하게? | [Writing Principles](./writing-principles.md#1-simplicity) | Simplicity |
| 헤딩 형식은? | [Heading Tag Convention](./nextFractal/conventions/01-heading-tag-convention.md) | 전체 |
| 예제를 언제 삭제? | [Writing Principles](./writing-principles.md#examples) | Examples |
| 의존성을 어떻게 표시? | [Fractal Core Principles](./nextFractal/core/core-principles.md#6-명시적-의존성) | Explicit Dependency |
| 디렉토리 구조는? | [Conventions](./nextFractal/conventions/README.md#디렉토리-readme-컨벤션) | Directory README |
| Layer는 어떻게 나눔? | [6-Layer Structure](./nextFractal/conventions/6-layer-structure.md) | 전체 |

---

## 💡 원칙

**이 문서는 진입점(Entry Point)입니다**:
- ✅ 참조만 포함 (지식 중복 없음)
- ✅ 맥락과 사용법 제공
- ✅ 자유롭게 생성/수정 가능
- ✅ 단일 진실 공급원(SSOT) 유지

**지식은 참조된 문서에 있습니다**:
- Writing Principles → Doumont 원칙 상세
- Fractal Core Principles → 프랙탈 7원칙 상세
- Conventions → 실천 규칙 상세

---

*Last Updated: 2025-10-14*
