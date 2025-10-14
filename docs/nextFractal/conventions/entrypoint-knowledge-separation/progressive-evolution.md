---
rdfId: dependency-linker/docs/nextFractal/conventions/entrypoint-knowledge-separation/progressive-evolution.md
id: progressive-evolution
type: guide
status: stable
version: 1.0.0
---

# Progressive Evolution Guide

점진적 진화를 통한 진입점-지식 분리 가이드입니다.

## Parent #Parent

* [Entry Point-Knowledge Separation](./README.md) @type:convention !required - 컨벤션 개요

## Dependencies #Dependencies

* [Writing Principles](../../../writing-principles.md) @type:reference !required - 문서 작성 원칙
* [Core Principles](../../core/04-core-principles.md) @type:reference !required - 프랙탈 원칙

---

## 🎯 점진적 진화 철학

**핵심**: 처음부터 완벽한 분리가 아닌, 문서가 성숙하면서 자연스럽게 분리

**가치**:
- ✅ 빠른 시작 (단일 문서)
- ✅ 자연스러운 진화
- ✅ SSOT 유지
- ✅ 깊이 증가

---

## 📈 Phase 1: 단일 문서로 시작

### 상황
새로운 주제 문서 작성

### 접근
```markdown
# Writing Principles

## Overview
문서 작성 원칙입니다.

## Simplicity
Write to minimize cognitive load.
[상세 설명 50줄...]

## Clarity
One concept per paragraph.
[상세 설명 50줄...]

[총 300줄]
```

### 특징
- ✅ 모든 내용이 한 문서에
- ✅ 빠른 작성
- ✅ 초기 탐색에 적합
- ⚠️ 문서가 길어지면 관리 어려움

---

## 📊 Phase 2: 지식 성숙

### 상황
문서가 안정화되고 다른 곳에서 참조됨

### 신호
- 문서가 200줄 이상
- 3곳 이상에서 같은 내용 설명
- 내용이 안정적 (자주 변경 안 됨)

### 행동
**아직 분리하지 않음, 그대로 유지**

이 단계에서는 문서가 성숙하는 것을 관찰만 합니다.

---

## 🔍 Phase 3: 지식 추출

### 상황
중복이 발견되거나 다양한 맥락이 필요

### 신호
```bash
# 중복 발견
grep -r "Doumont" docs/*.md
# 결과: onboarding.md, writing-guide.md에 동일 내용
```

### 행동: 지식 문서로 추출

```markdown
# writing-principles.md (새로 생성)
---
type: reference
status: stable
convention: entrypoint-knowledge-separation
---

# Writing Principles

[기존 상세 내용 그대로 이동]

## ReferencedBy #ReferencedBy
* [Writing Guide](./writing-guide.md) @type:entrypoint
* [Onboarding](./onboarding.md) @type:guide
```

---

## 🚪 Phase 4: 진입점 생성

### 상황
지식 문서를 다양한 맥락으로 제공 필요

### 행동: 진입점 문서 생성

```markdown
# writing-guide.md (진입점 변환)
---
type: entrypoint
convention: entrypoint-knowledge-separation
---

# Writing Guide

## 목적 #Purpose
문서 작성 시 참조할 모든 원칙의 통합 진입점입니다.

## Dependencies #Dependencies
* [Writing Principles](./writing-principles.md) @type:reference !required
  - Doumont의 5가지 작성 원칙

---

## 작성 원칙 #Principles

### 기본 원칙
→ [Writing Principles](./writing-principles.md)

**핵심**: Simplicity, Clarity, Structure, Precision, Examples

**요약**: 독자의 인지 부하를 최소화하고 명확한 구조로 전달합니다.

## 체크리스트 #Checklist
- [ ] 불필요한 단어 제거
- [ ] 한 문단 = 한 개념
```

### 특징
- ✅ 목적 설명 포함
- ✅ Dependencies로 지식 참조
- ✅ 참조에 한 줄 설명
- ✅ 본문에 1-2 문장 요약
- ❌ 상세 내용은 지식 문서로 링크

---

## 📚 Phase 5: 지식 심화

### 상황
지식 문서에 더 깊은 내용 추가 필요

### 행동: Knowledge에만 추가

```markdown
# writing-principles.md (지식 심화)

## Simplicity
[기존 내용...]

### Advanced: Cognitive Load Theory
[새로 추가된 깊은 내용 100줄...]

### Case Studies
[실제 적용 사례 50줄...]

[300줄 → 450줄]
```

### 진입점은 변경 없음

```markdown
# writing-guide.md (그대로)

### 기본 원칙
→ [Writing Principles](./writing-principles.md)

**요약**: 독자의 인지 부하를 최소화...
[변경 없음]
```

### 가치
- ✅ 지식은 깊어짐
- ✅ 진입점은 안정적
- ✅ SSOT 유지

---

## 🌈 Phase 6: 맥락 다양화

### 상황
다양한 역할/시나리오에 맞는 진입점 필요

### 행동: 새 진입점 자유 생성

**신규 개발자용**:
```markdown
# onboarding.md
---
type: guide
---

## Dependencies #Dependencies
* [Writing Principles](./writing-principles.md) @type:reference !required
  - 기본 작성 원칙

---

## 첫 주 학습 #FirstWeek

### Day 1: 작성 원칙
→ [Writing Principles](./writing-principles.md)

**학습 목표**: Simplicity, Clarity 이해
**실습**: 기존 문서 1개 리뷰
```

**아키텍트용**:
```markdown
# architecture-guide.md
---
type: guide
---

## Dependencies #Dependencies
* [Writing Principles](./writing-principles.md) @type:reference !required
  - 문서 명확성 원칙
* [6-Layer Structure](./conventions/6-layer-structure.md) @type:reference !required
  - 아키텍처 구조화

---

## 아키텍처 문서화 #Documentation

### 1. 구조 설계
→ [6-Layer Structure](./conventions/6-layer-structure.md)

### 2. 명확한 작성
→ [Writing Principles](./writing-principles.md#clarity)
```

### 특징
- ✅ 같은 지식, 다른 맥락
- ✅ 역할별 맞춤
- ✅ 자유 생성/삭제

---

## 🔄 마이그레이션 가이드

### Step 1: 현재 상태 평가

```bash
# 문서 크기 확인
wc -l docs/*.md

# 중복 내용 검색
grep -r "Doumont\|Simplicity" docs/*.md
```

**질문**:
- 200줄 이상인가? → 분리 고려
- 3곳 이상에서 중복되는가? → 지식 추출
- 자주 변경되는가? → 아직 분리 안 함

---

### Step 2: 지식 문서 추출

```markdown
# 새로 생성: writing-principles.md
---
type: reference
status: stable
---

# Writing Principles
[중복된 내용을 여기로 이동]

## ReferencedBy #ReferencedBy
* [Writing Guide](./writing-guide.md) @type:entrypoint
* [Onboarding](./onboarding.md) @type:guide
```

---

### Step 3: 진입점 변환

```markdown
# onboarding.md 변경
- [삭제] Doumont 원칙 상세 설명 (150줄)
+ [추가] Dependencies 섹션
+ [추가] 목적 설명
+ [추가] 요약 + 참조

## 목적 #Purpose
신규 개발자를 위한 온보딩 가이드입니다.

## Dependencies #Dependencies
* [Writing Principles](./writing-principles.md) @type:reference !required
  - 문서 작성의 기본 원칙

## 첫 주 학습 #FirstWeek

### 작성 원칙
→ [Writing Principles](./writing-principles.md)

**요약**: 독자의 인지 부하를 최소화하는 5가지 원칙
**실습**: [체크리스트...]
```

---

### Step 4: 검증

```bash
# 진입점 검증
npm run cli -- fractal --validate onboarding.md

# 지식 문서 역참조 확인
npm run cli -- fractal --referenced-by writing-principles.md

# 결과:
# Referenced by:
#   ← [Onboarding](./onboarding.md) @guide
#   ← [Writing Guide](./writing-guide.md) @entrypoint
```

---

## 💡 Best Practices

### 1. 지식 문서는 안정적으로

**원칙**: 지식 문서는 자주 변경되지 않아야 함

**이유**: 많은 진입점이 참조하므로 변경 영향 큼

**실천**:
- 성숙한 지식만 문서화
- 실험적 내용은 `#labs` 태그
- 버전 관리 철저히

---

### 2. 진입점은 유연하게

**원칙**: 진입점은 필요에 따라 자유롭게 생성/수정/삭제

**이유**: 지식 중복이 없으므로 부담 없음

**실천**:
- 새 팀원용 진입점 추가
- 프로젝트 단계별 진입점
- 역할별 맞춤 진입점

---

### 3. 맥락은 진입점에

**원칙**: "왜", "언제", "어떻게"는 진입점에서 제공

**이유**: 지식은 중립적, 맥락은 사용 상황별

**실천**:
```markdown
# Writing Principles (Knowledge)
## Simplicity
Write to minimize cognitive load.
[중립적 설명...]

# Writing Guide (Entry Point)
## 1. 기본 원칙
→ [Writing Principles](./writing-principles.md)

**언제 사용**: 모든 문서 작성 시 기본 원칙
**왜 중요**: 독자의 인지 부하 최소화로 이해도 향상
**어떻게**: 체크리스트 참조
```

---

*Last Updated: 2025-10-14*
