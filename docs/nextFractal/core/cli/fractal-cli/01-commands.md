# Fractal CLI Commands Reference

프랙탈 CLI의 모든 명령어에 대한 상세 레퍼런스입니다.

## Parent #Parent

* [Fractal CLI](../fractal-cli.md) @type:specification - CLI 메인 문서

## Dependencies #Dependencies

* [fractal-handler.ts](../../../../../src/cli/handlers/fractal-handler.ts) @type:implementation !required - CLI 핸들러 구현

---

## 📚 명령어 레퍼런스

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

*Last Updated: 2025-10-14*
