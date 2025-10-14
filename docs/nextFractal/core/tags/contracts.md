---
rdfId: dependency-linker/docs/nextFractal/core/tags/contracts.md
---

# Tag System Contracts (Layer 1: Interface)

**레이어 정의**: 15개 관계 태그의 인터페이스 명세 - "무엇을" 정의

**의존성**: 없음 (최상위 레이어)

**피의존성**: types.md, functions.md, effects.md, pipelines.md, flows.md

---

# Parent #Parent

* [Tag System Overview](./README.md) @type:specification

---

## Overview #Overview

이 문서는 Fractal Document System의 15개 관계 태그에 대한 **계약(Contract)**을 정의합니다.

각 태그는:
- **무엇을** 나타내는가 (의미론적 정의)
- **어떤 카디널리티**를 가지는가 (1, 0..1, 0..N)
- **언제** 사용되는가 (필수/선택)
- **어떻게** 확장되는가 (Extension Contract)

---

## CoreTags #CoreTags

### 1. Parent Tag Contract

**태그명**: `Parent` / `#Parent`

**필드명**: `parent`

**카디널리티**: `1` (정확히 1개 필수)

**의미론적 정의**:
- 현재 문서의 **상위 문서**를 명시
- 계층 구조에서 **부모-자식 관계** 표현
- 문서 트리의 **위로 향하는 포인터**

**사용 시기**:
- ✅ **필수**: 모든 비-루트 문서
- ❌ **금지**: 루트 문서 (`root: true` in frontmatter)

**Extension Contract**:
```markdown
# Parent #Parent

* [상위 문서](./parent.md) @type:reference
```

**검증 규칙**:
- Non-root 문서는 반드시 1개의 Parent 링크 보유
- Root 문서는 Parent 링크 없음
- Parent 링크는 유효한 문서 경로여야 함

---

### 2. Children Tag Contract

**태그명**: `Children` / `#Children`

**필드명**: `children`

**카디널리티**: `0..N` (0개 이상)

**의미론적 정의**:
- 현재 문서의 **하위 문서**를 명시
- 개념 **분해(Decomposition)** 표현
- 문서 트리의 **아래로 향하는 포인터들**

**사용 시기**:
- ✅ **권장**: 복잡한 주제를 하위 문서로 분해할 때
- ❌ **불필요**: 단일 개념, 더 이상 분해 불가

**Extension Contract**:
```markdown
# Children #Children

* [하위 문서 1](./child1.md) @type:reference
* [하위 문서 2](./child2.md) @type:reference
```

**검증 규칙**:
- Children 링크는 유효한 문서 경로여야 함
- Children 문서의 Parent는 현재 문서를 가리켜야 함 (양방향 일관성)
- Circular reference 금지 (A → B → A)

---

### 3. Dependencies Tag Contract

**태그명**: `Dependencies` / `#Dependencies`

**필드명**: `dependencies`

**카디널리티**: `0..N` (0개 이상)

**의미론적 정의**:
- 현재 문서를 **이해하기 위해 필요한** 선행 지식
- 의존 관계 표현 (A depends on B)
- 읽기 순서 제안 (Dependencies 먼저 읽을 것)

**사용 시기**:
- ✅ **권장**: 선행 지식이 명확히 필요한 경우
- ❌ **불필요**: 독립적으로 이해 가능한 문서

**Extension Contract**:
```markdown
# Dependencies #Dependencies

* [기본 개념](./basics.md) @type:reference !required
* [고급 주제](./advanced.md) @type:reference !recommended
```

**검증 규칙**:
- Dependencies 링크는 유효한 문서 경로여야 함
- Circular dependency 금지 (A → B → A)
- Transitive dependencies 자동 추론 가능 (A → B → C ⇒ A → C)

---

## ExtendedTags #ExtendedTags

### 4. Tests Tag Contract

**태그명**: `Tests` / `#Tests`

**필드명**: `tests`

**카디널리티**: `0..N` (0개 이상)

**의미론적 정의**:
- 현재 문서/코드를 **검증하는** 테스트 문서/코드
- 구현 검증 관계 표현
- Feature → Test 추적성 제공

**사용 시기**:
- ✅ **권장**: 기능 문서에 대응하는 테스트 존재 시
- ✅ **필수**: Production code에 대응하는 테스트

**Extension Contract**:
```markdown
# Tests #Tests

* [단위 테스트](../../tests/unit.test.ts) @type:implementation
* [통합 테스트](../../tests/integration.test.ts) @type:implementation
```

**검증 규칙**:
- Test 링크는 실제 파일 경로여야 함
- Test 파일은 존재해야 함 (broken link 금지)

---

### 5. Examples Tag Contract

**태그명**: `Examples` / `#Examples`

**필드명**: `examples`

**카디널리티**: `0..N` (0개 이상)

**의미론적 정의**:
- 현재 문서/개념의 **사용 예시**
- 실전 적용 사례 제공
- 학습 지원 자료

**사용 시기**:
- ✅ **권장**: 추상적 개념에 구체적 예시 필요 시
- ✅ **권장**: API/라이브러리 문서

**Extension Contract**:
```markdown
# Examples #Examples

* [기본 예시](./examples/basic.md) @type:reference
* [고급 예시](./examples/advanced.md) @type:reference
```

**검증 규칙**:
- Example 링크는 유효한 경로여야 함
- Example 문서는 실행 가능한 코드 포함 권장

---

### 6. Implements Tag Contract

**태그명**: `Implements` / `#Implements`

**필드명**: `implements`

**카디널리티**: `0..N` (0개 이상)

**의미론적 정의**:
- 현재 문서를 **구현한** 코드/시스템
- 문서 → 코드 추적성 제공
- Feature traceability 핵심 태그

**사용 시기**:
- ✅ **권장**: 기능 명세 문서
- ✅ **필수**: Architecture decision records (ADR)

**Extension Contract**:
```markdown
# Implements #Implements

* [구현체 1](../../src/feature.ts) @type:implementation
* [구현체 2](../../src/utils.ts) @type:implementation
```

**검증 규칙**:
- Implements 링크는 실제 코드 파일 경로여야 함
- 코드 파일은 존재해야 함
- 코드 파일에 문서 참조 주석 권장

---

### 7. Origin Tag Contract

**태그명**: `Origin` / `#Origin`

**필드명**: `origin`

**카디널리티**: `0..N` (0개 이상)

**의미론적 정의**:
- 현재 문서의 **출처/근거**
- 학술 논문, 공식 문서, 원본 자료 참조
- 신뢰성 제공

**사용 시기**:
- ✅ **권장**: 외부 개념/이론 소개 시
- ✅ **권장**: 표준/규격 준수 명시 시

**Extension Contract**:
```markdown
# Origin #Origin

* [논문: "Fractal Documents"](https://example.com/paper.pdf) @external:academic
* [공식 명세](https://spec.example.com) @external:specification
```

**검증 규칙**:
- External 링크는 @external:domain 메타데이터 포함 권장
- URL 유효성 검증 (가능한 경우)

---

### 8. References Tag Contract

**태그명**: `References` / `#References`

**필드명**: `references`

**카디널리티**: `0..N` (0개 이상)

**의미론적 정의**:
- 현재 문서의 **참조 자료**
- 추가 학습 자료, 관련 자료
- Origin보다 느슨한 관계 (선택적 읽기)

**사용 시기**:
- ✅ **권장**: 추가 학습 자료 제공 시
- ✅ **권장**: 관련 주제 연결 시

**Extension Contract**:
```markdown
# References #References

* [관련 주제 1](./related1.md) @type:reference
* [외부 자료](https://example.com) @external:blog
```

**검증 규칙**:
- Internal/External 링크 모두 허용
- Broken link 경고 (에러 아님)

---

## FeatureSpecificationTags #FeatureSpecificationTags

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

---

## SiblingTags #SiblingTags

### 13. Siblings.Before Tag Contract

**태그명**: `Siblings.Before` / `#Siblings.Before`

**필드명**: `siblingsBefore`

**카디널리티**: `0..N` (0개 이상)

**의미론적 정의**:
- 현재 문서의 **이전 단계** 문서
- 순차적 읽기 흐름 제안 (Before → Current)
- 학습 경로 표현

**사용 시기**:
- ✅ **권장**: 튜토리얼, 가이드 시리즈
- ✅ **권장**: 단계별 학습 자료

**Extension Contract**:
```markdown
# Siblings.Before #Siblings.Before

* [이전 단계: 기초](./01-basics.md) @type:reference #relation:previous
```

**검증 규칙**:
- Siblings.Before 문서와 Parent 동일 권장 (같은 레벨)
- Circular sibling chain 금지

---

### 14. Siblings.After Tag Contract

**태그명**: `Siblings.After` / `#Siblings.After`

**필드명**: `siblingsAfter`

**카디널리티**: `0..N` (0개 이상)

**의미론적 정의**:
- 현재 문서의 **다음 단계** 문서
- 순차적 읽기 흐름 제안 (Current → After)
- 학습 경로 표현

**사용 시기**:
- ✅ **권장**: 튜토리얼, 가이드 시리즈
- ✅ **권장**: 단계별 학습 자료

**Extension Contract**:
```markdown
# Siblings.After #Siblings.After

* [다음 단계: 고급](./03-advanced.md) @type:reference #relation:next
```

**검증 규칙**:
- Siblings.After 문서와 Parent 동일 권장 (같은 레벨)
- Circular sibling chain 금지

---

### 15. Siblings.Related Tag Contract

**태그명**: `Siblings.Related` / `#Siblings.Related`

**필드명**: `siblingsRelated`

**카디널리티**: `0..N` (0개 이상)

**의미론적 정의**:
- 현재 문서와 **관련된** 형제 문서
- 순서 무관, 주제 유사성 표현
- 탐색 네비게이션 지원

**사용 시기**:
- ✅ **권장**: 관련 주제 연결
- ✅ **권장**: Cross-reference 제공

**Extension Contract**:
```markdown
# Siblings.Related #Siblings.Related

* [관련 주제 1](./related-topic1.md) @type:reference #relation:related
* [관련 주제 2](./related-topic2.md) @type:reference #relation:related
```

**검증 규칙**:
- Siblings.Related 문서와 Parent 동일 권장 (같은 레벨)
- 양방향 일관성 권장 (A → B ⇒ B → A)

---

## ExtensionContract #ExtensionContract

### 새로운 태그 추가 계약

새로운 관계 태그를 추가하려면 다음 계약을 준수해야 합니다:

**1. 의미론적 명확성**
- 기존 15개 태그로 표현 불가능한 **새로운 관계**여야 함
- 명확한 의미론적 정의 필요 (A → B가 무엇을 의미하는가?)

**2. 카디널리티 정의**
- `1`: 정확히 1개 필수
- `0..1`: 0개 또는 1개
- `0..N`: 0개 이상
- `1..N`: 1개 이상

**3. 필수 속성**
```typescript
{
  field: string,           // camelCase 필드명
  tag: string,             // PascalCase 태그명
  cardinality: string,     // "1" | "0..1" | "0..N" | "1..N"
  description: string,     // 한글 설명
  required: boolean,       // true = 필수, false = 선택
}
```

**4. 메타데이터 확장**
- `@type`: 링크 타입 (reference, implementation, specification, etc.)
- `#relation`: 관계 타입 (previous, next, related, etc.)
- `!strength`: 강도 (required, recommended, optional)
- `@external:domain`: 외부 링크 도메인

**5. 검증 규칙 정의**
- 최소 1개 이상의 validation rule 필요
- Circular dependency 방지 로직
- Cardinality 검증 로직

**예시: 새 태그 "Alternatives" 추가**
```markdown
### Alternatives Tag Contract

**태그명**: `Alternatives` / `#Alternatives`
**필드명**: `alternatives`
**카디널리티**: `0..N`
**의미론적 정의**: 현재 솔루션의 대안 접근법
**사용 시기**: 여러 구현 방법 존재 시

# Alternatives #Alternatives
* [대안 1](./alt1.md) @type:reference
* [대안 2](./alt2.md) @type:reference
```

---

## MetadataContract #MetadataContract

### 링크 메타데이터 명세

모든 관계 태그 링크는 다음 메타데이터를 지원합니다:

**@type 계약**
```markdown
@type:reference         # 일반 참조 (기본값)
@type:implementation    # 코드 구현체
@type:specification     # 명세 문서
@type:api-spec          # API 명세
@type:use-case          # 사용 사례
@type:requirement       # 요구사항
```

**#relation 계약**
```markdown
#relation:previous      # 이전 단계
#relation:next          # 다음 단계
#relation:related       # 관련 주제
#relation:complementary # 보완 관계
```

**!strength 계약**
```markdown
!required               # 필수 읽기
!recommended            # 권장 읽기
!optional               # 선택 읽기
```

**@external 계약**
```markdown
@external:academic      # 학술 자료
@external:specification # 공식 명세
@external:blog          # 블로그 글
@external:documentation # 공식 문서
```

---

## ValidationContract #ValidationContract

### 검증 규칙 계약

모든 태그는 다음 검증 규칙을 준수해야 합니다:

**1. Parent Required (parent-required)**
- Non-root 문서는 반드시 1개의 Parent 보유
- Root 문서는 Parent 없음

**2. Valid Links (valid-links)**
- 모든 internal 링크는 유효한 파일 경로
- Broken link 금지

**3. Cardinality (cardinality-check)**
- `1`: 정확히 1개
- `0..1`: 최대 1개
- `0..N`: 무제한
- `1..N`: 최소 1개

**4. No Circular Dependencies (no-circular-deps)**
- Parent → Children 순환 금지
- Dependencies 순환 금지
- Siblings 순환 체인 금지

**5. Metadata Consistency (metadata-consistency)**
- @type 값은 정의된 타입 중 하나
- #relation 값은 정의된 관계 중 하나
- !strength 값은 required/recommended/optional

**6. Bidirectional Consistency (bidirectional-check)**
- Children의 Parent는 현재 문서
- Siblings.Related는 양방향 일관성 권장

---

## UsageExamples #UsageExamples

### 기본 사용 패턴

**Feature 문서 예시**:
```markdown
---
id: user-authentication
type: feature
---

# User Authentication Feature

## Overview
사용자 인증 시스템

# Parent #Parent
* [Features](../README.md) @type:reference

# Dependencies #Dependencies
* [Security Basics](../concepts/security.md) @type:reference !required

# Specifications #Specifications
* [Auth Specification](./specs/auth-spec.md) @type:specification

# Implements #Implements
* [Auth Service](../../src/auth/service.ts) @type:implementation
* [Auth Middleware](../../src/auth/middleware.ts) @type:implementation

# Tests #Tests
* [Auth Tests](../../tests/auth.test.ts) @type:implementation

# Examples #Examples
* [Login Example](./examples/login.md) @type:reference
```

**Guide 문서 예시**:
```markdown
---
id: setup-guide-step2
type: guide
---

# Step 2: Configuration

# Parent #Parent
* [Setup Guide](./README.md) @type:reference

# Siblings.Before #Siblings.Before
* [Step 1: Installation](./01-installation.md) @type:reference #relation:previous

# Siblings.After #Siblings.After
* [Step 3: Deployment](./03-deployment.md) @type:reference #relation:next
```

---

*Last Updated: 2025-10-14*
*Layer: 1 (Contracts)*
*Dependencies: None (Top Layer)*
