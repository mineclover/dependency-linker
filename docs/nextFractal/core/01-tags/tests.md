---
rdfId: dependency-linker/docs/nextFractal/core/tags/tests.md
id: fractal-tag-tests
type: specification
status: stable
version: 1.0.0
---

# Tests 태그

테스트 파일 및 검증 코드와의 관계를 정의하는 태그입니다.

# Parent #Parent

* [Tag System](./README.md) @type:specification - 태그 시스템

# Dependencies #Dependencies

* [FractalRelationshipConfig.ts](../../../../src/parsers/markdown/FractalRelationshipConfig.ts) @type:implementation !required - 설정 파일에 등록 필요

# Siblings.Related #Siblings.Related

* [Examples Tag](./examples.md) @type:specification #relation:complementary - 예시 태그와 함께 사용

---

## Overview #Overview

### 목적

명세 문서와 해당 테스트 코드 간의 **검증 가능한 관계**를 명시합니다.

### 사용 시나리오

1. **명세 → 테스트**: 기능 명세가 테스트로 검증됨
2. **가이드 → 테스트**: 가이드의 예시 코드가 동작함을 증명
3. **구현 → 테스트**: 실제 구현이 테스트로 검증됨

---

## Specification #Specification

### 필드 정보

**필드명**: `tests`
**태그**: `Tests`
**카디널리티**: `0..N` (선택적, 복수)
**필수 여부**: 명세 문서에서 권장

### 관계 방향

```
Specification/Guide/Implementation
          ↓
        Tests
          ↓
     Test Results
```

---

## Examples #Examples

### 1. 기본 사용 (단일 테스트 파일)

```markdown
# Tests #Tests

* [Parser Tests](../../../../tests/parser.test.ts) @type:test !required - 파서 단위 테스트
```

**설명**:
- 상대 경로로 테스트 파일 참조
- `@type:test` 메타데이터로 타입 명시
- `!required` 강도로 필수 테스트 표시

---

### 2. 여러 테스트 파일

```markdown
# Tests #Tests

* [Unit Tests](../../../../tests/fractal-parser.test.ts) @type:test !required - 단위 테스트
  * parseHeadingTags() 검증
  * extractSectionByTag() 검증
* [Integration Tests](../../../../tests/fractal-integration.test.ts) @type:test !recommended - 통합 테스트
  * 전체 문서 분석 플로우
* [E2E Tests](../../../../tests/fractal-e2e.test.ts) @type:test - E2E 테스트
  * CLI 명령어 실행
```

**특징**:
- 테스트 타입별 구분 (단위/통합/E2E)
- 강도 차별화 (required > recommended > optional)
- 들여쓰기로 테스트 범위 상세화

---

### 3. 테스트 + 예시 조합

```markdown
# Tests #Tests

* [API Tests](../../../../tests/api.test.ts) @type:test !required - API 테스트

# Examples #Examples

* [Usage Examples](./examples.md) @type:example - 사용 예시
  * 예시 코드도 테스트됨
```

**패턴**: Tests는 자동화, Examples는 문서화

---

### 4. 외부 테스트 참조

```markdown
# Tests #Tests

* [Jest Test Suite](https://jestjs.io/docs/getting-started) @external:test-framework - Jest 테스트 프레임워크
* [Local Tests](../../../../tests/parser.test.ts) @type:test !required - 로컬 테스트
```

---

## ValidationRules #ValidationRules

### 1. 명세 문서는 테스트 필요 (권장)

**규칙**:
```typescript
{
  name: "spec-requires-tests",
  check: (relationships, metadata) => {
    if (metadata.type === "specification") {
      return relationships.tests.length > 0;
    }
    return true;
  },
  message: "Specification documents should have tests",
  level: "warning",
  enabled: true
}
```

**적용**:
- `type: specification` 문서에만 적용
- 경고 레벨 (에러 아님)

---

### 2. 테스트 파일 존재 확인 (향후)

```typescript
{
  name: "test-file-exists",
  check: (relationships) => {
    return relationships.tests.every(item => {
      return fs.existsSync(item.path);
    });
  },
  message: "Test file not found",
  level: "error",
  enabled: false // 향후 구현
}
```

---

### 3. 필수 테스트 검증

```typescript
{
  name: "required-tests-present",
  check: (relationships) => {
    const requiredTests = relationships.tests.filter(
      item => item.metadata.strength === "required"
    );
    return requiredTests.length > 0;
  },
  message: "At least one required test is needed",
  level: "warning",
  enabled: false
}
```

---

## GuideByDocType #GuideByDocType

### Specification (명세)

```markdown
# Tests #Tests

* [Unit Tests](../../../../tests/unit.test.ts) @type:test !required
  * 모든 API 검증
  * 에지 케이스 커버
* [Integration Tests](../../../../tests/integration.test.ts) @type:test !recommended
  * 전체 플로우 검증
```

**특징**: required 테스트 필수

---

### Guide (가이드)

```markdown
# Tests #Tests

* [Example Tests](../../../../tests/examples.test.ts) @type:test
  * 가이드의 코드 예시가 실행됨을 검증
```

**특징**: 예시 코드 실행 가능성 증명

---

### Implementation (구현)

```markdown
# Tests #Tests

* [Unit Tests](../../../../tests/implementation.test.ts) @type:test !required
* [Performance Tests](../../../../tests/performance.test.ts) @type:test
* [Security Tests](../../../../tests/security.test.ts) @type:test
```

**특징**: 기능/성능/보안 테스트 구분

---

## RelatedTagCombinations #RelatedTagCombinations

### Tests + Examples

```markdown
# Tests #Tests

* [Automated Tests](../../../../tests/feature.test.ts) @type:test !required

# Examples #Examples

* [Manual Examples](./examples.md) @type:example
  * 예시도 테스트로 검증됨
```

**목적**: 자동화된 검증 + 사람이 읽는 예시

---

### Tests + Implements

```markdown
# Implements #Implements

* [Implementation](../../../../src/feature.ts) @type:implementation !required

# Tests #Tests

* [Implementation Tests](../../../../tests/feature.test.ts) @type:test !required
  * 구현 검증
```

**목적**: 명세 → 구현 → 테스트 추적

---

## CodeIntegration #CodeIntegration

### DocumentRelationships 인터페이스

```typescript
export interface DocumentRelationships {
  // ...기존 필드들
  tests: RelationshipItem[];
}
```

---

### FractalRelationshipConfig 등록

```typescript
export const DEFAULT_RELATIONSHIP_TYPES: RelationshipTypeConfig[] = [
  // ...기존 타입들
  {
    field: "tests",
    tag: "Tests",
    cardinality: "0..N",
    description: "테스트 파일 및 검증 코드",
    required: false,
  },
];
```

---

### 분석 예시

```typescript
const analyzer = new FractalDocumentAnalyzer();
const result = await analyzer.analyze(markdown, filePath);

// Tests 관계 조회
if (result.relationships.tests.length > 0) {
  console.log('Tests found:');
  result.relationships.tests.forEach(test => {
    console.log(`  - ${test.title} (${test.metadata.strength || 'optional'})`);
  });
}

// 필수 테스트 필터링
const requiredTests = result.relationships.tests.filter(
  t => t.metadata.strength === 'required'
);
console.log(`Required tests: ${requiredTests.length}`);
```

---

## CoverageTracking #CoverageTracking

### 명세별 테스트 현황

```bash
# Tests 태그 사용 문서 수
grep -r "# Tests #Tests" docs/nextFractal/ | wc -l

# 필수 테스트 개수
grep -r "!required" docs/nextFractal/ | grep Tests | wc -l
```

---

### 프로그래밍 방식

```typescript
async function analyzeTestCoverage(directory: string): Promise<void> {
  const files = findMarkdownFiles(directory, true);
  const analyzer = new FractalDocumentAnalyzer();

  let totalSpecs = 0;
  let specsWithTests = 0;

  for (const file of files) {
    const markdown = fs.readFileSync(file, 'utf-8');
    const result = await analyzer.analyze(markdown, file);

    if (result.type === 'specification') {
      totalSpecs++;
      if (result.relationships.tests.length > 0) {
        specsWithTests++;
      }
    }
  }

  console.log(`Test Coverage: ${specsWithTests}/${totalSpecs} (${(specsWithTests/totalSpecs*100).toFixed(1)}%)`);
}
```

---

## Troubleshooting #Troubleshooting

### 1. 테스트 파일 경로 오류

**증상**: 상대 경로가 틀려서 파일을 찾을 수 없음

**해결**:
```markdown
# ❌ 잘못된 경로
* [Tests](./tests/parser.test.ts)

# ✅ 올바른 경로 (문서 위치 기준)
* [Tests](../../../../tests/parser.test.ts)
```

---

### 2. Tests vs Examples 구분

**원칙**:
- **Tests**: 자동화된 검증 코드 (`.test.ts`, `.spec.ts`)
- **Examples**: 사람이 읽는 예시 문서 (`.md`, `.ts`)

```markdown
# Tests #Tests
* [Automated](../../../../tests/feature.test.ts) @type:test

# Examples #Examples
* [Manual Examples](./examples.md) @type:example
```

---

### 3. 테스트 강도 선택

| 강도 | 사용 시점 |
|------|----------|
| `!required` | 핵심 기능 테스트, 회귀 방지 필수 |
| `!recommended` | 중요하지만 선택적 검증 |
| (생략) | 보조 테스트, 엣지 케이스 |

---

## CICDIntegration #CICDIntegration

### GitHub Actions 예시

```yaml
name: Validate Tests Coverage

on: [push, pull_request]

jobs:
  test-coverage:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Check Specification Tests
        run: |
          # 명세 문서 중 Tests 태그 없는 것 찾기
          specs=$(find docs/nextFractal -name "*.md" -exec grep -l "type: specification" {} \;)
          for spec in $specs; do
            if ! grep -q "# Tests #Tests" "$spec"; then
              echo "⚠️  Missing Tests: $spec"
            fi
          done
```

---

## FutureExpansion #FutureExpansion

### 계획 기능

1. **테스트 결과 통합**: Test result badge 표시
2. **커버리지 추적**: 자동화된 커버리지 리포트
3. **테스트 실행**: CLI에서 직접 테스트 실행

```bash
# 향후 구현 예정
npm run cli -- fractal --run-tests docs/parser-implementation.md
```

---

*Last Updated: 2025-10-13*
