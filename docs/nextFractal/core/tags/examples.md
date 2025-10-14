---
rdfId: dependency-linker/docs/nextFractal/core/tags/examples.md
id: fractal-tag-examples
type: specification
status: stable
version: 1.0.0
---

# Examples Tag

Define relationships to usage examples and demo code.

# Parent #Parent

* [Tag System](./README.md) @type:specification - 태그 시스템

# Dependencies #Dependencies

* [FractalRelationshipConfig.ts](../../../../src/parsers/markdown/FractalRelationshipConfig.ts) @type:implementation !required - 설정 파일에 등록 필요

# Siblings.Related #Siblings.Related

* [Tests Tag](./tests.md) @type:specification #relation:complementary - 테스트 태그와 함께 사용

---

## Overview #Overview

Link example code for human understanding.

Tests verify automatically. Examples explain for humans. Tests use `.test.ts` format, examples use `.md` with explanations.

---

## Specification #Specification

Field: `examples` | Tag: `Examples` | Cardinality: `0..N` | Recommended for feature documents.

---

## Usage Patterns #Examples

See [../../example/](../../example/) for example document structures.

---

## ValidationRules #ValidationRules

Feature documents should include examples. See validation implementation in FractalRelationshipConfig.ts.


---

## CodeIntegration #CodeIntegration

See src/parsers/markdown/FractalRelationshipConfig.ts and FractalDocumentAnalyzer.ts for implementation.


---

*Last Updated: 2025-10-14*
