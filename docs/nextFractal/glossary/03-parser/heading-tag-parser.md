---
rdfId: dependency-linker/docs/nextFractal/glossary/parser/heading-tag-parser.md
id: term-fractal-heading-tag-parser
type: glossary-term
glossary:
  nature: code
  domain: parser
  importance: important
  aliases:
    - FractalHeadingTagParser
    - 헤딩 태그 파서
    - Heading Tag Parser
---

# FractalHeadingTagParser

# Parent #Parent

* [Parser System](./README.md) @type:reference - Parser System


**정의**: 마크다운에서 Heading 태그를 추출하는 파서 클래스

# Related Terms #RelatedTerms

* [FractalDocumentAnalyzer](./document-analyzer.md) @type:code - 내부에서 사용
* [Heading Tag](../core/heading-tag.md) @type:concept - 파싱 대상

# Implementation #Implementation

* [FractalHeadingTagParser.ts](../../../../src/parsers/markdown/FractalHeadingTagParser.ts)

**기능**:
- 헤딩 + 해시태그 패턴 인식
- 코드 펜스 내부 무시
- 섹션 추출

**패턴**: `^(#{1,6})\s+(.+?)\s+#(\S+)\s*$`

---

*Last Updated: 2025-10-13*
