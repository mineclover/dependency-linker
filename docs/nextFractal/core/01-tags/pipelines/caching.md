---
rdfId: dependency-linker/docs/nextFractal/core/tags/pipelines/caching.md
id: caching-pipeline
type: specification
status: stable
version: 1.0.0
---

# Caching Pipeline

캐시 기반 분석 파이프라인

## Parent #Parent

* [Pipelines Overview](../pipelines.md) @type:specification

---

## Overview #Overview

파일 수정 시간 기반으로 캐시를 관리하여 반복 분석을 고속화합니다.

**목적**: 대규모 문서 시스템, 반복 분석

**단계**: Check Modified → Load Cache → Compare → Analyze (if needed) → Store Cache

---

*Last Updated: 2025-10-14*
