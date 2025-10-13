---
id: "fractal/guides/cli-markdown"
type: "reference"
status: "active"
---

# markdown - Markdown 파일 분석

**명령어**: Markdown 파일 분석, 링크 추적, 헤딩 추출

## 개요

`markdown` 명령어는 Markdown 문서의 링크, 헤딩, 심볼 참조, 해시태그를 분석하여 문서 간 의존성 그래프를 생성합니다.

# Parent #Parent

* [Format Commands](./README.md) - 포맷 명령어 그룹

# Siblings.Related #Siblings.Related

* [fractal](./fractal.md) - Fractal 문서 검증
* [context-documents](../inference/context-documents.md) - AI 컨텍스트 생성

# Overview #Overview

---

## 기본 사용법

```bash
npm run cli -- markdown [options]
```

## 옵션

| 옵션 | 설명 | 기본값 |
|------|------|--------|
| `-a, --analyze <file>` | Markdown 파일 분석 | - |
| `-l, --links <file>` | 파일의 링크 추적 | - |
| `-h, --headings <file>` | 파일의 헤딩 추출 | - |
| `--database <path>` | 데이터베이스 경로 | - |

## Markdown 의존성 타입

| 타입 | 패턴 | 설명 |
|------|------|------|
| `md-link` | `[text](url)` | 표준 Markdown 링크 |
| `md-wikilink` | `[[target]]`, `[[target\|text]]` | Wiki 스타일 링크 |
| `md-symbol-ref` | `@ClassName`, `@function()` | 심볼 참조 |
| `md-hashtag` | `#tag`, `#태그` | 해시태그 |
| `md-image` | `![alt](url)` | 이미지 링크 |
| `md-contains-heading` | `# Heading` | 헤딩 계층 구조 |
| `md-code-block-ref` | ` ```language:filepath ` | 코드 블록 파일 참조 |
| `md-include` | `<!-- include:path -->` | Include 지시어 |
| `md-anchor` | `[text](#anchor)` | 내부 앵커 링크 |

## 사용 시나리오

### 1. 파일 분석

```bash
# 단일 파일 분석
npm run cli -- markdown --analyze "docs/README.md"

# 전체 분석 (모든 타입)
npm run cli -- markdown --analyze "docs/guide.md" \
  --track-links \
  --extract-headings \
  --collect-tags

# JSON 출력
npm run cli -- markdown --analyze "docs/api.md" --format json
```

**출력 예시**:
```
📄 Markdown Analysis: docs/README.md

File Information:
  Path: docs/README.md
  Size: 12.4 KB
  Lines: 342
  Words: 2,456

Links Found: 23
  Internal: 15 (65%)
  External: 8 (35%)

Link Types:
  Standard Links: 18
  Wiki Links: 3
  Image Links: 2

Headings Found: 12
  H1: 1
  H2: 5
  H3: 4
  H4: 2

Symbol References: 5
  @UserService (line 45)
  @AuthMiddleware (line 67)
  @DatabaseConnection (line 89)
  @Logger (line 123)
  @ConfigManager (line 156)

Hashtags: 8
  #architecture (2 occurrences)
  #api (3 occurrences)
  #typescript (1 occurrence)
  #database (2 occurrences)

Code Blocks: 15
  typescript: 8
  bash: 5
  json: 2

Validation:
  Broken Links: 2 ⚠️
    - line 78: [Missing](./missing.md)
    - line 145: [Old API](./api/v1.md)
  All Headings Valid: ✅
  All Symbols Resolved: ✅
```

### 2. 링크 추적

```bash
# 링크 그래프 생성
npm run cli -- markdown --track-links --directory "docs/"

# 깨진 링크 검출
npm run cli -- markdown --track-links --directory "docs/" --validate

# HTML 그래프 생성
npm run cli -- markdown --track-links --directory "docs/" --format html --output links.html
```

**출력 예시**:
```
🔗 Link Tracking: docs/

Total Documents: 42
Total Links: 234

Link Graph:
  README.md
    ├─→ getting-started/setup.md
    ├─→ guides/cli/README.md
    ├─→ api/README.md
    └─→ https://github.com/project/repo

  getting-started/setup.md
    ├─→ README.md (back-reference)
    ├─→ getting-started/configuration.md
    └─→ guides/core/README.md

  guides/cli/README.md
    ├─→ README.md (back-reference)
    ├─→ guides/cli/analyze.md
    ├─→ guides/cli/dependencies.md
    └─→ guides/cli/rdf.md

External Links: 23
  GitHub: 12
  npm: 5
  Documentation: 6

Link Validation:
  Valid: 212 (91%) ✅
  Broken: 18 (8%) ⚠️
  Redirects: 4 (2%)

Broken Links Detected:
  1. docs/guides/old-guide.md → docs/guides/deprecated/old-guide.md
     Referenced by: README.md (line 45), guides/cli/README.md (line 23)

  2. docs/api/v1.md → docs/api/v2.md
     Referenced by: guides/migration.md (line 78)

  ... (16 more)

Recommendations:
  💡 Update 18 broken links
  💡 Consider using relative paths for internal links
  💡 Add redirects for moved pages
```

### 3. 헤딩 추출

```bash
# 헤딩 구조 추출
npm run cli -- markdown --extract-headings --file "docs/README.md"

# 전체 디렉토리 헤딩
npm run cli -- markdown --extract-headings --directory "docs/"

# TOC 생성
npm run cli -- markdown --extract-headings --directory "docs/" --generate-toc
```

**출력 예시**:
```
📑 Heading Structure: docs/README.md

Table of Contents:
# dependency-linker
  ## Installation
  ## Quick Start
  ## Features
    ### Multi-Language Support
    ### Graph Database
    ### Namespace Management
  ## CLI Commands
    ### Analysis Commands
    ### RDF Commands
    ### Namespace Commands
  ## API Reference
  ## Contributing
  ## License

Heading Analysis:
  Total Headings: 12
  Max Depth: 3 levels
  Average Children: 2.1 per heading
  Orphaned Sections: 0 ✅

Document Structure:
  Well-organized: ✅
  Balanced sections: ✅
  Clear hierarchy: ✅

Generated TOC:
```markdown
## Table of Contents

- [Installation](#installation)
- [Quick Start](#quick-start)
- [Features](#features)
  - [Multi-Language Support](#multi-language-support)
  - [Graph Database](#graph-database)
  - [Namespace Management](#namespace-management)
- [CLI Commands](#cli-commands)
  - [Analysis Commands](#analysis-commands)
  - [RDF Commands](#rdf-commands)
  - [Namespace Commands](#namespace-commands)
- [API Reference](#api-reference)
- [Contributing](#contributing)
- [License](#license)
```
```

### 4. 태그 수집 및 매핑

```bash
# 해시태그 수집
npm run cli -- markdown --collect-tags --directory "docs/"

# 태그 매핑 (파일별 태그)
npm run cli -- markdown --map-tags --directory "docs/"

# 태그 그래프
npm run cli -- markdown --map-tags --directory "docs/" --format graph
```

**출력 예시**:
```
🏷️  Tag Collection: docs/

Total Tags: 45 unique tags
Total Occurrences: 234

Top Tags:
  #api: 34 occurrences (14.5%)
  #typescript: 28 occurrences (12%)
  #architecture: 23 occurrences (9.8%)
  #database: 19 occurrences (8.1%)
  #cli: 18 occurrences (7.7%)

Tag Mapping:
  docs/README.md
    #architecture, #api, #typescript

  docs/guides/cli/README.md
    #cli, #commands, #tools

  docs/api/README.md
    #api, #typescript, #reference

  docs/systems/database/README.md
    #database, #sqlite, #graph

Tag Relationships:
  #api often appears with: #typescript (23), #database (15)
  #cli often appears with: #commands (12), #tools (8)
  #architecture often appears with: #design (7), #patterns (5)

Tag Categories:
  Technology: #typescript, #node, #sqlite, #javascript
  Domain: #api, #database, #cli, #ui
  Concept: #architecture, #patterns, #design
  Feature: #namespace, #inference, #rdf

Untagged Documents: 3
  - docs/legacy/old-guide.md
  - docs/temp/notes.md
  - docs/archive/deprecated.md
```

### 5. 문서 검증

```bash
# 전체 검증
npm run cli -- markdown --validate-types --directory "docs/"

# 깨진 링크 검증
npm run cli -- markdown --track-links --directory "docs/" --validate

# 타입 일관성 검증
npm run cli -- markdown --validate-types --check-consistency
```

**출력 예시**:
```
✅ Markdown Validation: docs/

Link Validation:
  Total Links: 234
  Valid: 216 (92%) ✅
  Broken: 18 (8%) ⚠️

Heading Validation:
  Duplicate IDs: 0 ✅
  Empty Headings: 0 ✅
  Invalid Hierarchy: 2 ⚠️
    - docs/guides/advanced.md: H1 → H3 (skipped H2)
    - docs/api/types.md: H2 → H4 (skipped H3)

Symbol Reference Validation:
  Total References: 45
  Resolved: 42 (93%) ✅
  Unresolved: 3 (7%) ⚠️
    - @MissingClass in docs/api.md (line 67)
    - @OldService in docs/guides/migration.md (line 123)
    - @DeprecatedFunction in docs/legacy.md (line 45)

Code Block Validation:
  Total Blocks: 156
  Valid Syntax: 152 (97%) ✅
  Invalid Syntax: 4 (3%) ⚠️

Image Link Validation:
  Total Images: 23
  Accessible: 21 (91%) ✅
  Missing: 2 (9%) ⚠️
    - ./images/diagram1.png (referenced in README.md)
    - ./screenshots/ui.png (referenced in guides/ui.md)

Overall Health: Good ⚠️
  18 issues found, 3 critical
```

## 활용 예시

### 문서 사이트 빌드

```bash
# 1. 링크 그래프 생성
npm run cli -- markdown --track-links --directory "docs/" --format json --output links.json

# 2. 태그 인덱스 생성
npm run cli -- markdown --map-tags --directory "docs/" --format json --output tags.json

# 3. TOC 생성
npm run cli -- markdown --extract-headings --directory "docs/" --generate-toc --output toc.md

# 4. 사이트 빌드 (사용 시 링크/태그 활용)
node scripts/build-docs.js --links links.json --tags tags.json --toc toc.md
```

### CI/CD 검증

```yaml
# .github/workflows/docs-validation.yml
name: Documentation Validation
on:
  push:
    paths:
      - 'docs/**'

jobs:
  validate:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - run: npm install
      - name: Validate Markdown
        run: |
          npm run cli -- markdown --validate-types --directory "docs/"
          npm run cli -- markdown --track-links --directory "docs/" --validate
```

### 문서 통계 리포트

```bash
#!/bin/bash
# scripts/docs-stats.sh

DATE=$(date +%Y-%m-%d)
OUTPUT="reports/docs-stats-$DATE.txt"

echo "Documentation Statistics - $DATE" > "$OUTPUT"
echo "======================================" >> "$OUTPUT"

# 파일 수 및 크기
echo "" >> "$OUTPUT"
echo "Files and Size:" >> "$OUTPUT"
find docs -name "*.md" | wc -l >> "$OUTPUT"
du -sh docs >> "$OUTPUT"

# 링크 통계
echo "" >> "$OUTPUT"
echo "Links:" >> "$OUTPUT"
npm run cli -- markdown --track-links --directory "docs/" --stats >> "$OUTPUT"

# 태그 통계
echo "" >> "$OUTPUT"
echo "Tags:" >> "$OUTPUT"
npm run cli -- markdown --collect-tags --directory "docs/" --stats >> "$OUTPUT"

# 헤딩 통계
echo "" >> "$OUTPUT"
echo "Headings:" >> "$OUTPUT"
npm run cli -- markdown --extract-headings --directory "docs/" --stats >> "$OUTPUT"

echo "Report saved to $OUTPUT"
```

---

**Last Updated**: 2025-10-12
**Command Type**: Markdown Analysis
**Dependency Types**: 9 (link, wikilink, symbol-ref, hashtag, image, heading, code-block, include, anchor)
**Validation**: Links, headings, symbols, code blocks, images
