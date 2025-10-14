---
rdfId: dependency-linker/docs/nextFractal/glossary/validation/validation-rule.md
id: term-validation-rule
type: glossary-term
glossary:
  nature: code
  domain: validation
  importance: important
  aliases:
    - Validation Rule
    - 검증 규칙
    - VR
---

# Validation Rule

# Parent #Parent

* [Validation System](./README.md) @type:reference - Validation System


**정의**: 프랙탈 문서의 구조와 관계를 검증하는 규칙 (10개 표준 규칙)

# Related Terms #RelatedTerms

* [FractalDocumentAnalyzer](../parser/document-analyzer.md) @type:code - 검증 규칙 실행
* [FractalRelationshipConfig](../parser/relationship-config.md) @type:code - 규칙 등록/관리

# Implementation #Implementation

* [FractalDocumentAnalyzer.ts](../../../../src/parsers/markdown/FractalDocumentAnalyzer.ts)

**10개 표준 규칙**:
1. parent-required (Root 제외 Parent 필수)
2. no-circular-dependencies (순환 금지)
3. bidirectional-consistency (양방향 일관성)
4. cardinality (카디널리티 검사)
5. valid-links (링크 유효성)
6. feature-requirements (feature 타입은 Requirements 필수)
7. api-documentation (api 태그 있으면 API 문서 필수)
8. external-domain (external 어노테이션은 도메인 필수)
9. strength-valid (strength는 required/recommended/optional만)
10. relation-type-consistency (관계 타입 일관성)

---

*Last Updated: 2025-10-13*
