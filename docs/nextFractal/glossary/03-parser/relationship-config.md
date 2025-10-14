---
rdfId: dependency-linker/docs/nextFractal/glossary/parser/relationship-config.md
id: term-fractal-relationship-config
type: glossary-term
glossary:
  nature: code
  domain: parser
  importance: important
  aliases:
    - FractalRelationshipConfig
    - 관계 설정
    - Relationship Config
---

# FractalRelationshipConfig

# Parent #Parent

* [Parser System](./README.md) @type:reference - Parser System


**정의**: 관계 타입과 검증 규칙을 관리하는 설정 시스템

# Related Terms #RelatedTerms

* [FractalDocumentAnalyzer](./document-analyzer.md) @type:code - 설정 사용
* [Relationship Tag](../core/relationship-tag.md) @type:concept - 15개 타입 등록

# Implementation #Implementation

* [FractalRelationshipConfig.ts](../../../../src/parsers/markdown/FractalRelationshipConfig.ts)

**관리 항목**:
- RelationshipTypeConfig (관계 타입 15개)
- MetadataParser (메타데이터 파서)
- ValidationRule (검증 규칙 10개)

---

*Last Updated: 2025-10-13*
