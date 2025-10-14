---
rdfId: dependency-linker/docs/nextFractal/conventions/entrypoint-knowledge-separation/patterns.md
id: epks-patterns
type: reference
status: stable
version: 1.0.0
---

# Design Patterns

Entry Point-Knowledge Separation을 실제 프로젝트에 적용하는 설계 패턴입니다.

## Parent #Parent

* [Detailed Guide](./README.md) @type:guide !required - 상세 가이드

## Dependencies #Dependencies

* [Core Principles](./principles.md) @type:reference !required - 핵심 원칙

---

## Pattern 1: 통합 진입점

### 사용 사례
여러 관련 지식을 하나의 맥락으로 제공

### 구조

```markdown
# Writing Guide (Entry Point)

## Dependencies #Dependencies
* [Writing Principles](./writing-principles.md) @type:reference !required
* [Core Principles](./core/core-principles.md) @type:reference !required
* [Conventions](./conventions/README.md) @type:reference !required

---

## 작성 체계

### 1. 기본 원칙
→ [Writing Principles](./writing-principles.md)

### 2. 프랙탈 원칙
→ [Core Principles](./core/core-principles.md)

### 3. 실천 규칙
→ [Conventions](./conventions/README.md)
```

### 장점
- 관련 지식을 한 곳에서 접근
- 순서와 맥락 제공
- 지식 중복 없음

### 언제 사용
- 관련 지식이 여러 개 있을 때
- 통합 가이드가 필요할 때
- 학습 경로를 제시하고 싶을 때

---

## Pattern 2: 역할별 진입점

### 사용 사례
같은 지식을 다른 역할에 맞게 제공

### 구조

**신규 개발자용**:
```markdown
# Onboarding Guide (신규 개발자)

## Dependencies #Dependencies
* [Writing Principles](./writing-principles.md) @type:reference !required
* [Development Setup](./development.md) @type:reference !required

---

## 첫 주 체크리스트
- [ ] 문서 작성 원칙 숙지 → [Writing Principles](./writing-principles.md)
- [ ] 개발 환경 설정 → [Development Setup](./development.md)
```

**아키텍트용**:
```markdown
# Architecture Guide (아키텍트)

## Dependencies #Dependencies
* [Writing Principles](./writing-principles.md) @type:reference !required
* [6-Layer Structure](./conventions/6-layer-structure.md) @type:reference !required

---

## 아키텍처 문서화
1. 구조 설계 → [6-Layer Structure](./conventions/6-layer-structure.md)
2. 문서 작성 → [Writing Principles](./writing-principles.md)
```

### 장점
- 역할별 맞춤 맥락
- 동일 지식 재사용
- 불필요한 정보 필터링

### 언제 사용
- 팀에 여러 역할이 있을 때
- 같은 지식, 다른 관점이 필요할 때
- 역할별 워크플로우가 다를 때

---

## Pattern 3: 시나리오별 진입점

### 사용 사례
특정 작업 시나리오에 필요한 지식만 제공

### 구조

```markdown
# Feature Development Guide

## Dependencies #Dependencies
* [Scenario System](./scenario-system.md) @type:reference !required
* [Testing Strategy](./testing-strategy.md) @type:reference !required
* [Writing Principles](./writing-principles.md) @type:reference !required

---

## 새 기능 개발 프로세스

### Phase 1: 설계
→ [Scenario System](./scenario-system.md#design-phase)

### Phase 2: 구현
→ [Scenario System](./scenario-system.md#implementation)

### Phase 3: 테스트
→ [Testing Strategy](./testing-strategy.md)

### Phase 4: 문서화
→ [Writing Principles](./writing-principles.md)
```

### 장점
- 작업 흐름 명확
- 필요한 시점에 필요한 지식
- 단계별 가이드

### 언제 사용
- 반복되는 작업 시나리오가 있을 때
- 워크플로우 가이드가 필요할 때
- 단계별 접근이 유용할 때

---

## 패턴 조합

### Hybrid Pattern: 역할 + 시나리오

```markdown
# Backend Developer - Feature Development

## Dependencies #Dependencies
* [API Design Guide](./api-design.md) @type:reference !required
* [Database Schema Guide](./database.md) @type:reference !required
* [Testing Strategy](./testing-strategy.md) @type:reference !required

---

## Backend Feature 개발 프로세스

### Phase 1: API 설계
→ [API Design Guide](./api-design.md)
**체크포인트**: RESTful 원칙 준수

### Phase 2: Database 설계
→ [Database Schema Guide](./database.md)
**체크포인트**: 정규화 검증

### Phase 3: 구현 & 테스트
→ [Testing Strategy](./testing-strategy.md)
**체크포인트**: 80% 이상 커버리지
```

### 언제 사용
- 역할과 시나리오가 모두 중요할 때
- 복잡한 워크플로우를 단순화하고 싶을 때

---

## 패턴 선택 가이드

| 상황 | 추천 패턴 | 이유 |
|------|----------|------|
| 통합 문서 필요 | Pattern 1 | 관련 지식 한 곳에 모음 |
| 다양한 역할 존재 | Pattern 2 | 역할별 맞춤 진입점 |
| 반복 작업 존재 | Pattern 3 | 시나리오별 워크플로우 |
| 복잡한 팀 구조 | Hybrid | 역할 + 시나리오 조합 |

---

*Last Updated: 2025-10-14*
