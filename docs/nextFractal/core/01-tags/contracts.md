---
rdfId: dependency-linker/docs/nextFractal/core/tags/contracts.md
id: tag-system-contracts
type: specification
status: stable
version: 1.0.0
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

Core 태그 계약에 대한 상세 내용은 다음 문서를 참조하세요.

#### Children #Children

* [Core 태그 계약 상세](./contracts-details/core-tags-contract.md) @type:specification - Parent, Children, Dependencies 태그 계약

---

## ExtendedTags #ExtendedTags

Extended 태그 계약에 대한 상세 내용은 다음 문서를 참조하세요.

#### Children #Children

* [Extended 태그 계약 상세](./contracts-details/extended-tags-contract.md) @type:specification - Tests, Examples, Implements, Origin, References 태그 계약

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
