---
rdfId: dependency-linker/docs/nextFractal/core/tags/pipelines.md
---

# Tag System Pipelines (Layer 5: Orchestration)

**레이어 정의**: 오케스트레이션 - "어떻게 조합"하여 실행하는가

**의존성**: contracts.md, types.md, functions.md, effects.md

**피의존성**: flows.md

---

# Parent #Parent

* [Tag System Overview](./README.md) @type:specification

# Dependencies #Dependencies

* [Contracts](./contracts.md) @type:specification - 태그 인터페이스 정의
* [Types](./types.md) @type:specification - 데이터 모델
* [Functions](./functions.md) @type:specification - 순수 로직
* [Effects](./effects.md) @type:specification - 부수효과

# Children #Children

* [Document Analysis Pipeline](./pipelines/document-analysis.md) @type:specification
* [Batch Analysis Pipeline](./pipelines/batch-analysis.md) @type:specification
* [Validation Pipeline](./pipelines/validation.md) @type:specification
* [Caching Pipeline](./pipelines/caching.md) @type:specification
* [Report Generation Pipeline](./pipelines/report-generation.md) @type:specification
* [Incremental Analysis Pipeline](./pipelines/incremental-analysis.md) @type:specification
* [Error Recovery Patterns](./pipelines/error-recovery.md) @type:specification

---

## Overview #Overview

이 문서는 Fractal Document System의 **파이프라인(Pipelines)**을 명세합니다.

**핵심 특징**:
- Effect + Function 조합 (Composition)
- 다단계 워크플로우 (Multi-Step Workflow)
- 에러 처리 (Error Handling)
- 상태 전달 (State Passing)

**Layer 구분**: Layer 3 (functions) + Layer 4 (effects) → Layer 5 (pipelines)

---

## PipelineList #PipelineList

| Pipeline | 목적 | CLI 명령 |
|----------|------|----------|
| [Document Analysis](./pipelines/document-analysis.md) | 단일 문서 분석 | `--validate` |
| [Batch Analysis](./pipelines/batch-analysis.md) | 디렉토리 일괄 분석 | `--batch` |
| [Validation](./pipelines/validation.md) | 문서 그래프 검증 | `--health-check` |
| [Caching](./pipelines/caching.md) | 캐시 기반 분석 | `--cache` |
| [Report Generation](./pipelines/report-generation.md) | 분석 리포트 생성 | N/A |
| [Incremental Analysis](./pipelines/incremental-analysis.md) | 증분 분석 | Watch mode |
| [Error Recovery](./pipelines/error-recovery.md) | 에러 복구 패턴 | N/A |

---

## UsageExamples #UsageExamples

```bash
# 단일 문서 분석
npm run cli -- fractal --validate docs/feature.md

# 전체 분석
npm run cli -- fractal --batch docs/ --recursive

# Health check
npm run cli -- fractal --health-check docs/
```

```typescript
// Programmatic usage
import { analyzeDocument, analyzeDirectory } from "./pipelines";

const result = await analyzeDocument("./docs/feature.md");
const batch = await analyzeDirectory("./docs", { recursive: true });
```

---

*Last Updated: 2025-10-14*
*Layer: 5 (Pipelines)*
*Dependencies: contracts.md, types.md, functions.md, effects.md*
