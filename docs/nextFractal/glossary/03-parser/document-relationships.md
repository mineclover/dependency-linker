---
rdfId: dependency-linker/docs/nextFractal/glossary/parser/document-relationships.md
id: term-document-relationships
type: glossary-term
glossary:
  nature: code
  domain: parser
  importance: important
  aliases:
    - DocumentRelationships
    - 문서 관계 인터페이스
    - DR
---

# DocumentRelationships

# Parent #Parent

* [Parser System](./README.md) @type:reference - Parser System


**정의**: 문서의 모든 관계를 담는 TypeScript 인터페이스 (15개 필드)

# Related Terms #RelatedTerms

* [FractalDocumentAnalyzer](./document-analyzer.md) @type:code - 출력 타입
* [Relationship Tag](../core/relationship-tag.md) @type:concept - 15개 관계

# Implementation #Implementation

* [FractalDocumentAnalyzer.ts](../../../../src/parsers/markdown/FractalDocumentAnalyzer.ts)

**필드 (15개)**:
```typescript
{
  parent: RelationshipItem[];
  children: RelationshipItem[];
  dependencies: RelationshipItem[];
  siblingsBefore: RelationshipItem[];
  siblingsAfter: RelationshipItem[];
  siblingsRelated: RelationshipItem[];
  origin: RelationshipItem[];
  implements: RelationshipItem[];
  references: RelationshipItem[];
  tests: RelationshipItem[];
  examples: RelationshipItem[];
  specifications: RelationshipItem[];
  useCases: RelationshipItem[];
  requirements: RelationshipItem[];
  api: RelationshipItem[];
}
```

---

*Last Updated: 2025-10-13*
