---
rdfId: dependency-linker/docs/nextFractal/conventions/document-quality-convention.md
id: document-quality-convention
type: convention
status: stable
version: 1.0.0
---

# Document Quality Convention

**핵심 원칙**: 모든 프랙탈 문서는 자동 검증 가능한 품질 기준을 충족해야 한다.

## Parent #Parent

* [Conventions Overview](./README.md) @type:convention !required - 컨벤션 개요

## Dependencies #Dependencies

* [Heading Tag Convention](./01-heading-tag-convention.md) @type:convention !required - 헤딩 태그 규칙
* [Validation Rules](../core/01-tags/validation-rules.md) @type:specification !required - 검증 규칙 명세
* [FractalDocumentAnalyzer](../../../src/parsers/markdown/FractalDocumentAnalyzer.ts) @type:implementation !required - 분석기 구현

---

## Overview #Overview

프랙탈 문서의 **일관성, 정확성, 유지보수성**을 보장하기 위한 3단계 품질 검증 체계입니다.

### 검증 3단계

```
1️⃣ Format Validation (기본 형식)
   ↓ 필수 필드, 구조 검사

2️⃣ Auto-fix (자동 개선)
   ↓ 수정 가능한 문제 자동 해결

3️⃣ Lint Check (품질 검증)
   ↓ 복잡도, 일관성, 링크 검증
```

### 적용 시점

- **작성 시**: Pre-commit hook으로 자동 검증
- **병합 시**: CI/CD 파이프라인에서 검증
- **정기 점검**: 주기적 전체 문서 검증

---

## 1. Format Validation (기본 형식 검사) #FormatValidation

### 1.1 Frontmatter 필수 필드 검증

**필수 필드**:
```yaml
---
rdfId: dependency-linker/path/to/document.md
id: document-identifier
type: guide|convention|specification|implementation|documentation
status: draft|review|stable|deprecated
version: X.Y.Z
---
```

**검증 규칙**:

| 필드 | 규칙 | 예시 | 에러 |
|------|------|------|------|
| `rdfId` | `dependency-linker/`로 시작 | `dependency-linker/docs/guide.md` | ❌ Missing or invalid format |
| `id` | kebab-case, 고유 식별자 | `user-guide`, `api-reference` | ❌ Missing or invalid format |
| `type` | 5개 타입 중 하나 | `guide`, `convention`, `specification` | ❌ Invalid type |
| `status` | 4개 상태 중 하나 | `draft`, `stable`, `deprecated` | ❌ Invalid status |
| `version` | Semantic versioning | `1.0.0`, `2.1.3` | ⚠️ Missing (warning) |

**검증 명령어**:
```bash
npm run cli -- fractal --validate docs/guide.md
```

**출력 예시**:
```
❌ Frontmatter Errors (2):
   - Missing required field: id
   - Invalid type: 'tutorial' (must be one of: guide, convention, specification, implementation, documentation)
```

---

### 1.2 Heading Tag 형식 검증

**필수 규칙**:
- 모든 Level 2 헤딩: `## Title #Tag` 형식
- Level 1 헤딩: 문서당 1개만 (제목)
- 태그는 PascalCase

**검증 항목**:

```markdown
# ✅ 올바른 형식
## Overview #Overview
## Parent #Parent
## Dependencies #Dependencies

# ❌ 잘못된 형식
## Overview         (태그 누락)
## overview #overview  (소문자 태그)
## Core Concepts #core-concepts  (kebab-case 태그)
```

**검증 로직**:
```typescript
// FractalHeadingTagParser가 자동 검증
const sections = await parser.extractAllSections(markdown);

// 태그 없는 Level 2 헤딩 감지
const untaggedHeadings = sections.filter(s =>
  s.heading.level === 2 && !s.heading.tag
);
```

---

### 1.3 필수 섹션 구조 검증

**모든 문서 필수**:
- `## Parent #Parent` (Root 문서 제외)
- `## Dependencies #Dependencies` (의존성 있는 경우)

**Entry Point 문서 필수**:
- `## Children #Children` (하위 문서가 있는 경우)
- `## Overview #Overview`

**검증 규칙**:
```typescript
interface RequiredSections {
  parent: boolean;      // Root 문서만 제외
  dependencies: boolean; // 실제 의존성 있을 때만
  overview: boolean;     // Entry Point는 필수
}
```

---

## 2. Auto-fix (자동 개선) #AutoFix

### 2.1 Frontmatter 자동 생성

**누락된 필드 추가**:

```typescript
// Before
---
rdfId: dependency-linker/docs/guide.md
---

// After (자동 추가)
---
rdfId: dependency-linker/docs/guide.md
id: guide
type: guide
status: draft
version: 1.0.0
---
```

**구현 전략**:
1. 파일 경로에서 `id` 추론
2. 디렉토리 구조에서 `type` 추론
3. 신규 문서는 `status: draft`, `version: 1.0.0` 기본값

**자동화 명령어**:
```bash
# 단일 파일 수정
npm run cli -- fractal --fix-frontmatter docs/guide.md

# 배치 수정
npm run cli -- fractal --fix-frontmatter docs/ --recursive
```

---

### 2.2 Heading Tag 자동 추가

**변환 규칙**:

```markdown
# Before
## Overview
## Core Concepts

# After
## Overview #Overview
## Core Concepts #CoreConcepts
```

**태그 생성 로직**:
1. 공백 제거
2. PascalCase 변환
3. 특수문자 제거
4. 중복 태그 방지 (숫자 접미사 추가)

**구현**:
```typescript
function generateTag(title: string): string {
  return title
    .split(/\s+/)
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join('')
    .replace(/[^a-zA-Z0-9]/g, '');
}
```

---

### 2.3 Entry Point 최적화

**복잡도 기반 자동 분리**:

```yaml
threshold:
  critical: 150 lines    # 즉시 분리 권장
  warning: 100 lines     # 분리 검토 권장

action:
  critical: "자동 분리 스크립트 실행 제안"
  warning: "수동 분리 가이드 제공"
```

**자동 분리 프로세스**:
1. 섹션 복잡도 분석
2. Knowledge 문서 생성 계획
3. 사용자 승인 후 실행
4. 링크 자동 업데이트

---

## 3. Lint Check (품질 검증) #LintCheck

### 3.1 Section Complexity Check

**목적**: 과도하게 긴 섹션 검출

**검증 메트릭**:

| 메트릭 | Warning | Error | 권장사항 |
|--------|---------|-------|----------|
| Lines | 100줄 | 150줄 | 서브섹션 분리 |
| Characters | 3000자 | 4500자 | 별도 문서 추출 |
| List Items | 20개 | 30개 | 카테고리 그룹화 |

**검증 명령어**:
```bash
# 단일 파일
npm run check:section-complexity docs/guide.md

# 디렉토리 배치
npm run check:section-complexity:batch docs/ --recursive

# 커스텀 임계값
npm run cli -- fractal --check-section-complexity docs/guide.md \
  --max-lines 150 \
  --max-chars 5000 \
  --max-list-items 30
```

**출력 예시**:
```
📏 Section Complexity Check

❌ #Overview - Overview (NEEDS REFACTORING)
   Lines: 245 (threshold: 100)
   Characters: 5432 (threshold: 3000)

   💡 Recommendation: Split into sub-sections
```

**Implementation**: [fractal-handler-section-complexity.ts](../../../src/cli/handlers/fractal-handler-section-complexity.ts) @type:implementation

---

### 3.2 Relationship Consistency Check

**목적**: Parent-Children 양방향 일관성 검증

**검증 규칙**:

```yaml
rule: children-parent-consistency
check:
  - Parent 문서의 Children 목록에 현재 문서가 있는가?
  - 현재 문서의 Parent가 실제로 Children 목록에 자신을 포함하는가?

severity: warning
enabled: false  # 기본 비활성화 (옵트인)
```

**예시**:
```markdown
# parent.md
## Children #Children
* [Child A](./child-a.md)
* [Child B](./child-b.md)
# ⚠️ Child C가 parent를 참조하지만 여기에 없음

# child-c.md
## Parent #Parent
* [Parent](./parent.md)
# ❌ Inconsistency: parent.md는 child-c.md를 Children에 포함하지 않음
```

**검증 명령어**:
```bash
npm run cli -- fractal --validate docs/parent.md --strict
```

---

### 3.3 Link Validation

**목적**: 깨진 링크 및 잘못된 참조 검출

**검증 항목**:

| 링크 타입 | 검증 내용 | 에러 조건 |
|----------|----------|----------|
| 상대 경로 | 파일 존재 확인 | 파일 없음 |
| 디렉토리 링크 | README.md 존재 | README.md 없음 |
| 앵커 링크 | 헤딩 존재 확인 | 헤딩 없음 |
| 구현 참조 | 파일:라인 검증 | 파일 없음 또는 라인 초과 |

**검증 명령어**:
```bash
# Health check (모든 링크 검증)
npm run cli -- fractal --health-check docs/guide.md

# 배치 검증
npm run cli -- fractal --health-check docs/ --recursive
```

**출력 예시**:
```
🔍 Health Check Results

❌ Errors (2):
   [links] Broken link: ./missing-file.md
   [links] Directory link without README: ./subdir/

⚠️ Warnings (1):
   [links] Anchor not found: #NonExistentSection
```

---

### 3.4 Implementation Reference Check

**목적**: 구현 참조의 유효성 검증

**검증 규칙**:
```markdown
**Implementation**: [file.ts:123](../../../src/file.ts) @type:implementation
                      ↑                ↑
                      파일 존재 확인    경로 유효성 확인
```

**검증 항목**:
1. 참조된 파일이 존재하는가?
2. 라인 번호가 파일 범위 내인가? (선택적)
3. 심볼이 실제로 존재하는가? (선택적, 고급)

**에러 예시**:
```
❌ Implementation reference errors (2):
   [impl] File not found: ../../../src/missing.ts
   [impl] Line number out of range: file.ts:9999 (file has 500 lines)
```

---

### 3.5 Duplicate Content Detection

**목적**: 코드와 문서 간 중복 내용 검출

**검증 전략**:

```yaml
rule: avoid-implementation-duplication
check:
  - 문서에 구현 세부사항이 과도하게 포함되어 있는가?
  - Implementation 참조가 있는데도 내용을 중복 설명하는가?

indicators:
  - 코드 블록이 50줄 이상
  - "알고리즘", "구현 단계" 키워드 다수
  - Implementation 참조와 중복 설명

severity: warning
```

**권장사항**:
- Implementation 참조가 있으면 개요만 작성
- 상세 구현은 코드로 유지
- 필요시 간단한 사용 예제만 포함

**참조**: [Implementation Reference Convention](./05-implementation-reference.md)

---

## 4. Validation Process (검증 프로세스) #ValidationProcess

### 4.1 Pre-commit Hook

**목적**: 문서 커밋 전 자동 검증

**설정**:
```bash
# .husky/pre-commit
#!/bin/sh
npm run lint:docs
```

**린트 스크립트** (package.json):
```json
{
  "scripts": {
    "lint:docs": "node scripts/lint-fractal-docs.sh",
    "lint:docs:fix": "node scripts/lint-fractal-docs.sh --fix"
  }
}
```

**검증 순서**:
```
1. Format Validation (에러 시 중단)
   ↓
2. Auto-fix 실행 (--fix 옵션 시)
   ↓
3. Lint Check (경고만 출력, 커밋 진행)
```

---

### 4.2 CI/CD Integration

**GitHub Actions 예시**:
```yaml
name: Document Quality Check

on:
  pull_request:
    paths:
      - 'docs/**/*.md'

jobs:
  lint-docs:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3

      - name: Setup Node
        uses: actions/setup-node@v3
        with:
          node-version: '18'

      - name: Install dependencies
        run: npm ci

      - name: Build CLI
        run: npm run build

      - name: Format Validation
        run: npm run cli -- fractal --batch docs/nextFractal --recursive

      - name: Section Complexity Check
        run: npm run check:section-complexity:batch docs/nextFractal --recursive

      - name: Health Check
        run: npm run cli -- fractal --health-check docs/nextFractal --recursive

      - name: Comment Results
        uses: actions/github-script@v6
        with:
          script: |
            // PR에 검증 결과 코멘트
```

---

### 4.3 Validation Levels

**3단계 엄격도**:

| Level | Format | Auto-fix | Lint | 용도 |
|-------|--------|----------|------|------|
| **Strict** | 필수 | 불가 | 필수 | Production |
| **Standard** | 필수 | 가능 | 경고 | Development |
| **Relaxed** | 경고 | 가능 | 선택 | Draft/Experiment |

**설정 예시**:
```bash
# Strict mode (CI/CD)
npm run cli -- fractal --validate docs/ --strict --no-fix

# Standard mode (로컬 개발)
npm run cli -- fractal --validate docs/ --fix

# Relaxed mode (초안 작성)
npm run cli -- fractal --validate docs/ --relaxed
```

---

## 5. Quality Metrics (품질 지표) #QualityMetrics

### 5.1 Document Health Score

**점수 계산**:
```typescript
interface HealthScore {
  format: number;        // 0-30점 (필수 필드, 구조)
  consistency: number;   // 0-30점 (관계 일관성)
  links: number;         // 0-20점 (링크 유효성)
  complexity: number;    // 0-20점 (섹션 복잡도)
  total: number;         // 0-100점
}

// 등급
// 90-100: Excellent ⭐⭐⭐⭐⭐
// 80-89:  Good ⭐⭐⭐⭐
// 70-79:  Fair ⭐⭐⭐
// 60-69:  Poor ⭐⭐
// 0-59:   Critical ⭐
```

**검증 명령어**:
```bash
npm run cli -- fractal --health-score docs/guide.md
```

**출력 예시**:
```
📊 Document Health Score

Format:       28/30 ⭐⭐⭐⭐⭐
Consistency:  25/30 ⭐⭐⭐⭐
Links:        18/20 ⭐⭐⭐⭐
Complexity:   15/20 ⭐⭐⭐

Total:        86/100 ⭐⭐⭐⭐ (Good)

Issues:
- ⚠️ 1 missing frontmatter field
- ⚠️ 2 inconsistent relationships
- ⚠️ 1 section over complexity threshold
```

---

### 5.2 Repository-wide Statistics

**전체 문서 품질 현황**:
```bash
npm run cli -- fractal --stats docs/nextFractal
```

**출력 예시**:
```
📈 Repository Quality Statistics

Total Documents: 140
Average Health Score: 83.5/100

Distribution:
  Excellent (90-100): 45 docs (32%)
  Good (80-89):       62 docs (44%)
  Fair (70-79):       25 docs (18%)
  Poor (60-69):        6 docs (4%)
  Critical (0-59):     2 docs (1%)

Top Issues:
  1. Section complexity: 23 docs
  2. Missing frontmatter: 8 docs
  3. Broken links: 5 docs
  4. Inconsistent relationships: 3 docs
```

---

## 6. Best Practices #BestPractices

### 6.1 Documentation Workflow

**권장 작업 흐름**:

```
1. 📝 Draft 작성
   └─ Relaxed mode로 빠르게 작성

2. 🔧 Format Fix
   └─ Auto-fix로 기본 형식 수정

3. ✅ Validation
   └─ Standard mode로 검증

4. 📊 Quality Check
   └─ Health score 확인 및 개선

5. 🚀 Commit
   └─ Pre-commit hook 통과

6. 🔄 PR Review
   └─ CI/CD 검증 통과
```

---

### 6.2 Common Issues & Solutions

**Issue 1: 누락된 Frontmatter**
```bash
# Problem
문서에 id, type, status가 없음

# Solution
npm run cli -- fractal --fix-frontmatter docs/guide.md
```

**Issue 2: 과도한 섹션 복잡도**
```bash
# Problem
Section이 200줄 이상

# Solution
수동으로 서브섹션 분리 또는 Entry Point-Knowledge Separation 적용
참조: docs/nextFractal/conventions/03-entrypoint-knowledge-separation.md
```

**Issue 3: 깨진 링크**
```bash
# Problem
파일 이동 후 링크 깨짐

# Solution
npm run migrate:fractal -- old/path.md new/path.md
# 자동으로 모든 역참조 업데이트
```

**Issue 4: Parent-Children 불일치**
```bash
# Problem
Parent 문서가 Children 목록에 자신을 포함하지 않음

# Solution
수동으로 Parent 문서의 Children 섹션에 추가
```

---

### 6.3 Quality Gates

**PR 병합 조건**:
```yaml
required_checks:
  - Format Validation: PASS (필수)
  - Health Score: >= 70 (권장)
  - Broken Links: 0 (필수)
  - Critical Complexity: 0 (권장)

blocking:
  - Format Validation 실패
  - Broken Links 존재

non_blocking:
  - Health Score < 70 (경고만)
  - Section Complexity Warning (경고만)
```

---

## 7. Tools & Scripts #Tools

### 7.1 CLI Commands Summary

**검증 명령어**:
```bash
# Format Validation
npm run cli -- fractal --validate <file>
npm run cli -- fractal --batch <dir> --recursive

# Section Complexity
npm run check:section-complexity <file>
npm run check:section-complexity:batch <dir> --recursive

# Health Check
npm run cli -- fractal --health-check <file>
npm run cli -- fractal --health-score <file>

# Statistics
npm run cli -- fractal --stats <dir>
```

**자동 수정 명령어**:
```bash
# Frontmatter Fix
npm run cli -- fractal --fix-frontmatter <file>

# Heading Tag Fix
npm run cli -- fractal --fix-headings <file>

# Batch Fix
npm run cli -- fractal --fix-all <dir> --recursive
```

---

### 7.2 Custom Scripts

**린트 스크립트 예시** (scripts/lint-fractal-docs.sh):
```bash
#!/bin/bash

echo "🔍 Validating Fractal Documents..."

# 1. Format Validation
echo "1/4 Format Validation..."
npm run cli -- fractal --batch docs/nextFractal --recursive || exit 1

# 2. Section Complexity
echo "2/4 Section Complexity Check..."
npm run check:section-complexity:batch docs/nextFractal --recursive

# 3. Health Check
echo "3/4 Health Check..."
npm run cli -- fractal --health-check docs/nextFractal --recursive

# 4. Statistics
echo "4/4 Quality Statistics..."
npm run cli -- fractal --stats docs/nextFractal

echo "✅ Document validation complete!"
```

---

## 8. Future Enhancements #FutureEnhancements

### Phase 1: 자동 수정 확대 (예정)
- [ ] Frontmatter 자동 생성 CLI
- [ ] Heading Tag 자동 추가 CLI
- [ ] Entry Point 자동 분리 도구

### Phase 2: 고급 검증 (예정)
- [ ] Implementation reference 심볼 검증
- [ ] Duplicate content AI 검출
- [ ] Cross-document consistency 검증

### Phase 3: IDE 통합 (예정)
- [ ] VSCode Extension
- [ ] Real-time validation
- [ ] Auto-complete for frontmatter

### Phase 4: AI 지원 (예정)
- [ ] 문서 품질 개선 제안
- [ ] 자동 요약 생성
- [ ] 관계 추천

---

## Related Conventions #RelatedConventions

* [Heading Tag Convention](./01-heading-tag-convention.md) - 헤딩 태그 작성 규칙
* [Entry Point-Knowledge Separation](./03-entrypoint-knowledge-separation.md) - 문서 분리 패턴
* [Implementation Reference](./05-implementation-reference.md) - 구현 참조 규칙

---

## Quick Reference #QuickReference

**일상 작업**:
```bash
# 문서 작성 중
npm run cli -- fractal --validate docs/my-doc.md --fix

# 커밋 전
npm run lint:docs

# PR 제출 전
npm run cli -- fractal --health-score docs/my-doc.md
```

**문제 해결**:
```bash
# 깨진 링크 찾기
npm run cli -- fractal --health-check docs/ --recursive

# 복잡한 섹션 찾기
npm run check:section-complexity:batch docs/ --recursive

# 전체 품질 현황
npm run cli -- fractal --stats docs/
```

---

*Last Updated: 2025-10-14*
