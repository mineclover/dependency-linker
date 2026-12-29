---
rdfId: dependency-linker/docs/nextFractal/core/tags/pipelines/validation.md
id: validation-pipeline
type: specification
status: stable
version: 1.0.0
---

# Validation Pipeline

전체 문서 그래프 검증 파이프라인

## Parent #Parent

* [Pipelines Overview](../pipelines.md) @type:specification

---

## Overview #Overview

분석된 문서들의 관계 일관성, 순환 의존성, 링크 유효성을 검증합니다.

**목적**: CLI 명령 `--health-check`

**단계**: Build Graph → Detect Cycles → Check Bidirectional → Validate Links → Generate Report

---

*Last Updated: 2025-10-14*
