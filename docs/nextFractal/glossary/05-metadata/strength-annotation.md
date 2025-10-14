---
rdfId: dependency-linker/docs/nextFractal/glossary/metadata/strength-annotation.md
id: term-strength-annotation
type: glossary-term
glossary:
  nature: concept
  domain: metadata
  importance: important
  aliases:
    - Strength Annotation
    - "!strength"
    - 강도 어노테이션
---

# Strength Annotation

# Parent #Parent

* [Metadata System](./README.md) @type:reference - Metadata System


**정의**: 관계의 필수성을 명시하는 `!strength` 형식 메타데이터 (3단계)

# Related Terms #RelatedTerms

* [Relationship Metadata](./relationship-metadata.md) @type:concept - 메타데이터 시스템
* [Dependencies](../tags/dependencies.md) @type:concept - 주 사용 대상

# Examples #Examples

```markdown
# Dependencies #Dependencies
* [TypeScript](./typescript.md) !required - 필수 의존성
* [Prettier](./prettier.md) !recommended - 권장 의존성
* [Husky](./husky.md) !optional - 선택적 의존성

# Tests #Tests
* [Unit Tests](./unit.md) !required - 필수 테스트
* [E2E Tests](./e2e.md) !recommended - 권장 테스트
```

**3단계 강도**:
- `!required`: 필수 (없으면 동작 불가)
- `!recommended`: 권장 (Best Practice)
- `!optional`: 선택 (있으면 좋음)

**검증**: strength는 이 3가지 중 하나만 허용

---

*Last Updated: 2025-10-13*
