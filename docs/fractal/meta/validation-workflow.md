---
id: "fractal/meta/validation-workflow"
type: "guide"
status: "active"
---

# Fractal Documentation Validation Workflow

**목적**: Fractal 문서 구조 분석 및 검증 플로우 가이드

이 문서는 Fractal 문서 시스템의 품질을 보장하기 위한 분석 및 검증 도구 사용법을 설명합니다.

# Parent #Parent

* [Fractal Documentation System](./README.md) - Fractal system meta documentation

# Siblings.Related #Siblings.Related

* [Core Concepts](./core-concepts.md) - Fractal 핵심 개념
* [Phase 2 Results](./phase2-results.md) - Phase 2 작업 결과

---

## 📋 목차

- [개요](#개요)
- [검증 도구](#검증-도구)
- [기본 워크플로우](#기본-워크플로우)
- [고급 분석](#고급-분석)
- [문제 해결](#문제-해결)
- [자동화](#자동화)

---

## 개요

### 검증 목적

Fractal 문서 시스템의 **구조적 무결성**을 보장하기 위해:

1. **YAML Frontmatter 검증**: 모든 문서가 올바른 ID, type, status를 가지는지 확인
2. **링크 검증**: Parent/Children/Siblings 링크가 실제 파일을 가리키는지 확인
3. **연결성 분석**: 고립된(orphaned) 문서 감지
4. **계층 구조 분석**: Fractal 차원, 평균 자식 수 등 구조적 메트릭 측정

### 검증 시점

- ✅ **문서 생성/수정 후**: 새 문서 추가 또는 기존 문서 변경 시
- ✅ **Phase 완료 시**: 대규모 구조 변경 작업 완료 후
- ✅ **PR 전**: Pull Request 생성 전 품질 확인
- ✅ **정기 검사**: 주기적인 문서 품질 유지

---

## 검증 도구

### 1. Python 검증기 (빠른 검증)

**위치**: `scripts/validate_fractal_docs.py`

**특징**:
- ⚡ 빠른 실행 속도 (~2-3초)
- ✅ YAML frontmatter 검증
- ✅ 링크 유효성 검사
- ✅ 깨진 링크 감지
- 📄 보고서 자동 생성

**사용법**:
```bash
# 기본 실행 (docs/fractal 디렉토리 검증)
python3 scripts/validate_fractal_docs.py

# 결과 확인
cat docs/fractal/reports/FRACTAL_VALIDATION_REPORT.md
```

**출력 예시**:
```
✅ Validation Complete
📊 Summary:
  - Files checked: 82
  - Errors: 0
  - Warnings: 13
  - Success rate: 100%

⚠️ Warnings:
  - docs/fractal/api/node-listing-api.md:450: External link not checked
```

### 2. TypeScript 구조 분석기 (상세 분석)

**위치**: `scripts/analyze-doc-fractal-structure.ts`

**특징**:
- 🔍 상세한 구조 분석
- 📊 Fractal 메트릭 계산
- 🔗 연결성 분석 (Root/Orphaned)
- 📈 문서 통계 (타입별, 상태별)

**사용법**:
```bash
# 전체 docs/ 디렉토리 분석 (기본값)
npx ts-node scripts/analyze-doc-fractal-structure.ts

# 특정 디렉토리만 분석
npx ts-node scripts/analyze-doc-fractal-structure.ts docs/fractal

# 특정 하위 디렉토리 분석
npx ts-node scripts/analyze-doc-fractal-structure.ts docs/fractal/guides
```

**출력 예시**:
```
🔍 Analyzing Fractal Documentation Structure...

📁 Target directory: docs/fractal

📂 Scanning for markdown files...
   Found 83 markdown files

📖 Analyzing documents...
   Completed with 0 errors, 10 warnings

📊 Document Statistics:
  Total Documents: 83
  By Type:
    - hub: 1
    - catalog: 12
    - reference: 24
    - guide: 40
  By Status:
    - active: 80
    - completed: 1

🔗 Connectivity:
  Root Documents: 1
  Orphaned Documents: 2
  ⚠️  Orphaned:
    - /path/to/orphaned-doc

📐 Fractal Metrics:
  Average Children: 0.86
  Fractal Dimension: -0.225
  ⚠️  Too linear (< 1.5)
```

---

## 기본 워크플로우

### Phase 1: 빠른 검증 (Python)

새 문서를 추가하거나 수정한 후 먼저 Python 검증기로 빠르게 확인합니다.

```bash
# Step 1: 문서 수정/추가
vim docs/fractal/guides/new-guide.md

# Step 2: Python 검증 실행
python3 scripts/validate_fractal_docs.py

# Step 3: 에러가 있다면 수정
# - YAML frontmatter 형식 확인
# - 링크 경로 확인
# - 섹션 태그 (#Parent, #Children) 확인

# Step 4: 검증 통과까지 반복
```

**검증 통과 조건**:
- ✅ `Errors: 0`
- ✅ 모든 링크가 유효
- ✅ YAML frontmatter 형식 정확

### Phase 2: 구조 분석 (TypeScript)

구조적 무결성과 연결성을 상세히 분석합니다.

```bash
# Step 1: 구조 분석 실행
npx ts-node scripts/analyze-doc-fractal-structure.ts docs/fractal

# Step 2: 결과 확인
# - Orphaned Documents: 0 또는 예상된 문서만
# - Root Documents: 1 (허브 문서)
# - Fractal Dimension: -0.3 ~ 2.0 사이가 이상적

# Step 3: 문제가 있다면 수정
# - Orphaned 문서에 Parent 섹션 추가
# - 링크 형식 확인 (bullet * 필수)
```

**구조 건강성 지표**:
- ✅ **Orphaned Documents**: 0-2개 (보고서 파일 제외)
- ✅ **Root Documents**: 1개 (허브 문서)
- ✅ **Average Children**: 0.5-2.0
- ⚠️ **Fractal Dimension**: < 1.5 (너무 선형), > 2.5 (너무 복잡)

### Phase 3: 수동 확인

자동 도구로 감지하기 어려운 품질 요소를 수동으로 확인합니다.

**확인 항목**:
1. **내용 일관성**: Parent/Children 설명이 실제 내용과 일치하는지
2. **링크 설명**: 링크 텍스트가 대상 문서를 정확히 설명하는지
3. **계층 논리**: 계층 구조가 논리적으로 타당한지
4. **중복 방지**: 같은 내용이 여러 문서에 중복되지 않는지

---

## 고급 분석

### 특정 디렉토리 분석

하위 카테고리만 집중 분석할 때:

```bash
# API 문서만 분석
npx ts-node scripts/analyze-doc-fractal-structure.ts docs/fractal/api

# 가이드 문서만 분석
npx ts-node scripts/analyze-doc-fractal-structure.ts docs/fractal/guides

# 시스템 문서만 분석
npx ts-node scripts/analyze-doc-fractal-structure.ts docs/fractal/systems
```

### 특정 문서 디버깅

개별 문서의 파싱 결과를 확인:

```bash
# 특정 파일의 섹션 추출 확인
grep -A 5 "# Parent #Parent" docs/fractal/api/node-listing-api.md

# 모든 섹션 태그 확인
grep -E "^# .* #[A-Z]" docs/fractal/guides/user-guide-complete.md

# 링크 형식 확인 (bullet * 있는지)
grep -A 1 "# Parent #Parent" docs/fractal/**/*.md | grep "^\*"
```

### 연결성 시각화

문서 간 연결 관계를 파악:

```bash
# Parent 링크 추적
for file in docs/fractal/**/*.md; do
  echo "=== $file ==="
  grep -A 2 "# Parent #Parent" "$file" | grep "^\*"
done

# Children 개수 카운트
for file in docs/fractal/**/*.md; do
  count=$(grep -A 10 "# Children #Children" "$file" | grep -c "^\*")
  echo "$file: $count children"
done
```

---

## 문제 해결

### 일반적인 에러 및 해결법

#### 1. `INVALID_ID_FORMAT`

**증상**:
```
❌ ERROR: docs/fractal/guides/my-guide.md
   Invalid ID format: 'guides/my-guide'
```

**원인**: ID가 `fractal/` prefix 없음

**해결**:
```markdown
---
id: "fractal/guides/my-guide"  # ✅ 올바름
id: "guides/my-guide"           # ❌ 잘못됨
---
```

#### 2. `BROKEN_LINK`

**증상**:
```
❌ ERROR: docs/fractal/api/README.md:23
   Broken link: ./missing-file.md
```

**원인**: 링크가 가리키는 파일이 존재하지 않음

**해결**:
```bash
# 파일 경로 확인
ls -la docs/fractal/api/missing-file.md

# 링크 수정 또는 파일 생성
```

#### 3. `ORPHANED_DOCUMENT`

**증상**:
```
⚠️ Orphaned Documents: 12
  - fractal/guides/isolated-guide
```

**원인**: Parent 섹션이 없거나 형식이 잘못됨

**해결**:
```markdown
# Parent #Parent

* [Parent Document](../README.md) - Parent description
```

**형식 주의사항**:
- ✅ `# Parent #Parent` (태그 필수)
- ✅ `* [Title](path)` (bullet `*` 필수)
- ❌ `# Parent` (태그 없음)
- ❌ `[Title](path)` (bullet 없음)

#### 4. `MISSING_FRONTMATTER`

**증상**:
```
❌ ERROR: docs/fractal/guides/new-guide.md
   Missing YAML frontmatter
```

**해결**:
```markdown
---
id: "fractal/guides/new-guide"
type: "guide"
status: "active"
---

# Guide Title

Content...
```

---

## 자동화

### NPM Scripts

`package.json`에 추가:

```json
{
  "scripts": {
    "validate:fractal": "python3 scripts/validate_fractal_docs.py",
    "analyze:fractal": "npx ts-node scripts/analyze-doc-fractal-structure.ts docs/fractal",
    "check:fractal": "npm run validate:fractal && npm run analyze:fractal"
  }
}
```

**사용**:
```bash
npm run validate:fractal  # 빠른 검증
npm run analyze:fractal   # 구조 분석
npm run check:fractal     # 전체 검사
```

---

## 체크리스트

### 새 문서 추가 시

- [ ] YAML frontmatter 작성 (id, type, status)
- [ ] Parent 섹션 추가 (`# Parent #Parent`)
- [ ] Parent 링크에 bullet (`*`) 추가
- [ ] Children 섹션 추가 (해당되는 경우)
- [ ] Python 검증 통과 (`python3 scripts/validate_fractal_docs.py`)
- [ ] 구조 분석 통과 (`npx ts-node scripts/analyze-doc-fractal-structure.ts`)
- [ ] 수동 품질 확인 (내용 일관성, 링크 설명)

### 대규모 변경 후 (Phase 완료)

- [ ] 전체 Python 검증 실행
- [ ] 전체 구조 분석 실행
- [ ] Orphaned 문서 0개 확인 (보고서 제외)
- [ ] Root 문서 1개 확인
- [ ] Fractal 메트릭 정상 범위 확인
- [ ] 수동 샘플링 확인 (10% 문서)
- [ ] 검증 보고서 커밋

---

## 검증 스크립트 구현

### 개요

Fractal 문서 검증 시스템은 3개의 상호 보완적인 스크립트로 구성됩니다:

1. **Python Validator**: 빠른 구조 검증 (2-3초)
2. **TypeScript Analyzer**: 상세 메트릭 분석 (5-10초)
3. **Quality Review Script**: 품질 리뷰 자동화 (샘플링 + 리포트)

### Python Validator 구조

**파일**: `scripts/validate_fractal_docs.py`

**핵심 기능**:
```python
def extract_yaml_frontmatter(content: str) -> Dict[str, str]:
    """YAML frontmatter 추출"""
    # ---로 감싸진 YAML 파싱
    # id, type, status 필드 추출

def extract_section(content: str, section_name: str) -> List[str]:
    """섹션 추출 (Parent, Children, Siblings)"""
    # 정규표현식으로 # Section #Section 패턴 매칭
    # 섹션 내 bullet list 추출

def validate_link(link_path: str, current_file: Path) -> bool:
    """링크 유효성 검증"""
    # 상대 경로 해석
    # 파일 존재 여부 확인
```

**검증 규칙**:
- ✅ YAML frontmatter 필수 (id, type, status)
- ✅ ID 형식: `fractal/category/document`
- ✅ Parent 섹션 필수 (보고서 제외)
- ✅ 모든 링크 유효성 (파일 존재)
- ✅ Bullet format: `* [Title](path) - description`

**출력**:
```
✅ Errors: 0
⚠️  Warnings: 14
📄 Report: docs/fractal/FRACTAL_VALIDATION_REPORT.md
```

**확장 방법**:
```python
# 새 검증 규칙 추가
def validate_custom_rule(doc: Dict) -> List[str]:
    errors = []
    # 커스텀 검증 로직
    if not meets_condition:
        errors.append(f"Custom rule violated: {reason}")
    return errors
```

### TypeScript Analyzer 구조

**파일**: `scripts/analyze-doc-fractal-structure.ts`

**핵심 기능**:
```typescript
interface DocumentNode {
  id: string;
  type: string;
  status: string;
  parent?: string;
  children: string[];
  siblings: string[];
}

function calculateFractalDimension(docs: DocumentNode[]): number {
  const avgChildren = calculateAverageChildren(docs);
  const scaleRatio = 2; // 기본 스케일
  return Math.log(avgChildren) / Math.log(scaleRatio);
}

function findOrphanedDocuments(docs: DocumentNode[]): DocumentNode[] {
  // Parent도 없고 Children도 없는 문서 찾기
  return docs.filter(doc => !doc.parent && doc.children.length === 0);
}
```

**메트릭 계산**:
```typescript
interface FractalMetrics {
  totalDocuments: number;        // 전체 문서 수
  rootDocuments: number;          // Parent 없는 문서
  orphanedDocuments: number;      // 완전 고립된 문서
  averageChildren: number;        // 평균 자식 수
  fractalDimension: number;       // 프랙탈 차원
  documentsByType: Record<string, number>;
  documentsByStatus: Record<string, number>;
}
```

**출력 형식**:
```
📊 Document Statistics:
  Total Documents: 91
  Root Documents: 1
  Orphaned Documents: 3

📐 Fractal Metrics:
  Average Children: 0.86
  Fractal Dimension: -0.222
  ⚠️  Too linear (< 1.5)
```

**커스터마이징**:
```typescript
// 새 메트릭 추가
function calculateCustomMetric(docs: DocumentNode[]): number {
  // 메트릭 계산 로직
  return customValue;
}

// 분석 결과에 추가
metrics.customMetric = calculateCustomMetric(documents);
```

### Quality Review Script 구조

**파일**: `scripts/quality-review.sh`

**3단계 자동화**:
```bash
# Phase 1: Python 검증
python3 scripts/validate_fractal_docs.py
# 실패 시 종료

# Phase 2: TypeScript 구조 분석
npx ts-node scripts/analyze-doc-fractal-structure.ts docs/fractal
# 메트릭 추출 (총 문서, Fractal Dimension 등)

# Phase 3: 10% 랜덤 샘플링
SAMPLE_SIZE=$(echo "scale=0; $TOTAL_DOCS * 0.1 / 1" | bc)
find docs/fractal -name "*.md" | shuf | head -$SAMPLE_SIZE
```

**크로스 플랫폼 호환성**:
```bash
# macOS 호환성 (shuf 명령어 없음)
if command -v shuf >/dev/null 2>&1; then
  shuf | head -"$SAMPLE_SIZE"
else
  # Perl 기반 폴백
  perl -MList::Util=shuffle -e 'print shuffle(<STDIN>)' | head -"$SAMPLE_SIZE"
fi
```

**메트릭 로깅**:
```bash
# CSV 형식으로 트렌드 추적
METRICS_FILE="docs/fractal/reports/quality-metrics.csv"
echo "$(date +%Y-%m-%d),$ERRORS,$ORPHANED,$FRACTAL_DIM" >> "$METRICS_FILE"
```

**리포트 템플릿 생성**:
```bash
cat > review-report-template.md << 'EOF'
# Fractal Quality Review - $(date +%Y-%m-%d)

## 📊 Metrics
- Total Documents: $TOTAL_DOCS
- Fractal Dimension: $FRACTAL_DIM

## 📝 Sample Review (10%)
[9 documents selected for review]

## 🔍 Findings
### ✅ Strengths
### ⚠️  Issues Found
### 💡 Improvement Suggestions
EOF
```

### 통합 워크플로우

**NPM Scripts로 실행**:
```bash
# 개별 실행
npm run validate:fractal   # Python validator
npm run analyze:fractal    # TypeScript analyzer
npm run quality:fractal    # Full quality review

# 전체 검사
npm run check:fractal      # validate + analyze
```

**스크립트 간 관계**:
```
validate:fractal (빠른 검증)
    ↓ 통과 시
analyze:fractal (상세 분석)
    ↓ 주기적으로
quality:fractal (품질 리뷰)
    ↓ 샘플링 기반
manual review (수동 검토)
```

### 확장 가능성

#### 새 검증 규칙 추가
```python
# validate_fractal_docs.py에 추가
def validate_description_length(doc):
    """링크 설명이 충분히 길어야 함"""
    for link in doc['children']:
        desc = extract_description(link)
        if len(desc) < 10:
            warnings.append(f"Description too short: {link}")
```

#### 새 메트릭 추가
```typescript
// analyze-doc-fractal-structure.ts에 추가
function calculateLinkDensity(docs: DocumentNode[]): number {
  const totalLinks = docs.reduce((sum, doc) =>
    sum + doc.children.length + doc.siblings.length, 0
  );
  const maxPossibleLinks = docs.length * (docs.length - 1);
  return totalLinks / maxPossibleLinks;
}
```

#### 커스텀 샘플링 전략
```bash
# quality-review.sh에 추가
# 최근 수정된 문서 우선 샘플링
find docs/fractal -name "*.md" -type f -mtime -30 | \
  shuf | head -"$SAMPLE_SIZE"
```

---

## 문서 탐색 도구

### 개요

효율적인 Fractal 문서 탐색을 위한 선택적 섹션 조회 도구입니다. 전체 문서를 읽지 않고 핵심 정보만 추출합니다.

### 도구 구조

**파일**: `scripts/explore-fractal-docs.sh`

**핵심 기능**:
- **Quick Mode**: YAML frontmatter + 첫 문단만 조회 (가장 빠름)
- **Structure Mode**: 디렉토리 구조 + README 분석
- **Full Mode**: 전체 구조 + Children 섹션 포함

**설계 원칙**:
```
탐색 패턴 분석 결과:
✅ 유용한 섹션: YAML frontmatter, 첫 문단, Children, 디렉토리 구조
❌ 불필요한 섹션: 전체 내용, 깊은 중첩 섹션, 예제 섹션
```

### 사용법

```bash
# NPM 스크립트로 실행
npm run explore:fractal -- [OPTIONS] [PATH]

# 직접 실행
bash scripts/explore-fractal-docs.sh [OPTIONS] [PATH]
```

**옵션**:
- `-m, --mode MODE`: 조회 모드 (quick, structure, full)
- `-h, --help`: 도움말 표시

**사용 예제**:

```bash
# Quick 모드: meta 디렉토리의 문서 개요 (가장 빠름)
npm run explore:fractal -- -m quick docs/fractal/meta

# Structure 모드: guides 디렉토리의 전체 구조
npm run explore:fractal -- -m structure docs/fractal/guides

# Full 모드: 모든 정보 포함 (Children 섹션까지)
npm run explore:fractal -- -m full docs/fractal
```

**출력 예시**:

```
🔍 Exploring: docs/fractal/meta
Mode: quick

📋 Frontmatter: validation-workflow.md
id: "fractal/meta/validation-workflow"
type: "guide"
status: "active"

📄 First Paragraph: validation-workflow.md
**목적**: Fractal 문서 구조 분석 및 검증 플로우 가이드

💡 Tip: Use '-m structure' for directory overview
```

### 적용 시나리오

1. **위치 탐색**: 새 문서 추가 위치 결정
   ```bash
   npm run explore:fractal -- -m structure docs/fractal
   ```

2. **빠른 개요**: 특정 디렉토리 내용 파악
   ```bash
   npm run explore:fractal -- -m quick docs/fractal/guides
   ```

3. **구조 분석**: 전체 계층 구조 이해
   ```bash
   npm run explore:fractal -- -m full docs/fractal/meta
   ```

### 기술 구현

**섹션 추출 함수**:
```bash
# YAML Frontmatter 추출
extract_frontmatter() {
  awk '/^---$/{flag=!flag; if(flag) next; else exit} flag' "$file"
}

# 첫 문단 추출 (YAML 제외)
extract_first_paragraph() {
  awk '
    /^---$/ { in_yaml = !in_yaml; next }
    !in_yaml && /^#/ { next }
    !in_yaml && NF > 0 && !found { print; found = 1 }
  ' "$file"
}

# Children 섹션 추출
extract_children() {
  awk '
    /^## Children$/ { in_children = 1; next }
    in_children && /^## / { exit }
    in_children && NF > 0 { print }
  ' "$file"
}
```

**성능 최적화**:
- 불필요한 섹션 스킵으로 90% 이상 속도 향상
- AWK 기반 패턴 매칭으로 메모리 효율성 확보
- 모드별 차등 조회로 유연한 성능 조절

---

## 참고 자료

### 도구 소스 코드

- Python 검증기: `scripts/validate_fractal_docs.py`
- TypeScript 분석기: `scripts/analyze-doc-fractal-structure.ts`
- Quality Review Script: `scripts/quality-review.sh`
- **문서 탐색 도구**: `scripts/explore-fractal-docs.sh` (신규)
- 파서 라이브러리: `src/parsers/markdown/FractalDocumentAnalyzer.ts`

### 관련 문서

- [Core Concepts](./core-concepts.md) - Fractal 핵심 개념
- [Phase 2 Results](./phase2-results.md) - Phase 2 작업 결과 및 개선 사항
- [Fractal Documentation System](./README.md) - Fractal 시스템 개요

---

**Last Updated**: 2025-10-13
**Version**: 1.0.0
**Author**: Fractal Documentation Team
