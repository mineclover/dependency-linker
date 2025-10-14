---
rdfId: dependency-linker/docs/nextFractal/glossary/tags/dependencies.md
id: term-dependencies
type: glossary-term
glossary:
  nature: concept
  domain: tag
  importance: essential
  aliases:
    - Dependencies
    - Dependencies Tag
    - 의존성 태그
    - 의존 관계
---

# Dependencies

# Parent #Parent

* [Relationship Tags](./README.md) @type:reference - Relationship Tags


**정의**: 현재 문서를 이해/구현하기 위해 필요한 선행 지식 문서 (카디널리티: 0..N)

# Related Terms #RelatedTerms

* [Parent](./parent.md) @type:concept - Parent는 계층, Dependencies는 의존
* [Implements](./implements.md) @type:concept - Dependencies는 선행 지식

# Examples #Examples

```markdown
# Dependencies #Dependencies
* [Type System](./types.md) @type:specification !required - 타입 시스템 명세
* [Parser Basics](./parser-basics.md) @type:guide !recommended - 파서 기초
* [Design Patterns](./patterns.md) @type:reference !optional - 디자인 패턴
```

**규칙**:
- **강도 표시**: !required, !recommended, !optional
- **순환 의존 금지**: A → B → A 불가
- **외부 의존성**: @external:library 등

**vs Parent**: Dependencies는 기능적 의존(depends-on), Parent는 구조적 계층(part-of)

---

*Last Updated: 2025-10-13*
