---
rdfId: dependency-linker/docs/nextFractal/core/symbol-system.md
id: fractal-symbol-system
type: feature
status: stable
version: 1.0.0
---

# Symbol System

Define and reference symbols in fractal documents.

# Parent #Parent

* [Overview](../overview.md) @type:guide - 프랙탈 문서 구조 개요

# Dependencies #Dependencies

* [Template](./03-template.md) @type:template !required - 템플릿 구조
* [Parser Implementation](./07-parser-implementation.md) @type:specification !required - 문서 분석 파서

# Siblings.Related #Siblings.Related

* [Hierarchy Management](./09-hierarchy-management.md) @type:feature #relation:complementary - 계층 관리 시스템
* [Workflow](./05-workflow.md) @type:guide #relation:complementary - 작업 흐름

# References #References

* [Markdown Anchors](https://commonmark.org/) @external:specification - Markdown 앵커 명세

## Symbol Reference

Use markdown headings as symbols. Headings auto-generate anchors: lowercase, spaces become hyphens, special characters removed.

See [example/](../../example/) for usage demonstrations.

## Labs Tag System

Mark exploratory symbols with `#labs`. Reference: `[Symbol](./file.md#symbolname%20#labs)` (URL-encoded).

Stabilization removes `#labs` tag, updates dependent documents, moves from Labs to Stable in symbol.md index.

## Symbol Index

Auto-generate `symbol.md` to index all symbols by path. Sections: Labs (experimental), Stable (finalized).

Purpose: Detect duplicates, track locations, distinguish experimental vs stable.

## Core Values

Explicit exposure: Export/import pattern for documents.
Experimentation: `#labs` marks exploratory phase.
Auto-indexing: Track all symbols automatically.
Hierarchical: Navigate via relative paths.

---

*Last Updated: 2025-10-14*
