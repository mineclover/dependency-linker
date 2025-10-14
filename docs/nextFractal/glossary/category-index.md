---
rdfId: dependency-linker/docs/nextFractal/glossary/category-index.md
id: glossary-category-index
type: reference
status: stable
version: 2.1.0
---

# Category Index - 중요도별 용어 색인

프랙탈 용어집의 모든 용어를 중요도(Essential, Important, Reference) 카테고리로 분류한 색인입니다.

## Parent #Parent

* [Fractal Glossary Index](./README.md) @type:reference !required - 용어집 진입점

---

## Essential Terms (필수 - 8개)

시스템 이해에 필수적인 핵심 개념:

### Core Concepts (핵심 개념)
- [Fractal Document](./01-core/fractal-document.md) - 프랙탈 문서 자체
- [Root Document](./01-core/root-document.md) - 최상위 문서

### Relationship Tags (관계 태그)
- [Parent](./02-tags/parent.md) - 상위 문서 (카디널리티: 1)

### Validation Rules (검증 규칙)
- [Parent Required](./04-validation/parent-required.md) - 부모 필수 규칙
- [No Circular Dependencies](./04-validation/no-circular-dependencies.md) - 순환 참조 금지

---

## Important Terms (중요 - 19개)

자주 사용되는 주요 개념:

### Core Concepts
- [Frontmatter](./01-core/frontmatter.md) - YAML 메타데이터
- [Heading Tag](./01-core/heading-tag.md) - 헤딩 기반 관계 표현
- [Relationship Tag](./01-core/relationship-tag.md) - 15개 관계 태그 시스템

### Relationship Tags
- [Children](./02-tags/children.md) - 하위 문서 (0..N)
- [Dependencies](./02-tags/dependencies.md) - 의존 문서 (0..N)
- [Siblings.Before](./02-tags/siblings-before.md) - 이전 읽을 문서
- [Siblings.After](./02-tags/siblings-after.md) - 다음 읽을 문서
- [Siblings.Related](./02-tags/siblings-related.md) - 관련 문서
- [Origin](./02-tags/origin.md) - 근원 문서 (0..1)
- [Implements](./02-tags/implements.md) - 구현 대상 (0..N)
- [Tests](./02-tags/tests.md) - 테스트 문서 (0..N)
- [Specifications](./02-tags/specifications.md) - 사양 명세 (0..N)
- [Requirements](./02-tags/requirements.md) - 요구사항 (0..N)
- [API](./02-tags/api.md) - API 문서 (0..N)

### Parser System
- [FractalDocumentAnalyzer](./03-parser/document-analyzer.md) - 문서 분석기
- [FractalHeadingTagParser](./03-parser/heading-tag-parser.md) - 헤딩 태그 파서
- [FractalRelationshipConfig](./03-parser/relationship-config.md) - 관계 설정
- [DocumentRelationships](./03-parser/document-relationships.md) - 관계 인터페이스

### Validation
- [Validation Rule](./04-validation/validation-rule.md) - 검증 규칙 시스템
- [Cardinality](./04-validation/cardinality.md) - 카디널리티
- [Bidirectional Consistency](./04-validation/bidirectional-consistency.md) - 양방향 일관성
- [Circular Dependency](./04-validation/circular-dependency.md) - 순환 참조

### Metadata
- [Type Annotation](./05-metadata/type-annotation.md) - @type 어노테이션
- [Strength Annotation](./05-metadata/strength-annotation.md) - !strength 어노테이션
- [Relationship Metadata](./05-metadata/relationship-metadata.md) - 관계 메타데이터 시스템

---

## Reference Terms (참고 - 8개)

선택적으로 참고 가능한 용어:

### Relationship Tags
- [Examples](./02-tags/examples.md) - 예제 문서 (0..N)
- [References](./02-tags/references.md) - 참고 문서 (0..N)
- [UseCases](./02-tags/usecases.md) - 사용 사례 (0..N)

### Metadata
- [Relation Annotation](./05-metadata/relation-annotation.md) - #relation 어노테이션
- [External Annotation](./05-metadata/external-annotation.md) - @external 어노테이션

---

## Statistics

| 카테고리 | 현재 | 비율 |
|----------|------|------|
| **Essential** | 8 | 23% |
| **Important** | 19 | 54% |
| **Reference** | 8 | 23% |
| **전체** | **35** | **100%** |

---

*Last Updated: 2025-10-14*
*Total Terms by Importance: Essential(8) + Important(19) + Reference(8) = 35*
