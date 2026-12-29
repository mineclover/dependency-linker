---
rdfId: dependency-linker/docs/nextFractal/core/01-tags/tag-system-details/registered-tags.md
id: tag-system-registered-tags
type: specification
status: stable
version: 1.0.0
---

# 등록된 태그 목록

## Parent #Parent

* [프랙탈 태그 시스템](./README.md) @type:specification - 상위 태그 시스템 문서

### Core Tags (핵심 구조)

| 태그 | 필드 | 카디널리티 | 목적 |
|------|------|-----------|------|
| `Parent` | parent | 1 | 상위 문서 (계층 구조) |
| `Children` | children | 0..N | 하위 문서 (분해/상세화) |
| `Dependencies` | dependencies | 0..N | 의존 관계 (필수 선행 지식) |

### Extended Tags (확장 관계)

| 태그 | 필드 | 카디널리티 | 목적 |
|------|------|-----------|------|
| `Tests` | tests | 0..N | 테스트 문서/코드 |
| `Examples` | examples | 0..N | 사용 예시 |
| `Implements` | implements | 0..N | 구현체 (코드/시스템) |
| `Origin` | origin | 0..N | 출처/근거 |
| `References` | references | 0..N | 참조 자료 |

### Feature Specification Tags (기능 명세)

| 태그 | 필드 | 카디널리티 | 목적 |
|------|------|-----------|------|
| `Specifications` | specifications | 0..N | 상세 기능 명세 문서 |
| `UseCases` | useCases | 0..N | 사용 사례 및 시나리오 |
| `Requirements` | requirements | 0..N | 요구사항 문서 |
| `API` | api | 0..N | API 문서 및 인터페이스 명세 |

### Sibling Tags (형제 관계)

| 태그 | 필드 | 카디널리티 | 목적 |
|------|------|-----------|------|
| `Siblings.Before` | siblingsBefore | 0..N | 이전 단계 |
| `Siblings.After` | siblingsAfter | 0..N | 다음 단계 |
| `Siblings.Related` | siblingsRelated | 0..N | 관련 문서 |
