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
