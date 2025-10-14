---
rdfId: dependency-linker/docs/nextFractal/glossary/core/root-document.md
id: term-root-document
type: glossary-term
glossary:
  nature: concept
  domain: core
  importance: essential
  aliases:
    - Root Document
    - 루트 문서
    - 최상위 문서
---

# Root Document

# Parent #Parent

* [Core Concepts](./README.md) @type:reference - Core Concepts


**정의**: Parent가 없는 최상위 문서

# Related Terms #RelatedTerms

* [Parent](../tags/parent.md) @type:concept - Root 문서는 Parent 없음
* [Frontmatter](./frontmatter.md) @type:concept - root: true 필드
* [Fractal Document](./fractal-document.md) @type:concept - Root도 프랙탈 문서

# Examples #Examples

```yaml
---
id: documentation-root
type: architecture
root: true
---

# Documentation System

최상위 문서입니다. Parent 관계가 없습니다.

# Children #Children
* [Core Docs](./core/) @type:reference
* [API Docs](./api/) @type:reference
```

**특징**:
- Frontmatter에 `root: true` 표시
- `parent-required` 검증 규칙 예외
- 보통 시스템/카테고리의 최상위 README

**규칙**:
- Parent 관계 없음
- Children은 가질 수 있음
- 계층 구조의 시작점

---

*Last Updated: 2025-10-13*
