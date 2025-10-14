---
rdfId: dependency-linker/docs/nextFractal/conventions/entrypoint-knowledge-separation/validation-system.md
id: validation-system
type: specification
status: stable
version: 1.0.0
---

# Validation System

진입점-지식 분리 컨벤션의 검증 시스템 명세입니다.

## Parent #Parent

* [Entry Point-Knowledge Separation](./README.md) @type:convention !required - 컨벤션 개요

## Dependencies #Dependencies

* [Tag System](../../core/01-tags/README.md) @type:specification !required - 태그 시스템 명세

---

## 🔍 검증 규칙

### Knowledge Document 검증

#### Rule 1: No Content Duplication

**규칙**: 지식 문서는 다른 지식 문서의 내용을 중복할 수 없음

**검증**:
```typescript
validator.checkDuplication(knowledgeDoc, allKnowledgeDocs);
```

**예시**:
```markdown
# ❌ 금지
# writing-principles.md
## Simplicity
[상세 설명 100줄]

# core-principles.md
## 간결성
[동일한 내용 100줄]  ← 중복!

# ✅ 허용
# writing-principles.md
## Simplicity
[상세 설명 100줄]

# core-principles.md
## 간결성과 명확성
상세 내용은 [Writing Principles](path) 참조  ← 참조만
```

---

#### Rule 2: Must Be Referenced

**규칙**: 지식 문서는 최소 1개 이상의 진입점에서 참조되어야 함

**검증**:
```typescript
validator.checkReferences(knowledgeDoc, allEntryPoints);
// Warning if not referenced: "Orphan knowledge document"
```

**예시**:
```bash
# 고아 문서 찾기
npm run cli -- fractal --find-orphans docs/

# 출력:
⚠️  Orphan knowledge documents (2):
  - old-guide.md (not referenced by any entry point)
  - deprecated-principles.md (not referenced by any entry point)
```

---

#### Rule 3: Modification Impact

**규칙**: 지식 문서 수정 시 참조하는 모든 진입점에 알림

**검증**:
```typescript
validator.notifyReferencingDocuments(knowledgeDoc);
```

**예시**:
```bash
# 역참조 확인
npm run cli -- fractal --referenced-by writing-principles.md

# 출력:
📄 writing-principles.md (@reference)

Referenced by (3):
  ← [Writing Guide](./writing-guide.md) @entrypoint
  ← [Onboarding](./onboarding.md) @guide
  ← [Architecture Guide](./architecture-guide.md) @guide

⚠️  Modification Impact: 3 documents may need review
```

---

### Entry Point Document 검증

#### Rule 1: Must Have Dependencies

**규칙**: 진입점 문서는 Dependencies 섹션 필수

**검증**:
```typescript
validator.checkDependenciesSection(entryPointDoc);
// Error if missing: "Entry point must declare dependencies"
```

**예시**:
```markdown
# ❌ 에러
---
type: entrypoint
---

# My Guide

[내용...]
(Dependencies 섹션 없음)

# ✅ 허용
---
type: entrypoint
---

# My Guide

## Dependencies #Dependencies
* [Knowledge Doc](path) @type:reference !required
```

---

#### Rule 2: Cannot Duplicate Knowledge

**규칙**: 진입점 문서는 지식 내용을 중복할 수 없음

**허용**: 짧은 요약 (1-2 문장), 사용법, 체크리스트
**금지**: 상세 설명, 예제 전체 복사

**검증**:
```typescript
validator.checkKnowledgeDuplication(entryPointDoc, referencedKnowledgeDocs);
```

**예시**:
```markdown
# ✅ 허용
## 작성 원칙
→ [Writing Principles](./writing-principles.md)

**요약**: 독자의 인지 부하를 최소화하는 5가지 원칙 (1-2 문장)

# ❌ 금지
## 작성 원칙
→ [Writing Principles](./writing-principles.md)

**Simplicity**: Write to minimize cognitive load...
[50줄 상세 설명 복사]  ← 중복!
```

---

#### Rule 3: Reference Validity

**규칙**: 진입점의 모든 참조는 유효해야 함

**검증**:
```typescript
validator.checkBrokenLinks(entryPointDoc);
// Error if broken: "Referenced knowledge document not found"
```

**예시**:
```bash
# 진입점 검증
npm run cli -- fractal --validate writing-guide.md

# 출력:
✅ Valid entry point document
📄 writing-guide (@entrypoint)

  Dependencies (3):
    → [Writing Principles] ✅ exists
    → [Core Principles] ✅ exists
    → [Conventions] ❌ not found

  ❌ Errors (1):
    - Broken link: ./conventions/README.md
```

---

## 🛠️ CLI 명령어

### 기본 검증

```bash
# 진입점 검증
npm run cli -- fractal --validate <file>

# 출력:
✅ Valid entry point document
📄 writing-guide (@entrypoint)

  ✅ Has Dependencies section
  ✅ All references valid
  ✅ No knowledge duplication
  ⚠️  0 warnings
  ❌ 0 errors
```

---

### 역참조 추적

```bash
# 지식 문서가 어디서 참조되는지 확인
npm run cli -- fractal --referenced-by <file>

# 출력:
📄 writing-principles.md (@reference)

Referenced by (3):
  ← [Writing Guide](./writing-guide.md) @entrypoint
  ← [Onboarding](./onboarding.md) @guide
  ← [Architecture Guide](./architecture-guide.md) @guide
```

---

### 고아 문서 찾기

```bash
# 참조되지 않는 지식 문서 찾기
npm run cli -- fractal --find-orphans <directory>

# 출력:
🔍 Scanning for orphan knowledge documents...

⚠️  Orphan documents (2):
  - docs/old-guide.md (@reference)
    Not referenced by any entry point

  - docs/deprecated.md (@knowledge)
    Not referenced by any entry point

💡 Suggestion:
  - Add entry point references
  - Move to archive/
  - Delete if no longer needed
```

---

### 맥락 수집 (NEW)

```bash
# 하위 문서들의 요약 수집
npm run cli -- fractal --summarize <directory>

# 출력:
📄 Entry Point-Knowledge Separation Convention

## Children (3):

### 1. Progressive Evolution
- **Type**: guide
- **Status**: stable
- **Path**: ./progressive-evolution.md
- **Summary**: Phase 1-6 점진적 진화 가이드
- **Key Concepts**: 단일 문서 → 지식 추출 → 진입점 생성 → 지식 심화

### 2. Design Patterns
- **Type**: guide
- **Status**: stable
- **Path**: ./design-patterns.md
- **Summary**: 통합/역할별/시나리오별 패턴
- **Key Concepts**: 통합 진입점, 역할별 맞춤, 시나리오별 가이드

### 3. Validation System
- **Type**: specification
- **Status**: stable
- **Path**: ./validation-system.md
- **Summary**: 검증 규칙, CLI 명령어, 메트릭
- **Key Concepts**: 중복 검증, 참조 검증, 고아 문서 탐지

---

## 💡 Usage Context:
Use this summary when:
- Writing parent document overview
- Creating integration documentation
- Understanding subsystem structure
```

---

## 📊 메트릭

### 성공 지표

#### 지식 중복률
```
중복률 = (중복된 지식 줄 수) / (전체 지식 줄 수)
목표: < 5%
```

**측정**:
```bash
npm run cli -- fractal --metrics docs/ --type duplication

# 출력:
📊 Knowledge Duplication Metrics

Total knowledge lines: 5,000
Duplicated lines: 150
Duplication rate: 3.0%

✅ Target achieved (< 5%)
```

---

#### 진입점 참조 정확도
```
정확도 = (유효한 참조 수) / (전체 참조 수)
목표: 100%
```

**측정**:
```bash
npm run cli -- fractal --metrics docs/ --type references

# 출력:
📊 Reference Accuracy Metrics

Total references: 45
Valid references: 45
Broken references: 0
Accuracy: 100%

✅ Target achieved (100%)
```

---

#### 고아 문서율
```
고아율 = (참조되지 않는 지식 문서 수) / (전체 지식 문서 수)
목표: < 10%
```

**측정**:
```bash
npm run cli -- fractal --metrics docs/ --type orphans

# 출력:
📊 Orphan Document Metrics

Total knowledge docs: 20
Orphan docs: 1
Orphan rate: 5.0%

✅ Target achieved (< 10%)

Orphan documents:
  - docs/old-guide.md
```

---

## 🔧 구현 명세

### Validator Interface

```typescript
interface DocumentValidator {
  // Knowledge 검증
  checkDuplication(doc: KnowledgeDocument, all: KnowledgeDocument[]): ValidationResult;
  checkReferences(doc: KnowledgeDocument, entryPoints: EntryPointDocument[]): ValidationResult;
  notifyReferencingDocuments(doc: KnowledgeDocument): string[];

  // Entry Point 검증
  checkDependenciesSection(doc: EntryPointDocument): ValidationResult;
  checkKnowledgeDuplication(doc: EntryPointDocument, knowledge: KnowledgeDocument[]): ValidationResult;
  checkBrokenLinks(doc: EntryPointDocument): ValidationResult;

  // 통합 검증
  validateDocument(doc: Document): ValidationReport;
  findOrphans(directory: string): KnowledgeDocument[];
  collectMetrics(directory: string, type: MetricType): Metrics;
}

interface ValidationResult {
  valid: boolean;
  errors: ValidationError[];
  warnings: ValidationWarning[];
}

interface ValidationReport {
  document: string;
  type: DocumentType;
  status: DocumentStatus;
  results: ValidationResult[];
  summary: {
    errors: number;
    warnings: number;
  };
}

type MetricType = 'duplication' | 'references' | 'orphans';

interface Metrics {
  type: MetricType;
  total: number;
  measured: number;
  rate: number;
  target: number;
  achieved: boolean;
  details?: any;
}
```

---

## ✅ 검증 체크리스트

### Knowledge Document 작성 완료 시

```bash
# 1. 타입 확인
grep "^type:" writing-principles.md
# 출력: type: reference ✅

# 2. 중복 검사
npm run cli -- fractal --metrics docs/ --type duplication

# 3. 참조 확인 (선택)
npm run cli -- fractal --referenced-by writing-principles.md
```

---

### Entry Point Document 작성 완료 시

```bash
# 1. 타입 확인
grep "^type:" writing-guide.md
# 출력: type: entrypoint ✅

# 2. Dependencies 확인
grep "^## Dependencies" writing-guide.md
# 출력: ## Dependencies #Dependencies ✅

# 3. 참조 검증
npm run cli -- fractal --validate writing-guide.md

# 4. 지식 중복 검사
npm run cli -- fractal --metrics writing-guide.md --type duplication
```

---

### 정기 점검 (주 1회)

```bash
# 1. 고아 문서 찾기
npm run cli -- fractal --find-orphans docs/

# 2. 전체 메트릭 확인
npm run cli -- fractal --metrics docs/ --type all

# 3. 깨진 링크 확인
npm run cli -- fractal --health-check docs/
```

---

*Last Updated: 2025-10-14*
