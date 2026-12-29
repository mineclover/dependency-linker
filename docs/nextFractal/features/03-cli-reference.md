---
rdfId: dependency-linker/docs/nextFractal/features/cli-reference.md
id: cli-reference
type: reference
status: stable
version: 1.0.0
---

# Fractal Document CLI Reference

**버전**: 1.0.0
**작성일**: 2025-10-13

## 개요 #Overview

프랙탈 문서 시스템을 위한 CLI 도구입니다. 문서 검증, 관계 분석, 내용 추출, 트리 탐색 등 다양한 작업을 지원합니다.

## 목차 #TableOfContents

- [기본 명령어](#기본-명령어)
- [문서 검증](#문서-검증)
- [관계 분석](#관계-분석)
- [내용 추출](#내용-추출)
  - [섹션 Body 추출](#섹션-body-추출)
  - [자유 텍스트 추출](#자유-텍스트-추출)
  - [문서 품질 검사](#문서-품질-검사) ✨ NEW
  - [배치 품질 검사](#배치-품질-검사) ✨ NEW
  - [핵심 요약 추출](#핵심-요약-추출)
- [트리 탐색](#트리-탐색)
- [출력 형식](#출력-형식)
- [비교표](#비교표)
- [사용 예제](#사용-예제)

---

## 기본 명령어 #BasicCommands

```bash
node dist/cli/main-simple.js fractal [옵션]
```

### 전역 옵션

| 옵션 | 설명 | 기본값 |
|------|------|--------|
| `--format <format>` | 출력 형식 (text, json) | text |
| `--verbose` | 상세 출력 활성화 | false |
| `-h, --help` | 도움말 표시 | - |

---

## 문서 검증 #DocumentValidation

### 단일 문서 검증

**옵션**: `-v, --validate <file>`

프랙탈 문서의 구조와 관계를 검증합니다.

**검증 항목**:
- 프론트매터 유효성
- Parent 카디널리티 (Root 제외)
- 순환 참조 검사
- 양방향 관계 일관성
- 링크 유효성
- 관계 메타데이터 형식

**사용법**:
```bash
node dist/cli/main-simple.js fractal --validate <파일경로> [--verbose]
```

**예제**:
```bash
# 기본 검증
node dist/cli/main-simple.js fractal --validate docs/term.md

# 상세 검증 (섹션 개수, 관계 통계 포함)
node dist/cli/main-simple.js fractal --validate docs/term.md --verbose
```

**출력 예제**:
```
🔍 Validating fractal document: docs/term-parent.md

📄 term-parent (@glossary-term)

     ↑
  [Relationship Tag] @concept

  ┌────────────────────────────┐
  │  term-parent               │ ⬅️ HERE
  └────────────────────────────┘

  Children:
    ↓ [Children] @concept

✅ Valid
```

**에러 예제**:
```
❌ Errors:
  - Parent required for non-root documents
  - Circular dependency detected: A → B → C → A

⚠️  Warnings:
  - Bidirectional consistency: child.md has no Parent reference
```

### 배치 검증

**옵션**: `-b, --batch <directory>`

디렉토리 내 모든 마크다운 파일을 검증합니다.

**추가 옵션**:
- `-r, --recursive`: 하위 디렉토리 재귀 스캔

**사용법**:
```bash
node dist/cli/main-simple.js fractal --batch <디렉토리> [--recursive]
```

**예제**:
```bash
# 현재 디렉토리만
node dist/cli/main-simple.js fractal --batch docs/glossary

# 재귀적으로 모든 하위 디렉토리
node dist/cli/main-simple.js fractal --batch docs --recursive
```

**출력 예제**:
```
🔍 Batch validating fractal documents in: docs/glossary

Found 35 markdown files

📄 core/fractal-document.md
  ✅ Valid

📄 tags/parent.md
  ❌ 1 errors, ⚠️  0 warnings

============================================================
Total: 35 files
Errors: 3
Warnings: 5
```

---

## 관계 분석 #RelationshipAnalysis

### 관계 그래프 보기

**옵션**: `-g, --graph <file>`

문서의 관계 그래프를 시각화합니다.

**사용법**:
```bash
node dist/cli/main-simple.js fractal --graph <파일경로> [--format <format>]
```

**예제**:
```bash
# 텍스트 그래프
node dist/cli/main-simple.js fractal --graph docs/term.md

# JSON 형식
node dist/cli/main-simple.js fractal --graph docs/term.md --format json
```

**출력 예제**:
```
📊 Analyzing fractal document graph: docs/term-parent.md

📄 term-parent (@glossary-term)

     ↑
  [Relationship Tag] @concept

  ┌────────────────────────────┐
  │  term-parent               │ ⬅️ HERE
  └────────────────────────────┘

  Dependencies:
    → [Children] #counterpart !required

  Children:
    ↓ [Children Tag] @concept
```

---

## 내용 추출 #ContentExtraction

### 섹션 Body 추출

**옵션**: `-s, --sections <file>`

문서의 섹션 본문을 추출합니다.

**추가 옵션**:
- `-t, --tag <tag>`: 특정 태그의 섹션만 필터링
- `-c, --content-only`: 관계 태그 제외 (순수 내용만)

**사용법**:
```bash
node dist/cli/main-simple.js fractal --sections <파일경로> [옵션]
```

**예제**:
```bash
# 모든 섹션
node dist/cli/main-simple.js fractal --sections docs/term.md

# Examples 섹션만
node dist/cli/main-simple.js fractal --sections docs/term.md --tag Examples

# 관계 제외 (정의, 설명, 예제 등만)
node dist/cli/main-simple.js fractal --sections docs/term.md --content-only

# JSON 형식
node dist/cli/main-simple.js fractal --sections docs/term.md --format json
```

**출력 예제**:
```
📖 Extracting section bodies from: docs/term-parent.md

📦 Found 3 section(s)

────────────────────────────────────────────────────────────
📍 Section 1: #undefined (Line 13-17)
────────────────────────────────────────────────────────────
**정의**: 상위 문서를 지정하는 관계 태그

────────────────────────────────────────────────────────────
📍 Section 2: #RelatedTerms (Line 17-20)
────────────────────────────────────────────────────────────
* [Children](./children.md) @type:concept - 하위 문서
* [Root Document](../core/root-document.md) @type:concept
```

**제외되는 관계 태그** (`--content-only` 사용 시):
```
Parent, Children, Dependencies, Siblings.Before, Siblings.After,
Siblings.Related, Origin, Implements, References, Tests, Examples,
Specifications, UseCases, Requirements, API, RelatedTerms
```

### 자유 텍스트 추출

**옵션**: `-f, --free-text <file>`

헤딩으로 감싸지지 않은 임의의 텍스트를 추출합니다.

**사용법**:
```bash
node dist/cli/main-simple.js fractal --free-text <파일경로> [--format <format>]
```

**예제**:
```bash
# 텍스트 형식
node dist/cli/main-simple.js fractal --free-text docs/term.md

# JSON 형식
node dist/cli/main-simple.js fractal --free-text docs/term.md --format json
```

**추출 대상**:
1. 프론트매터 이후 첫 헤딩 전
2. 헤딩과 헤딩 사이 (헤딩 직후 내용)
3. 마지막 헤딩 이후

**출력 예제**:
```
📝 Extracting free text from: docs/term-parent.md

📦 Found 3 free text block(s)

────────────────────────────────────────────────────────────
📍 Block 1: (Line 13-15)
────────────────────────────────────────────────────────────
**정의**: 상위 문서를 지정하는 관계 태그

────────────────────────────────────────────────────────────
📍 Block 2: (Line 17-20)
────────────────────────────────────────────────────────────
* [Children](./children.md) @type:concept - 하위 문서
```

### 문서 품질 검사

**옵션**: `--health-check <file>`

문서의 품질을 평가하고 구조화 수준을 점수로 제공합니다.

**검사 항목**:
- Free text 비율 (구조화 수준)
- 정의 누락 및 길이
- 깨진 링크 (broken links)
- 섹션 구조
- Parent 관계 (Root 여부)

**추가 옵션**:
- `--free-text-threshold <ratio>`: Free text 비율 임계값 (기본값: 0.3 = 30%)
- `--min-definition-length <length>`: 최소 정의 길이 (기본값: 10자)

**사용법**:
```bash
node dist/cli/main-simple.js fractal --health-check <파일경로> [옵션]
```

**예제**:
```bash
# 기본 임계값으로 검사
node dist/cli/main-simple.js fractal --health-check docs/term.md

# 임계값 조정 (더 엄격하게)
node dist/cli/main-simple.js fractal --health-check docs/term.md --free-text-threshold 0.2 --min-definition-length 20

# JSON 형식
node dist/cli/main-simple.js fractal --health-check docs/term.md --format json
```

**출력 예제**:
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

**건강 점수 등급**:
- A (90-100): Excellent - 잘 구조화된 문서
- B (80-89): Good - 양호한 구조
- C (70-79): Fair - 개선 필요
- D (60-69): Poor - 상당한 문제 존재
- F (0-59): Critical - 즉시 개선 필요

**점수 계산**:
- 에러 1개당 -20점
- 경고 1개당 -10점

### 배치 품질 검사

**옵션**: `--batch-health <directory>`

디렉토리 내 모든 문서의 품질을 일괄 검사하고 순위를 매깁니다.

**추가 옵션**:
- `-r, --recursive`: 하위 디렉토리 재귀 스캔
- `--free-text-threshold <ratio>`: 전역 임계값 설정
- `--min-definition-length <length>`: 전역 최소 정의 길이

**사용법**:
```bash
node dist/cli/main-simple.js fractal --batch-health <디렉토리> [옵션]
```

**예제**:
```bash
# 현재 디렉토리
node dist/cli/main-simple.js fractal --batch-health docs/glossary

# 재귀 스캔
node dist/cli/main-simple.js fractal --batch-health docs --recursive

# 임계값 조정
node dist/cli/main-simple.js fractal --batch-health docs --recursive --free-text-threshold 0.25
```

**출력 예제**:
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

**정렬 순서**: 점수가 낮은 문서부터 표시 (문제 있는 문서를 먼저 확인)

**권장 사항**:
- F 등급: 즉시 수정 (Critical)
- D 등급: 우선 개선 (Poor)
- 평균 90점 이상: 모든 문서 우수

### 핵심 요약 추출

**옵션**: `--summary <file>`

문서의 핵심 맥락만 간결하게 추출합니다.

**추출 정보**:
- 문서 ID
- 문서 타입
- 정의 (Definition)
- Parent 관계
- Children 관계

**사용법**:
```bash
node dist/cli/main-simple.js fractal --summary <파일경로> [--format <format>]
```

**예제**:
```bash
# 텍스트 요약
node dist/cli/main-simple.js fractal --summary docs/term.md

# JSON 형식
node dist/cli/main-simple.js fractal --summary docs/term.md --format json
```

**출력 예제**:
```
📋 Extracting core summary from: docs/term-parent.md

📄 term-parent
   Type: glossary-term

📖 Definition:
   상위 문서를 지정하는 관계 태그

⬆️  Parent:
   - Relationship Tag

⬇️  Children:
   - Children Tag
```

**JSON 출력 예제**:
```json
{
  "id": "term-parent",
  "type": "glossary-term",
  "title": "term-parent",
  "definition": "상위 문서를 지정하는 관계 태그",
  "parent": [
    {
      "title": "Relationship Tag",
      "path": "/absolute/path/to/relationship-tag.md"
    }
  ],
  "children": [
    {
      "title": "Children Tag",
      "path": "/absolute/path/to/children.md"
    }
  ]
}
```

---

## 트리 탐색 #TreeTraversal

### 문서 트리 탐색

**옵션**: `--traverse <file>`

루트 문서부터 Children 관계를 따라 재귀적으로 탐색합니다.

**추가 옵션**:
- `--max-depth <depth>`: 최대 탐색 깊이 (기본값: 10)

**사용법**:
```bash
node dist/cli/main-simple.js fractal --traverse <루트파일> [--max-depth <depth>] [--format <format>]
```

**예제**:
```bash
# 기본 탐색 (깊이 10)
node dist/cli/main-simple.js fractal --traverse docs/root.md

# 깊이 제한
node dist/cli/main-simple.js fractal --traverse docs/root.md --max-depth 3

# JSON 트리
node dist/cli/main-simple.js fractal --traverse docs/root.md --format json
```

**출력 예제**:
```
🌳 Traversing document tree from: docs/glossary/README.md

└── 📄 fractal-glossary-index
    💡 프랙탈 문서 시스템의 모든 용어를 문서 단위로 관리합니다.
    ├── 📄 core-concepts
    │   💡 프랙탈 문서의 핵심 개념 5개
    │   ├── 📄 term-fractal-document
    │   │   💡 관계 태그를 사용하여 문서 간 연결을 자기 설명적으로 표현하는 마크다운 문서
    │   ├── 📄 term-frontmatter
    │   │   💡 YAML 형식의 메타데이터 블록
    │   └── 📄 term-heading-tag
    │       💡 헤딩에 태그를 붙여 관계를 표현하는 방식
    └── 📄 relationship-tags
        💡 15개 표준 관계 태그 시스템

📊 Summary: 8 documents traversed
```

**JSON 출력 예제**:
```json
{
  "id": "fractal-glossary-index",
  "type": "reference",
  "title": "README",
  "definition": "프랙탈 문서 시스템의 모든 용어를 문서 단위로 관리합니다.",
  "path": "/absolute/path/to/README.md",
  "depth": 0,
  "children": [
    {
      "id": "term-fractal-document",
      "type": "glossary-term",
      "title": "fractal-document",
      "definition": "관계 태그를 사용하여 문서 간 연결을 자기 설명적으로 표현하는 마크다운 문서",
      "path": "/absolute/path/to/fractal-document.md",
      "depth": 1,
      "children": []
    }
  ]
}
```

**특징**:
- 순환 참조 자동 방지
- 디렉토리 링크 자동 해결 (README.md로 변환)
- 깊이 제한으로 무한 탐색 방지
- 방문한 문서 개수 통계 제공

---

## 출력 형식 #OutputFormat

### 텍스트 형식 (기본)

사람이 읽기 쉬운 형식으로 출력합니다.

**특징**:
- 박스 그림, 이모지, 구분선 사용
- 계층 구조 시각화
- 색상 강조 (터미널 지원 시)

**사용 예**:
```bash
node dist/cli/main-simple.js fractal --sections docs/term.md
node dist/cli/main-simple.js fractal --traverse docs/root.md
```

### JSON 형식

프로그래밍 처리에 적합한 구조화된 데이터입니다.

**특징**:
- 표준 JSON 형식
- 파이프라인 처리 가능
- 다른 도구와 통합 용이

**사용 예**:
```bash
# JSON 출력
node dist/cli/main-simple.js fractal --sections docs/term.md --format json

# jq로 필터링
node dist/cli/main-simple.js fractal --summary docs/term.md --format json | jq '.definition'

# 파일로 저장
node dist/cli/main-simple.js fractal --traverse docs/root.md --format json > tree.json
```

---

## 사용 예제 #UsageExamples

### 예제 1: 용어집 검증 워크플로우

```bash
# 1. 전체 용어집 배치 검증
node dist/cli/main-simple.js fractal --batch docs/glossary --recursive

# 2. 에러 발견 시 개별 검증
node dist/cli/main-simple.js fractal --validate docs/glossary/tags/parent.md --verbose

# 3. 관계 그래프 확인
node dist/cli/main-simple.js fractal --graph docs/glossary/tags/parent.md

# 4. 수정 후 재검증
node dist/cli/main-simple.js fractal --validate docs/glossary/tags/parent.md
```

### 예제 2: 문서 내용 학습

```bash
# 1. 핵심 요약만 빠르게 확인
node dist/cli/main-simple.js fractal --summary docs/term-fractal-document.md

# 2. 상세 내용 확인 (관계 제외)
node dist/cli/main-simple.js fractal --sections docs/term-fractal-document.md --content-only

# 3. 특정 섹션만 추출 (예제 코드)
node dist/cli/main-simple.js fractal --sections docs/term-fractal-document.md --tag Examples
```

### 예제 3: 문서 트리 탐색

```bash
# 1. 전체 트리 구조 확인
node dist/cli/main-simple.js fractal --traverse docs/glossary/README.md

# 2. 깊이 제한으로 개요만
node dist/cli/main-simple.js fractal --traverse docs/glossary/README.md --max-depth 2

# 3. JSON으로 저장 후 분석
node dist/cli/main-simple.js fractal --traverse docs/glossary/README.md --format json > tree.json
cat tree.json | jq '.children | length'  # Children 개수
```

### 예제 4: 자동화 스크립트

```bash
#!/bin/bash
# validate-all.sh - 모든 용어 검증

echo "=== Validating Glossary ==="

# 배치 검증
node dist/cli/main-simple.js fractal --batch docs/glossary --recursive

# 트리 구조 확인
echo ""
echo "=== Document Tree ==="
node dist/cli/main-simple.js fractal --traverse docs/glossary/README.md --max-depth 2

# 요약 리포트 생성
echo ""
echo "=== Summary Report ==="
for file in docs/glossary/**/*.md; do
  echo "--- $file ---"
  node dist/cli/main-simple.js fractal --summary "$file"
done
```

### 예제 5: JSON 파이프라인 처리

```bash
# 모든 용어의 정의만 추출
for file in docs/glossary/**/*.md; do
  node dist/cli/main-simple.js fractal --summary "$file" --format json
done | jq -s 'map({id: .id, definition: .definition})'

# Children이 있는 문서만 필터링
node dist/cli/main-simple.js fractal --traverse docs/root.md --format json | \
  jq '.. | select(.children? and (.children | length) > 0) | .id'

# 트리 깊이 통계
node dist/cli/main-simple.js fractal --traverse docs/root.md --format json | \
  jq '[.. | .depth? // empty] | max'
```

---

## 비교표 #ComparisonTable

### 추출 기능 비교

| 기능 | `--sections` | `--sections --content-only` | `--free-text` | `--summary` | `--health-check` |
|------|-------------|----------------------------|---------------|-------------|------------------|
| 추출 단위 | 섹션 | 섹션 (관계 제외) | 헤딩 사이 텍스트 | 핵심 맥락 | 품질 메트릭 |
| 헤딩 포함 | ❌ | ❌ | ❌ | ❌ | N/A |
| 관계 포함 | ✅ | ❌ | N/A | 계층만 | 통계만 |
| 정의 추출 | ✅ | ✅ | ✅ | ✅ | 검증 |
| 계층 정보 | ❌ | ❌ | ❌ | ✅ | 통계만 |
| 품질 점수 | ❌ | ❌ | ❌ | ❌ | ✅ |
| 출력 크기 | 큼 | 중간 | 작음 | 매우 작음 | 작음 |
| 용도 | 전체 내용 | 학습 | 메모 찾기 | 빠른 개요 | 품질 관리 |

### 검증 기능 비교

| 기능 | `--validate` | `--batch` | `--graph` | `--health-check` | `--batch-health` |
|------|-------------|-----------|-----------|------------------|------------------|
| 대상 | 단일 파일 | 디렉토리 | 단일 파일 | 단일 파일 | 디렉토리 |
| 에러 검출 | ✅ | ✅ | ❌ | ✅ | ✅ |
| 경고 검출 | ✅ | ✅ | ❌ | ✅ | ✅ |
| 관계 시각화 | ✅ | ❌ | ✅ | ❌ | ❌ |
| 품질 점수 | ❌ | ❌ | ❌ | ✅ | ✅ |
| Free text 분석 | ❌ | ❌ | ❌ | ✅ | ✅ |
| 상세 정보 | ✅ (--verbose) | 요약만 | 관계만 | 메트릭 | 순위표 |
| 용도 | 상세 검증 | 대량 검증 | 관계 확인 | 품질 진단 | 품질 순위 |

---

## 고급 사용법 #AdvancedUsage

### 조건부 실행

```bash
# 검증 실패 시에만 상세 정보 출력
node dist/cli/main-simple.js fractal --validate docs/term.md || \
  node dist/cli/main-simple.js fractal --validate docs/term.md --verbose
```

### 병렬 처리

```bash
# GNU Parallel 사용
find docs/glossary -name "*.md" | \
  parallel node dist/cli/main-simple.js fractal --summary {} --format json
```

### 변경 감지

```bash
# Watch 모드 (entr 사용)
find docs -name "*.md" | entr node dist/cli/main-simple.js fractal --validate /_
```

---

## 문제 해결 #Troubleshooting

### 순환 참조 에러

**증상**: "Circular dependency detected: A → B → C → A"

**해결**:
1. 그래프로 관계 확인: `--graph`
2. 트리로 탐색 경로 확인: `--traverse`
3. 순환 고리 끊기

### 파일을 찾을 수 없음

**증상**: "Failed to traverse document tree" / "ENOENT"

**원인**:
- 상대 경로가 잘못됨
- 디렉토리 링크인데 README.md가 없음

**해결**:
1. 절대 경로 사용
2. 링크 유효성 검증: `--validate`
3. 디렉토리에 README.md 추가

### YAML 파싱 에러

**증상**: "Failed to parse YAML frontmatter"

**원인**:
- 프론트매터 형식 오류
- 특수 문자 미인용

**해결**:
1. YAML 문법 확인
2. 특수 문자 인용: `"@type"`, `"!strength"`
3. 들여쓰기 확인 (2칸 또는 4칸 일관성)

---

## 성능 팁 #PerformanceTips

### 대용량 디렉토리

```bash
# 재귀 스캔 대신 특정 디렉토리만
node dist/cli/main-simple.js fractal --batch docs/glossary/tags

# 깊이 제한으로 탐색 최적화
node dist/cli/main-simple.js fractal --traverse docs/root.md --max-depth 5
```

### JSON 처리 최적화

```bash
# jq로 필요한 필드만 추출
node dist/cli/main-simple.js fractal --summary docs/term.md --format json | \
  jq '{id, definition}'
```

---

## 참고 문서 #References

- [Section Body Extraction](./section-body-extraction.md) - 섹션 추출 상세 가이드
- [Fractal Document Structure](../core/fractal-document-structure.md) - 프랙탈 문서 명세
- [Glossary System](../core/glossary-system.md) - 용어집 시스템

---

## 변경 이력 #Changelog

### v1.1.0 (2025-10-13)
- ✅ `--health-check`: 단일 문서 품질 검사 (NEW)
- ✅ `--batch-health`: 배치 문서 품질 검사 (NEW)
- ✅ Free text 비율 기반 품질 평가
- ✅ 정의 누락 및 길이 검증
- ✅ 깨진 링크 자동 검출
- ✅ 품질 점수 (100점 만점) 및 등급 (A-F)
- ✅ 임계값 설정 가능 (`--free-text-threshold`, `--min-definition-length`)

### v1.0.0 (2025-10-13)
- ✅ `--validate`: 단일 문서 검증
- ✅ `--batch`: 배치 검증
- ✅ `--graph`: 관계 그래프
- ✅ `--sections`: 섹션 body 추출
- ✅ `--sections --content-only`: 관계 제외 섹션 추출
- ✅ `--free-text`: 자유 텍스트 추출
- ✅ `--summary`: 핵심 요약 추출
- ✅ `--traverse`: 문서 트리 탐색

---

*Last Updated: 2025-10-13*
*CLI Version: 1.1.0*
