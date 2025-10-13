---
id: {{document-id}}
type: {{document-type}}
status: {{stable|experimental|deprecated}}
version: {{1.0.0}}
---

# {{Document Title}}

{{문서에 대한 간단한 설명을 작성합니다.}}

## Overview

{{문서의 핵심 내용을 설명합니다...}}

# Parent #Parent

* [{{Parent Document}}]({{../parent/README.md}}) @type:{{architecture}} - {{상위 문서 설명}}

# Dependencies #Dependencies

* [{{Required Symbol}}]({{./types.md#symbol}}) @type:{{interface}} !required - {{필수 의존성 설명}}
* [{{Recommended Utility}}]({{../shared/utils.md}}) @type:{{utility}} !recommended - {{권장 의존성 설명}}
* [{{Optional Service}}]({{../core/service.md}}) @type:{{service}} !optional - {{선택적 의존성 설명}}
* [{{External API}}]({{https://api.example.com/docs}}) @external:{{api}} !required - {{외부 API 설명}}

# Children #Children

* [{{Child Document 1}}]({{./child-1.md}}) @type:{{implementation}} - {{하위 구현 문서}}
* [{{Child Document 2}}]({{./child-2.md}}) @type:{{implementation}} - {{하위 구현 문서}}

# Siblings.Related #Siblings.Related

* [{{Related Document}}]({{./related.md}}) #relation:{{complementary}} - {{관련 문서 설명}}

# Origin #Origin

* [{{Source Document}}]({{./origin.md}}) - {{원본 또는 파생 출처}}

# Implements #Implements

* [{{Specification}}]({{../specs/spec.md}}) - {{구현하는 명세}}

# References #References

* [{{Reference Document}}]({{https://example.com/docs}}) @external:{{specification}} - {{참고 문서}}

---

## {{Section 1: Main Content}}

### {{Subsection}}

{{내용 작성...}}

## {{SymbolName}} #labs

{{실험적인 심볼 정의입니다.}}

**탐색 중인 대안**:
- {{대안 1}}: {{설명}}
- {{대안 2}}: {{설명}}

**의존성**:
- [{{Symbol}}]({{./file.md#symbol}}) - {{역할 설명}}

---

## {{StableSymbol}}

{{안정화된 심볼 정의입니다.}}

**의존성**:
- [{{Symbol}}]({{./file.md#symbol}}) - {{역할 설명}}

---

*Last Updated: {{YYYY-MM-DD}}*
