---
rdfId: dependency-linker/docs/nextFractal/conventions/entrypoint-knowledge-separation/examples.md
id: epks-examples
type: reference
status: stable
version: 1.0.0
---

# Examples & Best Practices

실전 예시와 모범 사례를 통해 Entry Point-Knowledge Separation을 이해합니다.

## Parent #Parent

* [Detailed Guide](./README.md) @type:guide !required - 상세 가이드

## Dependencies #Dependencies

* [Core Principles](./principles.md) @type:reference !required - 핵심 원칙
* [Design Patterns](./patterns.md) @type:reference !required - 설계 패턴

---

## 🎯 적용 예시

### Before: 중복된 지식

```
onboarding.md (800줄)
├── Doumont 원칙 설명 (300줄)
├── 프랙탈 원칙 설명 (300줄)
└── 실습 예제 (200줄)

writing-guide.md (700줄)
├── Doumont 원칙 설명 (300줄)  ← 중복!
├── 프랙탈 원칙 설명 (300줄)  ← 중복!
└── 체크리스트 (100줄)
```

**문제**:
- 지식 중복 (600줄 * 2 = 1200줄)
- 수정 시 2곳 모두 변경 필요
- 일관성 유지 어려움

---

### After: 진입점-지식 분리

**Knowledge Documents (지식)**:
```
writing-principles.md (300줄) [SSOT]
└── Doumont 원칙 상세

core-principles.md (400줄) [SSOT]
└── 프랙탈 원칙 상세
```

**Entry Point Documents (진입점)**:
```
onboarding.md (200줄)
├── Dependencies 섹션
├── 신규 개발자 맥락
├── 참조: writing-principles.md
├── 참조: core-principles.md
└── 실습 예제 (200줄)

writing-guide.md (150줄)
├── Dependencies 섹션
├── 문서 작성 맥락
├── 참조: writing-principles.md
├── 참조: core-principles.md
└── 체크리스트 (100줄)
```

**개선**:
- 지식 중복 제거 (700줄 → 350줄, 50% 감소)
- 단일 진실 공급원 유지
- 진입점 자유 생성 가능

---

## 💡 Best Practices

### 1. 지식 문서는 안정적으로

**원칙**: 지식 문서는 자주 변경되지 않아야 함

**이유**: 많은 진입점이 참조하므로 변경 영향 큼

**실천**:
- 성숙한 지식만 문서화
- 실험적 내용은 `#labs` 태그
- 버전 관리 철저히

**예시**:
```markdown
# writing-principles.md
---
id: writing-principles
type: reference
status: stable  ← 안정적 상태
version: 1.0.0  ← 버전 명시
---
```

---

### 2. 진입점은 유연하게

**원칙**: 진입점은 필요에 따라 자유롭게 생성/수정/삭제

**이유**: 지식 중복이 없으므로 부담 없음

**실천**:
- 새 팀원용 진입점 추가
- 프로젝트 단계별 진입점
- 역할별 맞춤 진입점

**예시**:
```
# 프로젝트 초기
- quick-start.md

# 팀 확장
- frontend-guide.md
- backend-guide.md
- devops-guide.md

# 역할 세분화
- junior-developer-guide.md
- senior-developer-guide.md
- architect-guide.md
```

---

### 3. 맥락은 진입점에

**원칙**: "왜", "언제", "어떻게"는 진입점에서 제공

**이유**: 지식은 중립적, 맥락은 사용 상황별

**실천**:

**Knowledge (중립적)**:
```markdown
# Writing Principles (Knowledge)
## Simplicity
Write to minimize cognitive load.
[중립적 설명...]
```

**Entry Point (맥락적)**:
```markdown
# Writing Guide (Entry Point)
## 1. 기본 원칙
→ [Writing Principles](./writing-principles.md)

**언제 사용**: 모든 문서 작성 시 기본 원칙
**왜 중요**: 독자의 인지 부하 최소화로 이해도 향상
**어떻게**: 체크리스트 참조
```

---

### 4. 참조는 명확하게

**원칙**: 진입점의 모든 참조는 `Dependencies` 섹션에 명시

**이유**: 의존성 추적, 검증 자동화

**실천**:
```markdown
# Writing Guide

## Dependencies #Dependencies
* [Writing Principles](./writing-principles.md) @type:reference !required
* [Core Principles](./core/core-principles.md) @type:reference !required

---

## 내용에서 참조
→ [Writing Principles](./writing-principles.md#simplicity)
```

---

## 📊 실전 적용 사례

### Case 1: 대규모 프로젝트 문서화

**상황**:
- 100+ 문서
- 5개 팀 (Frontend, Backend, DevOps, QA, Design)
- 역할별 다른 워크플로우

**적용**:
```
Knowledge Documents (15개):
├── architecture-principles.md
├── api-design-guide.md
├── database-schema-guide.md
└── ...

Entry Points by Role (25개):
├── frontend/
│   ├── react-development.md
│   ├── vue-development.md
│   └── testing-guide.md
├── backend/
│   ├── api-development.md
│   ├── database-migration.md
│   └── testing-guide.md
└── ...
```

**결과**:
- 지식 중복 80% 감소
- 문서 유지보수 시간 60% 단축
- 역할별 맞춤 가이드 제공

---

### Case 2: 스타트업 빠른 성장

**상황**:
- 5명 → 50명 급성장
- 신규 팀원 온보딩 부담
- 문서 일관성 유지 어려움

**적용**:
```
Phase 1 (5명): 단일 문서
- onboarding.md (1000줄)

Phase 2 (20명): 지식 추출
- Knowledge: engineering-principles.md (400줄)
- Entry Point: onboarding.md (200줄)

Phase 3 (50명): 진입점 다양화
- onboarding-frontend.md
- onboarding-backend.md
- onboarding-devops.md
- onboarding-design.md
```

**결과**:
- 온보딩 시간 50% 단축
- 역할별 맞춤 가이드
- 지식 일관성 유지

---

### Case 3: 레거시 시스템 마이그레이션

**상황**:
- 레거시 문서 300개
- 중복 내용 많음
- 최신 정보 찾기 어려움

**적용**:

**Step 1: 중복 분석**
```bash
# 중복 키워드 검색
grep -r "authentication" docs/*.md
# 결과: 15개 문서에 인증 설명 중복
```

**Step 2: 지식 통합**
```
authentication-guide.md (SSOT 생성)
└── 모든 인증 관련 지식 통합
```

**Step 3: 진입점 변환**
```
15개 문서 → Dependencies 섹션 추가 + 참조
```

**결과**:
- 문서 수 300개 → 50개 (지식) + 100개 (진입점)
- 중복 제거 90%
- 검색 정확도 향상

---

## ⚠️ 안티패턴

### Anti-Pattern 1: 과도한 분리

**문제**:
```
# 너무 세분화
button-color.md
button-size.md
button-shape.md
button-animation.md
```

**해결**:
```
# 적절한 추상화
button-design-guide.md (전체 버튼 디자인)
```

---

### Anti-Pattern 2: 참조 없는 진입점

**문제**:
```markdown
# Writing Guide (Entry Point)

## 작성 원칙
Simplicity, Clarity, ...
[상세 설명 500줄 복사]  ← 지식 중복!
```

**해결**:
```markdown
# Writing Guide (Entry Point)

## Dependencies #Dependencies
* [Writing Principles](./writing-principles.md) @type:reference !required

## 작성 원칙
→ [Writing Principles](./writing-principles.md)
```

---

### Anti-Pattern 3: 고립된 지식

**문제**:
```
knowledge/advanced-patterns.md
# 어디서도 참조하지 않는 고급 패턴 문서
```

**해결**:
```
# 진입점 생성 또는 기존 진입점에 추가
advanced-development-guide.md
└── Dependencies: advanced-patterns.md
```

---

*Last Updated: 2025-10-14*
