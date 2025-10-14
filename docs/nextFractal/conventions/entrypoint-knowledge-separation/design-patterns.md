---
rdfId: dependency-linker/docs/nextFractal/conventions/entrypoint-knowledge-separation/design-patterns.md
id: design-patterns
type: guide
status: stable
version: 1.0.0
---

# Design Patterns

진입점-지식 분리의 설계 패턴 가이드입니다.

## Parent #Parent

* [Entry Point-Knowledge Separation](./README.md) @type:convention !required - 컨벤션 개요

## Dependencies #Dependencies

* [Progressive Evolution](./progressive-evolution.md) @type:guide !required - 점진적 진화 가이드

---

## 📐 Pattern 1: 통합 진입점

### 사용 사례
여러 관련 지식을 하나의 맥락으로 제공

### 구조

```markdown
# Writing Guide (Entry Point)

## 목적 #Purpose
문서 작성 시 참조할 모든 원칙의 통합 진입점

## Dependencies #Dependencies
* [Writing Principles](./writing-principles.md) @type:reference !required
  - Doumont의 5가지 작성 원칙
* [Core Principles](./core/core-principles.md) @type:reference !required
  - 프랙탈 문서 시스템의 7가지 원칙
* [Conventions](./conventions/README.md) @type:reference !required
  - 실천 가능한 컨벤션 모음

---

## 작성 체계 #System

### 1. 기본 원칙
→ [Writing Principles](./writing-principles.md)

**핵심**: Simplicity, Clarity, Structure, Precision, Examples
**요약**: 독자의 인지 부하를 최소화하고 명확한 구조로 전달

### 2. 프랙탈 원칙
→ [Core Principles](./core/core-principles.md)

**핵심**: Self-Similarity, Hierarchical Refinement, Symbol-Centric, ...
**요약**: 자기 유사적 구조로 확장 가능한 문서 시스템

### 3. 실천 규칙
→ [Conventions](./conventions/README.md)

**핵심**: Heading Tag, Entry Point-Knowledge Separation, 6-Layer
**요약**: 구체적인 작성 규칙과 검증 방법
```

### 장점
- ✅ 관련 지식을 한 곳에서 접근
- ✅ 순서와 맥락 제공
- ✅ 지식 중복 없음

### 예시
- `writing-guide.md` - 작성 원칙 통합
- `development-guide.md` - 개발 관련 지식 통합
- `deployment-guide.md` - 배포 관련 지식 통합

---

## 👤 Pattern 2: 역할별 진입점

### 사용 사례
같은 지식을 다른 역할에 맞게 제공

### 구조

**신규 개발자용**:
```markdown
# Onboarding Guide

## 목적 #Purpose
신규 개발자를 위한 첫 주 학습 가이드

## Dependencies #Dependencies
* [Writing Principles](./writing-principles.md) @type:reference !required
  - 문서 작성 기본 원칙
* [Development Setup](./development.md) @type:reference !required
  - 개발 환경 설정

---

## 첫 주 체크리스트 #FirstWeek

### Day 1-2: 문서 작성 원칙
→ [Writing Principles](./writing-principles.md)

**학습 목표**: Simplicity, Clarity 이해
**실습**: 기존 문서 1개 리뷰하고 개선점 제안

### Day 3-4: 개발 환경
→ [Development Setup](./development.md)

**학습 목표**: 로컬 환경 설정 완료
**실습**: Hello World 실행
```

**아키텍트용**:
```markdown
# Architecture Guide

## 목적 #Purpose
시스템 아키텍처 설계 및 문서화 가이드

## Dependencies #Dependencies
* [Writing Principles](./writing-principles.md) @type:reference !required
  - 문서 명확성 원칙
* [6-Layer Structure](./conventions/6-layer-structure.md) @type:reference !required
  - 아키텍처 계층 구조
* [Design Patterns](./architecture/patterns.md) @type:reference !required
  - 설계 패턴 카탈로그

---

## 아키텍처 문서화 #Documentation

### 1. 구조 설계
→ [6-Layer Structure](./conventions/6-layer-structure.md)

**적용**: Contract → Type → Function → Effect → Pipeline → Flow
**도구**: Mermaid 다이어그램, ADR

### 2. 명확한 작성
→ [Writing Principles](./writing-principles.md#clarity)

**적용**: 한 문단 = 한 개념, 구체적 동사
**체크**: 아키텍처 결정 명확히 전달되는가?
```

### 장점
- ✅ 역할별 맞춤 맥락
- ✅ 동일 지식 재사용
- ✅ 불필요한 정보 필터링

### 예시
- `onboarding.md` - 신규 개발자
- `architecture-guide.md` - 아키텍트
- `sre-guide.md` - SRE 엔지니어
- `pm-guide.md` - 프로덕트 매니저

---

## 🎬 Pattern 3: 시나리오별 진입점

### 사용 사례
특정 작업 시나리오에 필요한 지식만 제공

### 구조

```markdown
# Feature Development Guide

## 목적 #Purpose
새 기능 개발 시 단계별 가이드

## Dependencies #Dependencies
* [Scenario System](./scenario-system.md) @type:reference !required
  - 시나리오 기반 분석 시스템
* [Testing Strategy](./testing-strategy.md) @type:reference !required
  - 테스트 전략 및 방법론
* [Writing Principles](./writing-principles.md) @type:reference !required
  - 문서화 원칙

---

## 개발 프로세스 #Process

### Phase 1: 설계 (1-2일)
→ [Scenario System](./scenario-system.md#design-phase)

**목표**: Scenario 정의 및 Type 명세
**산출물**: ScenarioSpec 문서

### Phase 2: 구현 (3-5일)
→ [Scenario System](./scenario-system.md#implementation)

**목표**: BaseScenarioAnalyzer 상속 및 구현
**산출물**: 동작하는 코드

### Phase 3: 테스트 (1-2일)
→ [Testing Strategy](./testing-strategy.md)

**목표**: 단위/통합 테스트 작성
**산출물**: 90%+ 커버리지

### Phase 4: 문서화 (반나절)
→ [Writing Principles](./writing-principles.md)

**목표**: README 및 가이드 작성
**산출물**: 사용 가능한 문서
```

### 장점
- ✅ 작업 흐름 명확
- ✅ 필요한 시점에 필요한 지식
- ✅ 단계별 가이드

### 예시
- `feature-development-guide.md` - 기능 개발
- `bug-fix-guide.md` - 버그 수정
- `refactoring-guide.md` - 리팩토링
- `incident-response-guide.md` - 장애 대응

---

## 🔄 패턴 조합

### 조합 예시 1: 통합 + 역할별

```markdown
# Frontend Developer Guide (역할별 진입점)

## Dependencies #Dependencies
* [Writing Guide](./writing-guide.md) @type:entrypoint !required
  - 작성 원칙 통합 가이드 (통합 진입점)
* [React Patterns](./frontend/react-patterns.md) @type:reference !required
  - React 관련 패턴
```

### 조합 예시 2: 역할별 + 시나리오별

```markdown
# Junior Developer Onboarding (역할별 진입점)

## Week 1: 환경 설정
→ [Development Setup Guide](./dev-setup-guide.md) @type:entrypoint (시나리오별)

## Week 2: 첫 기능 개발
→ [Feature Development Guide](./feature-dev-guide.md) @type:entrypoint (시나리오별)
```

---

## 💡 패턴 선택 가이드

### 통합 진입점을 사용할 때

**신호**:
- 여러 관련 지식이 자주 함께 사용됨
- 지식 간 순서가 중요함
- 통합된 맥락이 필요함

**예시**: `writing-guide.md`, `development-guide.md`

---

### 역할별 진입점을 사용할 때

**신호**:
- 역할마다 필요한 지식이 다름
- 같은 지식이라도 다른 관점 필요
- 역할별 맞춤 정보 제공 필요

**예시**: `onboarding.md`, `architecture-guide.md`, `sre-guide.md`

---

### 시나리오별 진입점을 사용할 때

**신호**:
- 특정 작업 흐름이 명확함
- 단계별 가이드가 필요함
- 시점별로 다른 지식 필요

**예시**: `feature-dev-guide.md`, `bug-fix-guide.md`, `incident-response-guide.md`

---

## ✅ 체크리스트

### 통합 진입점 작성 시

- [ ] 관련 지식 3개 이상 식별
- [ ] 지식 간 순서 정의
- [ ] 각 지식에 1-2 문장 요약
- [ ] 통합 체크리스트 제공

---

### 역할별 진입점 작성 시

- [ ] 대상 역할 명확히 정의
- [ ] 역할별 필요 지식 식별
- [ ] 역할 맞춤 맥락 제공
- [ ] 학습 경로 제시

---

### 시나리오별 진입점 작성 시

- [ ] 작업 시나리오 명확히 정의
- [ ] Phase별 목표 설정
- [ ] 각 Phase에 필요한 지식 연결
- [ ] 산출물 명시

---

*Last Updated: 2025-10-14*
