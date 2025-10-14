---
rdfId: dependency-linker/docs/nextFractal/glossary/metadata/relationship-metadata.md
id: term-relationship-metadata
type: glossary-term
glossary:
  nature: concept
  domain: metadata
  importance: important
  aliases:
    - Relationship Metadata
    - 관계 메타데이터
    - Link Metadata
---

# Relationship Metadata

# Parent #Parent

* [Metadata System](./README.md) @type:reference - Metadata System


**정의**: 관계 항목에 추가 정보를 부여하는 어노테이션 시스템 (4종)

# Related Terms #RelatedTerms

* [Type Annotation](./type-annotation.md) @type:concept - @type:value
* [Relation Annotation](./relation-annotation.md) @type:concept - #relation:value
* [Strength Annotation](./strength-annotation.md) @type:concept - !strength
* [External Annotation](./external-annotation.md) @type:concept - @external:domain

# Implementation #Implementation

* [FractalDocumentAnalyzer.ts](../../../../src/parsers/markdown/FractalDocumentAnalyzer.ts)

**4종 메타데이터**:
```markdown
[Link](./path.md) @type:concept - 타입 명시
[Link](./path.md) #relation:uses - 관계 성격
[Link](./path.md) !required - 필수성 강도
[Link](https://external.com) @external:official - 외부 도메인
```

**복합 사용**:
```markdown
[TypeScript](./ts.md) @type:language !required - 필수 언어
[React Docs](https://react.dev) @external:official !recommended - 권장 공식 문서
```

**파싱**: 정규식으로 각 어노테이션 추출 후 RelationshipItem 객체에 저장

---

*Last Updated: 2025-10-13*
