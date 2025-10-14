---
rdfId: dependency-linker/docs/nextFractal/glossary/core/frontmatter.md
id: term-frontmatter
type: glossary-term
glossary:
  nature: concept
  domain: core
  importance: essential
  aliases:
    - Frontmatter
    - 프론트매터
    - Front Matter
    - YAML 헤더
---

# Frontmatter

# Parent #Parent

* [Core Concepts](./README.md) @type:reference - Core Concepts


**정의**: 문서 상단의 YAML 형식 메타데이터 블록

# Related Terms #RelatedTerms

* [Fractal Document](./fractal-document.md) @type:concept - Frontmatter를 포함하는 문서
* [Root Document](./root-document.md) @type:concept - root: true 필드

# Examples #Examples

```yaml
---
id: parser-spec
type: specification
status: stable
version: 1.0.0
root: false
tags:
  - parser
  - core
---
```

**필수 필드**:
- `id`: 문서 고유 식별자
- `type`: 문서 타입 (specification, implementation, guide, test, etc.)

**선택 필드**:
- `status`: 문서 상태 (draft, stable, deprecated)
- `version`: 문서 버전 (semver)
- `root`: Root 문서 여부 (true/false)
- `tags`: 문서 태그 배열
- `aliases`: 용어 별칭 배열 (glossary-term만)
- `nature`: 용어 성격 (glossary-term만)
- `domain`: 용어 영역 (glossary-term만)
- `importance`: 용어 중요도 (glossary-term만)

---

*Last Updated: 2025-10-13*
