---
rdfId: dependency-linker/docs/nextFractal/core/metadata-annotations.md
id: metadata-annotations
type: specification
category: core
status: stable
version: 1.0.0
created: 2025-10-13
---

# Metadata Annotations System #Specification

> Fractal Document Structure의 메타데이터 어노테이션 시스템 - 문서 간 관계와 의존성을 명시하는 표준

## Parent #Parent

* [Core System](./README.md) @type:architecture !required - 프랙탈 Core 시스템

## Children #Children

* [Validation Report](./08-01-metadata-annotations-validation.md) @type:validation-report !optional - 메타데이터 검증 리포트

## 📝 개요 #Overview

**Metadata Annotations**는 Fractal 문서에서 링크에 추가 메타데이터를 부여하여 자동 분석, 의존성 그래프 생성, 문서 네비게이션을 지원하는 시스템입니다.

**핵심 기능**:
- 문서/파일의 타입과 역할 명시 (`@type:`)
- 의존성 강도 표시 (`!required`, `!recommended`, `!optional`)
- 관계 성격 정의 (`#relation:`)
- 외부 리소스 구분 (`@external:`)

**사용 위치**: 주로 Heading Tags 섹션의 링크 항목에 사용
- `#Dependencies` - 의존성 강도 표시
- `#Children`, `#Parent` - 타입 어노테이션
- `#Siblings.Related` - 관계 유형 표시
- `#References` - 외부 리소스 표시
- `#Implementation` - 구현 파일 타입 및 필수 여부

## 🎯 어노테이션 타입 #AnnotationTypes

### 1. Type Annotation (`@type:`)

**목적**: 링크 대상의 타입이나 역할을 명시

**문법**: `@type:value`

**위치**: 링크 바로 뒤, 설명 앞

**일반적인 값**:

| 값 | 의미 | 사용 예 |
|---|------|---------|
| `@type:implementation` | 구체적 구현 코드 | TypeScript/JavaScript 파일 |
| `@type:interface` | 인터페이스 정의 | 타입 정의, API 인터페이스 |
| `@type:specification` | 명세 문서 | 시스템 설계, 프로토콜 명세 |
| `@type:architecture` | 아키텍처 설계 | 시스템 구조, 설계 패턴 |
| `@type:guide` | 가이드 문서 | 사용법, 튜토리얼 |
| `@type:utility` | 유틸리티 | 헬퍼 함수, 공통 모듈 |
| `@type:service` | 서비스 컴포넌트 | 비즈니스 로직, 서비스 레이어 |
| `@type:api` | API 명세 | REST API, GraphQL 스키마 |
| `@type:feature` | 기능 문서 | 기능 설명, 요구사항 |
| `@type:template` | 템플릿 파일 | 코드 템플릿, 문서 템플릿 |
| `@type:example` | 예제 | 샘플 코드, 사용 예제 |
| `@type:reference` | 참조 문서 | 레퍼런스, 치트시트 |

**예시**:
```markdown
# Dependencies #Dependencies

* [User Type](./types.md#user) @type:interface - 사용자 인터페이스 정의
* [Logger](./logger.md) @type:utility - 로깅 유틸리티
* [Auth Service](./auth-service.md) @type:service - 인증 서비스

# Implementation #Implementation

* [/src/rules/types.ts](/src/rules/types.ts) @type:implementation - Type definitions
* [/src/rules/RuleLoader.ts](/src/rules/RuleLoader.ts) @type:implementation - Rule loading
* [/src/cli/main.ts](/src/cli/main.ts) @type:implementation - CLI entry point
```

### 2. Dependency Strength (`!strength`)

**목적**: 의존성의 필수 정도를 표시

**문법**: `!required`, `!recommended`, `!optional`

**위치**: 링크 바로 뒤, 설명 앞 (주로 Dependencies 섹션)

**가능한 값**:

| 값 | 의미 | 기준 |
|---|------|------|
| `!required` | **필수 의존성** | 없으면 동작 불가, 빌드 실패 |
| `!recommended` | **권장 의존성** | 없어도 동작하지만 기능 제한 또는 품질 저하 |
| `!optional` | **선택적 의존성** | 추가 기능용, 없어도 핵심 기능 동작 |

**예시**:
```markdown
# Dependencies #Dependencies

* [GraphDatabase](./database.md) @type:implementation !required - 필수 데이터베이스
* [Logger](./logger.md) @type:utility !recommended - 로깅 권장
* [Metrics](./metrics.md) @type:service !optional - 메트릭 수집 (선택)
```

**조합 사용**:
```markdown
* [/src/cli/main.ts](/src/cli/main.ts) @type:implementation !required - CLI 진입점 (필수)
* [JWT Library](https://jwt.io) @external:library !required - JWT 라이브러리 (외부, 필수)
```

### 3. Relation Type (`#relation:`)

**목적**: 문서 간 관계의 성격을 명시

**문법**: `#relation:value`

**위치**: 링크 바로 뒤, 설명 앞 (주로 Siblings.Related 섹션)

**일반적인 값**:

| 값 | 의미 | 사용 시나리오 |
|---|------|--------------|
| `#relation:complementary` | **보완 관계** | 함께 사용하여 완전한 기능 제공 |
| `#relation:alternative` | **대안 관계** | 같은 목적의 다른 방법 |
| `#relation:related` | **일반적 연관** | 관련은 있지만 독립적 |
| `#relation:prerequisite` | **선행 조건** | 먼저 이해해야 하는 개념 |
| `#relation:extension` | **확장 관계** | 기본 기능을 확장 |
| `#relation:competing` | **경쟁 관계** | 상호 배타적 선택지 |

**예시**:
```markdown
# Siblings.Related #Siblings.Related

* [User Authorization](./authorization.md) #relation:complementary - 권한 관리 (보완 관계)
* [OAuth Integration](./oauth.md) #relation:alternative - OAuth 인증 (대안)
* [Password Reset](./password-reset.md) #relation:extension - 비밀번호 재설정 (확장)
* [Session Management](./session.md) #relation:prerequisite - 세션 관리 (선행 개념)
```

### 4. External Resource (`@external:`)

**목적**: 외부 리소스의 도메인을 명시

**문법**: `@external:domain`

**위치**: 링크 바로 뒤, 설명 앞

**일반적인 값**:

| 값 | 의미 | 예시 |
|---|------|------|
| `@external:library` | 외부 라이브러리 | npm 패키지, PyPI |
| `@external:api` | 외부 API | REST API, GraphQL |
| `@external:service` | 외부 서비스 | SaaS, 클라우드 서비스 |
| `@external:specification` | 외부 명세 | W3C, WHATWG |
| `@external:rfc` | RFC 문서 | IETF RFC |
| `@external:documentation` | 외부 문서 | 공식 문서, 튜토리얼 |
| `@external:tool` | 외부 도구 | CLI 도구, 빌드 도구 |

**예시**:
```markdown
# Dependencies #Dependencies

* [JWT.io](https://jwt.io) @external:library !required - JWT 라이브러리
* [OAuth 2.0 Spec](https://oauth.net/2/) @external:specification - OAuth 명세
* [Auth0 API](https://auth0.com/docs) @external:api !recommended - Auth0 인증 API

# References #References

* [RFC 6749](https://tools.ietf.org/html/rfc6749) @external:rfc - OAuth 2.0 원본 명세
* [MDN Web Docs](https://developer.mozilla.org) @external:documentation - 웹 표준 문서
```

## 🔗 어노테이션 조합 패턴 #CombinationPatterns

### 패턴 1: 구현 파일 (Implementation Files)

```markdown
# Implementation #Implementation

* [/src/rules/types.ts](/src/rules/types.ts) @type:implementation - Type definitions
* [/src/rules/RuleLoader.ts](/src/rules/RuleLoader.ts) @type:implementation - Rule loading
* [/src/rules/RuleExecutor.ts](/src/rules/RuleExecutor.ts) @type:implementation - Execution engine
* [/src/cli/handlers/rules-handler.ts](/src/cli/handlers/rules-handler.ts) @type:implementation - CLI handler
* [/src/cli/main.ts](/src/cli/main.ts) @type:implementation !required - CLI entry point
```

**특징**:
- 절대 경로 사용 (`/src/...`)
- `@type:implementation` 필수
- 핵심 진입점에 `!required` 추가

### 패턴 2: 의존성 계층 (Dependency Hierarchy)

```markdown
# Dependencies #Dependencies

## Core Dependencies (필수)
* [GraphDatabase](./database.md) @type:implementation !required - 데이터베이스 레이어
* [RuleDefinition](./types.md#RuleDefinition) @type:interface !required - 규칙 타입 정의

## Service Dependencies (권장)
* [Logger](./logger.md) @type:utility !recommended - 로깅 서비스
* [Validator](./validator.md) @type:service !recommended - 검증 서비스

## Optional Dependencies (선택)
* [Metrics](./metrics.md) @type:service !optional - 성능 메트릭
* [Cache](./cache.md) @type:utility !optional - 캐시 레이어
```

**특징**:
- 강도별로 그룹화
- 각 항목에 타입과 강도 명시
- 계층적 구조로 우선순위 표현

### 패턴 3: 외부 의존성 (External Dependencies)

```markdown
# Dependencies #Dependencies

## Internal
* [Config](./config.md) @type:implementation !required - 설정 관리

## External
* [commander](https://www.npmjs.com/package/commander) @external:library !required - CLI 프레임워크
* [js-yaml](https://www.npmjs.com/package/js-yaml) @external:library !required - YAML 파서
* [glob](https://www.npmjs.com/package/glob) @external:library !recommended - 파일 패턴 매칭

## External Services
* [GitHub API](https://docs.github.com/en/rest) @external:api !optional - GitHub 통합
```

**특징**:
- 내부/외부 구분
- 외부 라이브러리는 `@external:library`
- npm/PyPI 링크 포함

### 패턴 4: 관련 문서 네트워크 (Related Document Network)

```markdown
# Siblings.Related #Siblings.Related

* [User Authentication](./authentication.md) @type:implementation #relation:complementary - 인증 시스템 (보완)
* [OAuth Integration](./oauth.md) @type:implementation #relation:alternative - OAuth 방식 (대안)
* [JWT Strategy](./jwt-strategy.md) @type:guide #relation:related - JWT 전략 가이드
* [Security Basics](./security-basics.md) @type:guide #relation:prerequisite - 보안 기초 개념

# References #References

* [OWASP Auth Guide](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html) @external:documentation - 인증 보안 가이드
* [RFC 6749](https://tools.ietf.org/html/rfc6749) @external:rfc - OAuth 2.0 명세
```

**특징**:
- 관계 유형으로 문서 간 연결 성격 명시
- 참조 문서는 외부 리소스 표시
- 타입 어노테이션으로 문서 종류 구분

## 🛠️ 실전 사용 가이드 #UsageGuide

### 규칙 1: 타입 어노테이션은 항상 명시

```markdown
❌ Bad:
* [main.ts](./main.ts) - CLI 진입점

✅ Good:
* [/src/cli/main.ts](/src/cli/main.ts) @type:implementation - CLI 진입점
```

### 규칙 2: 의존성에는 강도 표시

```markdown
❌ Bad:
# Dependencies #Dependencies
* [Database](./database.md) - 데이터베이스

✅ Good:
# Dependencies #Dependencies
* [Database](./database.md) @type:implementation !required - 데이터베이스
```

### 규칙 3: 외부 리소스는 명확히 구분

```markdown
❌ Bad:
* [commander](https://npmjs.com/package/commander) - CLI 프레임워크

✅ Good:
* [commander](https://npmjs.com/package/commander) @external:library !required - CLI 프레임워크
```

### 규칙 4: 관계는 구체적으로 명시

```markdown
❌ Bad:
# Siblings.Related #Siblings.Related
* [Authorization](./authz.md) - 권한 관리

✅ Good:
# Siblings.Related #Siblings.Related
* [Authorization](./authz.md) @type:implementation #relation:complementary - 권한 관리 (보완 관계)
```

### 규칙 5: 핵심 진입점은 !required

```markdown
✅ Good:
# Implementation #Implementation
* [/src/cli/main.ts](/src/cli/main.ts) @type:implementation !required - CLI entry point
* [/src/index.ts](/src/index.ts) @type:implementation !required - Package entry point
```

## 🔍 파싱 및 분석 #ParsingAnalysis

### 파싱 로직

메타데이터 어노테이션은 FractalDocumentAnalyzer에서 다음과 같이 파싱됩니다:

```typescript
// 어노테이션 파싱 정규식
const typePattern = /@type:(\w+)/;           // @type:implementation
const strengthPattern = /!(required|recommended|optional)/; // !required
const relationPattern = /#relation:(\w+)/;   // #relation:complementary
const externalPattern = /@external:(\w+)/;   // @external:library

// 링크 항목 예시
// * [Logger](./logger.md) @type:utility !recommended - 로깅 유틸리티

// 파싱 결과
{
  text: "Logger",
  url: "./logger.md",
  type: "utility",
  strength: "recommended",
  description: "로깅 유틸리티"
}
```

### 그래프 생성

어노테이션 정보는 의존성 그래프 생성에 활용됩니다:

```typescript
// 노드 속성으로 저장
{
  id: "/src/cli/main.ts",
  type: "implementation",
  required: true,
  category: "cli"
}

// 엣지 속성으로 저장
{
  source: "/src/cli/rules-handler.ts",
  target: "/src/rules/RuleLoader.ts",
  relationship: "dependency",
  strength: "required"
}
```

## 📚 관련 문서 #References

**Core Specification**:
* [Template Guide](../../../../../../../docs/nextFractal/core/template-guide.md) @type:guide - 전체 템플릿 가이드
* [Symbol System](../../../../../../../docs/nextFractal/core/symbol-system.md) @type:specification - 심볼 시스템
* [Hierarchy Management](../../../../../../../docs/nextFractal/core/hierarchy-management.md) @type:guide - 계층 관리

**Implementation**:
* [/src/fractal/FractalDocumentAnalyzer.ts](../../../../../../../src/fractal/FractalDocumentAnalyzer.ts) @type:implementation - 문서 분석기
* [/src/fractal/FractalHeadingTagParser.ts](../../../../../../../src/fractal/FractalHeadingTagParser.ts) @type:implementation - 태그 파서

**Examples**:
* [CLI Rules Documentation](../../../../../../../docs/nextFractal/cli/rules.md) @type:reference - 실제 사용 예시
* [Fractal CLI Documentation](../../../../../../../docs/nextFractal/core/cli/fractal-cli.md) @type:reference - CLI 문서 예시

## 🧪 테스트 #Tests

**Parser Tests**:
* [/tests/fractal-document-analyzer.test.ts](../../../../../../../tests/fractal-document-analyzer.test.ts) @type:test !required - FractalDocumentAnalyzer 단위 테스트
* [/tests/integration/fractal-analyzer-integration.test.ts](../../../../../../../tests/integration/fractal-analyzer-integration.test.ts) @type:test !recommended - 통합 테스트

**Configuration Tests**:
* [/tests/fractal-config-extensibility.test.ts](../../../../../../../tests/fractal-config-extensibility.test.ts) @type:test - 설정 확장성 테스트
* [/tests/yaml-parsing.test.ts](../../../../../../../tests/yaml-parsing.test.ts) @type:test - YAML 프론트매터 파싱 테스트

**Validation**:
* [Metadata Annotations Validation](./08-01-metadata-annotations-validation.md) @type:validation-report !required - 검증 보고서

## 🚀 버전 정보 #Version

**Version**: 1.0.0
**Status**: Stable
**Last Updated**: 2025-10-13

**변경 이력**:
- v1.0.0 (2025-10-13): 초안 작성, 4가지 어노테이션 타입 정의

---

*Last Updated: 2025-10-13*
*Status: Stable*
*Version: 1.0.0*
