---
rdfId: dependency-linker/docs/nextFractal/conventions/entrypoint-knowledge-separation/evolution-guide.md
id: epks-evolution
type: guide
status: stable
version: 1.0.0
---

# Progressive Evolution Guide

문서를 점진적으로 진화시키는 6단계 가이드입니다.

## Parent #Parent

* [Detailed Guide](./README.md) @type:guide !required - 상세 가이드

## Dependencies #Dependencies

* [Core Principles](./principles.md) @type:reference !required - 핵심 원칙

---

## 🔄 6-Phase Evolution

### Phase 1: 단일 문서로 시작

**상황**: 새로운 주제 문서 작성

**접근**:
```markdown
# Writing Principles

## Overview
문서 작성 원칙입니다.

## Simplicity
[상세 설명 50줄...]

## Clarity
[상세 설명 50줄...]

[총 300줄]
```

**특징**:
- ✅ 모든 내용이 한 문서에
- ✅ 빠른 작성
- ✅ 초기 탐색에 적합
- ⚠️ 문서가 길어지면 관리 어려움

**언제 다음 단계로**: 문서가 200줄 이상, 다른 곳에서 참조 필요

---

### Phase 2: 지식 성숙 (Knowledge Maturity)

**상황**: 문서가 안정화되고 다른 곳에서 참조됨

**신호**:
- 문서가 200줄 이상
- 3곳 이상에서 같은 내용 설명
- 내용이 안정적 (자주 변경 안 됨)

**행동**: 아직 분리하지 않음, 그대로 유지

**이유**:
- 너무 이른 분리는 오버엔지니어링
- 실제 필요성 확인 필요
- 자연스러운 성숙 기다림

**언제 다음 단계로**: 중복이 실제로 발견되거나 다양한 맥락이 필요할 때

---

### Phase 3: 지식 추출 (Knowledge Extraction)

**상황**: 중복이 발견되거나 다양한 맥락이 필요

**신호**:
```bash
# 중복 발견
grep -r "Doumont" docs/*.md
# 결과: onboarding.md, writing-guide.md에 동일 내용
```

**행동**: 지식 문서로 추출

**Step 1: 지식 문서 생성**
```markdown
# writing-principles.md (새로 생성)
---
type: reference
status: stable
---

# Writing Principles

[기존 상세 내용 그대로]

## ReferencedBy #ReferencedBy
* [Writing Guide](./writing-guide.md) @type:entrypoint
* [Onboarding](./onboarding.md) @type:guide
```

**Step 2: 기존 문서에서 상세 내용 제거**
```markdown
# onboarding.md (수정)
- [삭제] Writing Principles 상세 설명 (300줄)
+ [유지] 실습 예제 (200줄)
```

**언제 다음 단계로**: 지식 문서가 여러 맥락에서 사용될 필요

---

### Phase 4: 진입점 생성 (Entry Point Creation)

**상황**: 지식 문서를 다양한 맥락으로 제공 필요

**행동**: 진입점 문서 생성

**Step 1: Frontmatter 변경**
```markdown
# writing-guide.md (진입점 변환)
---
type: entrypoint  # 변경
---
```

**Step 2: Dependencies 섹션 추가**
```markdown
## Dependencies #Dependencies
* [Writing Principles](./writing-principles.md) @type:reference !required
  - Doumont의 5가지 작성 원칙
```

**Step 3: 맥락 및 요약 제공**
```markdown
## 작성 원칙 #Principles

### 기본 원칙
→ [Writing Principles](./writing-principles.md)

**핵심**: Simplicity, Clarity, Structure, Precision, Examples

**요약**: 독자의 인지 부하를 최소화하고 명확한 구조로 전달합니다.

## 체크리스트 #Checklist
- [ ] 불필요한 단어 제거
- [ ] 한 문단 = 한 개념
```

**특징**:
- ✅ 설명/요약 포함 (맥락 이해)
- ✅ Dependencies로 지식 참조
- ✅ 참조에 한 줄 설명
- ✅ 본문에 1-2 문장 요약
- ❌ 상세 내용은 지식 문서로 링크

**언제 다음 단계로**: 지식에 더 깊은 내용 추가 필요

---

### Phase 5: 지식 심화 (Knowledge Deepening)

**상황**: 지식 문서에 더 깊은 내용 추가 필요

**행동**: Knowledge에만 추가

**지식 문서 확장**:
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

**진입점은 변경 없음**:
```markdown
# writing-guide.md (그대로)

### 기본 원칙
→ [Writing Principles](./writing-principles.md)

**요약**: 독자의 인지 부하를 최소화...
[변경 없음]
```

**가치**:
- ✅ 지식은 깊어짐
- ✅ 진입점은 안정적
- ✅ SSOT 유지

**언제 다음 단계로**: 다양한 역할/시나리오에 맞는 진입점 필요

---

### Phase 6: 맥락 다양화 (Context Diversification)

**상황**: 다양한 역할/시나리오에 맞는 진입점 필요

**행동**: 새 진입점 자유 생성

**신규 개발자용**:
```markdown
# onboarding.md (신규 개발자용)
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
# architecture-guide.md (아키텍트용)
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

**특징**:
- ✅ 같은 지식, 다른 맥락
- ✅ 역할별 맞춤
- ✅ 자유 생성/삭제

---

## 🎯 Phase별 체크리스트

### Phase 1 Checklist
- [ ] 문서 목적 명확
- [ ] 한 문서에 모든 내용
- [ ] 200줄 이하 유지 권장

### Phase 2 Checklist
- [ ] 문서가 200줄 이상
- [ ] 3곳 이상에서 참조
- [ ] 내용이 안정적

### Phase 3 Checklist
- [ ] 지식 문서 생성 (`type: reference`)
- [ ] ReferencedBy 섹션 추가
- [ ] 기존 문서에서 중복 제거

### Phase 4 Checklist
- [ ] Frontmatter 변경 (`type: entrypoint`)
- [ ] Dependencies 섹션 추가
- [ ] 맥락 및 요약 제공

### Phase 5 Checklist
- [ ] 지식 문서에 깊은 내용 추가
- [ ] 진입점은 변경 없음
- [ ] SSOT 유지 확인

### Phase 6 Checklist
- [ ] 역할별 진입점 생성
- [ ] 시나리오별 진입점 생성
- [ ] 맥락 다양화

---

## 📊 Phase Transition Signals

### Phase 1 → Phase 2
- 문서 길이 > 200줄
- 참조 횟수 > 3곳
- 안정성 확보

### Phase 2 → Phase 3
- 중복 발견
- 다양한 맥락 필요
- 팀 요청

### Phase 3 → Phase 4
- 지식 문서 안정화
- 여러 진입점 필요
- 맥락 제공 필요

### Phase 4 → Phase 5
- 지식 심화 필요
- 고급 내용 추가
- 더 깊은 설명

### Phase 5 → Phase 6
- 역할 다양화
- 시나리오 증가
- 맞춤 가이드 필요

---

*Last Updated: 2025-10-14*
