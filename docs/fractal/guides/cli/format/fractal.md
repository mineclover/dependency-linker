---
id: "fractal/guides/cli-fractal"
type: "reference"
status: "active"
---

# fractal - Fractal 문서 검증

**명령어**: Fractal 문서 구조 검증 및 관계 그래프 시각화

## 개요

`fractal` 명령어는 프랙탈 문서 구조를 분석하고 검증합니다. FractalDocumentAnalyzer를 기반으로 정규식 파싱을 사용하여 YAML frontmatter, 관계 태그, 링크 형식을 검증합니다.

# Parent #Parent

* [Format Commands](./README.md) - 포맷 명령어 그룹

# Siblings.Related #Siblings.Related

* [markdown](./markdown.md) - Markdown 파일 분석
* [Namespace Commands](../namespace/README.md) - 계층 구조 관리

# Dependencies #Dependencies

* [Parser Implementation](../../../../meta/parser-implementation.md) @type:implementation !required - FractalDocumentAnalyzer 사용

---

## 기본 사용법

```bash
dependency-linker fractal [options]
```

## 옵션 (현재 구현)

| 옵션 | 설명 | 타입 |
|------|------|------|
| `--validate <file>` | 단일 문서 검증 | string |
| `--graph <file>` | 관계 그래프 출력 | string |
| `--batch <directory>` | 배치 검증 | string |
| `--format <format>` | 출력 형식 (text\|json) | text\|json |
| `--local` | 3-hop 로컬 관계만 표시 | boolean |
| `--recursive` | 디렉토리 재귀 스캔 | boolean |
| `-v, --verbose` | 상세 출력 | boolean |

## Fractal 문서 구조

### 필수 요소

```markdown
---
id: "fractal/category/document"
type: "guide"
status: "active"
---

# Document Title

**Short Description**

## 개요

Main content...

# Parent #Parent

* [Parent Document](../parent.md) - Parent description

# Children #Children

## Category

* [Child Document 1](./child1.md) - Child description
* [Child Document 2](./child2.md) - Child description

# Siblings.Related #Siblings.Related

* [Related Document](../related.md) - Related description

---

**Last Updated**: YYYY-MM-DD
```

### 문서 타입

- `catalog`: Hub 문서 (여러 하위 문서 포함)
- `guide`: 절차형 가이드 문서
- `reference`: 참조 문서 (API, 명령어 등)

### 문서 상태

- `active`: 현재 사용 중인 문서
- `draft`: 작성 중인 문서
- `deprecated`: 더 이상 사용하지 않는 문서

## 기능 1: 단일 문서 검증 (--validate)

### 목적

프랙탈 문서 구조 및 관계 검증

### 검증 항목

- ✅ YAML frontmatter (id, type, status 필수)
- ✅ Parent 관계 (정확히 1개, Root 제외)
- ✅ Children 관계
- ✅ Dependencies 관계
- ✅ 링크 형식 (`* [Title](path) - description`)
- ✅ 순환 참조 감지

### 예시: 정상 문서

```bash
dependency-linker fractal --validate docs/fractal/systems/README.md
```

**출력**:
```
🔍 Validating fractal document: docs/fractal/systems/README.md

📄 Document: fractal/systems/README
   Type: category
   Status: active

✅ Validation: PASSED

📊 Relationships:
   Parent: 1
   Dependencies: 0
   Children: 3
   Siblings: 0

💡 Document Structure:
   ↑ Parent
     [Root Documentation](../README.md) @category

   ↓ Children
     [Core Systems](./core/README.md) @category
     [Parsers](./parsers/README.md) @category
     [Types](./types/README.md) @category
```

### 예시: 오류 있는 문서

```bash
dependency-linker fractal --validate docs/example-broken.md -v
```

**출력**:
```
🔍 Validating fractal document: docs/example-broken.md

📄 Document: fractal/example
   Type: guide
   Status: draft

❌ Validation: FAILED

🚨 Errors:
   [1] Missing required frontmatter field: id
   [2] Parent section must have exactly 1 item (found: 0)
   [3] Invalid link format: "See also: guide.md"

⚠️  Warnings:
   [1] Missing description in parent link
   [2] Children section is empty

📋 Detailed Information:
   Sections: 8
   Parent links: 0
   Dependencies: 2
   Children: 0
```

### Verbose 모드 (-v)

상세 정보 출력:
- 섹션 수
- 각 관계 타입별 링크 수
- 메타데이터 상세 정보

### 2. 배치 검증

```bash
# 디렉토리 전체 검증
npm run cli -- fractal --validate-batch "docs/fractal/"

# 실패한 문서만 표시
npm run cli -- fractal --validate-batch "docs/fractal/" --only-failures

# 리포트 생성
npm run cli -- fractal --validate-batch "docs/fractal/" --output validation-report.json
```

**출력 예시**:
```
📋 Fractal Batch Validation: docs/fractal/

Total Documents: 87

Validation Summary:
  ✅ Passed: 82 (94%)
  ⚠️  Warnings: 3 (3%)
  ❌ Failed: 2 (2%)

Issues by Type:
  Missing Parent: 1
  Invalid Children: 1
  Broken Links: 3
  Format Issues: 2

Failed Documents:

1. docs/fractal/guides/advanced/custom.md ❌
   Issues:
     - Missing Parent section
     - Children link broken: ./missing-child.md
   Suggested Fix:
     - Add Parent section with link to ../README.md
     - Remove or fix broken child link

2. docs/fractal/systems/legacy.md ❌
   Issues:
     - Invalid frontmatter: missing 'type' field
     - Non-bullet Parent format
   Suggested Fix:
     - Add type: "guide" to frontmatter
     - Change Parent format to bullet list

Documents with Warnings:

1. docs/fractal/api/README.md ⚠️
   Warnings:
     - Last Updated date is 30 days old
   Suggestion:
     - Consider updating document

2. docs/fractal/guides/core/basics.md ⚠️
   Warnings:
     - No Siblings.Related section
   Suggestion:
     - Add related documents if applicable

3. docs/fractal/reference/glossary.md ⚠️
   Warnings:
     - status: "draft" (consider promoting to "active")

Overall Health: Good ✅
Fix Rate: 97% issues can be auto-fixed
```

### 3. 순환 참조 검출

```bash
# 순환 참조 검출
npm run cli -- fractal --check-cycles --directory "docs/fractal/"

# 상세 경로 표시
npm run cli -- fractal --check-cycles --directory "docs/fractal/" --show-paths

# 그래프로 시각화
npm run cli -- fractal --check-cycles --directory "docs/fractal/" --format svg --output cycles.svg
```

**출력 예시**:
```
🔄 Circular Reference Detection: docs/fractal/

Scanning 87 documents...

Circular References Found: 2

1. Parent-Child Cycle (Length: 3)
   Path:
     guides/cli/README.md
       → (child) guides/cli/analysis/README.md
       → (child) guides/cli/analysis/analyze.md
       → (parent) guides/cli/README.md

   Severity: High ⚠️
   Impact: Breaks hierarchical structure

   Recommended Fix:
     Remove parent link from guides/cli/analysis/analyze.md
     or restructure document hierarchy

2. Sibling Cycle (Length: 2)
   Path:
     guides/core/README.md
       → (sibling) guides/features/README.md
       → (sibling) guides/core/README.md

   Severity: Low
   Impact: Bidirectional sibling reference (acceptable)

   Note:
     Sibling cycles are normal for related documents

Critical Cycles: 1
Acceptable Cycles: 1

Action Required:
  ⚠️  Fix critical Parent-Child cycle in guides/cli/
```

### 4. 고아 문서 검출

```bash
# 고아 문서 찾기 (Parent 없는 문서)
npm run cli -- fractal --check-orphans --directory "docs/fractal/"

# 미참조 문서 찾기 (Children에 없는 문서)
npm run cli -- fractal --check-orphans --directory "docs/fractal/" --unreferenced

# 자동 연결 제안
npm run cli -- fractal --check-orphans --directory "docs/fractal/" --suggest-parents
```

**출력 예시**:
```
🔍 Orphan Document Detection: docs/fractal/

Total Documents: 87
Orphans Found: 5

True Orphans (No Parent):
  1. docs/fractal/temp/scratch.md
     Missing: Parent section
     Suggested Parent: docs/fractal/README.md
     Reason: Root-level document

  2. docs/fractal/guides/experimental/new-feature.md
     Missing: Parent section
     Suggested Parent: docs/fractal/guides/experimental/README.md
     Reason: Directory structure match

Unreferenced Documents (Not in any Children list):
  3. docs/fractal/guides/advanced/tips.md
     Has Parent: docs/fractal/guides/advanced/README.md
     Issue: Parent doesn't list this as child
     Fix: Add to Children section of parent

  4. docs/fractal/api/deprecated-api.md
     Has Parent: docs/fractal/api/README.md
     Status: deprecated
     Reason: Intentionally not listed (deprecated)

  5. docs/fractal/archive/old-guide.md
     Has Parent: docs/fractal/archive/README.md
     Issue: Parent file doesn't exist
     Fix: Create parent or update parent link

Action Items:
  🔧 Auto-fix available: 3 documents
  ⚠️  Manual review needed: 2 documents
```

### 5. 문서 그래프 생성

```bash
# JSON 그래프
npm run cli -- fractal --graph --directory "docs/fractal/" --output graph.json

# SVG 시각화
npm run cli -- fractal --graph --directory "docs/fractal/" --format svg --output graph.svg

# HTML 인터랙티브 그래프
npm run cli -- fractal --graph --directory "docs/fractal/" --format html --output graph.html

# Graphviz DOT
npm run cli -- fractal --graph --directory "docs/fractal/" --format dot --output graph.dot
```

**HTML 그래프 예시**:
```html
<!DOCTYPE html>
<html>
<head>
  <title>Fractal Document Graph</title>
  <script src="https://d3js.org/d3.v7.min.js"></script>
</head>
<body>
  <div id="graph"></div>
  <script>
    // Force-directed graph with:
    // - Nodes: Documents (colored by type)
    // - Edges: Parent-Child relationships
    // - Interactive: Click to navigate, hover for info
  </script>
</body>
</html>
```

### 6. 구조 통계

```bash
# 전체 통계
npm run cli -- fractal --stats --directory "docs/fractal/"

# 타입별 통계
npm run cli -- fractal --stats --directory "docs/fractal/" --by-type

# 깊이 통계
npm run cli -- fractal --stats --directory "docs/fractal/" --by-depth
```

**출력 예시**:
```
📊 Fractal Structure Statistics: docs/fractal/

Total Documents: 87

By Type:
  catalog: 15 (17%)
  guide: 52 (60%)
  reference: 20 (23%)

By Status:
  active: 82 (94%)
  draft: 3 (3%)
  deprecated: 2 (2%)

Hierarchy:
  Max Depth: 5 levels
  Average Depth: 3.2 levels
  Root Documents: 1 (docs/fractal/README.md)

Links:
  Total Parent Links: 86
  Total Children Links: 234
  Total Sibling Links: 156
  Average Children per Parent: 2.7

Document Health:
  Complete Structure: 82 (94%) ✅
  Missing Parent: 1 (1%) ⚠️
  Missing Children: 0 (0%) ✅
  Broken Links: 2 (2%) ⚠️
  Circular References: 1 (1%) ⚠️
  Orphaned: 2 (2%) ⚠️

Top Categories:
  1. guides: 52 documents
     - cli: 20
     - core: 15
     - features: 12
     - best-practices: 5

  2. reference: 20 documents
     - api: 12
     - types: 8

  3. systems: 10 documents
     - architecture: 5
     - types: 3
     - parsers: 2

Overall Quality Score: 94/100 ✅
```

## 자동 수정

### 수정 가능한 이슈

```bash
# 자동 수정 실행
npm run cli -- fractal --validate-batch "docs/fractal/" --fix

# 수정 미리보기
npm run cli -- fractal --validate-batch "docs/fractal/" --fix --dry-run
```

**수정 가능 이슈**:
1. ✅ Non-bullet Parent format → Bullet format
2. ✅ Missing Last Updated → Add current date
3. ✅ Broken relative paths → Fix based on directory structure
4. ✅ Missing Children section → Add empty section
5. ⚠️ Missing Parent section → Requires manual review
6. ⚠️ Circular references → Requires manual restructuring

## CI/CD 통합

### Pre-commit Hook

```bash
#!/bin/bash
# .git/hooks/pre-commit

# Fractal 문서 검증
CHANGED_DOCS=$(git diff --cached --name-only --diff-filter=ACM | grep "docs/fractal/.*\.md$")

if [ -n "$CHANGED_DOCS" ]; then
  echo "Validating Fractal documents..."

  for doc in $CHANGED_DOCS; do
    npm run cli -- fractal --validate "$doc" --quiet
    if [ $? -ne 0 ]; then
      echo "❌ Validation failed: $doc"
      exit 1
    fi
  done

  echo "✅ All Fractal documents valid"
fi
```

### GitHub Actions

```yaml
# .github/workflows/fractal-validation.yml
name: Fractal Documentation Validation
on:
  push:
    paths:
      - 'docs/fractal/**'

jobs:
  validate:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - run: npm install

      - name: Validate Fractal Structure
        run: |
          npm run cli -- fractal --validate-batch "docs/fractal/"

      - name: Check Circular References
        run: |
          npm run cli -- fractal --check-cycles --directory "docs/fractal/"

      - name: Check Orphans
        run: |
          npm run cli -- fractal --check-orphans --directory "docs/fractal/"

      - name: Generate Graph
        run: |
          npm run cli -- fractal --graph --directory "docs/fractal/" --format html --output graph.html

      - name: Upload Graph
        uses: actions/upload-artifact@v2
        with:
          name: fractal-graph
          path: graph.html
```

---

**Last Updated**: 2025-10-12
**Command Type**: Fractal Validation
**Document Types**: catalog, guide, reference
**Validation**: Structure, links, cycles, orphans
**Auto-fix**: Format issues, broken paths, missing sections
