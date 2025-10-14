---
rdfId: dependency-linker/docs/nextFractal/conventions/entrypoint-knowledge-separation/principles.md
id: epks-principles
type: reference
status: stable
version: 1.0.0
---

# Core Principles

Entry Point-Knowledge Separation의 핵심 원칙과 개념을 설명합니다.

## Parent #Parent

* [Detailed Guide](./README.md) @type:guide !required - 상세 가이드

## Dependencies #Dependencies

* [Fractal Core Principles](../../core/04-core-principles.md) @type:reference !required - 프랙탈 핵심 원칙
* [Tag System](../../core/01-tags/README.md) @type:specification !required - 태그 시스템

---

## 🎯 문제와 해결책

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

---

## 📐 설계 지향점

### Progressive Evolution (점진적 진화)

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

### 핵심 원칙

- **SSOT 유지**: 지식은 한 곳에만, 중복 없음
- **깊이 증가**: Knowledge에 상세 내용 지속 추가
- **맥락 다양화**: Entry Point로 다양한 관점 제공
- **점진적 분리**: 처음부터 분리 아닌, 성숙하면서 분리

---

## 📚 문서 타입 정의

### Knowledge Document (지식 문서)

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

### Entry Point Document (진입점 문서)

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

## 🔑 핵심 규칙

### 1. SSOT (Single Source of Truth)

**규칙**: 모든 지식은 정확히 한 곳에만 존재해야 합니다.

**적용**:
- ✅ 지식 문서: 실제 내용 포함
- ✅ 진입점: 참조만 포함
- ❌ 여러 문서에 같은 내용 복사

### 2. Progressive Enhancement

**규칙**: 지식은 점진적으로 깊어지고, 진입점은 자유롭게 추가됩니다.

**적용**:
- Knowledge에 더 깊은 내용 지속 추가
- Entry Point로 다양한 맥락 자유 제공
- 초기에는 단일 문서, 성숙하면 분리

### 3. Context Separation

**규칙**: 중립적 지식과 맥락적 설명을 분리합니다.

**적용**:
- Knowledge: "무엇인가" (what)
- Entry Point: "왜, 언제, 어떻게" (why, when, how)

---

*Last Updated: 2025-10-14*
