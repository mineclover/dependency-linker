---
rdfId: dependency-linker/docs/nextFractal/glossary/README.md
id: fractal-glossary-index
type: reference
status: stable
version: 2.1.0
---

# 프랙탈 용어집 (Fractal Glossary)

프랙탈 문서 시스템의 모든 용어를 문서 단위로 관리합니다. 각 용어는 독립적인 프랙탈 문서입니다.

**통계**: 35개 용어 등록 (Essential: 8개, Important: 19개, Reference: 8개)

## Parent #Parent

* [Fractal Document Overview](../overview.md) @type:guide !required - 프랙탈 문서 시스템 개요

## Children #Children

* [Core Concepts](./01-core/README.md) @type:reference - 핵심 개념 (5개)
* [Relationship Tags](./02-tags/README.md) @type:reference - 관계 태그 (15개)
* [Parser System](./03-parser/README.md) @type:reference - 파서 시스템 (4개)
* [Validation System](./04-validation/README.md) @type:reference - 검증 시스템 (6개)
* [Metadata System](./05-metadata/README.md) @type:reference - 메타데이터 (5개)

## Dependencies #Dependencies

* [Tag System](../core/01-tags/README.md) @type:specification !required - 15개 태그 정의
* [Core System](../core/README.md) @type:architecture !required - 핵심 시스템

## Siblings.Related #Siblings.Related

* [Core System](../core/README.md) @type:architecture #relation:complementary - 핵심 시스템
* [Conventions](../conventions/README.md) @type:convention #relation:complementary - 컨벤션 시스템

## References #References

* [Markdown Specification](https://commonmark.org/) @external:specification - Markdown 링크 명세
* [YAML Specification](https://yaml.org/spec/) @external:specification - Frontmatter 명세

---

## Quick Navigation #Navigation

### 🔍 검색 방법

**Alias로 검색** (한글/영문/약어):
* [Alias Index](./alias-index.md) - 105개 별칭으로 검색 가능

**카테고리별 검색** (Essential/Important/Reference):
* [Category Index](./category-index.md) - 중요도별 분류

**Domain별 검색** (Core/Tags/Parser/Validation/Metadata):
* [Domain Index](./domain-index.md) - 영역별 + Nature별 분류

**사용 가이드**:
* [Usage Guide](./usage-guide.md) - 검색 방법 및 신규 용어 추가 가이드

---

## Term Categories

### Essential (8개)
시스템 이해에 필수적인 핵심 개념
* [Fractal Document](./01-core/fractal-document.md) - 프랙탈 문서 자체
* [Root Document](./01-core/root-document.md) - 최상위 문서
* [Parent](./02-tags/parent.md) - 상위 문서 태그 (카디널리티: 1)
* [Parent Required](./04-validation/parent-required.md) - 부모 필수 규칙
* [No Circular Dependencies](./04-validation/no-circular-dependencies.md) - 순환 참조 금지
* **More**: [Category Index](./category-index.md#essential-terms-필수---8개)

### Important (19개)
자주 사용되는 주요 개념
* [Frontmatter](./01-core/frontmatter.md), [Heading Tag](./01-core/heading-tag.md), [Relationship Tag](./01-core/relationship-tag.md)
* 13개 관계 태그: [Children](./02-tags/children.md), [Dependencies](./02-tags/dependencies.md), [Siblings.*](./02-tags/), ...
* 4개 파서: [FractalDocumentAnalyzer](./03-parser/document-analyzer.md), ...
* 3개 검증: [Validation Rule](./04-validation/validation-rule.md), [Cardinality](./04-validation/cardinality.md), ...
* 3개 메타데이터: [Type Annotation](./05-metadata/type-annotation.md), ...
* **Full List**: [Category Index](./category-index.md#important-terms-중요---19개)

### Reference (8개)
선택적으로 참고 가능한 용어
* [Examples](./02-tags/examples.md), [References](./02-tags/references.md), [UseCases](./02-tags/usecases.md)
* [Relation Annotation](./05-metadata/relation-annotation.md), [External Annotation](./05-metadata/external-annotation.md)
* **Full List**: [Category Index](./category-index.md#reference-terms-참고---8개)

---

## Statistics #Statistics

| 카테고리 | 현재 | 비율 |
|----------|------|------|
| **Essential** | 8 | 23% |
| **Important** | 19 | 54% |
| **Reference** | 8 | 23% |
| **전체** | **35** | **100%** |

| Domain | 용어 수 | 비율 |
|--------|---------|------|
| Core | 5 | 14% |
| Tags | 15 | 43% |
| Parser | 4 | 11% |
| Validation | 6 | 17% |
| Metadata | 5 | 14% |

**Full Domain Breakdown**: [Domain Index](./domain-index.md)

---

## Development Status

### Phase 1: 핵심 용어 (완료 - 35/35) ✅
- [x] Fractal Document
- [x] Frontmatter
- [x] Heading Tag
- [x] Root Document
- [x] Relationship Tag
- [x] 15개 관계 태그
- [x] 4개 파서 시스템
- [x] 6개 검증 시스템
- [x] 5개 메타데이터

### Phase 2: 자동화 (예정)
GlossaryIndexGenerator 구현하여 색인 자동 생성

---

*Last Updated: 2025-10-14*
*Total Terms: 35 (Essential: 8, Important: 19, Reference: 8)*
*Auto-generation planned: GlossaryIndexGenerator*
