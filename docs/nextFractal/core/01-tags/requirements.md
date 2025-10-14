---
rdfId: dependency-linker/docs/nextFractal/core/tags/requirements.md
id: fractal-tag-requirements
type: specification
status: stable
version: 1.0.0
---

# Requirements 태그

요구사항 문서와의 관계를 정의하는 태그입니다.

# Parent #Parent

* [Tag System](./README.md) @type:specification - 태그 시스템

# Dependencies #Dependencies

* [FractalRelationshipConfig.ts](../../../../src/parsers/markdown/FractalRelationshipConfig.ts) @type:implementation !required - 설정 파일에 등록 필요

# Siblings.Related #Siblings.Related

* [Specifications Tag](./specifications.md) @type:specification #relation:complementary - 명세와 함께 사용
* [UseCases Tag](./usecases.md) @type:specification #relation:complementary - 유스케이스와 함께 사용

---

## Overview #Overview

### 목적

**시스템이 만족해야 할 요구사항**을 추적하고 연결합니다.

### Requirements 계층

```
Business Requirements (비즈니스 요구사항)
       ↓
User Requirements (사용자 요구사항)
       ↓
Functional Requirements (기능 요구사항)
       ↓
Non-Functional Requirements (비기능 요구사항)
```

---

## Specification #Specification

### 필드 정보

**필드명**: `requirements`
**태그**: `Requirements`
**카디널리티**: `0..N` (선택적, 복수)
**필수 여부**: 기능 문서에서 권장

### 관계 방향

```
Requirements (요구사항)
       ↓
UseCases (사용 사례)
       ↓
Specifications (기술 명세)
       ↓
Implements (구현)
       ↓
Tests (검증)
```

---

## Examples #Examples

### 1. 기본 사용 (단일 요구사항 문서)

```markdown
# Requirements #Requirements

* [Functional Requirements](./requirements/functional.md) @type:requirements !required - 기능 요구사항
  * 사용자 인증
  * 데이터 관리
  * 보고서 생성
```

---

### 2. 계층별 요구사항

```markdown
# Requirements #Requirements

* [Business Requirements](./requirements/business.md) @type:requirements !required - 비즈니스 요구사항
  * 비즈니스 목표
  * ROI 목표
* [User Requirements](./requirements/user.md) @type:requirements !required - 사용자 요구사항
  * 사용자 니즈
  * User story
* [Functional Requirements](./requirements/functional.md) @type:requirements !required - 기능 요구사항
  * 시스템 기능
* [Non-Functional Requirements](./requirements/non-functional.md) @type:requirements !required - 비기능 요구사항
  * 성능, 보안, 가용성
```

**패턴**: 비즈니스 → 사용자 → 기능 → 비기능 순서

---

### 3. 카테고리별 요구사항

```markdown
# Requirements #Requirements

* [Authentication Requirements](./requirements/auth.md) @type:requirements !required - 인증 요구사항
* [Data Requirements](./requirements/data.md) @type:requirements !required - 데이터 요구사항
* [Performance Requirements](./requirements/performance.md) @type:requirements !required - 성능 요구사항
* [Security Requirements](./requirements/security.md) @type:requirements !required - 보안 요구사항
* [Compliance Requirements](./requirements/compliance.md) @type:requirements - 규정 준수 요구사항
```

---

### 4. Requirements → UseCases → Specifications 추적

```markdown
# Requirements #Requirements

* [User Requirements](./requirements/user.md) @type:requirements !required
  * 사용자가 원하는 기능

# UseCases #UseCases

* [User Scenarios](./usecases/scenarios.md) @type:usecase !required
  * Requirements를 만족하는 시나리오

# Specifications #Specifications

* [Technical Spec](./specs/technical.md) @type:specification !required
  * 시나리오를 구현하는 기술 명세
```

**목적**: 요구사항 → 시나리오 → 명세 추적성

---

### 5. 외부 요구사항 참조

```markdown
# Requirements #Requirements

* [ISO 27001 Requirements](https://www.iso.org/standard/27001) @external:compliance !required - 보안 표준
* [GDPR Requirements](https://gdpr.eu) @external:compliance !required - 개인정보보호
* [Internal Requirements](./requirements/internal.md) @type:requirements !required - 내부 요구사항
```

---

## ValidationRules #ValidationRules

### 1. 기능 문서는 요구사항 필요 (권장)

```typescript
{
  name: "feature-needs-requirements",
  check: (relationships, metadata) => {
    if (metadata.type === "feature") {
      return relationships.requirements.length > 0;
    }
    return true;
  },
  message: "Feature documents should have requirements",
  level: "warning",
  enabled: true
}
```

---

### 2. 필수 요구사항 존재 확인

```typescript
{
  name: "required-requirements-present",
  check: (relationships) => {
    const required = relationships.requirements.filter(
      item => item.metadata.strength === "required"
    );
    return required.length > 0;
  },
  message: "At least one required requirement is needed",
  level: "warning",
  enabled: false
}
```

---

## GuideByDocType #GuideByDocType

### Feature (기능 문서)

```markdown
# Requirements #Requirements

* [User Requirements](./requirements/user.md) @type:requirements !required
  * 사용자 니즈
  * User story
* [Functional Requirements](./requirements/functional.md) @type:requirements !required
  * 시스템이 제공할 기능
* [Non-Functional Requirements](./requirements/non-functional.md) @type:requirements !required
  * 성능, 보안, 가용성

# UseCases #UseCases

* [User Scenarios](./usecases/scenarios.md) @type:usecase !required
  * 요구사항을 만족하는 시나리오

# Specifications #Specifications

* [Technical Spec](./specs/technical.md) @type:specification !required
  * 시나리오 구현 명세
```

---

### Architecture (아키텍처 문서)

```markdown
# Requirements #Requirements

* [System Requirements](./requirements/system.md) @type:requirements !required
  * 시스템 수준 요구사항
* [Quality Attributes](./requirements/quality.md) @type:requirements !required
  * 품질 속성 (성능, 보안, 확장성)
```

---

### Implementation (구현 문서)

```markdown
# Requirements #Requirements

* [Implementation Requirements](./requirements/impl.md) @type:requirements !required
  * 구현 시 만족해야 할 요구사항

# Specifications #Specifications

* [Technical Spec](./specs/technical.md) @type:specification !required
  * 요구사항을 만족하는 기술 명세

# Implements #Implements

* [Actual Code](../../src/feature.ts) @type:implementation !required
  * 실제 구현 코드
```

---

## RelatedTagCombinations #RelatedTagCombinations

### Requirements + UseCases + Specifications

```markdown
# Requirements #Requirements

* [User Requirements](./requirements/user.md) @type:requirements !required
  * What (무엇을 해야 하는가)

# UseCases #UseCases

* [User Scenarios](./usecases/scenarios.md) @type:usecase !required
  * When & Who (언제, 누가 사용하는가)

# Specifications #Specifications

* [Technical Spec](./specs/technical.md) @type:specification !required
  * How (어떻게 구현하는가)
```

**목적**: 완전한 요구사항 추적 체계

---

### Requirements + Tests

```markdown
# Requirements #Requirements

* [Functional Requirements](./requirements/functional.md) @type:requirements !required
  * 검증 가능한 요구사항

# Tests #Tests

* [Acceptance Tests](../../../../tests/acceptance.test.ts) @type:test !required
  * 요구사항 검증 테스트
```

**목적**: 요구사항 → 검증 추적

---

### Requirements + Examples

```markdown
# Requirements #Requirements

* [User Requirements](./requirements/user.md) @type:requirements !required
  * 사용자 니즈

# Examples #Examples

* [Usage Examples](./examples/usage.md) @type:example !recommended
  * 요구사항 만족 예시
```

**목적**: 요구사항 → 예시 시연

---

## CodeIntegration #CodeIntegration

### DocumentRelationships 인터페이스

```typescript
export interface DocumentRelationships {
  // ...기존 필드들
  requirements: RelationshipItem[];
}
```

---

### FractalRelationshipConfig 등록

```typescript
export const DEFAULT_RELATIONSHIP_TYPES: RelationshipTypeConfig[] = [
  // ...기존 타입들
  {
    field: "requirements",
    tag: "Requirements",
    cardinality: "0..N",
    description: "요구사항 문서",
    required: false,
  },
];
```

---

### 분석 예시

```typescript
const analyzer = new FractalDocumentAnalyzer();
const result = await analyzer.analyze(markdown, filePath);

// Requirements 조회
if (result.relationships.requirements.length > 0) {
  console.log('Requirements:');
  result.relationships.requirements.forEach(req => {
    const strength = req.metadata.strength || 'optional';
    console.log(`  [${strength}] ${req.title}`);
  });
}

// 필수 요구사항 필터링
const required = result.relationships.requirements.filter(
  r => r.metadata.strength === 'required'
);
console.log(`Required requirements: ${required.length}`);

// 카테고리별 분류
const byCategory = classifyByCategory(result.relationships.requirements);
```

---

## WritingGuide #WritingGuide

### 구조

```markdown
# [Requirements Document Title]

## Overview #Overview
**목적**: [요구사항 문서의 목적]
**범위**: [다루는 범위]
**대상 독자**: [독자]

## 기능 요구사항 (Functional Requirements)

### FR-001: [요구사항 제목]
**우선순위**: High | Medium | Low
**설명**: [상세 설명]
**검증 기준**: [어떻게 검증할 것인가]
**비고**: [추가 정보]

### FR-002: [요구사항 제목]
...

## 비기능 요구사항 (Non-Functional Requirements)

### NFR-001: 성능 요구사항
- 응답 시간: < 200ms (95th percentile)
- 처리량: > 1000 req/s
- 동시 사용자: 10000명

### NFR-002: 보안 요구사항
- 인증: OAuth 2.0
- 암호화: TLS 1.3
- 비밀번호: bcrypt (cost=10)

### NFR-003: 가용성 요구사항
- Uptime: 99.9%
- RTO: < 4시간
- RPO: < 1시간

## 제약사항 (Constraints)
- 예산: $100,000
- 일정: 3개월
- 기술 스택: Node.js, PostgreSQL

## 가정사항 (Assumptions)
- 사용자는 모던 브라우저 사용
- 안정적인 인터넷 연결

## 의존성 (Dependencies)
- 외부 API: Stripe, SendGrid
- 내부 시스템: User DB, Logger
```

---

### 실전 예시: 인증 시스템 요구사항

```markdown
# 사용자 인증 시스템 요구사항

## Overview #Overview
**목적**: 안전한 사용자 인증 및 권한 관리 시스템 구축
**범위**: 회원가입, 로그인, 비밀번호 관리, 권한 관리
**대상 독자**: 개발팀, QA팀, 보안팀

## FunctionalRequirements #FunctionalRequirements

### FR-001: 회원가입
**우선순위**: High
**설명**: 신규 사용자는 이메일과 비밀번호로 가입할 수 있어야 함
**상세**:
- 이메일 형식 검증
- 비밀번호 강도 검증 (최소 8자, 대소문자+숫자+특수문자)
- 이메일 인증 필수
- 중복 이메일 방지

**검증 기준**:
- 유효한 정보로 가입 성공
- 중복 이메일로 가입 실패
- 약한 비밀번호로 가입 실패

### FR-002: 로그인
**우선순위**: High
**설명**: 사용자는 이메일과 비밀번호로 로그인할 수 있어야 함
**상세**:
- 이메일/비밀번호 검증
- 3회 실패 시 계정 일시 잠금 (30분)
- 세션 생성 및 관리
- "로그인 유지" 옵션

**검증 기준**:
- 올바른 정보로 로그인 성공
- 틀린 정보로 로그인 실패
- 3회 실패 후 계정 잠금

### FR-003: 2단계 인증 (2FA)
**우선순위**: Medium
**설명**: 선택적으로 2FA를 활성화할 수 있어야 함
**상세**:
- TOTP 방식 지원
- QR 코드 생성
- 백업 코드 제공 (10개)

**검증 기준**:
- 2FA 활성화/비활성화 성공
- TOTP 코드로 로그인 성공
- 백업 코드로 로그인 성공

## NonFunctionalRequirements #NonFunctionalRequirements

### NFR-001: 성능
- 로그인 응답 시간: < 500ms
- 회원가입 처리 시간: < 2초
- 동시 로그인: 1000 req/s

### NFR-002: 보안
- 비밀번호 해시: bcrypt (cost=10)
- 세션 토큰: JWT (HS256)
- 통신: HTTPS 필수
- CSRF 보호: 모든 POST 요청
- Rate limiting: 5 req/min per IP

### NFR-003: 가용성
- Uptime: 99.9%
- 세션 만료: 24시간
- 리프레시 토큰: 30일

### NFR-004: 규정 준수
- GDPR: 개인정보 암호화, 삭제 권한
- OWASP Top 10: 취약점 대응
- PCI DSS: 결제 정보 처리 (향후)

## Constraints #Constraints

- 예산: $50,000
- 일정: 2개월
- 기술 스택: Node.js, PostgreSQL, Redis
- 팀: 개발자 3명, QA 1명

## Assumptions #Assumptions

- 사용자는 Chrome, Firefox, Safari 최신 버전 사용
- 안정적인 인터넷 연결 (2G 이상)
- 이메일 수신 가능

## Dependencies #Dependencies

- 외부 서비스: SendGrid (이메일 전송)
- 내부 시스템: User DB, Redis (세션 저장)
- 라이브러리: passport.js, bcrypt, jsonwebtoken

## TraceabilityMatrix #TraceabilityMatrix

| 요구사항 | 유스케이스 | 테스트 | 구현 |
|---------|-----------|--------|------|
| FR-001 | UC-001 | TC-001 | auth.ts:45 |
| FR-002 | UC-002 | TC-002 | auth.ts:120 |
| FR-003 | UC-003 | TC-003 | 2fa.ts:20 |
```

---

## CoverageTracking #CoverageTracking

### 추적 매트릭스

```markdown
| Requirement ID | UseCases | Specifications | Implements | Tests | Status |
|----------------|----------|----------------|------------|-------|--------|
| FR-001 | UC-001 | SPEC-001 | auth.ts | TC-001 | ✅ |
| FR-002 | UC-002 | SPEC-002 | auth.ts | TC-002 | ✅ |
| FR-003 | UC-003 | SPEC-003 | 2fa.ts | TC-003 | 🚧 |
```

---

### 스크립트

```bash
#!/bin/bash
# check-requirements-coverage.sh

echo "=== Requirements Coverage ==="

# 전체 요구사항 수
total_reqs=$(grep -r "### FR-" docs/requirements | wc -l)

# 구현된 요구사항 수
impl_reqs=$(grep -r "# Implements #Implements" docs | wc -l)

# 테스트된 요구사항 수
tested_reqs=$(grep -r "# Tests #Tests" docs | wc -l)

# 커버리지 계산
impl_coverage=$(echo "scale=1; $impl_reqs * 100 / $total_reqs" | bc)
test_coverage=$(echo "scale=1; $tested_reqs * 100 / $total_reqs" | bc)

echo "Total Requirements: $total_reqs"
echo "Implemented: $impl_reqs (${impl_coverage}%)"
echo "Tested: $tested_reqs (${test_coverage}%)"
```

---

## Troubleshooting #Troubleshooting

### 1. Requirements vs Specifications 선택

**질문**: "이것은 Requirement인가 Specification인가?"

**답변**:
- **무엇(What)을 해야 하는가?** → Requirements
- **어떻게(How) 동작하는가?** → Specifications
- **둘 다 필요** → Requirements + Specifications

```markdown
# Requirements #Requirements
* [What to build](./requirements.md) @type:requirements

# Specifications #Specifications
* [How to build](./specs.md) @type:specification
```

---

### 2. 요구사항 세분화

```markdown
# ❌ 너무 일반적
# Requirements #Requirements
* [All Requirements](./requirements.md)

# ✅ 적절히 세분화
# Requirements #Requirements
* [Functional Requirements](./requirements/functional.md)
* [Non-Functional Requirements](./requirements/non-functional.md)
* [Security Requirements](./requirements/security.md)
```

---

### 3. 요구사항 위치

**원칙**: 기능 문서와 가까운 곳에 `requirements/` 디렉토리

```
docs/feature/
├── README.md (기능 개요)
├── requirements/
│   ├── functional.md
│   ├── non-functional.md
│   └── security.md
├── usecases/
│   └── scenarios.md
└── specs/
    └── technical.md
```

---

## Automation #Automation

### 요구사항 검증

```typescript
// tests/validate-requirements.test.ts
import { validateRequirements } from './helpers';

describe('Requirements Validation', () => {
  it('should validate all requirements are testable', async () => {
    const reqDoc = readFileSync('docs/requirements/functional.md', 'utf-8');
    const requirements = parseRequirements(reqDoc);

    for (const req of requirements) {
      expect(req.verificationCriteria).toBeDefined();
      expect(req.priority).toMatch(/High|Medium|Low/);
    }
  });

  it('should trace requirements to implementations', async () => {
    const traceability = buildTraceabilityMatrix();

    for (const req of traceability.requirements) {
      expect(req.useCases.length).toBeGreaterThan(0);
      expect(req.implementations.length).toBeGreaterThan(0);
    }
  });
});
```

---

## FutureExpansion #FutureExpansion

### 계획 기능

1. **Requirements Validation**: 요구사항 일관성 검증
2. **Traceability Matrix**: 요구사항-구현-테스트 추적 매트릭스 자동 생성
3. **Coverage Report**: 요구사항 커버리지 리포트

```bash
# 향후 구현 예정
npm run cli -- fractal --validate-requirements docs/feature.md
npm run cli -- fractal --trace-matrix docs/feature.md
npm run cli -- fractal --requirements-coverage docs/
```

---

*Last Updated: 2025-10-13*
