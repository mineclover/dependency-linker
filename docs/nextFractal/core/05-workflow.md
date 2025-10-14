---
rdfId: dependency-linker/docs/nextFractal/core/workflow.md
id: fractal-workflow
type: guide
status: stable
version: 1.0.0
---

# Workflow

Complete workflow for fractal document authoring and management.

# Parent #Parent

* [Overview](../overview.md) @type:guide - 프랙탈 문서 구조 개요

# Dependencies #Dependencies

* [Symbol System](./02-symbol-system.md) @type:feature !required - 심볼 시스템
* [Hierarchy Management](./09-hierarchy-management.md) @type:feature !recommended - 계층 관리

# Siblings.Related #Siblings.Related

* [Template](./03-template.md) @type:template #relation:complementary - 문서 템플릿
* [Core Principles](./04-core-principles.md) @type:guide #relation:complementary - 핵심 원칙

## Process

Five stages: Define topic → Create experimental symbols (#labs) → Stabilize (remove tag) → Generate symbol index (symbol.md) → Extend features (as needed).

## Stage 1: Define Topic

Answer: What to document? Why needed? Who reads it? How structured?

Scope: Feature (specific), Module (grouped), System (entire).

## Stage 2: Create Experimental Symbols

Mark uncertain concepts with `#labs` tag. Use when exploring alternatives, awaiting feedback, or needing validation.

## Stage 3: Stabilize

Remove `#labs` when finalized. Update dependent documents, move to Stable in symbol.md, link to implementation code.

## Stage 4: Generate Symbol Index

Auto-generate `symbol.md` to index all symbols by path. Sections: Labs, Stable (organized by Contracts/Types/Functions).

Purpose: Detect duplicates, view all symbols, track locations, manage state.

## Stage 5: Extend Features

Create subdirectories when files exceed 500 lines, features group conceptually, or advanced capabilities needed.

Maintain fractal structure: Same organization (contracts/types/functions/symbol.md) at all levels.

## Iteration

Continuous cycle: Topic → Labs → Stabilize → Index → Extend. Version documents (1.0.0, 1.1.0, 2.0.0).

---

*Last Updated: 2025-10-14*
