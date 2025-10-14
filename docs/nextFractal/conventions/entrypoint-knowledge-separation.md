---
rdfId: dependency-linker/docs/nextFractal/conventions/entrypoint-knowledge-separation.md
id: entrypoint-knowledge-separation
type: convention
status: stable
version: 1.0.0
---

# Entry Point-Knowledge Separation Convention

진입점(Entry Point)과 지식(Knowledge)을 분리하여 단일 진실 공급원(SSOT)을 유지하면서 다양한 맥락의 진입점을 자유롭게 생성할 수 있는 컨벤션입니다.

## Parent #Parent

* [Conventions Overview](./README.md) @type:convention !required - 컨벤션 개요

## Dependencies #Dependencies

* [Fractal Core Principles](../core/core-principles.md) @type:reference !required - 프랙탈 핵심 원칙
* [Tag System](../core/tags/README.md) @type:specification !required - 태그 시스템

## Siblings.Related #Siblings.Related

* [Heading Tag Convention](./heading-tag-convention.md) @type:convention #relation:complementary - 헤딩 태그 규칙
* [6-Layer Structure](./6-layer-structure.md) @type:convention #relation:complementary - Layer 구조

---

## 🎯 컨벤션 목적

### 문제 상황
문서 시스템에서 다음과 같은 문제가 발생합니다:

**파편화된 지식**:
```
writing-principles.md          (Doumont 원칙)
core-principles.md             (프랙탈 원칙)
conventions/README.md          (컨벤션 원칙)
conventions/heading-tag.md     (헤딩 규칙)
```
→ 사용자: "문서 작성 원칙만 원한다" → 어디를 봐야 하는가?

**중복된 설명**:
```
onboarding.md → Doumont 원칙 설명 (500줄)
writing-guide.md → Doumont 원칙 설명 (500줄)
architecture-guide.md → Doumont 원칙 설명 (500줄)
```
→ Doumont 원칙 수정 시 3곳 모두 수정 필요 (SSOT 위반)

### 해결책

**진입점-지식 분리 + 점진적 진화**:
```
Knowledge (지식 - 깊이 증가)         Entry Point (진입점 - 맥락 제공)
├── writing-principles.md [SSOT]   ├── writing-guide.md [요약+참조]
├── core-principles.md [SSOT]      ├── onboarding.md [요약+참조]
└── conventions/README.md [SSOT]   └── architecture-guide.md [요약+참조]
        ↓ 점진적 진화                       ↑ 자유 생성
    더 깊은 지식 추가                    새 맥락 추가
```

### 설계 지향점

**점진적 진화 (Progressive Evolution)**:
```
Phase 1: 단일 문서 (모든 내용 포함)
    ↓
Phase 2: 지식 추출 (깊이 있는 내용 → Knowledge)
    ↓
Phase 3: 진입점 생성 (맥락 + 요약 + 참조)
    ↓
Phase 4: 지식 심화 (Knowledge에 더 깊은 내용 추가)
    ↓
Phase 5: 진입점 다양화 (역할/시나리오별 맥락)
```

**핵심 원칙**:
- **SSOT 유지**: 지식은 한 곳에만, 중복 없음
- **깊이 증가**: Knowledge에 상세 내용 지속 추가
- **맥락 다양화**: Entry Point로 다양한 관점 제공
- **점진적 분리**: 처음부터 분리 아닌, 성숙하면서 분리

---

## 📚 문서 타입 정의

### 1. Knowledge Document (지식 문서)

**정의**: 실제 지식 내용을 담고 있는 단일 진실 공급원

**특징**:
- ✅ 실제 지식 내용 포함
- ✅ 다른 문서에서 참조됨
- ✅ 수정 시 영향 범위 추적 필요
- ✅ 삭제 시 참조 확인 필요
- ❌ 다른 지식 문서 내용 중복 금지

**Frontmatter**:
```yaml
---
id: writing-principles
type: reference | knowledge | specification
status: stable | draft
version: 1.0.0
---
```

**Type 구분**:
- `type: reference` - 참조용 지식 (원칙, 가이드)
- `type: knowledge` - 순수 지식 (개념, 이론)
- `type: specification` - 명세 (규칙, 표준)

**예시**:
```markdown
# Writing Principles

Based on Jean-luc Doumont's "Trees, maps, and theorems"

## Core Principles

### 1. Simplicity
Write to minimize cognitive load.
[실제 원칙 내용 500줄...]

### 2. Clarity
[실제 원칙 내용...]
```

---

### 2. Entry Point Document (진입점 문서)

**정의**: 지식 문서에 대한 참조와 맥락 설명을 제공하는 문서

**특징**:
- ✅ **설명/요약 필수**: 문서 목적과 맥락 설명
- ✅ **참조 필수**: Dependencies 섹션으로 지식 문서 참조
- ✅ **참조별 요약**: 각 참조에 짧은 설명 추가 가능
- ✅ **맥락 제공**: 언제, 왜, 어떻게 사용하는지
- ✅ **체크리스트/시나리오**: 실천 가이드 제공
- ✅ 자유롭게 생성/수정/삭제 가능
- ❌ 지식 상세 내용 중복 금지 (상세는 지식 문서에)
- ⚠️ 1-2 문장 요약은 허용 (맥락 이해용)

**Frontmatter**:
```yaml
---
id: writing-guide
type: entrypoint | guide
status: stable | draft
version: 1.0.0
---
```

**Type 구분**:
- `type: entrypoint` - 순수 진입점 (참조 + 최소 맥락)
- `type: guide` - 가이드형 진입점 (참조 + 사용법)

**필수 구성 요소**:
```markdown
# 문서 제목

[설명/요약 - 필수]
이 진입점의 목적과 대상을 설명합니다.

## Dependencies #Dependencies
* [Knowledge Doc](path) @type:reference !required - 간단한 설명
* [Another Doc](path) @type:reference !optional - 선택적 참조 설명
```

**구조화된 예시**:
```markdown
# Writing Guide

## 목적 #Purpose

문서 작성 시 참조해야 할 모든 원칙과 컨벤션의 통합 진입점입니다.

**대상**: 문서를 작성하거나 리뷰하는 모든 개발자

## Dependencies #Dependencies

* [Writing Principles](./writing-principles.md) @type:reference !required
  - Doumont의 작성 원칙 (Simplicity, Clarity, Structure, Precision, Examples)
* [Core Principles](./core/core-principles.md) @type:reference !required
  - 프랙탈 문서 시스템의 7가지 핵심 원칙
* [Conventions](./conventions/README.md) @type:reference !required
  - 실천 가능한 컨벤션 모음

---

## 작성 원칙 체계 #System

### 1. 기본 작성 원칙
→ [Writing Principles](./writing-principles.md)

**핵심 5가지**: Simplicity, Clarity, Structure, Precision, Examples

**언제 사용**: 모든 문서 작성 시 기본 원칙

**요약**: 독자의 인지 부하를 최소화하고, 명확한 구조로 정확한 정보를 전달합니다.

---

### 2. 프랙탈 원칙
→ [Core Principles](./core/core-principles.md)

**핵심 7가지**: Self-Similarity, Hierarchical Refinement, Symbol-Centric, ...

**언제 사용**: 프랙탈 문서 시스템으로 구조화할 때

**요약**: 자기 유사적 구조로 확장 가능한 문서 시스템을 만듭니다.

---

## 체크리스트 #Checklist

### 새 문서 작성 시
- [ ] Writing Principles 준수 → 불필요한 단어 제거
- [ ] Fractal Principles 적용 → 적절한 추상화 수준
- [ ] Convention 준수 → Heading Tag, README 필수
[...]
```

**설명 계층**:
```
Level 1: 진입점 목적 설명 (필수)
    ↓
Level 2: Dependencies 섹션 - 각 참조에 한 줄 설명 (권장)
    ↓
Level 3: 본문 - 참조별 요약 (1-2 문장) + 링크 (필수)
    ↓
Level 4: 지식 문서 - 상세 내용 (지식 문서에만 존재)
```

---

## 🔧 시스템 구현

### 1. Type 시스템

**지식 문서 타입**:
```typescript
type KnowledgeType =
  | 'reference'       // 참조용 원칙/가이드
  | 'knowledge'       // 순수 지식/개념
  | 'specification'   // 명세/규칙
  | 'implementation'  // 구현 코드
  | 'convention';     // 컨벤션

interface KnowledgeDocument {
  id: string;
  type: KnowledgeType;
  status: 'stable' | 'draft' | 'experimental';
  version: string;

  // 검증 규칙
  canContainDuplication: false;  // 지식 중복 불가
  mustBeReferenced: true;         // 참조되어야 함
}
```

**진입점 문서 타입**:
```typescript
type EntryPointType =
  | 'entrypoint'  // 순수 진입점
  | 'guide'       // 가이드형 진입점
  | 'index';      // 인덱스형 진입점

interface EntryPointDocument {
  id: string;
  type: EntryPointType;
  status: 'stable' | 'draft';
  version: string;

  // 검증 규칙
  mustHaveDependencies: true;        // Dependencies 필수
  cannotDuplicateKnowledge: true;    // 지식 중복 불가
  canBeFrequentlyModified: true;     // 자주 수정 가능
  canBeDeleted: true;                // 삭제 가능
}
```

---

### 2. 관계 표현

**지식 → 진입점 (역참조)**:
```markdown
# Writing Principles (Knowledge)

## ReferencedBy #ReferencedBy
* [Writing Guide](../writing-guide.md) @type:entrypoint
* [Onboarding](../onboarding.md) @type:guide
* [Architecture Guide](../architecture-guide.md) @type:guide
```

**진입점 → 지식 (의존성)**:
```markdown
# Writing Guide (Entry Point)

## Dependencies #Dependencies
* [Writing Principles](./writing-principles.md) @type:reference !required
* [Core Principles](./core/core-principles.md) @type:reference !required
```

---

### 3. 검증 규칙

#### Knowledge Document 검증

**Rule 1: No Content Duplication**
```typescript
// 지식 문서는 다른 지식 문서의 내용을 중복할 수 없음
validator.checkDuplication(knowledgeDoc, allKnowledgeDocs);
```

**Rule 2: Must Be Referenced**
```typescript
// 지식 문서는 최소 1개 이상의 진입점에서 참조되어야 함
validator.checkReferences(knowledgeDoc, allEntryPoints);
// Warning if not referenced: "Orphan knowledge document"
```

**Rule 3: Modification Impact**
```typescript
// 지식 문서 수정 시 참조하는 모든 진입점에 알림
validator.notifyReferencingDocuments(knowledgeDoc);
```

#### Entry Point Document 검증

**Rule 1: Must Have Dependencies**
```typescript
// 진입점 문서는 Dependencies 섹션 필수
validator.checkDependenciesSection(entryPointDoc);
// Error if missing: "Entry point must declare dependencies"
```

**Rule 2: Cannot Duplicate Knowledge**
```typescript
// 진입점 문서는 지식 내용을 중복할 수 없음
// 허용: 짧은 요약 (1-2 문장), 사용법, 체크리스트
// 금지: 상세 설명, 예제 전체 복사
validator.checkKnowledgeDuplication(entryPointDoc, referencedKnowledgeDocs);
```

**Rule 3: Reference Validity**
```typescript
// 진입점의 모든 참조는 유효해야 함
validator.checkBrokenLinks(entryPointDoc);
// Error if broken: "Referenced knowledge document not found"
```

---

### 4. CLI 명령어

**지식 문서 분석**:
```bash
# 지식 문서가 어디서 참조되는지 확인
npm run cli -- fractal --referenced-by writing-principles.md

# 출력:
📄 writing-principles.md (@reference)
Referenced by:
  ← [Writing Guide](./writing-guide.md) @entrypoint
  ← [Onboarding](./onboarding.md) @guide
  ← [Architecture Guide](./architecture-guide.md) @guide
```

**진입점 문서 검증**:
```bash
# 진입점의 의존성 확인
npm run cli -- fractal --validate writing-guide.md

# 출력:
✅ Valid entry point document
📄 writing-guide (@entrypoint)

  Dependencies (3):
    → [Writing Principles] ✅ exists
    → [Core Principles] ✅ exists
    → [Conventions] ✅ exists

  ⚠️  Warnings (0)
  ❌ Errors (0)
```

**고아 문서 찾기**:
```bash
# 참조되지 않는 지식 문서 찾기
npm run cli -- fractal --find-orphans docs/

# 출력:
⚠️  Orphan knowledge documents (2):
  - old-guide.md (not referenced by any entry point)
  - deprecated-principles.md (not referenced by any entry point)
```

---

## 📐 설계 패턴

### Pattern 1: 통합 진입점

**사용 사례**: 여러 관련 지식을 하나의 맥락으로 제공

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

**장점**:
- 관련 지식을 한 곳에서 접근
- 순서와 맥락 제공
- 지식 중복 없음

---

### Pattern 2: 역할별 진입점

**사용 사례**: 같은 지식을 다른 역할에 맞게 제공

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

**장점**:
- 역할별 맞춤 맥락
- 동일 지식 재사용
- 불필요한 정보 필터링

---

### Pattern 3: 시나리오별 진입점

**사용 사례**: 특정 작업 시나리오에 필요한 지식만 제공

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

**장점**:
- 작업 흐름 명확
- 필요한 시점에 필요한 지식
- 단계별 가이드

---

## ✅ 체크리스트

### Knowledge Document 작성 시

- [ ] Frontmatter에 `type: reference | knowledge | specification` 명시
- [ ] 실제 지식 내용 포함 (참조만 있으면 안 됨)
- [ ] 다른 지식 문서와 중복 없음
- [ ] `ReferencedBy` 섹션으로 역참조 추적 (선택)

### Entry Point Document 작성 시

- [ ] Frontmatter에 `type: entrypoint | guide` 명시
- [ ] `Dependencies` 섹션 필수
- [ ] 지식 내용 중복 없음 (참조만)
- [ ] 맥락, 순서, 사용법 제공
- [ ] 체크리스트 또는 시나리오 제공 (선택)

### 검증 시

```bash
# 1. 진입점 검증
npm run cli -- fractal --validate writing-guide.md

# 2. 지식 문서 역참조 확인
npm run cli -- fractal --referenced-by writing-principles.md

# 3. 고아 문서 찾기
npm run cli -- fractal --find-orphans docs/
```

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

## 🔄 점진적 진화 가이드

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

---

### Phase 2: 지식 성숙 (Knowledge Maturity)

**상황**: 문서가 안정화되고 다른 곳에서 참조됨

**신호**:
- 문서가 200줄 이상
- 3곳 이상에서 같은 내용 설명
- 내용이 안정적 (자주 변경 안 됨)

**행동**: 아직 분리하지 않음, 그대로 유지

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

---

### Phase 4: 진입점 생성 (Entry Point Creation)

**상황**: 지식 문서를 다양한 맥락으로 제공 필요

**행동**: 진입점 문서 생성

```markdown
# writing-guide.md (진입점 변환)
---
type: entrypoint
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

**특징**:
- ✅ 설명/요약 포함 (맥락 이해)
- ✅ Dependencies로 지식 참조
- ✅ 참조에 한 줄 설명
- ✅ 본문에 1-2 문장 요약
- ❌ 상세 내용은 지식 문서로 링크

---

### Phase 5: 지식 심화 (Knowledge Deepening)

**상황**: 지식 문서에 더 깊은 내용 추가 필요

**행동**: Knowledge에만 추가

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

---

### Phase 6: 맥락 다양화 (Context Diversification)

**상황**: 다양한 역할/시나리오에 맞는 진입점 필요

**행동**: 새 진입점 자유 생성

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

## 🔄 마이그레이션 가이드 (기존 문서)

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
npm run cli -- fractal --validate writing-guide.md

# 지식 문서 역참조 확인
npm run cli -- fractal --referenced-by writing-principles.md

# 결과:
# Referenced by:
#   ← [Onboarding](./onboarding.md) @guide
#   ← [Writing Guide](./writing-guide.md) @entrypoint
```

---

## 🎓 FAQ

### Q1: 진입점에 짧은 요약은 괜찮나요?

**A**: 네, 1-2 문장 요약은 허용됩니다.

```markdown
# Writing Guide (Entry Point)

## 1. 기본 원칙
→ [Writing Principles](./writing-principles.md)

**핵심**: Simplicity, Clarity, Structure, Precision, Examples
[1-2 문장 요약 OK]

**상세**: [Writing Principles](./writing-principles.md) 참조
```

**금지**: 상세 설명 전체 복사 (50줄+ 중복)

---

### Q2: 진입점이 너무 많아지면?

**A**: 문제없습니다. 진입점은 가벼우므로 자유롭게 생성 가능.

**이유**:
- 지식 중복 없음
- 참조만 포함
- 삭제 부담 없음

**권장**:
- 역할별 진입점 (개발자, 아키텍트, ...)
- 단계별 진입점 (온보딩, 개발, 배포, ...)
- 시나리오별 진입점 (기능 개발, 버그 수정, ...)

---

### Q3: 지식 문서를 수정하면?

**A**: 참조하는 모든 진입점 검토 필요.

**프로세스**:
```bash
# 1. 역참조 확인
npm run cli -- fractal --referenced-by writing-principles.md

# 2. 영향받는 진입점 리뷰
# 3. 필요시 진입점의 맥락 업데이트
```

**주의**: 지식 내용은 변경되어도 진입점 참조는 유효 (경로 변경 없으면)

---

### Q4: 순환 참조는?

**A**: 금지. 지식 문서끼리 순환 참조 불가.

```markdown
# ❌ 금지
writing-principles.md → core-principles.md
core-principles.md → writing-principles.md

# ✅ 허용
writing-guide.md (Entry) → writing-principles.md (Knowledge)
onboarding.md (Entry) → writing-principles.md (Knowledge)
```

**이유**: 지식은 단방향 의존성, 진입점만 여러 지식 참조 가능

---

## 📊 메트릭

### 성공 지표

**지식 중복률**:
```
중복률 = (중복된 지식 줄 수) / (전체 지식 줄 수)
목표: < 5%
```

**진입점 참조 정확도**:
```
정확도 = (유효한 참조 수) / (전체 참조 수)
목표: 100%
```

**고아 문서율**:
```
고아율 = (참조되지 않는 지식 문서 수) / (전체 지식 문서 수)
목표: < 10%
```

---

## RelatedDocuments #RelatedDocuments

- [Conventions Overview](./README.md) - 컨벤션 시스템 개요
- [Fractal Core Principles](../core/core-principles.md) - 프랙탈 핵심 원칙
- [Writing Principles](../../writing-principles.md) - Doumont 작성 원칙 (지식 예시)
- [Writing Guide](../../writing-guide.md) - 진입점 예시

---

*Last Updated: 2025-10-14*
