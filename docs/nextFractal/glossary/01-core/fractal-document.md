---
rdfId: dependency-linker/docs/nextFractal/glossary/core/fractal-document.md
id: term-fractal-document
type: glossary-term
glossary:
  nature: concept
  domain: core
  importance: essential
  aliases:
    - 프랙탈 문서
    - Fractal Doc
---

# Fractal Document

# Parent #Parent

* [Core Concepts](./README.md) @type:reference - Core Concepts

**정의**: 관계 태그를 사용하여 문서 간 연결을 자기 설명적으로 표현하는 마크다운 문서

# Related Terms #RelatedTerms

* [Frontmatter](./frontmatter.md) @type:concept - 메타데이터 블록
* [Heading Tag](./heading-tag.md) @type:concept - 관계 표현 방식
* [Root Document](./root-document.md) @type:concept - Parent 없는 최상위 문서
* [Relationship Tag](./relationship-tag.md) @type:concept - 15개 관계 태그 시스템

# Implementation #Implementation

* [FractalDocumentAnalyzer.ts](../../../../src/parsers/markdown/FractalDocumentAnalyzer.ts) - 프랙탈 문서 분석기
* [FractalHeadingTagParser.ts](../../../../src/parsers/markdown/FractalHeadingTagParser.ts) - 헤딩 태그 파서

# Examples #Examples

```markdown
---
id: example-spec
type: specification
status: stable
version: 1.0.0
---

# Example Specification

프랙탈 문서의 본문 내용입니다.

# Parent #Parent
* [Core System](../core.md) @type:architecture - 상위 시스템

# Children #Children
* [Detail 1](./detail1.md) @type:implementation - 구현 상세
* [Detail 2](./detail2.md) @type:test - 테스트 문서

# Dependencies #Dependencies
* [Type System](./types.md) @type:specification !required - 타입 시스템
```

**핵심 특징**:
1. Frontmatter로 메타데이터 정의
2. Heading 태그로 관계 표현 (#Parent, #Children 등)
3. 자기 설명적 (Self-describing) 구조
4. 파서로 자동 분석 가능

---

*Last Updated: 2025-10-13*
