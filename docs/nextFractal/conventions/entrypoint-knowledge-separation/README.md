---
rdfId: dependency-linker/docs/nextFractal/conventions/entrypoint-knowledge-separation/README.md
id: entrypoint-knowledge-separation
type: convention
status: stable
version: 1.0.0
---

# Entry Point-Knowledge Separation Convention

진입점(Entry Point)과 지식(Knowledge)을 분리하여 단일 진실 공급원(SSOT)을 유지하면서 다양한 맥락의 진입점을 자유롭게 생성할 수 있는 컨벤션입니다.

## Parent #Parent

* [Conventions Overview](../README.md) @type:convention !required - 컨벤션 개요

## Children #Children

* [Progressive Evolution](./progressive-evolution.md) @type:guide !required - 점진적 진화 가이드 (Phase 1-6)
* [Design Patterns](./design-patterns.md) @type:guide !required - 설계 패턴 (통합, 역할별, 시나리오별)
* [Validation System](./validation-system.md) @type:specification !required - 검증 규칙과 CLI 명령어

## Dependencies #Dependencies

* [Fractal Core Principles](../../core/core-principles.md) @type:reference !required - 프랙탈 핵심 원칙
* [Tag System](../../core/tags/README.md) @type:specification !required - 태그 시스템

## Siblings.Related #Siblings.Related

* [Heading Tag Convention](../heading-tag-convention.md) @type:convention #relation:complementary - 헤딩 태그 규칙
* [6-Layer Structure](../6-layer-structure.md) @type:convention #relation:complementary - Layer 구조

---

## 🎯 컨벤션 목적

### 문제 상황

**파편화된 지식**:
```
writing-principles.md          (Doumont 원칙)
core-principles.md             (프랙탈 원칙)
conventions/README.md          (컨벤션 원칙)
```
→ 사용자: "문서 작성 원칙만 원한다" → 어디를 봐야 하는가?

**중복된 설명**:
```
onboarding.md → Doumont 원칙 설명 (500줄)
writing-guide.md → Doumont 원칙 설명 (500줄)
```
→ Doumont 원칙 수정 시 2곳 모두 수정 필요 (SSOT 위반)

---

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

### 설계 지향점

**핵심 원칙**:
- ✅ **SSOT 유지**: 지식은 한 곳에만, 중복 없음
- ✅ **깊이 증가**: Knowledge에 상세 내용 지속 추가
- ✅ **맥락 다양화**: Entry Point로 다양한 관점 제공
- ✅ **점진적 분리**: 처음부터 분리 아닌, 성숙하면서 분리

**점진적 진화** → [Progressive Evolution](./progressive-evolution.md)

---

## 📚 문서 타입 정의

### 1. Knowledge Document (지식 문서)

**정의**: 실제 지식 내용을 담고 있는 단일 진실 공급원

**특징**:
- ✅ 실제 지식 내용 포함
- ✅ 다른 문서에서 참조됨
- ✅ 수정 시 영향 범위 추적 필요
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

---

### 2. Entry Point Document (진입점 문서)

**정의**: 지식 문서에 대한 참조와 맥락 설명을 제공하는 문서

**특징**:
- ✅ **설명/요약 필수**: 문서 목적과 맥락 설명
- ✅ **참조 필수**: Dependencies 섹션으로 지식 문서 참조
- ✅ **참조별 요약**: 각 참조에 짧은 설명 추가 가능
- ✅ **맥락 제공**: 언제, 왜, 어떻게 사용하는지
- ✅ 자유롭게 생성/수정/삭제 가능
- ❌ 지식 상세 내용 중복 금지
- ⚠️ 1-2 문장 요약은 허용

**Frontmatter**:
```yaml
---
id: writing-guide
type: entrypoint | guide
status: stable | draft
version: 1.0.0
convention: entrypoint-knowledge-separation
---
```

**Type 구분**:
- `type: entrypoint` - 순수 진입점 (참조 + 최소 맥락)
- `type: guide` - 가이드형 진입점 (참조 + 사용법)

---

### 필수 구성 요소

**진입점 구조**:
```markdown
# 문서 제목

## 목적 #Purpose
[설명/요약 - 필수]

## Dependencies #Dependencies
* [Knowledge Doc](path) @type:reference !required
  - 간단한 설명 (한 줄)

---

## 본문 섹션

### 1. 주제
→ [Knowledge Doc](path)

**핵심**: 키워드 나열

**요약**: 1-2 문장으로 핵심 설명

**언제 사용**: 구체적 상황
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

## 🔧 Type 시스템

### Knowledge Types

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

### Entry Point Types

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
  convention: 'entrypoint-knowledge-separation';

  // 검증 규칙
  mustHaveDependencies: true;        // Dependencies 필수
  cannotDuplicateKnowledge: true;    // 지식 중복 불가
  canBeFrequentlyModified: true;     // 자주 수정 가능
  canBeDeleted: true;                // 삭제 가능
}
```

---

## 🚀 빠른 시작

### 1. 새 진입점 생성

```bash
# 1. 진입점 파일 생성
cat > docs/my-guide.md <<'EOF'
---
type: entrypoint
convention: entrypoint-knowledge-separation
---

# My Guide

## 목적 #Purpose
[목적 설명]

## Dependencies #Dependencies
* [Knowledge Doc](path) @type:reference !required - 설명
EOF

# 2. 검증
npm run cli -- fractal --validate docs/my-guide.md
```

---

### 2. 기존 문서를 진입점으로 변환

```bash
# 1. 지식 추출 (중복 발견 시)
grep -r "중복된 내용" docs/*.md

# 2. 지식 문서 생성
# 3. 진입점 변환 (상세 → 요약+참조)
# 4. 검증
```

**상세 가이드** → [Progressive Evolution](./progressive-evolution.md)

---

## 📐 설계 패턴

### Pattern 1: 통합 진입점
여러 관련 지식을 하나의 맥락으로 제공

**예시**: `writing-guide.md`
- Writing Principles + Core Principles + Conventions

---

### Pattern 2: 역할별 진입점
같은 지식을 다른 역할에 맞게 제공

**예시**:
- `onboarding.md` (신규 개발자)
- `architecture-guide.md` (아키텍트)

---

### Pattern 3: 시나리오별 진입점
특정 작업 시나리오에 필요한 지식만 제공

**예시**: `feature-development-guide.md`
- Phase별 필요 지식 연결

**상세 패턴** → [Design Patterns](./design-patterns.md)

---

## ✅ 체크리스트

### Knowledge Document 작성 시

- [ ] Frontmatter에 `type: reference | knowledge | specification` 명시
- [ ] 실제 지식 내용 포함
- [ ] 다른 지식 문서와 중복 없음
- [ ] `ReferencedBy` 섹션으로 역참조 추적 (선택)

---

### Entry Point Document 작성 시

- [ ] Frontmatter에 `type: entrypoint | guide` 명시
- [ ] `convention: entrypoint-knowledge-separation` 필드 추가
- [ ] `목적 #Purpose` 섹션 필수
- [ ] `Dependencies #Dependencies` 섹션 필수
- [ ] 각 참조에 한 줄 설명 추가
- [ ] 본문에 1-2 문장 요약 포함
- [ ] 상세는 지식 문서로 링크

---

## 🔗 관련 문서

- [Progressive Evolution](./progressive-evolution.md) - Phase 1-6 점진적 진화 가이드
- [Design Patterns](./design-patterns.md) - 통합/역할별/시나리오별 패턴
- [Validation System](./validation-system.md) - 검증 규칙, CLI 명령어, 메트릭

---

## 💡 핵심 가치

**단일 진실 공급원(SSOT)**:
- 지식은 한 곳에만 존재
- 수정 시 한 곳만 변경

**깊이 증가**:
- Knowledge에 지속적 내용 추가
- Entry Point는 안정적 유지

**맥락 다양화**:
- 역할별, 시나리오별 진입점
- 같은 지식, 다른 관점

**점진적 진화**:
- 처음부터 완벽한 분리 불필요
- 성숙하면서 자연스럽게 분리

---

*Last Updated: 2025-10-14*
