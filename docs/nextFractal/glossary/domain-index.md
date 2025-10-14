---
rdfId: dependency-linker/docs/nextFractal/glossary/domain-index.md
id: glossary-domain-index
type: reference
status: stable
version: 2.1.0
---

# Domain Index - 영역별 용어 색인

프랙탈 용어집의 모든 용어를 도메인(Core, Tags, Parser, Validation, Metadata)과 Nature(Concept, Code, Rule)별로 분류한 색인입니다.

## Parent #Parent

* [Fractal Glossary Index](./README.md) @type:reference !required - 용어집 진입점

---

## Domain별 색인

### Core (핵심 개념 - 5개)

프랙탈 문서 시스템의 기본 개념:
- [Fractal Document](./01-core/fractal-document.md)
- [Frontmatter](./01-core/frontmatter.md)
- [Heading Tag](./01-core/heading-tag.md)
- [Root Document](./01-core/root-document.md)
- [Relationship Tag](./01-core/relationship-tag.md)

### Tags (관계 태그 - 15개)

15개 표준 관계 태그:

**계층 관계**:
- [Parent](./02-tags/parent.md) - 상위 문서 (1)
- [Children](./02-tags/children.md) - 하위 문서 (0..N)

**의존 관계**:
- [Dependencies](./02-tags/dependencies.md) - 의존 문서 (0..N)

**형제 관계**:
- [Siblings.Before](./02-tags/siblings-before.md) - 이전 읽을 문서 (0..N)
- [Siblings.After](./02-tags/siblings-after.md) - 다음 읽을 문서 (0..N)
- [Siblings.Related](./02-tags/siblings-related.md) - 관련 문서 (0..N)

**근원 관계**:
- [Origin](./02-tags/origin.md) - 근원 문서 (0..1)

**구현 관계**:
- [Implements](./02-tags/implements.md) - 구현 대상 명세 (0..N)

**참조 관계**:
- [References](./02-tags/references.md) - 참고 문서 (0..N)

**테스트 관계**:
- [Tests](./02-tags/tests.md) - 테스트 문서 (0..N)

**예제 관계**:
- [Examples](./02-tags/examples.md) - 예제 문서 (0..N)

**명세 관계**:
- [Specifications](./02-tags/specifications.md) - 사양 명세 (0..N)

**사용 관계**:
- [UseCases](./02-tags/usecases.md) - 사용 사례 (0..N)

**요구사항 관계**:
- [Requirements](./02-tags/requirements.md) - 요구사항 문서 (0..N)

**API 관계**:
- [API](./02-tags/api.md) - API 문서 (0..N)

### Parser (파서 시스템 - 4개)

프랙탈 문서 파싱 구현:
- [FractalDocumentAnalyzer](./03-parser/document-analyzer.md) - 문서 분석 엔진
- [FractalHeadingTagParser](./03-parser/heading-tag-parser.md) - 헤딩 태그 파싱
- [FractalRelationshipConfig](./03-parser/relationship-config.md) - 관계 설정 관리
- [DocumentRelationships](./03-parser/document-relationships.md) - 관계 데이터 구조

### Validation (검증 시스템 - 6개)

문서 검증 규칙과 개념:
- [Validation Rule](./04-validation/validation-rule.md) - 검증 규칙 시스템
- [Parent Required](./04-validation/parent-required.md) - 부모 필수 규칙
- [No Circular Dependencies](./04-validation/no-circular-dependencies.md) - 순환 참조 금지
- [Cardinality](./04-validation/cardinality.md) - 관계 카디널리티
- [Bidirectional Consistency](./04-validation/bidirectional-consistency.md) - 양방향 일관성
- [Circular Dependency](./04-validation/circular-dependency.md) - 순환 참조 개념

### Metadata (메타데이터 - 5개)

관계 메타데이터 어노테이션:
- [Type Annotation](./05-metadata/type-annotation.md) - @type 어노테이션
- [Relation Annotation](./05-metadata/relation-annotation.md) - #relation 어노테이션
- [Strength Annotation](./05-metadata/strength-annotation.md) - !strength 어노테이션
- [External Annotation](./05-metadata/external-annotation.md) - @external 어노테이션
- [Relationship Metadata](./05-metadata/relationship-metadata.md) - 메타데이터 시스템

---

## Nature별 색인

### Concept (개념 - 24개)

개념적 정의와 원칙:

**Core Concepts**: Fractal Document, Frontmatter, Heading Tag, Root Document, Relationship Tag

**Relationship Tags**: Parent, Children, Dependencies, Siblings.Before, Siblings.After, Siblings.Related, Origin, Implements, References, Tests, Examples, Specifications, UseCases, Requirements, API (15개)

**Validation Concepts**: Cardinality, Circular Dependency

**Metadata Concepts**: Relationship Metadata

### Code (코드 구현 - 5개)

실제 구현 코드:

**Parser System**: FractalDocumentAnalyzer, FractalHeadingTagParser, FractalRelationshipConfig, DocumentRelationships

**Validation System**: Validation Rule

### Rule (검증 규칙 - 3개)

문서 검증 규칙:
- Parent Required
- No Circular Dependencies
- Bidirectional Consistency

---

## Statistics

| Domain | 용어 수 | 비율 |
|--------|---------|------|
| Core | 5 | 14% |
| Tags | 15 | 43% |
| Parser | 4 | 11% |
| Validation | 6 | 17% |
| Metadata | 5 | 14% |
| **전체** | **35** | **100%** |

| Nature | 용어 수 | 비율 |
|--------|---------|------|
| Concept | 24 | 75% |
| Code | 5 | 16% |
| Rule | 3 | 9% |
| **전체** | **32** | **100%** |

---

*Last Updated: 2025-10-14*
*Total Terms by Domain: Core(5) + Tags(15) + Parser(4) + Validation(6) + Metadata(5) = 35*
*Total Terms by Nature: Concept(24) + Code(5) + Rule(3) = 32*
