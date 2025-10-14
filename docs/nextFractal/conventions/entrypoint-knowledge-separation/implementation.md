---
rdfId: dependency-linker/docs/nextFractal/conventions/entrypoint-knowledge-separation/implementation.md
id: epks-implementation
type: specification
status: stable
version: 1.0.0
---

# System Implementation

Entry Point-Knowledge Separation 시스템의 기술적 구현 명세입니다.

## Parent #Parent

* [Detailed Guide](./README.md) @type:guide !required - 상세 가이드

## Dependencies #Dependencies

* [Core Principles](./principles.md) @type:reference !required - 핵심 원칙

---

## 🔧 Type 시스템

### Knowledge Document Types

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

### Entry Point Document Types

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

## 🔗 관계 표현

### Knowledge → Entry Point (역참조)

```markdown
# Writing Principles (Knowledge)

## ReferencedBy #ReferencedBy
* [Writing Guide](../writing-guide.md) @type:entrypoint
* [Onboarding](../onboarding.md) @type:guide
* [Architecture Guide](../architecture-guide.md) @type:guide
```

### Entry Point → Knowledge (의존성)

```markdown
# Writing Guide (Entry Point)

## Dependencies #Dependencies
* [Writing Principles](./writing-principles.md) @type:reference !required
* [Core Principles](./core/core-principles.md) @type:reference !required
```

---

## ✅ 검증 규칙

### Rule 1: Knowledge Document - No Content Duplication

**규칙**: 지식 문서는 다른 지식 문서의 내용을 중복할 수 없음

**구현**:
```typescript
function checkDuplication(
  knowledgeDoc: KnowledgeDocument,
  allKnowledgeDocs: KnowledgeDocument[]
): ValidationResult {
  // 내용 유사도 검사
  for (const otherDoc of allKnowledgeDocs) {
    if (otherDoc.id === knowledgeDoc.id) continue;
    
    const similarity = calculateSimilarity(
      knowledgeDoc.content,
      otherDoc.content
    );
    
    if (similarity > 0.7) {
      return {
        valid: false,
        error: `Content duplication detected with ${otherDoc.id}`
      };
    }
  }
  
  return { valid: true };
}
```

---

### Rule 2: Knowledge Document - Must Be Referenced

**규칙**: 지식 문서는 최소 1개 이상의 진입점에서 참조되어야 함

**구현**:
```typescript
function checkReferences(
  knowledgeDoc: KnowledgeDocument,
  allEntryPoints: EntryPointDocument[]
): ValidationResult {
  const references = allEntryPoints.filter(ep =>
    ep.dependencies.some(dep => dep.id === knowledgeDoc.id)
  );
  
  if (references.length === 0) {
    return {
      valid: false,
      warning: `Orphan knowledge document: ${knowledgeDoc.id}`
    };
  }
  
  return { valid: true };
}
```

---

### Rule 3: Entry Point - Must Have Dependencies

**규칙**: 진입점 문서는 Dependencies 섹션 필수

**구현**:
```typescript
function checkDependenciesSection(
  entryPointDoc: EntryPointDocument
): ValidationResult {
  if (!entryPointDoc.sections.includes('Dependencies')) {
    return {
      valid: false,
      error: "Entry point must declare Dependencies section"
    };
  }
  
  if (entryPointDoc.dependencies.length === 0) {
    return {
      valid: false,
      error: "Entry point must have at least one dependency"
    };
  }
  
  return { valid: true };
}
```

---

### Rule 4: Entry Point - Cannot Duplicate Knowledge

**규칙**: 진입점 문서는 지식 내용을 중복할 수 없음

**구현**:
```typescript
function checkKnowledgeDuplication(
  entryPointDoc: EntryPointDocument,
  referencedKnowledgeDocs: KnowledgeDocument[]
): ValidationResult {
  const allowedSummaryLength = 200; // 1-2 문장 요약 허용
  
  for (const knowledgeDoc of referencedKnowledgeDocs) {
    const duplicatedContent = findDuplicatedContent(
      entryPointDoc.content,
      knowledgeDoc.content
    );
    
    if (duplicatedContent.length > allowedSummaryLength) {
      return {
        valid: false,
        error: `Knowledge duplication detected: ${duplicatedContent.substring(0, 50)}...`
      };
    }
  }
  
  return { valid: true };
}
```

---

### Rule 5: Entry Point - Reference Validity

**규칙**: 진입점의 모든 참조는 유효해야 함

**구현**:
```typescript
function checkBrokenLinks(
  entryPointDoc: EntryPointDocument
): ValidationResult {
  const brokenLinks: string[] = [];
  
  for (const dependency of entryPointDoc.dependencies) {
    if (!fileExists(dependency.path)) {
      brokenLinks.push(dependency.path);
    }
  }
  
  if (brokenLinks.length > 0) {
    return {
      valid: false,
      error: `Broken references: ${brokenLinks.join(', ')}`
    };
  }
  
  return { valid: true };
}
```

---

## 🔨 CLI 명령어

### 지식 문서 분석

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

---

### 진입점 문서 검증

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

---

### 고아 문서 찾기

```bash
# 참조되지 않는 지식 문서 찾기
npm run cli -- fractal --find-orphans docs/

# 출력:
⚠️  Orphan knowledge documents (2):
  - old-guide.md (not referenced by any entry point)
  - deprecated-principles.md (not referenced by any entry point)
```

---

### 중복 검사

```bash
# 지식 중복 검사
npm run cli -- fractal --check-duplication docs/

# 출력:
⚠️  Potential duplication detected:
  - writing-principles.md vs onboarding.md (similarity: 75%)
    Content: "Simplicity means minimizing cognitive load..."
```

---

## 📊 메트릭 수집

### Success Metrics

**지식 중복률**:
```typescript
function calculateDuplicationRate(docs: Document[]): number {
  const knowledgeDocs = docs.filter(d => isKnowledgeDoc(d));
  const duplicatedLines = countDuplicatedLines(knowledgeDocs);
  const totalLines = countTotalLines(knowledgeDocs);
  
  return (duplicatedLines / totalLines) * 100;
}

// 목표: < 5%
```

**진입점 참조 정확도**:
```typescript
function calculateReferenceAccuracy(docs: Document[]): number {
  const entryPoints = docs.filter(d => isEntryPointDoc(d));
  const validRefs = countValidReferences(entryPoints);
  const totalRefs = countTotalReferences(entryPoints);
  
  return (validRefs / totalRefs) * 100;
}

// 목표: 100%
```

**고아 문서율**:
```typescript
function calculateOrphanRate(docs: Document[]): number {
  const knowledgeDocs = docs.filter(d => isKnowledgeDoc(d));
  const orphanDocs = findOrphanDocuments(knowledgeDocs);
  
  return (orphanDocs.length / knowledgeDocs.length) * 100;
}

// 목표: < 10%
```

---

## 🔄 자동화 워크플로우

### Pre-commit Hook

```bash
#!/bin/bash
# .git/hooks/pre-commit

# 1. 진입점 검증
for file in $(git diff --cached --name-only | grep 'entrypoint\|guide'); do
  npm run cli -- fractal --validate "$file"
done

# 2. 중복 검사
npm run cli -- fractal --check-duplication docs/

# 3. 고아 문서 경고
npm run cli -- fractal --find-orphans docs/
```

---

### CI/CD Integration

```yaml
# .github/workflows/docs-validation.yml
name: Documentation Validation

on: [push, pull_request]

jobs:
  validate:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Validate Entry Points
        run: npm run cli -- fractal --validate-all
      - name: Check Duplication
        run: npm run cli -- fractal --check-duplication docs/
      - name: Generate Metrics
        run: npm run cli -- fractal --metrics docs/ > metrics.json
```

---

*Last Updated: 2025-10-14*
