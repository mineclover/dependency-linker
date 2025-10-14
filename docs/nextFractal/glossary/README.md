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

# Children #Children

* [Core Concepts](./core/README.md) @type:reference - 핵심 개념 (5개)
* [Relationship Tags](./tags/README.md) @type:reference - 관계 태그 (15개)
* [Parser System](./parser/README.md) @type:reference - 파서 시스템 (4개)
* [Validation System](./validation/README.md) @type:reference - 검증 시스템 (6개)
* [Metadata System](./metadata/README.md) @type:reference - 메타데이터 (5개)

# Dependencies #Dependencies

* [Tag System](../core/tags/README.md) @type:specification !required - 15개 태그 정의
* [Core System](../core/README.md) @type:architecture !required - 핵심 시스템

# Siblings.Related #Siblings.Related

* [Core System](../core/README.md) @type:architecture #relation:complementary - 핵심 시스템
* [Conventions](../conventions/README.md) @type:convention #relation:complementary - 컨벤션 시스템

# References #References

* [Markdown Specification](https://commonmark.org/) @external:specification - Markdown 링크 명세
* [YAML Specification](https://yaml.org/spec/) @external:specification - Frontmatter 명세

---

## 🔍 Alias 색인

**사용법**: 한글, 영문, 약어 어떤 표기로든 검색 가능합니다.

### A
- **API** → [API](./tags/api.md)
- **API Tag** → [API](./tags/api.md)
- **API 문서 태그** → [API](./tags/api.md)

### B
- **Bidirectional Consistency** → [Bidirectional Consistency](./validation/bidirectional-consistency.md)

### C
- **Cardinality** → [Cardinality](./validation/cardinality.md)
- **Children** → [Children](./tags/children.md)
- **Children Tag** → [Children](./tags/children.md)
- **Circular Dependency** → [Circular Dependency](./validation/circular-dependency.md)
- **Circular Dependency Prevention** → [No Circular Dependencies](./validation/no-circular-dependencies.md)
- **Cycle** → [Circular Dependency](./validation/circular-dependency.md)

### D
- **Dependencies** → [Dependencies](./tags/dependencies.md)
- **Dependencies Tag** → [Dependencies](./tags/dependencies.md)
- **DocumentRelationships** → [DocumentRelationships](./parser/document-relationships.md)
- **DR** → [DocumentRelationships](./parser/document-relationships.md)

### E
- **Examples** → [Examples](./tags/examples.md)
- **Examples Tag** → [Examples](./tags/examples.md)
- **External Annotation** → [External Annotation](./metadata/external-annotation.md)

### F
- **Fractal Doc** → [Fractal Document](./core/fractal-document.md)
- **Fractal Document** → [Fractal Document](./core/fractal-document.md)
- **FractalDocumentAnalyzer** → [FractalDocumentAnalyzer](./parser/document-analyzer.md)
- **FDA** → [FractalDocumentAnalyzer](./parser/document-analyzer.md)
- **FractalHeadingTagParser** → [FractalHeadingTagParser](./parser/heading-tag-parser.md)
- **FractalRelationshipConfig** → [FractalRelationshipConfig](./parser/relationship-config.md)
- **Frontmatter** → [Frontmatter](./core/frontmatter.md)

### H
- **Heading Tag** → [Heading Tag](./core/heading-tag.md)
- **Heading Tag Parser** → [FractalHeadingTagParser](./parser/heading-tag-parser.md)

### I
- **Implements** → [Implements](./tags/implements.md)
- **Implements Tag** → [Implements](./tags/implements.md)

### L
- **Link Metadata** → [Relationship Metadata](./metadata/relationship-metadata.md)

### N
- **No Circular Dependencies** → [No Circular Dependencies](./validation/no-circular-dependencies.md)

### O
- **Origin** → [Origin](./tags/origin.md)
- **Origin Tag** → [Origin](./tags/origin.md)

### P
- **Parent** → [Parent](./tags/parent.md)
- **Parent Required** → [Parent Required](./validation/parent-required.md)
- **Parent Required Rule** → [Parent Required](./validation/parent-required.md)
- **Parent Tag** → [Parent](./tags/parent.md)

### R
- **References** → [References](./tags/references.md)
- **References Tag** → [References](./tags/references.md)
- **Relation Annotation** → [Relation Annotation](./metadata/relation-annotation.md)
- **Relationship Cardinality** → [Cardinality](./validation/cardinality.md)
- **Relationship Config** → [FractalRelationshipConfig](./parser/relationship-config.md)
- **Relationship Metadata** → [Relationship Metadata](./metadata/relationship-metadata.md)
- **Relationship Tag** → [Relationship Tag](./core/relationship-tag.md)
- **Requirements** → [Requirements](./tags/requirements.md)
- **Requirements Tag** → [Requirements](./tags/requirements.md)
- **Root Document** → [Root Document](./core/root-document.md)

### S
- **Siblings.After** → [Siblings.After](./tags/siblings-after.md)
- **Siblings.Before** → [Siblings.Before](./tags/siblings-before.md)
- **Siblings.Related** → [Siblings.Related](./tags/siblings-related.md)
- **Specifications** → [Specifications](./tags/specifications.md)
- **Specifications Tag** → [Specifications](./tags/specifications.md)
- **Strength Annotation** → [Strength Annotation](./metadata/strength-annotation.md)

### T
- **Tests** → [Tests](./tags/tests.md)
- **Tests Tag** → [Tests](./tags/tests.md)
- **Two-way Consistency** → [Bidirectional Consistency](./validation/bidirectional-consistency.md)
- **Type Annotation** → [Type Annotation](./metadata/type-annotation.md)

### U
- **UseCases** → [UseCases](./tags/usecases.md)
- **UseCases Tag** → [UseCases](./tags/usecases.md)

### V
- **Validation Rule** → [Validation Rule](./validation/validation-rule.md)
- **VR** → [Validation Rule](./validation/validation-rule.md)

### ㄱ
- **관계 설정** → [FractalRelationshipConfig](./parser/relationship-config.md)
- **관계 메타데이터** → [Relationship Metadata](./metadata/relationship-metadata.md)
- **관계 어노테이션** → [Relation Annotation](./metadata/relation-annotation.md)
- **관계 태그** → [Relationship Tag](./core/relationship-tag.md)
- **강도 어노테이션** → [Strength Annotation](./metadata/strength-annotation.md)
- **검증 규칙** → [Validation Rule](./validation/validation-rule.md)
- **구현 태그** → [Implements](./tags/implements.md)

### ㄴ
- **남은 형제** → [Siblings.Related](./tags/siblings-related.md)

### ㄷ
- **다음 형제 태그** → [Siblings.After](./tags/siblings-after.md)
- **다음 형제들** → [Siblings.After](./tags/siblings-after.md)

### ㅁ
- **명세 태그** → [Specifications](./tags/specifications.md)
- **메타데이터 블록** → [Frontmatter](./core/frontmatter.md)
- **문서 관계 인터페이스** → [DocumentRelationships](./parser/document-relationships.md)

### ㅂ
- **부모 필수 규칙** → [Parent Required](./validation/parent-required.md)
- **부모 태그** → [Parent](./tags/parent.md)

### ㅅ
- **사양 명세 태그** → [Specifications](./tags/specifications.md)
- **상위 문서** → [Parent](./tags/parent.md)
- **순환 금지** → [No Circular Dependencies](./validation/no-circular-dependencies.md)
- **순환 참조** → [Circular Dependency](./validation/circular-dependency.md)

### ㅇ
- **양방향 일관성** → [Bidirectional Consistency](./validation/bidirectional-consistency.md)
- **예제 태그** → [Examples](./tags/examples.md)
- **외부 도메인 어노테이션** → [External Annotation](./metadata/external-annotation.md)
- **요구사항 태그** → [Requirements](./tags/requirements.md)
- **이용 사례 태그** → [UseCases](./tags/usecases.md)
- **이전 형제 태그** → [Siblings.Before](./tags/siblings-before.md)
- **이전 형제들** → [Siblings.Before](./tags/siblings-before.md)
- **의존성 태그** → [Dependencies](./tags/dependencies.md)

### ㅈ
- **자식 태그** → [Children](./tags/children.md)
- **참조 태그** → [References](./tags/references.md)
- **최상위 문서** → [Root Document](./core/root-document.md)

### ㅋ
- **카디널리티** → [Cardinality](./validation/cardinality.md)

### ㅌ
- **타입 어노테이션** → [Type Annotation](./metadata/type-annotation.md)
- **테스트 태그** → [Tests](./tags/tests.md)

### ㅍ
- **프랙탈 문서** → [Fractal Document](./core/fractal-document.md)
- **프랙탈 문서 분석기** → [FractalDocumentAnalyzer](./parser/document-analyzer.md)
- **프론트매터** → [Frontmatter](./core/frontmatter.md)

### ㅎ
- **헤딩 태그** → [Heading Tag](./core/heading-tag.md)
- **헤딩 태그 파서** → [FractalHeadingTagParser](./parser/heading-tag-parser.md)
- **형제 태그 (다음)** → [Siblings.After](./tags/siblings-after.md)
- **형제 태그 (이전)** → [Siblings.Before](./tags/siblings-before.md)
- **형제 태그 (관련)** → [Siblings.Related](./tags/siblings-related.md)

### 🔢
- **@external** → [External Annotation](./metadata/external-annotation.md)
- **@type** → [Type Annotation](./metadata/type-annotation.md)
- **#relation** → [Relation Annotation](./metadata/relation-annotation.md)
- **!strength** → [Strength Annotation](./metadata/strength-annotation.md)

---

## CategoryIndex #CategoryIndex

### Essential Terms (필수 - 8개)

시스템 이해에 필수적인 핵심 개념:

**Core Concepts (핵심 개념)**:
- [Fractal Document](./core/fractal-document.md) - 프랙탈 문서 자체
- [Root Document](./core/root-document.md) - 최상위 문서

**Relationship Tags (관계 태그)**:
- [Parent](./tags/parent.md) - 상위 문서 (카디널리티: 1)

**Validation Rules (검증 규칙)**:
- [Parent Required](./validation/parent-required.md) - 부모 필수 규칙
- [No Circular Dependencies](./validation/no-circular-dependencies.md) - 순환 참조 금지

### Important Terms (중요 - 19개)

자주 사용되는 주요 개념:

**Core Concepts**:
- [Frontmatter](./core/frontmatter.md) - YAML 메타데이터
- [Heading Tag](./core/heading-tag.md) - 헤딩 기반 관계 표현
- [Relationship Tag](./core/relationship-tag.md) - 15개 관계 태그 시스템

**Relationship Tags**:
- [Children](./tags/children.md) - 하위 문서 (0..N)
- [Dependencies](./tags/dependencies.md) - 의존 문서 (0..N)
- [Siblings.Before](./tags/siblings-before.md) - 이전 읽을 문서
- [Siblings.After](./tags/siblings-after.md) - 다음 읽을 문서
- [Siblings.Related](./tags/siblings-related.md) - 관련 문서
- [Origin](./tags/origin.md) - 근원 문서 (0..1)
- [Implements](./tags/implements.md) - 구현 대상 (0..N)
- [Tests](./tags/tests.md) - 테스트 문서 (0..N)
- [Specifications](./tags/specifications.md) - 사양 명세 (0..N)
- [Requirements](./tags/requirements.md) - 요구사항 (0..N)
- [API](./tags/api.md) - API 문서 (0..N)

**Parser System**:
- [FractalDocumentAnalyzer](./parser/document-analyzer.md) - 문서 분석기
- [FractalHeadingTagParser](./parser/heading-tag-parser.md) - 헤딩 태그 파서
- [FractalRelationshipConfig](./parser/relationship-config.md) - 관계 설정
- [DocumentRelationships](./parser/document-relationships.md) - 관계 인터페이스

**Validation**:
- [Validation Rule](./validation/validation-rule.md) - 검증 규칙 시스템
- [Cardinality](./validation/cardinality.md) - 카디널리티
- [Bidirectional Consistency](./validation/bidirectional-consistency.md) - 양방향 일관성
- [Circular Dependency](./validation/circular-dependency.md) - 순환 참조

**Metadata**:
- [Type Annotation](./metadata/type-annotation.md) - @type 어노테이션
- [Strength Annotation](./metadata/strength-annotation.md) - !strength 어노테이션
- [Relationship Metadata](./metadata/relationship-metadata.md) - 관계 메타데이터 시스템

### Reference Terms (참고 - 8개)

선택적으로 참고 가능한 용어:

**Relationship Tags**:
- [Examples](./tags/examples.md) - 예제 문서 (0..N)
- [References](./tags/references.md) - 참고 문서 (0..N)
- [UseCases](./tags/usecases.md) - 사용 사례 (0..N)

**Metadata**:
- [Relation Annotation](./metadata/relation-annotation.md) - #relation 어노테이션
- [External Annotation](./metadata/external-annotation.md) - @external 어노테이션

---

## 🏷️ Domain별 색인

### Core (핵심 개념 - 5개)

프랙탈 문서 시스템의 기본 개념:
- [Fractal Document](./core/fractal-document.md)
- [Frontmatter](./core/frontmatter.md)
- [Heading Tag](./core/heading-tag.md)
- [Root Document](./core/root-document.md)
- [Relationship Tag](./core/relationship-tag.md)

### Tags (관계 태그 - 15개)

15개 표준 관계 태그:
- **계층**: [Parent](./tags/parent.md), [Children](./tags/children.md)
- **의존**: [Dependencies](./tags/dependencies.md)
- **형제**: [Siblings.Before](./tags/siblings-before.md), [Siblings.After](./tags/siblings-after.md), [Siblings.Related](./tags/siblings-related.md)
- **근원**: [Origin](./tags/origin.md)
- **구현**: [Implements](./tags/implements.md)
- **참조**: [References](./tags/references.md)
- **테스트**: [Tests](./tags/tests.md)
- **예제**: [Examples](./tags/examples.md)
- **명세**: [Specifications](./tags/specifications.md)
- **사용**: [UseCases](./tags/usecases.md)
- **요구**: [Requirements](./tags/requirements.md)
- **API**: [API](./tags/api.md)

### Parser (파서 시스템 - 4개)

프랙탈 문서 파싱 구현:
- [FractalDocumentAnalyzer](./parser/document-analyzer.md)
- [FractalHeadingTagParser](./parser/heading-tag-parser.md)
- [FractalRelationshipConfig](./parser/relationship-config.md)
- [DocumentRelationships](./parser/document-relationships.md)

### Validation (검증 시스템 - 6개)

문서 검증 규칙과 개념:
- [Validation Rule](./validation/validation-rule.md)
- [Parent Required](./validation/parent-required.md)
- [No Circular Dependencies](./validation/no-circular-dependencies.md)
- [Cardinality](./validation/cardinality.md)
- [Bidirectional Consistency](./validation/bidirectional-consistency.md)
- [Circular Dependency](./validation/circular-dependency.md)

### Metadata (메타데이터 - 5개)

관계 메타데이터 어노테이션:
- [Type Annotation](./metadata/type-annotation.md) - @type
- [Relation Annotation](./metadata/relation-annotation.md) - #relation
- [Strength Annotation](./metadata/strength-annotation.md) - !strength
- [External Annotation](./metadata/external-annotation.md) - @external
- [Relationship Metadata](./metadata/relationship-metadata.md) - 시스템

---

## 🎯 Nature별 색인

### Concept (개념 - 24개)

개념적 정의와 원칙:
- **Core**: Fractal Document, Frontmatter, Heading Tag, Root Document, Relationship Tag
- **Tags**: 15개 모든 관계 태그
- **Validation**: Cardinality, Circular Dependency
- **Metadata**: Relationship Metadata

### Code (코드 - 5개)

실제 구현 코드:
- **Parser**: FractalDocumentAnalyzer, FractalHeadingTagParser, FractalRelationshipConfig, DocumentRelationships
- **Validation**: Validation Rule

### Rule (규칙 - 3개)

검증 규칙:
- Parent Required
- No Circular Dependencies
- Bidirectional Consistency

---

## Statistics #Statistics

| 카테고리 | 현재 | 비율 |
|----------|------|------|
| **Essential** | 8 | 23% |
| **Important** | 19 | 54% |
| **Reference** | 8 | 23% |
| **전체** | **35** | **100%** |

| Domain | 용어 수 |
|--------|---------|
| Core | 5 |
| Tags | 15 |
| Parser | 4 |
| Validation | 6 |
| Metadata | 5 |

---

## 📖 사용 가이드

### 새 용어 추가하기

1. **적절한 디렉토리 선택**:
   - 개념 → `core/` 또는 `tags/`
   - 코드 → `parser/`, `validation/`
   - 패턴 → `metadata/`

2. **파일 생성**: `term-name.md`

3. **Frontmatter 작성**:
```yaml
---
id: term-[name]
type: glossary-term
glossary:
  nature: concept | code | rule
  domain: core | tag | parser | validation | metadata
  importance: essential | important | reference
  aliases:
    - 한글명
    - English Name
    - 약어
---
```

4. **본문 작성**:
   - 정의 (필수)
   - Related Terms (권장)
   - Implementation (코드인 경우)
   - Examples (필요 시)

5. **README 업데이트**: Alias 색인과 카테고리 색인에 추가

### 용어 검색하기

```bash
# Alias로 검색 (한글)
"프랙탈 문서" → ./core/fractal-document.md

# Alias로 검색 (영문)
"Fractal Doc" → ./core/fractal-document.md

# 약어로 검색
"FDA" → ./parser/document-analyzer.md
```

### Domain별 탐색

```bash
# 핵심 개념만 보기
ls ./core/

# 관계 태그만 보기
ls ./tags/

# 검증 규칙만 보기
ls ./validation/
```

---

## 🚀 다음 단계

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
GlossaryIndexGenerator 구현하여 이 README 자동 생성

---

*Last Updated: 2025-10-13*
*Total Terms: 35 (Essential: 8, Important: 19, Reference: 8)*
*Auto-generation planned: GlossaryIndexGenerator*
