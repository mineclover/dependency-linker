---
rdfId: dependency-linker/docs/nextFractal/glossary/metadata/relation-annotation.md
id: term-relation-annotation
type: glossary-term
glossary:
  nature: concept
  domain: metadata
  importance: reference
  aliases:
    - Relation Annotation
    - "#relation"
    - 관계 어노테이션
---

# Relation Annotation

# Parent #Parent

* [Metadata System](./README.md) @type:reference - Metadata System


**정의**: 관계의 성격을 명시하는 `#relation:value` 형식 메타데이터

# Related Terms #RelatedTerms

* [Relationship Metadata](./relationship-metadata.md) @type:concept - 메타데이터 시스템
* [Type Annotation](./type-annotation.md) @type:concept - @type과 함께 사용

# Examples #Examples

```markdown
# Dependencies #Dependencies
* [Database](./db.md) #relation:uses - 사용 관계
* [Auth](./auth.md) #relation:extends - 확장 관계
* [Config](./config.md) #relation:configures - 설정 관계
```

**파싱**: `#relation:(\w+)` 정규식으로 추출

---

*Last Updated: 2025-10-13*
