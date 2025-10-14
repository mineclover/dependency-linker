---
rdfId: dependency-linker/docs/nextFractal/core/cli/fractal-cli.md
id: fractal-cli-commands
type: specification
status: stable
version: 1.0.0
---

# Fractal CLI 명령어

프랙탈 문서 분석 및 검증을 위한 CLI 도구입니다.

# Parent #Parent

* [Parser Implementation](../parser-implementation.md) @type:specification - 파서 구현 명세

# Dependencies #Dependencies

* [fractal-handler.ts](../../../../src/cli/handlers/fractal-handler.ts) @type:implementation !required - CLI 핸들러 구현
  * 3개 주요 함수 제공
  * FractalDocumentAnalyzer 사용
* [main.ts](../../../../src/cli/main.ts) @type:implementation !required - CLI 진입점
  * Commander.js 기반 명령어 정의
  * 448-483 라인: fractal 명령어 등록

# Siblings.Related #Siblings.Related

* [Document Analyzer](../parser/document-analyzer.md) @type:specification #relation:complementary - 문서 분석기
* [Heading Tag Parser](../parser/heading-tag-parser.md) @type:specification #relation:complementary - 헤딩 태그 파서

---

## Overview #Overview

### 목적

프랙탈 문서를 명령줄에서 분석하고 검증하는 도구를 제공합니다.

### 핵심 기능

1. **문서 검증**: 단일 문서의 구조 및 관계 검증
2. **관계 그래프**: 문서 간 관계를 시각적으로 표현
3. **배치 검증**: 디렉토리 내 모든 문서를 일괄 검증

---

## 🚀 설치 및 실행

### 설치

```bash
npm install
npm run build
```

### 실행 방법

```bash
# 직접 실행
node dist/cli/main.js fractal [options]

# npm script 사용 (권장)
npm run cli -- fractal [options]
```

---

## 📚 명령어

### 1. validate - 문서 검증

**시그니처**:
```bash
fractal --validate <file> [-v|--verbose]
```

**목적**: 단일 프랙탈 문서의 구조 및 관계 검증

**옵션**:
- `--validate <file>`: 검증할 문서 경로 (필수)
- `-v, --verbose`: 상세 정보 출력 (선택)

**사용 예시**:
```bash
# 기본 검증
npm run cli -- fractal --validate docs/overview.md

# 상세 정보 포함
npm run cli -- fractal --validate docs/overview.md --verbose
```

**출력 예시**:
```
🔍 Validating fractal document: docs/overview.md

Document: fractal-document-overview
Type: guide
Status: stable

🔼 Parent:
  - Fractal Documentation System (/docs/fractal/meta/parser-implementation.md)

🔗 Dependencies:
  - Parser Implementation [required]

📦 Children:
  - Symbol System
  - Hierarchy Management
  - Workflow

⚠️  Warnings:
  (없음)

❌ Errors:
  (없음)
```

**상세 모드 출력**:
```bash
npm run cli -- fractal --validate docs/overview.md --verbose

# 추가 출력:
📋 Detailed Information:
  Sections: 15
  Parent links: 1
  Dependencies: 1
  Children: 7
```

**종료 코드**:
- `0`: 에러 없음
- `1`: 에러 발견 또는 실행 실패

---

### 2. graph - 관계 그래프 출력

**시그니처**:
```bash
fractal --graph <file> [--format <format>] [--local]
```

**목적**: 문서 간 관계를 그래프 형태로 시각화

**옵션**:
- `--graph <file>`: 분석할 문서 경로 (필수)
- `--format <format>`: 출력 형식 (`text` | `json`, 기본값: `text`)
- `--local`: 로컬 관계만 표시 (3-hop 이내)

**사용 예시**:

#### Text 형식 (기본)
```bash
npm run cli -- fractal --graph docs/overview.md
```

**출력**:
```
📊 Analyzing fractal document graph: docs/overview.md

📄 fractal-document-overview (@guide)

     ↑
  [Fractal Documentation System] @specification

  ┌────────────────────────────┐
  │  fractal-document-overview │ ⬅️ HERE
  └────────────────────────────┘

  Dependencies:
    → [Parser Implementation] #complementary !required

  Children:
    ↓ [Symbol System] @feature
    ↓ [Hierarchy Management] @feature
    ↓ [Workflow] @guide
    ↓ [Core Principles] @guide
    ↓ [Template] @template
    ↓ [Template Guide] @guide
    ↓ [Parser Implementation] @specification

  Siblings:
    ↔ [6-Layer Structure] @convention (related)
```

#### JSON 형식
```bash
npm run cli -- fractal --graph docs/overview.md --format json
```

**출력**:
```json
{
  "id": "fractal-document-overview",
  "type": "guide",
  "status": "stable",
  "relationships": {
    "parent": [
      {
        "title": "Fractal Documentation System",
        "path": "/docs/fractal/meta/parser-implementation.md",
        "metadata": {
          "type": "specification"
        }
      }
    ],
    "dependencies": [
      {
        "title": "Parser Implementation",
        "path": "/docs/nextFractal/core/parser-implementation.md",
        "metadata": {
          "type": "specification",
          "strength": "required",
          "relation": "complementary"
        }
      }
    ],
    "children": [...],
    "siblingsRelated": [...]
  },
  "sections": [...],
  "errors": [],
  "warnings": []
}
```

#### 로컬 관계만 표시
```bash
npm run cli -- fractal --graph docs/overview.md --local
```

---

### 3. batch - 배치 검증

**시그니처**:
```bash
fractal --batch <directory> [--recursive]
```

**목적**: 디렉토리 내 모든 마크다운 문서를 일괄 검증

**옵션**:
- `--batch <directory>`: 검증할 디렉토리 경로 (필수)
- `--recursive`: 하위 디렉토리 포함 (선택)

**사용 예시**:

#### 단일 디렉토리
```bash
npm run cli -- fractal --batch docs/nextFractal/core
```

**출력**:
```
🔍 Batch validating fractal documents in: docs/nextFractal/core

Found 8 markdown files

📄 overview.md
  ✅ Valid

📄 symbol-system.md
  ✅ Valid

📄 hierarchy-management.md
  ❌ 1 errors, ⚠️  1 warnings

📄 workflow.md
  ✅ Valid

...

============================================================
Total: 8 files
Errors: 1
Warnings: 1
```

#### 재귀 검증
```bash
npm run cli -- fractal --batch docs/nextFractal --recursive
```

**출력**:
```
🔍 Batch validating fractal documents in: docs/nextFractal

Found 25 markdown files

📄 overview.md
  ✅ Valid

📄 core/symbol-system.md
  ✅ Valid

📄 core/parser/heading-tag-parser.md
  ✅ Valid

📄 core/parser/document-analyzer.md
  ✅ Valid

...

============================================================
Total: 25 files
Errors: 0
Warnings: 3
```

**종료 코드**:
- `0`: 모든 파일 통과
- `1`: 하나 이상의 에러 발견

---

## 🔧 구현 상세

### Handler 함수 (fractal-handler.ts)

#### 1. runFractalValidation()

**시그니처**:
```typescript
async function runFractalValidation(
  filePath: string,
  options: { verbose?: boolean } = {}
): Promise<void>
```

**위치**: `src/cli/handlers/fractal-handler.ts:13-49`

**동작**:
1. 파일 읽기 (`fs.readFileSync`)
2. FractalDocumentAnalyzer 생성
3. `analyzer.analyze()` 호출
4. `analyzer.visualizeRelationships()` 출력
5. verbose 모드: 섹션/관계 개수 출력
6. 에러 발견 시 `process.exit(1)`

**에러 처리**:
```typescript
try {
  // 분석 로직
} catch (error) {
  console.error("❌ Validation failed:", error);
  process.exit(1);
}
```

---

#### 2. runFractalGraph()

**시그니처**:
```typescript
async function runFractalGraph(
  filePath: string,
  options: { format?: "text" | "json"; local?: boolean } = {}
): Promise<void>
```

**위치**: `src/cli/handlers/fractal-handler.ts:54-79`

**동작**:
1. 파일 읽기
2. FractalDocumentAnalyzer 생성
3. `analyzer.analyze()` 호출
4. 포맷 선택:
   - `json`: `JSON.stringify(result, null, 2)`
   - `text`: `printTextGraph()` 호출

**포맷 옵션**:
```typescript
if (options.format === "json") {
  console.log(JSON.stringify(result, null, 2));
} else {
  printTextGraph(result, options.local || false);
}
```

---

#### 3. runFractalBatchValidation()

**시그니처**:
```typescript
async function runFractalBatchValidation(
  directory: string,
  options: { pattern?: string; recursive?: boolean } = {}
): Promise<void>
```

**위치**: `src/cli/handlers/fractal-handler.ts:151-197`

**동작**:
1. `findMarkdownFiles()` 호출로 파일 목록 수집
2. 각 파일에 대해:
   - 파일 읽기
   - `analyzer.analyze()` 호출
   - 에러/경고 카운트
3. 전체 요약 출력
4. 에러 발견 시 `process.exit(1)`

**파일 수집 로직**:
```typescript
function findMarkdownFiles(directory: string, recursive: boolean): string[] {
  const files: string[] = [];

  function scan(dir: string): void {
    const entries = fs.readdirSync(dir, { withFileTypes: true });

    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);

      if (entry.isDirectory()) {
        if (recursive && !entry.name.startsWith(".")) {
          scan(fullPath); // 재귀 호출
        }
      } else if (entry.isFile() && entry.name.endsWith(".md")) {
        files.push(fullPath);
      }
    }
  }

  scan(directory);
  return files;
}
```

**특징**:
- `.` 시작 디렉토리 제외 (`.git`, `.github` 등)
- `.md` 확장자만 수집
- 재귀 옵션에 따라 하위 디렉토리 포함

---

#### 4. printTextGraph()

**시그니처**:
```typescript
function printTextGraph(result: any, localOnly: boolean): void
```

**위치**: `src/cli/handlers/fractal-handler.ts:84-146`

**목적**: 텍스트 형식으로 관계 그래프 출력

**출력 구조**:
```
📄 [Document ID] (@type)

     ↑
  [Parent Title] @type

  ┌────────────────────────────┐
  │  [Current Document]        │ ⬅️ HERE
  └────────────────────────────┘

  Dependencies:
    → [Dependency Title] #relation !strength

  Children:
    ↓ [Child Title] @type

  Siblings:
    ← [Before Title] (before)
    → [After Title] (after)
    ↔ [Related Title] (related)
```

**메타데이터 표시**:
```typescript
// Dependencies
const strength = item.metadata.strength ? ` !${item.metadata.strength}` : "";
const relation = item.metadata.relation ? ` #${item.metadata.relation}` : "";
console.log(`    → [${item.title}]${relation}${strength}`);

// Children
console.log(`    ↓ [${item.title}] @${item.metadata.type || "unknown"}`);
```

---

### CLI 명령어 등록 (main.ts)

**위치**: `src/cli/main.ts:448-483`

```typescript
program
  .command("fractal")
  .description("Fractal document analysis")
  .option("--validate <file>", "Validate fractal document")
  .option("--graph <file>", "Show document relationships graph")
  .option("--batch <directory>", "Batch validate all documents in directory")
  .option("--format <format>", "Output format (text|json)", "text")
  .option("--local", "Show only local relationships (3-hop)")
  .option("--recursive", "Scan directory recursively")
  .option("-v, --verbose", "Verbose output")
  .action(async (options) => {
    try {
      if (options.validate) {
        await runFractalValidation(options.validate, {
          verbose: options.verbose,
        });
      } else if (options.graph) {
        await runFractalGraph(options.graph, {
          format: options.format,
          local: options.local,
        });
      } else if (options.batch) {
        await runFractalBatchValidation(options.batch, {
          recursive: options.recursive,
        });
      } else {
        console.log(
          "❌ Please specify operation (--validate, --graph, --batch)"
        );
        process.exit(1);
      }
    } catch (error) {
      console.error("❌ Fractal operation failed:", error);
      process.exit(1);
    }
  });
```

**특징**:
- Commander.js 프레임워크 사용
- 옵션 검증: 최소 1개 operation 필수
- 에러 처리: 통합 try-catch로 전역 에러 핸들링

---

## 💡 사용 시나리오

### 1. 단일 문서 작성 후 검증

```bash
# 1. 문서 작성
vim docs/nextFractal/core/new-feature.md

# 2. 검증
npm run cli -- fractal --validate docs/nextFractal/core/new-feature.md

# 3. 에러 발견 시 수정
vim docs/nextFractal/core/new-feature.md

# 4. 재검증
npm run cli -- fractal --validate docs/nextFractal/core/new-feature.md
```

---

### 2. 문서 관계 시각화

```bash
# 관계 그래프 출력
npm run cli -- fractal --graph docs/nextFractal/overview.md

# JSON으로 저장
npm run cli -- fractal --graph docs/nextFractal/overview.md --format json > graph.json

# JSON 데이터 활용 (jq 사용)
npm run cli -- fractal --graph docs/nextFractal/overview.md --format json | jq '.relationships.children'
```

---

### 3. 전체 문서 구조 검증

```bash
# 1. 전체 디렉토리 검증 (재귀)
npm run cli -- fractal --batch docs/nextFractal --recursive

# 2. 에러/경고 확인

# 3. 특정 디렉토리만 재검증
npm run cli -- fractal --batch docs/nextFractal/core
```

---

### 4. CI/CD 파이프라인 통합

```yaml
# .github/workflows/validate-docs.yml
name: Validate Fractal Documents

on:
  push:
    paths:
      - 'docs/nextFractal/**/*.md'
  pull_request:
    paths:
      - 'docs/nextFractal/**/*.md'

jobs:
  validate:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm install
      - run: npm run build
      - name: Validate Fractal Documents
        run: npm run cli -- fractal --batch docs/nextFractal --recursive
```

**특징**:
- 문서 변경 시 자동 검증
- 에러 발견 시 CI 실패 (exit code 1)

---

### 5. Pre-commit Hook

```bash
# .husky/pre-commit
#!/bin/sh
. "$(dirname "$0")/_/husky.sh"

# 변경된 .md 파일 검증
CHANGED_DOCS=$(git diff --cached --name-only --diff-filter=ACM | grep "docs/nextFractal/.*\.md$")

if [ -n "$CHANGED_DOCS" ]; then
  echo "🔍 Validating changed fractal documents..."
  for file in $CHANGED_DOCS; do
    npm run cli -- fractal --validate "$file" || exit 1
  done
fi
```

**특징**:
- 커밋 전 자동 검증
- 변경된 문서만 검증 (성능 최적화)

---

## Troubleshooting #Troubleshooting

### 1. "File not found" 에러

**증상**:
```
❌ Validation failed: Error: ENOENT: no such file or directory
```

**원인**: 파일 경로 오류

**해결**:
```bash
# 절대 경로 사용
npm run cli -- fractal --validate /absolute/path/to/file.md

# 또는 작업 디렉토리 확인
pwd
npm run cli -- fractal --validate docs/nextFractal/overview.md
```

---

### 2. "Please specify operation" 에러

**증상**:
```
❌ Please specify operation (--validate, --graph, --batch)
```

**원인**: 명령어 옵션 누락

**해결**:
```bash
# ❌ 잘못된 사용
npm run cli -- fractal

# ✅ 올바른 사용
npm run cli -- fractal --validate docs/overview.md
npm run cli -- fractal --graph docs/overview.md
npm run cli -- fractal --batch docs/nextFractal
```

---

### 3. JSON 파싱 에러

**증상**:
```
❌ Validation failed: Failed to parse YAML frontmatter
```

**원인**: YAML frontmatter 구문 오류

**해결**:
```yaml
# ❌ 잘못된 frontmatter
---
id fractal-doc  # 콜론 누락
type: guide
---

# ✅ 올바른 frontmatter
---
id: fractal-doc
type: guide
status: stable
---
```

---

### 4. Batch 검증 성능 저하

**증상**: 대량 파일 검증 시 느림

**해결**:
```bash
# 1. 디렉토리 분할 검증
npm run cli -- fractal --batch docs/nextFractal/core
npm run cli -- fractal --batch docs/nextFractal/conventions

# 2. 변경된 파일만 검증 (Git 활용)
for file in $(git diff --name-only | grep ".md$"); do
  npm run cli -- fractal --validate "$file"
done
```

---

## 📊 성능

### 벤치마크

**단일 문서 검증** (평균 100-500 라인):
- 파싱: 5-15ms
- 검증: 2-5ms
- 총 시간: ~20ms

**배치 검증** (25개 문서, 재귀):
- 파일 수집: ~10ms
- 개별 검증: 25 × 20ms = 500ms
- 총 시간: ~510ms

**JSON 출력**:
- 텍스트 출력보다 ~30% 느림 (JSON.stringify 비용)

---

## 🔍 확장 가능성

### 1. 새로운 출력 형식 추가

```typescript
// fractal-handler.ts에 추가
if (options.format === "mermaid") {
  printMermaidGraph(result);
}

function printMermaidGraph(result: any): void {
  console.log("```mermaid");
  console.log("graph TD");

  // Parent
  result.relationships.parent.forEach((item: any) => {
    console.log(`  ${item.title} --> ${result.id}`);
  });

  // Children
  result.relationships.children.forEach((item: any) => {
    console.log(`  ${result.id} --> ${item.title}`);
  });

  console.log("```");
}
```

---

### 2. 커스텀 검증 규칙 추가

```typescript
// FractalRelationshipConfig에 규칙 추가
config.addValidationRule({
  name: "description-required",
  check: (relationships) => {
    return relationships.dependencies.every(
      item => item.metadata.description
    );
  },
  message: "All dependencies must have descriptions",
  level: "warning",
  enabled: true
});
```

---

### 3. 관계 필터링

```bash
# 특정 타입만 표시 (향후 구현)
npm run cli -- fractal --graph docs/overview.md --filter-type specification

# 특정 강도만 표시
npm run cli -- fractal --graph docs/overview.md --filter-strength required
```

---

*Last Updated: 2025-10-13*
