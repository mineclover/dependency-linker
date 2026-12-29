---
rdfId: dependency-linker/docs/nextFractal/core/01-tags/contracts-details/feature-specification-tags-contract.md
id: feature-specification-tags-contract
type: specification
status: stable
version: 1.0.0
---

# Feature Specification Tags Contract

## Parent #Parent

* [Contracts (Layer 1)](../contracts.md) @type:specification - 상위 Contracts 문서

### 9. Specifications Tag Contract

**태그명**: `Specifications` / `#Specifications`

**필드명**: `specifications`

**카디널리티**: `0..N` (0개 이상)

**의미론적 정의**:
- 현재 기능의 **상세 명세 문서**
- Feature → Spec 관계 표현
- 구현 가이드 제공

**사용 시기**:
- ✅ **권장**: 기능 개요 문서에서 상세 명세로 링크
- ✅ **권장**: API 엔드포인트 상세 명세

**Extension Contract**:
```markdown
# Specifications #Specifications

* [기능 명세](./specs/feature-spec.md) @type:specification
* [API 명세](./specs/api-spec.md) @type:specification
```

**검증 규칙**:
- Spec 문서는 명확한 구조 필요 (Overview, Details, Constraints)
- @type:specification 메타데이터 권장

---

### 10. UseCases Tag Contract

**태그명**: `UseCases` / `#UseCases`

**필드명**: `useCases`

**카디널리티**: `0..N` (0개 이상)

**의미론적 정의**:
- 현재 기능의 **사용 사례 및 시나리오**
- User story, User journey 표현
- 실전 활용 맥락 제공

**사용 시기**:
- ✅ **권장**: 사용자 대면 기능 문서
- ✅ **권장**: API 활용 가이드

**Extension Contract**:
```markdown
# UseCases #UseCases

* [사용 사례 1: 로그인 플로우](./use-cases/login.md) @type:use-case
* [사용 사례 2: 데이터 동기화](./use-cases/sync.md) @type:use-case
```

**검증 규칙**:
- Use case 문서는 Actor, Goal, Steps 포함 권장
- @type:use-case 메타데이터 권장

---

### 11. Requirements Tag Contract

**태그명**: `Requirements` / `#Requirements`

**필드명**: `requirements`

**카디널리티**: `0..N` (0개 이상)

**의미론적 정의**:
- 현재 기능/시스템의 **요구사항 문서**
- Functional/Non-functional requirements
- 구현 제약 조건

**사용 시기**:
- ✅ **권장**: 시스템 설계 문서
- ✅ **권장**: Architecture decision records

**Extension Contract**:
```markdown
# Requirements #Requirements

* [기능 요구사항](./requirements/functional.md) @type:requirement
* [비기능 요구사항](./requirements/non-functional.md) @type:requirement
```

**검증 규칙**:
- Requirement 문서는 검증 가능한 형태 권장 (testable)
- @type:requirement 메타데이터 권장

---

### 12. API Tag Contract

**태그명**: `API` / `#API`

**필드명**: `api`

**카디널리티**: `0..N` (0개 이상)

**의미론적 정의**:
- 현재 시스템의 **API 문서 및 인터페이스 명세**
- REST API, GraphQL, gRPC 등
- 프로그래매틱 인터페이스 정의

**사용 시기**:
- ✅ **권장**: 백엔드 서비스 문서
- ✅ **권장**: 라이브러리 공개 API

**Extension Contract**:
```markdown
# API #API

* [REST API 명세](./api/rest.md) @type:api-spec
* [GraphQL 스키마](./api/graphql.md) @type:api-spec
```

**검증 규칙**:
- API 문서는 엔드포인트, 파라미터, 응답 명세 포함
- OpenAPI/GraphQL schema 등 기계 판독 가능 형식 권장