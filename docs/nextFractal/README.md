---
rdfId: dependency-linker/docs/nextFractal/README.md
id: fractal-document-system
title: Fractal Document System
type: guide
status: stable
version: 2.0.0
---

# Fractal Document Structure Overview

Core concepts and philosophy of the fractal document system.

# Parent #Parent

* [Documentation Hub](../README.md) @type:index !required - 프로젝트 전체 문서 인덱스

# Children #Children

* [Core System](./core/README.md) @type:architecture !required - 핵심 시스템 (심볼, 계층, 원칙, 템플릿)
* [Conventions](./conventions/README.md) @type:convention !required - 문서 작성 컨벤션
* [CLI Tools](./cli/README.md) @type:tools !optional - 명령줄 도구
* [Features](./features/README.md) @type:features !optional - 확장 기능
* [Examples](./example/README.md) @type:examples !recommended - 실제 적용 예시
* [Glossary](./glossary/README.md) @type:reference !optional - 용어 정의 (35개)

# Dependencies #Dependencies

* [Parser Implementation](./core/07-parser-implementation.md) @type:specification !required - 문서 분석 파서 명세

# Siblings.Related #Siblings.Related

* [6-Layer Structure](./conventions/02-6-layer-structure.md) @type:convention #relation:complementary - Software architecture용 컨벤션

# References #References

* [Markdown Specification](https://commonmark.org/) @external:specification - Markdown 명세
* [YAML Specification](https://yaml.org/spec/) @external:specification - YAML 명세

## What is Fractal Documentation

Self-similar document system with explicit dependency tracking.

Key concepts:
- Hierarchical detail: General above, specific below
- Symbol points: Abstraction levels for comprehension
- Dynamic evolution: Refactor documents like code

## System Components

Core features: Symbol System, Hierarchy Management, Workflow, Core Principles

Templates: Template, Template Guide, Metadata Annotations

See Children section above for detailed links.

## Problems Solved

1. Unclear document relationships → Symbol reference system
2. Knowledge reuse barriers → Dynamic hierarchy adjustment
3. Exploration vs implementation confusion → `#labs` tags
4. Inconsistent abstraction levels → Symbol point standards
5. Scalability limits → Fractal structure

## Getting Started

1. Learn template: [Template Guide](./core/template-guide.md)
2. Review examples: [Example](./example/README.md)
3. Create first document: [Template](./core/template.md)
4. Apply workflow: [Workflow](./core/workflow.md)

---

*Last Updated: 2025-10-14*
