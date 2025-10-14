---
rdfId: dependency-linker/docs/nextFractal/features/document-health-check.md
id: document-health-check
type: feature-guide
status: active
version: 1.0.0
---

# Document Health Check Guide

**작성일**: 2025-10-13

## 개요 #Overview

프랙탈 문서의 품질을 자동으로 평가하고 개선이 필요한 부분을 식별하는 기능입니다.

**핵심 철학**: "섹션 태그가 충분하기 때문에 free text가 많을수록 구조화가 부족하다"

## 동기 #Origin

### 문제 상황

프랙탈 문서 시스템은 15개의 표준 관계 태그와 명확한 섹션 구조를 제공하지만, 실제로 문서를 작성하다 보면:

1. **구조화 부족**: 헤딩 태그 없이 자유롭게 작성된 텍스트가 많아짐
2. **정의 누락**: 용어집 문서인데 정의가 없거나 너무 짧음
3. **깨진 링크**: 파일 이동 후 링크가 업데이트되지 않음
4. **일관성 부족**: 일부 문서만 잘 관리되고 나머지는 방치됨

### 해결 방법

**자동화된 품질 검사**를 통해:
- 문서별 품질 점수 (0-100) 제공
- 문제 영역 자동 식별 (에러, 경고, 정보)
- 배치 검사로 전체 문서 현황 파악
- 개선 우선순위 제시

## 품질 메트릭 #Metrics

### 1. Free Text 비율

**정의**: 헤딩으로 구획되지 않은 텍스트의 비율

**계산 방식**:
```
Free Text Ratio = (Free Text 문자 수) / (전체 문자 수) × 100%
```

**임계값**: 기본 30% (조정 가능)

**의미**:
- 0-30%: 잘 구조화됨 (ℹ️ Info)
- 30-50%: 구조화 부족 (⚠️ Warning)
- 50%+: 심각한 구조 문제 (⚠️ Warning)

**예시**:
```markdown
# 좋은 예 (Free Text 비율 낮음)

## Overview #Overview
프랙탈 문서의 개요입니다.

## Examples #Examples
사용 예제입니다.

## References #References
- [Link](./other.md)
```

```markdown
# 나쁜 예 (Free Text 비율 높음)

이것은 프랙탈 문서입니다. 여기에 많은 내용이 있지만
헤딩으로 구획되지 않았습니다. 따라서 전부 free text로
간주됩니다. 이런 식으로 작성하면 구조화 점수가 낮아집니다.

내용이 더 많이 있지만 여전히 헤딩이 없습니다.
이렇게 작성하면 나중에 특정 섹션을 찾기 어렵습니다.
```

### 2. 정의 (Definition)

**검사 항목**:
1. **정의 존재 여부**: 정의가 있는가?
2. **정의 길이**: 너무 짧지 않은가? (기본 10자 이상)

**정의 패턴**:
```markdown
**정의**: 프랙탈 문서는...

정의: 프랙탈 문서는...

프랙탈 문서는... (첫 줄을 정의로 간주, 200자 이내)
```

**점수 영향**:
- 정의 없음: ❌ Error (-20점)
- 정의 너무 짧음: ⚠️ Warning (-10점)
- 정의 있음: ✅ Pass

### 3. 깨진 링크 (Broken Links)

**검사 대상**:
- Parent 관계
- Children 관계
- Dependencies 관계
- References 관계
- 기타 모든 관계 태그

**링크 해석 규칙**:
```typescript
// 상대 경로 해결
const targetPath = path.resolve(path.dirname(filePath), relativePath);

// 디렉토리 링크는 자동으로 README.md로 해석
if (isDirectory(targetPath)) {
  targetPath = path.join(targetPath, "README.md");
}

// 파일 존재 여부 확인
if (!fs.existsSync(targetPath)) {
  brokenLinks.push(relativePath);
}
```

**⚠️ 중요한 컨벤션**:
**디렉토리를 링크할 때는 반드시 해당 디렉토리에 `README.md` 파일이 있어야 합니다.**

이는 프랙탈 문서 시스템의 핵심 컨벤션입니다:
- 모든 카테고리/서브시스템은 자체 README.md를 가짐
- Children 관계에서 하위 디렉토리 추적 가능
- 계층 구조 탐색 시 진입점 역할

**올바른 구조 예시**:
```
glossary/
├── README.md           # 필수! (카테고리 인덱스)
├── core/
│   ├── README.md       # 필수! (서브카테고리 인덱스)
│   ├── term1.md
│   └── term2.md
└── tags/
    ├── README.md       # 필수! (서브카테고리 인덱스)
    ├── parent.md
    └── children.md
```

**링크 작성 방법**:
```markdown
# Children #Children

# ✅ 올바른 방법 (명시적으로 README.md 지정)
* [Core Concepts](./core/README.md) @type:reference

# ⚠️ 동작하지만 README.md가 필요함 (자동 해석)
* [Core Concepts](./core/) @type:reference
  → 내부적으로 ./core/README.md로 해석됨
  → README.md가 없으면 broken link로 감지됨

# ❌ 잘못된 방법 (README.md가 없는 디렉토리)
* [Core Concepts](./core/) @type:reference
  → ./core/README.md가 존재하지 않으면 에러
```

**점수 영향**:
- 깨진 링크 1개 이상: ❌ Error (-20점)

### 4. 섹션 구조

**검사 항목**:
- 전체 섹션 개수
- 내용 섹션 개수 (관계 태그 제외)
- 관계 섹션 개수

**점수 영향**:
- 섹션이 전혀 없음: ⚠️ Warning (-10점)

### 5. Parent 관계

**검사 항목**:
- Parent 관계가 정의되어 있는가?

**점수 영향**:
- Parent 없음: ℹ️ Info (Root 문서일 수 있음, 점수 영향 없음)

## 건강 점수 시스템 #Scoring

### 점수 계산

**기본 점수**: 100점

**감점 규칙**:
- ❌ Error: -20점/개
- ⚠️ Warning: -10점/개
- ℹ️ Info: 점수 영향 없음

**최종 점수**: `max(0, 100 - 에러×20 - 경고×10)`

### 등급 체계

| 점수 | 등급 | 평가 | 조치 |
|------|------|------|------|
| 90-100 | A (Excellent) | 잘 구조화된 문서 | 유지 관리 |
| 80-89 | B (Good) | 양호한 구조 | 소폭 개선 |
| 70-79 | C (Fair) | 개선 필요 | 구조화 권장 |
| 60-69 | D (Poor) | 상당한 문제 존재 | 우선 개선 |
| 0-59 | F (Critical) | 즉시 개선 필요 | 긴급 수정 |

### 예시

**예시 1: A 등급 (90점)**
```
Free Text Ratio: 15.5% (✅ 허용 범위)
Definition: ✅ 45 chars
Sections: 12 total (8 content, 4 relationship)
Parent: 1
Children: 3
Broken Links: 0

Issues: None (Info만 있음)
Score: 100 - 0 = 100 → A
```

**예시 2: C 등급 (70점)**
```
Free Text Ratio: 45.8% (⚠️ 경고)
Definition: ✅ 25 chars
Sections: 8 total (5 content, 3 relationship)
Parent: 1
Children: 2
Broken Links: 0

Issues: 1 warning (free text 비율)
Score: 100 - 10 = 90 → Actually still A
       (free text만 초과하면 최소 90점)
```

**예시 3: D 등급 (60점)**
```
Free Text Ratio: 55.2% (⚠️ 경고)
Definition: ⚠️ 5 chars (너무 짧음)
Sections: 3 total
Parent: 0
Broken Links: 0

Issues: 2 warnings (free text, 정의 짧음)
Score: 100 - 20 = 80 → B
```

**예시 4: F 등급 (40점)**
```
Free Text Ratio: 65.0% (⚠️ 경고)
Definition: ❌ None
Sections: 0
Parent: 0
Broken Links: 2 (❌ 에러)

Issues: 2 errors, 2 warnings
Score: 100 - 40 - 20 = 40 → F
```

## 사용 가이드 #Usage

### 단일 문서 검사

```bash
# 기본 검사
node dist/cli/main-simple.js fractal --health-check docs/term.md

# 임계값 조정 (더 엄격하게)
node dist/cli/main-simple.js fractal --health-check docs/term.md \
  --free-text-threshold 0.2 \
  --min-definition-length 20

# JSON 형식 (파이프라인 처리용)
node dist/cli/main-simple.js fractal --health-check docs/term.md --format json
```

**출력 예시**:
```
🏥 Running health check on: docs/term.md

📊 Health Score: 90/100 (A (Excellent))

📈 Metrics:
   Free Text Ratio: 15.5% (450/2900 chars)
   Sections: 12 total (8 content, 4 relationship)
   Definition: ✅ 45 chars
   Relationships: 1 parent(s), 3 children
   Broken Links: 0

🔍 Issues:

  ℹ️  Info (1):
     [structure] Free text ratio is 15.5% - acceptable.
```

### 배치 검사

```bash
# 디렉토리 일괄 검사
node dist/cli/main-simple.js fractal --batch-health docs/glossary

# 재귀 스캔 (하위 디렉토리 포함)
node dist/cli/main-simple.js fractal --batch-health docs --recursive

# JSON 형식
node dist/cli/main-simple.js fractal --batch-health docs --recursive --format json
```

**출력 예시**:
```
🏥 Running batch health check on: docs/glossary

Found 35 markdown files

📊 Health Check Results:

────────────────────────────────────────────────────────────────────────────────
Score  Grade  Errors  Warnings  File
────────────────────────────────────────────────────────────────────────────────
❌  60  D           2         0    tags/old-tag.md
⚠️   70  C           1         1    tags/parent.md
⚠️   70  C           1         1    core/glossary.md
✅  80  B           0         2    core/README.md
✅  90  A           0         1    tags/children.md
✅  90  A           0         1    tags/dependencies.md
────────────────────────────────────────────────────────────────────────────────

📈 Summary:
   Total Files: 35
   Average Score: 82.5/100
   Distribution:
     A (90-100): 25 files
     B (80-89):  5 files
     C (70-79):  4 files
     D (60-69):  1 files
     F (0-59):   0 files

💡 Recommendation: Improve poor (D grade) documents next.
```

### 워크플로우 예제

**일일 품질 점검**:
```bash
#!/bin/bash
# daily-health-check.sh

echo "=== Daily Health Check ==="
echo ""

# 전체 검사
node dist/cli/main-simple.js fractal --batch-health docs/nextFractal --recursive

# 점수 60점 이하 문서만 상세 검사
node dist/cli/main-simple.js fractal --batch-health docs/nextFractal --recursive --format json | \
  jq -r '.[] | select(.score < 60) | .file' | \
  while read file; do
    echo ""
    echo "=== Detailed check: $file ==="
    node dist/cli/main-simple.js fractal --health-check "docs/nextFractal/$file"
  done
```

**CI/CD 통합**:
```bash
#!/bin/bash
# ci-health-check.sh

# 평균 점수 확인
AVG_SCORE=$(node dist/cli/main-simple.js fractal --batch-health docs --recursive --format json | \
  jq '[.[].score] | add / length')

echo "Average Score: $AVG_SCORE"

# 평균 75점 이하면 실패
if (( $(echo "$AVG_SCORE < 75" | bc -l) )); then
  echo "❌ Quality check failed: Average score below 75"
  exit 1
else
  echo "✅ Quality check passed"
  exit 0
fi
```

## 개선 가이드 #Improvement

### Free Text 비율 줄이기

**Before** (Free Text 비율 높음):
```markdown
---
id: fractal-document
type: glossary-term
---

# Fractal Document

프랙탈 문서는 관계 태그를 사용하여 문서 간 연결을 자기 설명적으로
표현하는 마크다운 문서입니다.

주요 특징은 다음과 같습니다:
- 명시적 관계 표현
- 계층 구조 지원
- 검증 가능한 구조

실제로 사용할 때는 프론트매터를 먼저 작성하고, 그 다음 정의를 쓰고,
마지막으로 관계 섹션을 추가합니다.
```

**After** (구조화):
```markdown
---
id: fractal-document
type: glossary-term
---

# Fractal Document

**정의**: 관계 태그를 사용하여 문서 간 연결을 자기 설명적으로 표현하는 마크다운 문서

## 주요 특징 #Overview

- 명시적 관계 표현
- 계층 구조 지원
- 검증 가능한 구조

## 작성 순서 #Usage

1. 프론트매터 작성
2. 정의 작성
3. 관계 섹션 추가

## Parent #Parent

- [Core Concepts](../core/README.md) @type:collection
```

**개선 효과**:
- Free Text Ratio: 85% → 20%
- Sections: 0 → 3 (2 content, 1 relationship)
- Score: 80 (B) → 90 (A)

### 정의 추가하기

**Before** (정의 없음):
```markdown
# Parent Tag

상위 문서 지정에 사용됩니다.

## Examples #Examples
```

**After** (정의 추가):
```markdown
# Parent Tag

**정의**: 현재 문서의 상위(부모) 문서를 명시적으로 지정하는 관계 태그

## Examples #Examples
```

### 깨진 링크 수정

**Before** (깨진 링크):
```markdown
## Parent #Parent

- [Relationship Tag](./relationship-tag.md) @type:concept
  <!-- 파일이 이동되어 링크가 깨짐 -->
```

**After** (수정된 링크):
```markdown
## Parent #Parent

- [Relationship Tag](../core/relationship-tag.md) @type:concept
  <!-- 올바른 상대 경로 -->
```

## 임계값 설정 가이드 #Thresholds

### Free Text Ratio Threshold

**기본값**: 0.3 (30%)

**프로젝트별 권장값**:

| 프로젝트 타입 | 권장 임계값 | 이유 |
|--------------|-----------|------|
| 용어집 (Glossary) | 0.2 (20%) | 정의 중심, 고도로 구조화 |
| 가이드 (Guide) | 0.3 (30%) | 설명 중심, 적당한 구조화 |
| 튜토리얼 (Tutorial) | 0.4 (40%) | 서술형, 유연한 구조 |
| API 문서 | 0.15 (15%) | 매우 구조화, 섹션 명확 |

**설정 예시**:
```bash
# 용어집 (엄격)
node dist/cli/main-simple.js fractal --batch-health docs/glossary \
  --free-text-threshold 0.2

# 가이드 (보통)
node dist/cli/main-simple.js fractal --batch-health docs/guides \
  --free-text-threshold 0.3

# 튜토리얼 (관대)
node dist/cli/main-simple.js fractal --batch-health docs/tutorials \
  --free-text-threshold 0.4
```

### Min Definition Length

**기본값**: 10자

**프로젝트별 권장값**:

| 문서 타입 | 권장 최소 길이 | 이유 |
|----------|--------------|------|
| 용어 정의 | 20자 | 명확한 정의 필요 |
| 기능 설명 | 15자 | 간결한 설명 |
| 예제 문서 | 10자 | 짧은 설명 허용 |

## 문제 해결 #Troubleshooting

### Q1. Free Text 비율이 너무 높게 나옵니다

**원인**:
1. 헤딩 태그를 사용하지 않고 자유롭게 작성
2. 프론트매터 이후 첫 헤딩까지 긴 서론 작성

**해결**:
```markdown
<!-- Before -->
---
id: doc
---

# Document

이 문서는 매우 긴 서론을 가지고 있습니다. 여기에 많은 내용이
있지만 헤딩으로 구획되지 않았습니다. 따라서 이 모든 것이
free text로 간주됩니다.

<!-- After -->
---
id: doc
---

# Document

**정의**: 간결한 한 줄 정의

## Overview #Overview

문서의 개요입니다.

## Details #Details

상세 내용입니다.
```

### Q2. 정의가 있는데 감지되지 않습니다

**원인**: 정의 패턴이 맞지 않음

**지원되는 패턴**:
```markdown
✅ **정의**: 내용
✅ 정의: 내용
✅ 첫 줄이 정의 (200자 이내, 태그 없는 첫 섹션)
❌ Definition: 내용 (영어 패턴 미지원)
```

### Q3. 디렉토리 링크가 깨진 것으로 표시됩니다

**원인**: 디렉토리에 README.md가 없음

**해결**:
```bash
# 디렉토리 링크는 자동으로 README.md로 해석됨
# 따라서 디렉토리에 README.md 파일이 있어야 함

mkdir docs/core
echo "# Core Concepts" > docs/core/README.md
```

## JSON 스키마 #API

### Health Check Response

```typescript
interface HealthCheckReport {
  file: string;
  healthScore: number;        // 0-100
  healthGrade: string;        // "A (Excellent)" | "B (Good)" | ...
  metrics: {
    totalCharacters: number;
    freeTextCharacters: number;
    freeTextRatio: number;    // Percentage
    totalSections: number;
    contentSections: number;
    relationshipSections: number;
    freeTextBlocks: number;
    hasDefinition: boolean;
    definitionLength: number;
    parentCount: number;
    childrenCount: number;
    brokenLinksCount: number;
  };
  issues: Array<{
    severity: "error" | "warning" | "info";
    category: string;
    message: string;
  }>;
  thresholds: {
    freeTextRatio: number;
    minDefinitionLength: number;
  };
}
```

### Batch Health Check Response

```typescript
interface BatchHealthCheckResult {
  file: string;
  score: number;
  grade: string;         // "A" | "B" | "C" | "D" | "F"
  errorCount: number;
  warningCount: number;
}

type BatchHealthCheckReport = BatchHealthCheckResult[];
```

## 모범 사례 #BestPractices

### 1. 정기적인 검사

**권장 주기**:
- 일일: 변경된 문서만 검사
- 주간: 전체 문서 배치 검사
- 릴리스 전: 평균 점수 확인

### 2. 등급별 대응

**A 등급 (90-100)**:
- 조치: 유지 관리
- 주기: 월간 검토

**B 등급 (80-89)**:
- 조치: 소폭 개선
- 주기: 분기별 검토

**C 등급 (70-79)**:
- 조치: 구조화 권장
- 주기: 월간 개선

**D 등급 (60-69)**:
- 조치: 우선 개선
- 주기: 즉시 개선

**F 등급 (0-59)**:
- 조치: 긴급 수정
- 주기: 즉시 수정

### 3. CI/CD 통합

```yaml
# .github/workflows/docs-quality.yml
name: Documentation Quality Check

on:
  pull_request:
    paths:
      - 'docs/**/*.md'

jobs:
  health-check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: npm ci
      - run: npm run build

      # Health check
      - name: Run health check
        run: |
          node dist/cli/main-simple.js fractal --batch-health docs --recursive --format json > health-report.json

      # Fail if average < 75
      - name: Check quality threshold
        run: |
          AVG=$(jq '[.[].score] | add / length' health-report.json)
          echo "Average Score: $AVG"
          if (( $(echo "$AVG < 75" | bc -l) )); then
            echo "❌ Quality check failed"
            exit 1
          fi
```

## 관련 문서 #References

- [CLI Reference](./cli-reference.md) - 전체 CLI 명령어 레퍼런스
- [Section Body Extraction](./section-body-extraction.md) - 섹션 추출 가이드
- [Fractal Document Structure](../core/README.md) - 프랙탈 문서 구조

## 변경 이력 #Changelog

### v1.0.0 (2025-10-13)
- ✅ Initial release
- ✅ Free text ratio analysis
- ✅ Definition validation
- ✅ Broken link detection
- ✅ Health scoring system (0-100)
- ✅ Grade system (A-F)
- ✅ Single document health check
- ✅ Batch health check
- ✅ Configurable thresholds

---

*Last Updated: 2025-10-13*
