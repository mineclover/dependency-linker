---
rdfId: dependency-linker/docs/nextFractal/core/tags/pipelines/batch-analysis.md
id: batch-analysis-pipeline
type: specification
status: stable
version: 1.0.0
---

# Batch Analysis Pipeline

디렉토리 전체 분석 파이프라인

## Parent #Parent

* [Pipelines Overview](../pipelines.md) @type:specification

## Dependencies #Dependencies

* [Document Analysis Pipeline](./document-analysis.md) @type:specification
* [Functions](../functions.md) @type:specification
* [Effects](../effects.md) @type:specification

---

## Overview #Overview

디렉토리 내 모든 마크다운 문서를 병렬로 분석하고 전체 의존성 그래프를 구축합니다.

**목적**: CLI 명령 `--batch`, 전체 프로젝트 분석

**단계**:
1. List Files (Effect)
2. Parallel Analysis (Pipeline)
3. Build Graph (Function)
4. Detect Cycles (Function)
5. Generate Report (Function)

---

## Signature #Signature

```typescript
async function analyzeDirectory(
  dirPath: string,
  options: BatchAnalysisOptions
): Promise<BatchAnalysisResult>
```

**Key Options**:
- `recursive`: 재귀 탐색
- `concurrency`: 병렬 실행 수 (기본: 5)

---

## UsageExamples #UsageExamples

```typescript
// 단일 레벨
const result = await analyzeDirectory("./docs", {
  recursive: false
});

// 재귀 + 병렬 10개
const result = await analyzeDirectory("./docs", {
  recursive: true,
  concurrency: 10,
  validateLinks: true
});

console.log(`Analyzed ${result.summary.totalDocuments} documents`);
console.log(`Found ${result.cycles.length} circular dependencies`);
```

---

*Last Updated: 2025-10-14*
