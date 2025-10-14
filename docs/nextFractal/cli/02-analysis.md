---
rdfId: dependency-linker/docs/nextFractal/cli/analysis.md
id: fractal-cli-analysis
type: guide
status: stable
version: 1.0.0
---

# Document Analysis

프랙탈 문서의 구조와 관계를 분석하는 CLI 도구입니다.

## Parent #Parent

* [CLI Tools](./README.md) @type:tools !required - CLI 도구 개요

## Dependencies #Dependencies

* [FractalDocumentAnalyzer](../../../src/parsers/markdown/FractalDocumentAnalyzer.ts) @type:implementation !required - 문서 분석기
* [FractalHeadingTagParser](../../../src/parsers/markdown/FractalHeadingTagParser.ts) @type:implementation !required - 태그 파서

---

## Overview #Overview

프랙탈 문서를 분석하여 관계와 구조를 추출합니다:

- 📊 **관계 추출**: Parent, Children, Dependencies 등 15개 관계
- 🔍 **검증**: 에러 및 경고 감지
- 📈 **그래프**: 문서 간 의존성 시각화

---

## Usage #Usage

### 단일 파일 분석

```bash
npm run cli -- fractal --analyze docs/guide.md
```

검증 결과 + 관계 그래프를 함께 출력합니다.

### 디렉토리 분석

```bash
npm run cli -- fractal --analyze-dir docs/guides --recursive
```

디렉토리 내 모든 문서를 재귀적으로 분석하고 에러/경고를 요약합니다.

### JSON 출력

```bash
npm run cli -- fractal --analyze docs/guide.md --format json
```

### 문서 관리 컨벤션 추출

```bash
# 기본 출력 경로 (docs/guide/documentation-management.md)
npm run extract:conventions

# 또는 직접 CLI 사용
npm run cli -- fractal --extract-conventions

# 커스텀 출력 경로 지정
npm run cli -- fractal --extract-conventions custom/path.md

# 상세 출력
npm run cli -- fractal --extract-conventions --verbose
```

프로젝트의 여러 문서에서 문서 관리 및 작성 컨벤션을 추출하여 통합 문서를 생성합니다.

**추출 소스**:
- `CLAUDE.md`: 문서 구조, 업데이트 규칙, 검증 체크리스트
- `docs/README.md`: 문서 인덱스 및 구성
- `docs/nextFractal/conventions/`: 프랙탈 문서 컨벤션
  - Heading Tag Convention
  - 6-Layer Structure
  - Numbering Convention (계층 구조 넘버링)
- `docs/guides/fractal-documentation-guide.md`: 프랙탈 문서 작성 가이드
- Frontmatter 명세 및 메타데이터 규칙

**출력**: 모든 컨벤션을 통합한 단일 문서 (`docs/guide/documentation-management.md`)

### 섹션 복잡도 검사

```bash
# 단일 파일 검사
npm run check:section-complexity docs/guide.md

# 디렉토리 배치 검사
npm run check:section-complexity:batch docs/guides --recursive

# 임계값 설정
npm run cli -- fractal --check-section-complexity docs/guide.md \
  --max-lines 150 \
  --max-chars 5000 \
  --max-list-items 30

# JSON 출력
npm run cli -- fractal --check-section-complexity docs/guide.md --format json

# Verbose 모드
npm run cli -- fractal --check-section-complexity docs/guide.md --verbose
```

프랙탈 문서의 각 섹션에 과도한 내용이 있는지 검토합니다.

**검사 항목**:
- **줄 수**: 기본 100줄 초과 시 경고/에러
- **문자 수**: 기본 3000자 초과 시 경고/에러
- **리스트 항목 수**: 기본 20개 초과 시 경고/에러

**심각도 수준**:
- Warning: 임계값 초과
- Error: 임계값 1.5배 초과 (리팩토링 필요)

**배치 검사 출력**: 심각도 순으로 정렬된 파일 목록 및 전체 통계

---

## Output Example #Output

```
🔍 Validating fractal document: docs/guide.md

✅ Valid fractal document
📄 user-guide (@guide)

  ✅ Structure validation passed
  ✅ No errors found
  ⚠️  1 warning found

📄 user-guide (@guide)

     ↑
  [Overview] @guide

  ┌────────────────────────────┐
  │  user-guide                │ ⬅️ HERE
  └────────────────────────────┘

  Dependencies:
    → [Utils] #uses !required
    → [Types] #defines !optional

  Children:
    ↓ [Chapter 1] @guide
    ↓ [Chapter 2] @guide
```

---

*Last Updated: 2025-10-14*
