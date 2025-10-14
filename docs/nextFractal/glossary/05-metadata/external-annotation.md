---
rdfId: dependency-linker/docs/nextFractal/glossary/metadata/external-annotation.md
id: term-external-annotation
type: glossary-term
glossary:
  nature: concept
  domain: metadata
  importance: reference
  aliases:
    - External Annotation
    - "@external"
    - 외부 도메인 어노테이션
---

# External Annotation

# Parent #Parent

* [Metadata System](./README.md) @type:reference - Metadata System


**정의**: 외부 시스템/도메인 문서를 참조할 때 사용하는 `@external:domain` 형식 메타데이터

# Related Terms #RelatedTerms

* [Relationship Metadata](./relationship-metadata.md) @type:concept - 메타데이터 시스템
* [References](../tags/references.md) @type:concept - 주 사용 대상

# Examples #Examples

```markdown
# References #References
* [React Docs](https://react.dev) @external:official - 공식 문서
* [MDN](https://mdn.io) @external:reference - 참고 자료
* [Blog Post](https://example.com) @external:community - 커뮤니티

# Dependencies #Dependencies
* [AWS SDK](https://aws.amazon.com) @external:vendor - 외부 벤더
```

**검증**: `@external` 사용 시 도메인 명시 필수

---

*Last Updated: 2025-10-13*
