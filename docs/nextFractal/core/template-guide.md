---
id: fractal-template-guide
type: guide
status: stable
version: 1.0.0
---

# 프랙탈 문서 템플릿 가이드

프랙탈 문서 작성을 위한 템플릿 기능 상세 설명서입니다.

# Parent #Parent

* [Overview](../overview.md) @type:guide - 프랙탈 문서 구조 개요

# Dependencies #Dependencies

* [Template](./template.md) @type:template !required - 실제 작성용 템플릿
* [Parser Implementation](./parser-implementation.md) @type:specification !required - 문서 분석 파서

# Siblings.Related #Siblings.Related

* [Example](../example/README.md) @type:example #relation:complementary - 실제 적용 예시

# References #References

* [YAML Specification](https://yaml.org/spec/) @external:specification - YAML 명세
* [Markdown Specification](https://commonmark.org/) @external:specification - Markdown 명세

---

## 📑 목차

1. [YAML Frontmatter](#yaml-frontmatter)
2. [Heading 태그 시스템](#heading-태그-시스템)
3. [메타데이터 패턴](#메타데이터-패턴)
4. [심볼 정의](#심볼-정의)
5. [작성 예시](#작성-예시)

---

## YAML Frontmatter

### 목적
문서의 메타데이터를 구조화하여 자동 분석 및 인덱싱을 지원합니다.

### 구조
```yaml
---
id: {{document-id}}
type: {{document-type}}
status: {{stable|experimental|deprecated}}
version: {{1.0.0}}
---
```

### 필드 설명

#### `id` (필수)
- **목적**: 문서의 고유 식별자
- **형식**: kebab-case 권장 (`feature-name`, `component-auth`)
- **예시**:
  ```yaml
  id: user-authentication
  id: payment-processing
  id: api-design-guide
  ```

#### `type` (필수)
- **목적**: 문서의 분류 및 역할 정의
- **일반적인 타입**:
  - `feature`: 기능 명세
  - `component`: 컴포넌트 설명
  - `architecture`: 아키텍처 문서
  - `guide`: 가이드 문서
  - `layer`: Layer 파일 (contracts, types, functions 등)
  - `specification`: 명세서
  - `reference`: 참고 자료
- **예시**:
  ```yaml
  type: feature
  type: layer
  type: architecture
  ```

#### `status` (필수)
- **목적**: 문서의 현재 상태 표시
- **가능한 값**:
  - `stable`: 안정화됨, 프로덕션 사용 가능
  - `experimental`: 실험적, 변경 가능성 높음
  - `deprecated`: 더 이상 사용하지 않음
- **예시**:
  ```yaml
  status: stable
  status: experimental
  status: deprecated
  ```

#### `version` (선택)
- **목적**: 문서 버전 추적
- **형식**: Semantic Versioning (`major.minor.patch`)
- **예시**:
  ```yaml
  version: 1.0.0
  version: 2.1.3
  version: 0.1.0  # 실험적 버전
  ```

---

## Heading 태그 시스템

### 목적
문서 간 관계를 명시적으로 정의하여 의존성 그래프를 생성합니다.

### 기본 형식

#### 한 줄 형식
```markdown
# RelationshipType #RelationshipType

* [Document Title](path/to/document.md) @metadata - Description
```

#### 여러 줄 형식 (상세 설명)
```markdown
# RelationshipType #RelationshipType

* [Document Title](path/to/document.md) @type:value - 첫 줄 설명
  * 추가 설명이나 상세 정보
  * 또 다른 보충 설명
  * @metadata - 추가 메타데이터
```

**규칙**:
- 첫 줄: `* [Title](path)` 로 시작 (들여쓰기 없음)
- 추가 줄: **들여쓰기 + `*`** 로 시작 (공백 2칸 권장)
- 추가 줄은 해당 항목의 메타데이터 또는 설명으로 파싱됨

### 관계 타입 상세

#### `#Parent`
- **의미**: 이 문서의 상위 문서 (계층적 포함 관계)
- **사용 시기**: 현재 문서가 더 큰 주제의 일부일 때
- **특징**:
  - 일반적으로 1개 (단일 부모)
  - 상위 개념으로의 탐색 경로 제공
- **예시**:
  ```markdown
  # Parent #Parent

  * [Security Layer](../security/README.md) @type:architecture - 보안 계층의 일부
  * [Authentication System](../auth/overview.md) @type:system - 인증 시스템 내 구성요소
    * JWT 기반 인증 메커니즘
    * 세션 관리 및 토큰 갱신 포함
  ```

#### `#Children`
- **의미**: 이 문서의 하위 문서들 (세부 구현)
- **사용 시기**: 현재 주제를 더 세분화한 문서가 있을 때
- **특징**:
  - 여러 개 가능 (다중 자식)
  - 하위 구체화 탐색 경로 제공
- **예시**:
  ```markdown
  # Children #Children

  * [Login Flow](./login-flow.md) @type:implementation - 로그인 프로세스 상세
  * [Token Management](./token-management.md) @type:implementation - 토큰 생성/검증
  * [Session Handling](./session.md) @type:implementation - 세션 관리
  ```

#### `#Dependencies`
- **의미**: 이 문서를 이해하기 위해 필요한 선행 지식/문서
- **사용 시기**: 다른 개념/구현에 의존할 때
- **특징**:
  - 강도 표시 가능 (!required, !recommended, !optional)
  - 의존성 그래프의 핵심
- **예시**:
  ```markdown
  # Dependencies #Dependencies

  * [User Type](./types.md#user) @type:interface !required - 사용자 엔티티 정의
  * [JWT Library](https://jwt.io) @external:library !required - JWT 토큰 라이브러리
  * [Logger](../core/logger.md) @type:utility !recommended - 로깅 유틸리티
  * [Metrics](../observability/metrics.md) @type:service !optional - 메트릭 수집
  ```

#### `#Siblings.Related`
- **의미**: 동급이면서 관련된 문서들
- **사용 시기**: 같은 계층에서 연관된 주제를 다룰 때
- **특징**:
  - 관계 세부 정보 표시 가능 (#relation:complementary, #relation:alternative)
  - 횡적 탐색 지원
- **예시**:
  ```markdown
  # Siblings.Related #Siblings.Related

  * [User Authorization](./authorization.md) #relation:complementary - 권한 관리 (보완 관계)
  * [OAuth Integration](./oauth.md) #relation:alternative - OAuth 인증 (대안)
  * [Password Reset](./password-reset.md) #relation:related - 비밀번호 재설정
  ```

#### `#Origin`
- **의미**: 원본 문서 또는 파생 출처
- **사용 시기**: 다른 문서를 기반으로 작성되었거나 번역/요약한 경우
- **특징**:
  - 지적 계보 추적
  - 원본 참조 제공
- **예시**:
  ```markdown
  # Origin #Origin

  * [Original RFC](https://tools.ietf.org/html/rfc6749) @external:rfc - OAuth 2.0 원본 명세
  * [English Version](./auth-en.md) - 영문 원본 문서
  ```

#### `#Implements`
- **의미**: 이 문서가 구현하는 명세나 인터페이스
- **사용 시기**: 추상적 명세를 구체적으로 구현할 때
- **특징**:
  - 명세와 구현의 연결
  - 계약 준수 검증 가능
- **예시**:
  ```markdown
  # Implements #Implements

  * [Auth Interface](../interfaces/auth-interface.md) - 인증 인터페이스 명세
  * [Security Policy](../policies/security-policy.md) - 보안 정책 요구사항
  ```

#### `#References`
- **의미**: 참고 자료 및 관련 문서
- **사용 시기**: 추가 학습이나 컨텍스트 이해에 도움이 되는 자료가 있을 때
- **특징**:
  - 의존성은 아니지만 유용한 자료
  - 외부 리소스 포함 가능
- **예시**:
  ```markdown
  # References #References

  * [OAuth 2.0 Spec](https://oauth.net/2/) @external:specification - OAuth 2.0 명세
  * [Best Practices](./best-practices.md) - 인증 모범 사례
  * [Security Considerations](https://tools.ietf.org/html/rfc6819) @external:rfc - 보안 고려사항
  ```

---

## 메타데이터 패턴

### 목적
관계 항목에 추가 정보를 제공하여 자동 분석 및 분류를 지원합니다.

### 패턴 상세

#### `@type:value`
- **목적**: 관계의 타입 또는 대상의 종류 명시
- **위치**: 링크 뒤, 설명 앞
- **일반적인 값**:
  - `interface`: 인터페이스 정의
  - `implementation`: 구체적 구현
  - `utility`: 유틸리티 함수/모듈
  - `service`: 서비스 컴포넌트
  - `architecture`: 아키텍처 문서
  - `api`: API 명세
  - `guide`: 가이드 문서
- **예시**:
  ```markdown
  * [User Type](./types.md#user) @type:interface - 인터페이스
  * [Logger](./logger.md) @type:utility - 유틸리티
  * [Auth Service](./auth-service.md) @type:service - 서비스
  ```

#### `#relation:value`
- **목적**: 관계의 성격 명시 (주로 Siblings.Related에서 사용)
- **위치**: 링크 뒤, 설명 앞
- **일반적인 값**:
  - `complementary`: 보완 관계 (함께 사용)
  - `alternative`: 대안 관계 (선택적 사용)
  - `related`: 일반적 연관
  - `prerequisite`: 선행 조건
  - `extension`: 확장 관계
- **예시**:
  ```markdown
  * [Authorization](./authz.md) #relation:complementary - 보완 관계
  * [OAuth](./oauth.md) #relation:alternative - 대안
  * [Session](./session.md) #relation:extension - 확장 기능
  ```

#### `!strength`
- **목적**: 의존성 강도 표시 (주로 Dependencies에서 사용)
- **위치**: 링크 뒤, 설명 앞
- **가능한 값**:
  - `!required`: 필수 의존성 (없으면 동작 불가)
  - `!recommended`: 권장 의존성 (없어도 동작하지만 권장)
  - `!optional`: 선택적 의존성 (추가 기능용)
- **예시**:
  ```markdown
  * [User Type](./types.md) !required - 필수
  * [Validator](./validator.md) !recommended - 권장
  * [Metrics](./metrics.md) !optional - 선택
  ```

#### `@external:domain`
- **목적**: 외부 리소스 표시
- **위치**: 링크 뒤, 설명 앞
- **일반적인 값**:
  - `api`: 외부 API
  - `library`: 외부 라이브러리
  - `service`: 외부 서비스
  - `specification`: 외부 명세
  - `rfc`: RFC 문서
  - `documentation`: 외부 문서
- **예시**:
  ```markdown
  * [JWT.io](https://jwt.io) @external:library - JWT 라이브러리
  * [OAuth Spec](https://oauth.net) @external:specification - OAuth 명세
  * [Auth0 API](https://auth0.com/docs) @external:api - Auth0 API
  ```

### 메타데이터 조합
메타데이터는 여러 개를 조합하여 사용할 수 있습니다:

```markdown
# Dependencies #Dependencies

* [User Type](./types.md#user) @type:interface !required - 사용자 인터페이스 (필수)
* [JWT Library](https://jwt.io) @external:library !required - JWT 라이브러리 (외부, 필수)
* [Logger](./logger.md) @type:utility !recommended - 로깅 유틸리티 (권장)

# Siblings.Related #Siblings.Related

* [Authorization](./authz.md) @type:implementation #relation:complementary - 권한 관리 (보완 관계)
```

---

## 심볼 정의

### 목적
문서 내에서 재사용 가능한 개념이나 구현을 명시적으로 정의합니다.

### `#labs` 태그 (실험적 심볼)

#### 사용 시기
- 아직 탐색 중인 개념
- 여러 대안을 검토하는 단계
- 구현 방식이 확정되지 않은 경우

#### 형식
```markdown
## {{SymbolName}} #labs

{{실험적인 심볼에 대한 설명}}

**탐색 중인 대안**:
- {{대안 1}}: {{설명}}
- {{대안 2}}: {{설명}}

**의존성**:
- [{{Symbol}}]({{./file.md#symbol}}) - {{역할 설명}}
```

#### 예시
```markdown
## CreateUserCommand #labs

실험적인 사용자 생성 커맨드입니다.

**탐색 중인 대안**:
- 단일 단계: 한 번에 모든 정보 입력 (빠르지만 UX 부담)
- 다단계: 기본정보 → 프로필 → 검증 (단계별 진행)

**의존성**:
- [User](./types.md#user) - 생성할 대상 타입
- [Validator](../shared/validators.md) - 입력 검증 로직
```

#### 참조 방법
다른 문서에서 실험적 심볼을 참조할 때:

```markdown
**의존성**:
- [CreateUserCommand](./contracts.md#createusercommand%20#labs) - 사용자 생성 (⚠️ 실험적)
```

**참고**:
- 링크 앵커에 `%20#labs` 추가 (URL 인코딩)
- 설명에 `(⚠️ 실험적)` 표시 추가

### 안정화된 심볼

#### 사용 시기
- 구현 방식이 확정된 경우
- 프로덕션에서 사용 중인 개념
- 더 이상 변경되지 않을 것으로 예상되는 경우

#### 형식
```markdown
## {{StableSymbol}}

{{안정화된 심볼에 대한 설명}}

**의존성**:
- [{{Symbol}}]({{./file.md#symbol}}) - {{역할 설명}}

**구현**: [{{코드 경로}}]({{../../src/path/to/code.ts}})
```

#### 예시
```markdown
## UpdateUserCommand

사용자 정보 업데이트 커맨드입니다. (안정화됨)

**의존성**:
- [User](./types.md#user) - 업데이트 대상 타입
- [ValidationResult](./types.md#validationresult) - 검증 결과 타입

**구현**: [UpdateUserCommand.ts](../../src/commands/UpdateUserCommand.ts)

### 필드
- `userId`: 사용자 ID (필수)
- `updates`: 업데이트할 필드 맵 (부분 업데이트 지원)
```

### 안정화 프로세스

**Before (실험적)**:
```markdown
## CreateUserCommand #labs
(탐색 중 - 여러 대안 존재)
```

**After (안정화)**:
```markdown
## CreateUserCommand
(안정화됨 - 다단계 방식 선정)
```

**영향**:
1. `#labs` 태그 제거
2. 의존하는 모든 문서에서 `(⚠️ 실험적)` 경고 제거
3. `symbol.md` 인덱스에서 Labs → Stable 섹션으로 이동

---

## 작성 예시

### 예시 1: Feature 문서

```markdown
---
id: user-authentication
type: feature
status: stable
version: 2.0.0
---

# User Authentication

사용자 인증 시스템의 핵심 기능을 정의합니다.

## Overview

이 문서는 JWT 기반 사용자 인증 흐름을 설명합니다.
로그인, 토큰 발급, 토큰 검증의 전체 프로세스를 다룹니다.

# Parent #Parent

* [Security Layer](../security/README.md) @type:architecture - 보안 계층의 일부

# Dependencies #Dependencies

* [User Type](./types.md#user) @type:interface !required - 사용자 엔티티 정의
* [JWT Library](https://jwt.io/introduction) @external:library !required - JWT 토큰 라이브러리
* [Password Validator](../shared/validators.md#password) @type:utility !recommended - 비밀번호 검증

# Children #Children

* [Login Flow](./login-flow.md) @type:implementation - 로그인 프로세스 상세
* [Token Management](./token-management.md) @type:implementation - 토큰 생성 및 검증

# Siblings.Related #Siblings.Related

* [User Authorization](./authorization.md) @type:feature #relation:complementary - 권한 관리 시스템

# References #References

* [OAuth 2.0 Spec](https://oauth.net/2/) @external:specification - OAuth 2.0 명세
* [JWT Best Practices](https://tools.ietf.org/html/rfc8725) @external:rfc - JWT 보안 권장사항

---

## Authentication Flow

1. 사용자가 credentials 제공
2. 서버가 검증 후 JWT 발급
3. 클라이언트가 요청 시 JWT 포함
4. 서버가 JWT 검증 후 처리

---

*Last Updated: 2025-10-13*
```

### 예시 2: Layer 문서 (contracts.md)

```markdown
---
id: user-contracts
type: layer
status: stable
version: 1.0.0
---

# User Contracts

사용자 관련 커맨드와 이벤트를 정의합니다.

# Dependencies #Dependencies

* [User Type](./types.md#user) @type:interface !required - 사용자 타입 정의
* [Validation Types](./types.md#validation) @type:interface !required - 검증 타입 정의

---

## CreateUserCommand

사용자 생성 커맨드입니다. (안정화됨)

**의존성**:
- [User](./types.md#user) - 생성할 대상 타입
- [EmailValidator](../shared/validators.md#email) - 이메일 검증

**구현**: [CreateUserCommand.ts](../../src/commands/CreateUserCommand.ts)

### 필드
- `username`: 사용자명 (필수, 3-20자)
- `email`: 이메일 주소 (필수)
- `password`: 비밀번호 (필수, 8자 이상)

---

## UpdateUserProfile #labs

사용자 프로필 업데이트 커맨드입니다. (실험적)

**탐색 중인 대안**:
- 전체 교체: 모든 필드를 새 값으로 교체
- 부분 업데이트: 변경된 필드만 업데이트 (Patch 방식)

**의존성**:
- [User](./types.md#user) - 업데이트 대상
- [Profile](./types.md#profile) - 프로필 타입

---

*Last Updated: 2025-10-13*
```

---

*Last Updated: 2025-10-13*
