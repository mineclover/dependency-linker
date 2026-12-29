---
rdfId: dependency-linker/docs/nextFractal/core/tags/pipelines/incremental-analysis.md
id: incremental-analysis-pipeline
type: specification
status: stable
version: 1.0.0
---

# Incremental Analysis Pipeline

변경된 문서만 재분석 파이프라인

## Parent #Parent

* [Pipelines Overview](../pipelines.md) @type:specification

---

## Overview #Overview

이전 분석 상태와 비교하여 변경/추가/삭제된 파일만 재분석합니다.

**목적**: Watch mode, 지속적 검증

**단계**: List Files → Load Previous State → Detect Changes → Analyze Changed → Update State

---

*Last Updated: 2025-10-14*
