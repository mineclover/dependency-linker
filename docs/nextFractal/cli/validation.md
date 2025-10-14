---
rdfId: dependency-linker/docs/nextFractal/cli/validation.md
id: fractal-cli-validation
type: guide
status: stable
version: 1.0.0
---

# Document Validation

프랙탈 문서의 무결성과 규칙 준수를 검증하는 CLI 도구입니다.

## Parent #Parent

* [CLI Tools](./README.md) @type:tools !required - CLI 도구 개요

## Dependencies #Dependencies

* [FractalDocumentAnalyzer](../../../src/parsers/markdown/FractalDocumentAnalyzer.ts) @type:implementation !required - 문서 분석기

---

## Overview #Overview

프랙탈 문서의 구조적 무결성을 검증합니다:

- 🔍 **구조 검증**: Parent 카디널리티, 필수 섹션
- 🔗 **링크 검증**: 깨진 링크 감지
- 🔄 **순환 의존성**: 사이클 탐지
- ⚖️ **양방향 일관성**: Parent-Children 관계

---

## Usage #Usage

### 단일 파일 검증

```bash
npm run cli -- fractal --validate docs/guide.md
```

### 디렉토리 배치 검증

```bash
npm run cli -- fractal --batch docs/ --recursive
```

모든 문서를 재귀적으로 검증하고 에러/경고를 요약합니다.

---

## Validation Rules #ValidationRules

### 1. Parent Cardinality

Parent는 최대 1개만 허용됩니다.

```markdown
# Parent #Parent
* [Overview](../overview.md)  ← OK

# Parent #Parent
* [Overview](../overview.md)
* [Guide](../guide.md)  ← ERROR: 2개
```

### 2. Circular Dependencies

순환 의존성을 감지합니다:

```
A.md → B.md → C.md → A.md  ← ERROR: 사이클!
```

### 3. Broken Links

존재하지 않는 파일 참조:

```markdown
* [Missing](./missing.md)  ← WARNING: 파일 없음
```

---

## Output Example #Output

```
🔍 Validating fractal document: docs/guide.md

✅ Valid fractal document
📄 user-guide (@guide)

  ✅ Structure validation passed
  ✅ No errors found
  ⚠️  1 warning: Optional dependency missing
```

---

*Last Updated: 2025-10-14*
