---
rdfId: dependency-linker/docs/nextFractal/core/tags/usecases.md
id: fractal-tag-usecases
type: specification
status: stable
version: 1.0.0
---

# UseCases 태그

사용 사례 및 시나리오 문서와의 관계를 정의하는 태그입니다.

# Parent #Parent

* [Tag System](./README.md) @type:specification - 태그 시스템

# Dependencies #Dependencies

* [FractalRelationshipConfig.ts](../../../../src/parsers/markdown/FractalRelationshipConfig.ts) @type:implementation !required - 설정 파일에 등록 필요

# Siblings.Related #Siblings.Related

* [Requirements Tag](./requirements.md) @type:specification #relation:complementary - 요구사항과 함께 사용
* [Examples Tag](./examples.md) @type:specification #relation:complementary - 예시와 구분하여 사용

---

## Overview #Overview

### 목적

**실제 사용 맥락에서의 시스템 동작**을 시나리오로 문서화합니다.

### UseCases vs Examples

| 구분 | UseCases | Examples |
|------|----------|----------|
| 목적 | 시나리오 기반 동작 설명 | 코드 사용법 예시 |
| 관점 | 사용자 관점 워크플로우 | 개발자 관점 코드 샘플 |
| 형식 | 시나리오, 유스케이스 다이어그램 | 코드 스니펫, 튜토리얼 |
| 범위 | 전체 워크플로우 | 특정 기능/API |
| 독자 | 기획자, PM, QA, 개발자 | 개발자, 사용자 |

---

## Specification #Specification

### 필드 정보

**필드명**: `useCases`
**태그**: `UseCases`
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
```

---

## Examples #Examples

### 1. 기본 사용 (단일 유스케이스)

```markdown
# UseCases #UseCases

* [User Login Flow](./usecases/login-flow.md) @type:usecase !recommended - 사용자 로그인 시나리오
  * 정상 로그인
  * 실패 시나리오
  * 2FA 인증
```

---

### 2. 액터별 유스케이스

```markdown
# UseCases #UseCases

* [Admin Workflows](./usecases/admin.md) @type:usecase !required - 관리자 워크플로우
  * 사용자 관리
  * 시스템 설정
  * 로그 조회
* [User Workflows](./usecases/user.md) @type:usecase !required - 일반 사용자 워크플로우
  * 문서 작성/편집
  * 문서 공유
  * 검색
* [Guest Workflows](./usecases/guest.md) @type:usecase - 게스트 워크플로우
  * 공개 문서 열람
  * 회원가입
```

**패턴**: 권한별 시나리오 구분

---

### 3. 복잡도별 유스케이스

```markdown
# UseCases #UseCases

* [Basic Scenarios](./usecases/basic.md) @type:usecase !recommended - 기본 시나리오
  * 시작하기
  * 단순 작업
* [Advanced Scenarios](./usecases/advanced.md) @type:usecase - 고급 시나리오
  * 복잡한 워크플로우
  * 통합 시나리오
* [Error Scenarios](./usecases/error.md) @type:usecase !required - 에러 시나리오
  * 예외 처리
  * 복구 절차
```

---

### 4. Requirements와 UseCases 조합

```markdown
# Requirements #Requirements

* [Functional Requirements](./requirements/functional.md) @type:requirements !required
  * 시스템이 제공해야 할 기능

# UseCases #UseCases

* [User Scenarios](./usecases/scenarios.md) @type:usecase !required
  * Requirements를 만족하는 실제 사용 시나리오
  * 액터 간 상호작용
```

**목적**: 요구사항 → 사용 시나리오 구체화

---

### 5. 통합 시나리오

```markdown
# UseCases #UseCases

* [E2E Workflow](./usecases/e2e.md) @type:usecase !required - 전체 워크플로우
  * 사용자 등록부터 결제까지
  * 시스템 간 연동
* [Integration Scenarios](./usecases/integration.md) @type:usecase - 통합 시나리오
  * 외부 시스템 연동
  * 데이터 동기화
```

---

## ValidationRules #ValidationRules

### 1. 기능 문서는 유스케이스 필요 (권장)

```typescript
{
  name: "feature-needs-usecases",
  check: (relationships, metadata) => {
    if (metadata.type === "feature") {
      return relationships.useCases.length > 0;
    }
    return true;
  },
  message: "Feature documents should have use cases",
  level: "warning",
  enabled: true
}
```

---

### 2. 유스케이스 파일 존재 확인 (향후)

```typescript
{
  name: "usecase-file-exists",
  check: (relationships) => {
    return relationships.useCases.every(item => {
      if (!item.metadata.external) {
        return fs.existsSync(item.path);
      }
      return true;
    });
  },
  message: "Use case file not found",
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

# UseCases #UseCases

* [Common Scenarios](./usecases/common.md) @type:usecase !required
  * 일반적인 사용 패턴
* [Edge Cases](./usecases/edge.md) @type:usecase
  * 예외 상황 처리

# Specifications #Specifications

* [Technical Spec](./specs/technical.md) @type:specification !required
  * UseCases를 지원하는 기술 명세
```

---

### Architecture (아키텍처 문서)

```markdown
# UseCases #UseCases

* [System Workflows](./usecases/system.md) @type:usecase !required
  * 컴포넌트 간 상호작용
  * 데이터 흐름 시나리오
* [Failure Scenarios](./usecases/failure.md) @type:usecase !required
  * 장애 처리 시나리오
  * 복구 절차
```

---

### API Documentation (API 문서)

```markdown
# UseCases #UseCases

* [API Usage Scenarios](./usecases/api-usage.md) @type:usecase !recommended
  * 일반적인 API 호출 패턴
  * 인증 및 권한 시나리오
* [Integration Patterns](./usecases/integration.md) @type:usecase
  * 외부 시스템 통합 시나리오
```

---

## RelatedTagCombinations #RelatedTagCombinations

### UseCases + Requirements

```markdown
# Requirements #Requirements

* [Business Requirements](./requirements/business.md) @type:requirements !required
  * 비즈니스 요구사항

# UseCases #UseCases

* [Business Scenarios](./usecases/business.md) @type:usecase !required
  * 요구사항을 만족하는 실제 시나리오
```

**목적**: 요구사항 → 사용 시나리오 추적

---

### UseCases + Examples

```markdown
# UseCases #UseCases

* [User Workflows](./usecases/workflows.md) @type:usecase !required
  * 전체 워크플로우 시나리오

# Examples #Examples

* [Code Samples](./examples/samples.md) @type:example !recommended
  * 워크플로우 구현 예시 코드
```

**목적**: 시나리오(UseCases) + 구현(Examples)

---

### UseCases + Tests

```markdown
# UseCases #UseCases

* [User Scenarios](./usecases/scenarios.md) @type:usecase !required
  * 사용자 시나리오

# Tests #Tests

* [Scenario Tests](../../../../tests/scenarios.test.ts) @type:test !required
  * 유스케이스 검증 테스트
```

**목적**: 시나리오 → 테스트 추적

---

## CodeIntegration #CodeIntegration

### DocumentRelationships 인터페이스

```typescript
export interface DocumentRelationships {
  // ...기존 필드들
  useCases: RelationshipItem[];
}
```

---

### FractalRelationshipConfig 등록

```typescript
export const DEFAULT_RELATIONSHIP_TYPES: RelationshipTypeConfig[] = [
  // ...기존 타입들
  {
    field: "useCases",
    tag: "UseCases",
    cardinality: "0..N",
    description: "사용 사례 및 시나리오",
    required: false,
  },
];
```

---

### 분석 예시

```typescript
const analyzer = new FractalDocumentAnalyzer();
const result = await analyzer.analyze(markdown, filePath);

// UseCases 조회
if (result.relationships.useCases.length > 0) {
  console.log('Use Cases:');
  result.relationships.useCases.forEach(usecase => {
    const level = usecase.metadata.strength === 'required' ? '⭐' : '  ';
    console.log(`${level} ${usecase.title}`);
  });
}

// 액터별 분류
const useCasesByActor = classifyByActor(result.relationships.useCases);
console.log('Use cases by actor:', useCasesByActor);
```

---

## 📝 유스케이스 문서 작성 가이드

### 구조

```markdown
# [Use Case Title]

## Overview #Overview
**목적**: [유스케이스의 목적]
**액터**: [주요 액터]
**선행 조건**: [시작 전 만족해야 할 조건]
**후행 조건**: [완료 후 시스템 상태]

## 기본 흐름 (Main Flow)

1. [액터 액션]
2. [시스템 응답]
3. [액터 액션]
4. [시스템 응답]

## 대안 흐름 (Alternative Flows)

### 대안 1: [시나리오명]
**분기 시점**: [기본 흐름의 어느 단계]
1. [대안 단계 1]
2. [대안 단계 2]

### 대안 2: [시나리오명]
...

## 예외 흐름 (Exception Flows)

### 예외 1: [에러 시나리오]
**조건**: [예외 발생 조건]
**처리**: [시스템 처리 방법]

## UI/UX 노트
[화면 스크린샷 또는 와이어프레임 참조]

## NonFunctionalRequirements #NonFunctionalRequirements
- 응답 시간: < 2초
- 동시 사용자: 1000명
```

---

### 실전 예시: 로그인 유스케이스

```markdown
# 사용자 로그인

## Overview #Overview
**목적**: 인증된 사용자가 시스템에 접근
**액터**: 일반 사용자
**선행 조건**:
- 사용자가 등록되어 있음
- 로그인 페이지 접근

**후행 조건**:
- 사용자 세션 생성
- 메인 대시보드로 이동

## 기본 흐름

1. 사용자가 이메일 입력
2. 시스템이 이메일 형식 검증
3. 사용자가 비밀번호 입력
4. 사용자가 "로그인" 버튼 클릭
5. 시스템이 인증 정보 검증
6. 시스템이 세션 생성
7. 시스템이 메인 대시보드로 리다이렉트

## 대안 흐름

### 대안 1: 2단계 인증 (2FA)
**분기 시점**: 5단계 (인증 정보 검증 후)
1. 시스템이 2FA 코드 전송
2. 사용자가 2FA 코드 입력
3. 시스템이 2FA 코드 검증
4. 기본 흐름 6단계로 복귀

### 대안 2: 자동 로그인
**분기 시점**: 1단계
1. 시스템이 저장된 토큰 확인
2. 토큰 유효성 검증
3. 기본 흐름 6단계로 바로 이동

## 예외 흐름

### 예외 1: 잘못된 인증 정보
**조건**: 5단계에서 이메일/비밀번호 불일치
**처리**:
1. 시스템이 에러 메시지 표시
2. 로그인 시도 횟수 증가
3. 3회 실패 시 계정 일시 잠금

### 예외 2: 계정 비활성화
**조건**: 5단계에서 비활성 계정 감지
**처리**:
1. 시스템이 비활성 안내 메시지 표시
2. 계정 복구 링크 제공

## UI/UX 노트
- 로그인 폼은 중앙 배치
- 비밀번호는 마스킹 처리
- "비밀번호 찾기" 링크 제공
- 소셜 로그인 옵션 표시

## NonFunctionalRequirements #NonFunctionalRequirements
- 인증 응답 시간: < 500ms
- 비밀번호 해시: bcrypt (cost=10)
- 세션 만료: 24시간
- HTTPS 필수
```

---

## 📊 유스케이스 커버리지 추적

### 스크립트

```bash
#!/bin/bash
# check-usecase-coverage.sh

echo "=== Use Case Coverage ==="

# 전체 기능 문서 수
features=$(find docs -name "*.md" -exec grep -l "type: feature" {} \; | wc -l)

# UseCases 태그 있는 문서 수
with_usecases=$(grep -r "# UseCases #UseCases" docs | wc -l)

# 커버리지 계산
coverage=$(echo "scale=1; $with_usecases * 100 / $features" | bc)

echo "Features: $features"
echo "With UseCases: $with_usecases"
echo "Coverage: ${coverage}%"
```

---

## Troubleshooting #Troubleshooting

### 1. UseCases vs Examples 선택

**질문**: "이것은 UseCase인가 Example인가?"

**답변**:
- **시나리오와 워크플로우** → UseCases
- **코드 사용법** → Examples
- **둘 다 필요** → UseCases + Examples

```markdown
# UseCases #UseCases
* [User Workflow](./usecases/workflow.md) @type:usecase
  * 전체 프로세스 시나리오

# Examples #Examples
* [Code Sample](./examples/code.md) @type:example
  * 워크플로우 구현 코드
```

---

### 2. 유스케이스 세분화

```markdown
# ❌ 너무 단순
# UseCases #UseCases
* [All Scenarios](./usecases.md)

# ✅ 적절히 세분화
# UseCases #UseCases
* [Basic User Flow](./usecases/basic.md)
* [Admin Flow](./usecases/admin.md)
* [Error Scenarios](./usecases/errors.md)
```

---

### 3. 유스케이스 위치

**원칙**: 기능 문서와 가까운 곳에 `usecases/` 디렉토리

```
docs/feature/
├── README.md (기능 개요)
├── requirements/
│   └── user-requirements.md
├── usecases/
│   ├── basic-flow.md
│   ├── admin-flow.md
│   └── error-scenarios.md
└── specs/
    └── technical-spec.md
```

---

## Automation #Automation

### 시나리오 테스트 생성

```typescript
// tests/scenario-generator.test.ts
import { generateScenarioTests } from './helpers';

describe('Automated Scenario Tests', () => {
  it('should generate tests from use cases', async () => {
    const useCaseDoc = readFileSync('docs/usecases/login.md', 'utf-8');
    const scenarios = parseUseCaseScenarios(useCaseDoc);

    for (const scenario of scenarios) {
      const test = generateScenarioTests(scenario);
      expect(test).toBeDefined();
    }
  });
});
```

---

## FutureExpansion #FutureExpansion

### 계획 기능

1. **UseCase Validation**: 시나리오 일관성 검증
2. **Scenario Coverage**: 시나리오-테스트 커버리지 추적
3. **Interactive Diagrams**: 유스케이스 다이어그램 자동 생성

```bash
# 향후 구현 예정
npm run cli -- fractal --validate-usecases docs/feature.md
npm run cli -- fractal --generate-diagram docs/usecases/flow.md
```

---

*Last Updated: 2025-10-13*
