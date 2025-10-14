---
rdfId: dependency-linker/docs/nextFractal/glossary/parser/document-analyzer.md
id: term-fractal-document-analyzer
type: glossary-term
glossary:
  nature: code
  domain: parser
  importance: important
  aliases:
    - FractalDocumentAnalyzer
    - 프랙탈 문서 분석기
    - FDA
---

# FractalDocumentAnalyzer

# Parent #Parent

* [Parser System](./README.md) @type:reference - Parser System


**정의**: 프랙탈 마크다운 문서를 파싱하고 관계를 추출하는 핵심 분석 클래스

# Related Terms #RelatedTerms

* [FractalHeadingTagParser](./heading-tag-parser.md) @type:code - 헤딩 태그 파서 (내부 사용)
* [FractalRelationshipConfig](./relationship-config.md) @type:code - 관계 설정 (내부 사용)
* [DocumentRelationships](./document-relationships.md) @type:code - 출력 인터페이스
* [Fractal Document](../core/fractal-document.md) @type:concept - 분석 대상

# Implementation #Implementation

* [FractalDocumentAnalyzer.ts](../../../../src/parsers/markdown/FractalDocumentAnalyzer.ts) - 메인 클래스

**주요 메서드**:

```typescript
async analyze(
  markdown: string,
  filePath: string
): Promise<FractalAnalysisResult>
```

**기능**:
1. **Frontmatter 추출**: gray-matter 라이브러리 사용
2. **Heading 태그 파싱**: FractalHeadingTagParser로 관계 섹션 추출
3. **관계 항목 추출**: 마크다운 링크 파싱
4. **메타데이터 파싱**: @type, #relation, !strength 어노테이션
5. **검증 규칙 실행**: 10개 검증 규칙 적용

# Examples #Examples

```typescript
import { FractalDocumentAnalyzer } from './FractalDocumentAnalyzer';

const analyzer = new FractalDocumentAnalyzer();
const result = await analyzer.analyze(markdownContent, filePath);

// 메타데이터
console.log(result.metadata.id);           // "example-doc"
console.log(result.metadata.type);         // "specification"

// 관계
console.log(result.relationships.parent);  // [{ title: "Core", path: "../core.md", ... }]
console.log(result.relationships.children); // [...]

// 검증 결과
console.log(result.validationResults);     // [{ ruleName: "parent-required", passed: true, ... }]
```

**출력 인터페이스**:

```typescript
interface FractalAnalysisResult {
  metadata: FrontmatterMetadata;
  relationships: DocumentRelationships;  // 15개 관계 타입
  validationResults: ValidationResult[];
  sections: Section[];
}
```

---

*Last Updated: 2025-10-13*
