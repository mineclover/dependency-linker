---
id: fractal-tag-examples
type: specification
status: stable
version: 1.0.0
---

# Examples 태그

사용 예시 및 데모 코드와의 관계를 정의하는 태그입니다.

# Parent #Parent

* [Tag System](./README.md) @type:specification - 태그 시스템

# Dependencies #Dependencies

* [FractalRelationshipConfig.ts](../../../../src/parsers/markdown/FractalRelationshipConfig.ts) @type:implementation !required - 설정 파일에 등록 필요

# Siblings.Related #Siblings.Related

* [Tests Tag](./tests.md) @type:specification #relation:complementary - 테스트 태그와 함께 사용

---

## Overview #Overview

### 목적

**사람이 읽고 이해하기 위한 예시 코드**와 문서 간의 관계를 명시합니다.

### Tests vs Examples

| 구분 | Tests | Examples |
|------|-------|----------|
| 목적 | 자동화된 검증 | 사람의 이해 |
| 대상 | 시스템 | 개발자/사용자 |
| 형식 | `.test.ts`, `.spec.ts` | `.md`, 주석 있는 `.ts` |
| 실행 | CI/CD 자동 | 수동 복사-붙여넣기 |
| 강도 | `!required` 가능 | 대부분 optional |

---

## Specification #Specification

### 필드 정보

**필드명**: `examples`
**태그**: `Examples`
**카디널리티**: `0..N` (선택적, 복수)
**필수 여부**: 기능 문서에서 권장

### 관계 방향

```
Specification/Guide
       ↓
   Examples
       ↓
  User Understanding
```

---

## Examples #Examples

### 1. 기본 사용 (단일 예시)

```markdown
# Examples #Examples

* [Basic Usage](./examples/basic.md) @type:example - 기본 사용법
```

---

### 2. 난이도별 예시

```markdown
# Examples #Examples

* [Quick Start](./examples/quickstart.md) @type:example !recommended - 빠른 시작
  * 5분 안에 시작하기
  * 최소 설정
* [Basic Usage](./examples/basic.md) @type:example !recommended - 기본 사용
  * 주요 기능 사용법
  * 일반적인 패턴
* [Advanced Usage](./examples/advanced.md) @type:example - 고급 사용
  * 복잡한 시나리오
  * 성능 최적화
* [Production Guide](./examples/production.md) @type:example - 프로덕션 가이드
  * 실전 배포 설정
  * 모니터링 및 디버깅
```

**패턴**: 초급 → 중급 → 고급 → 프로덕션

---

### 3. 도메인별 예시

```markdown
# Examples #Examples

* [Web App Example](./examples/web-app.md) @type:example - 웹 애플리케이션
* [CLI Tool Example](./examples/cli-tool.md) @type:example - CLI 도구
* [Library Example](./examples/library.md) @type:example - 라이브러리
* [API Server Example](./examples/api-server.md) @type:example - API 서버
```

**패턴**: 사용 사례별 구분

---

### 4. 코드 + 문서 조합

```markdown
# Examples #Examples

* [Example Documentation](./examples/README.md) @type:example - 예시 문서
  * 상세한 설명
  * 단계별 가이드
* [Example Code](./examples/demo.ts) @type:example - 예시 코드
  * 실행 가능한 코드
  * 주석 포함
```

---

### 5. 외부 예시 참조

```markdown
# Examples #Examples

* [Official Examples](https://github.com/example/examples) @external:example - 공식 예시
* [Community Examples](https://github.com/community/examples) @external:example - 커뮤니티 예시
* [Local Examples](./examples/local.md) @type:example !recommended - 로컬 예시
```

---

## ValidationRules #ValidationRules

### 1. 기능 문서는 예시 권장

```typescript
{
  name: "feature-needs-examples",
  check: (relationships, metadata) => {
    if (metadata.type === "feature" || metadata.type === "guide") {
      return relationships.examples.length > 0;
    }
    return true;
  },
  message: "Feature documents should have examples",
  level: "warning",
  enabled: true
}
```

---

### 2. 예시 파일 존재 확인 (향후)

```typescript
{
  name: "example-file-exists",
  check: (relationships) => {
    return relationships.examples.every(item => {
      if (!item.metadata.external) {
        return fs.existsSync(item.path);
      }
      return true; // 외부 링크는 체크 안 함
    });
  },
  message: "Example file not found",
  level: "warning",
  enabled: false
}
```

---

## GuideByDocType #GuideByDocType

### Feature (기능)

```markdown
# Examples #Examples

* [Quick Start](./examples/quickstart.md) @type:example !recommended - 5분 시작 가이드
* [Complete Example](./examples/complete.md) @type:example - 전체 기능 데모
```

---

### Guide (가이드)

```markdown
# Examples #Examples

* [Step-by-Step Tutorial](./examples/tutorial.md) @type:example !recommended
  * 단계별 따라하기
  * 각 단계의 코드 포함
```

---

### API Documentation (API 문서)

```markdown
# Examples #Examples

* [API Usage Examples](./examples/api-usage.md) @type:example !recommended
  * 각 엔드포인트별 예시
  * 요청/응답 샘플
* [Error Handling](./examples/error-handling.md) @type:example
  * 에러 처리 예시
```

---

## RelatedTagCombinations #RelatedTagCombinations

### Examples + Tests

```markdown
# Tests #Tests

* [Automated Tests](../../../../tests/feature.test.ts) @type:test !required
  * 기능 검증

# Examples #Examples

* [Usage Examples](./examples/usage.md) @type:example !recommended
  * 사용자를 위한 예시
  * 테스트 코드를 참고하되 설명 추가
```

**목적**: 검증(Tests) + 설명(Examples)

---

### Examples + Siblings.Before

```markdown
# Siblings.Before #Siblings.Before

* [Installation Guide](./installation.md) @type:guide

# Examples #Examples

* [First Example](./examples/first.md) @type:example !recommended
  * 설치 후 첫 실행
```

**목적**: 학습 경로에서 예시 위치 명시

---

## CodeIntegration #CodeIntegration

### DocumentRelationships 인터페이스

```typescript
export interface DocumentRelationships {
  // ...기존 필드들
  examples: RelationshipItem[];
}
```

---

### FractalRelationshipConfig 등록

```typescript
export const DEFAULT_RELATIONSHIP_TYPES: RelationshipTypeConfig[] = [
  // ...기존 타입들
  {
    field: "examples",
    tag: "Examples",
    cardinality: "0..N",
    description: "사용 예시 및 데모 코드",
    required: false,
  },
];
```

---

### 분석 예시

```typescript
const analyzer = new FractalDocumentAnalyzer();
const result = await analyzer.analyze(markdown, filePath);

// Examples 조회
if (result.relationships.examples.length > 0) {
  console.log('Examples:');
  result.relationships.examples.forEach(example => {
    const level = example.metadata.strength === 'recommended' ? '⭐' : '  ';
    console.log(`${level} ${example.title}`);
  });
}

// 권장 예시 필터링
const recommended = result.relationships.examples.filter(
  e => e.metadata.strength === 'recommended'
);
console.log(`\nRecommended examples: ${recommended.length}`);
```

---

## 📝 예시 문서 작성 가이드

### 구조

```markdown
# [Example Title]

## Purpose #Purpose
[무엇을 보여주는 예시인가]

## 전제 조건
- Node.js 18+
- 패키지 설치 완료

## 단계별 설명

### 1. [첫 번째 단계]
\```typescript
// 코드 예시
\```

**설명**: [코드 설명]

### 2. [두 번째 단계]
\```typescript
// 코드 예시
\```

**설명**: [코드 설명]

## 실행 결과
\```
예상 출력
\```

## 다음 단계
- [Advanced Example](./advanced.md)
```

---

### 코드 스타일

```typescript
// ✅ 좋은 예시 코드
import { FractalDocumentAnalyzer } from './FractalDocumentAnalyzer';

// 1. Analyzer 생성
const analyzer = new FractalDocumentAnalyzer();

// 2. 마크다운 문서 분석
const markdown = `
---
id: example-doc
type: guide
---
# Parent #Parent
* [Overview](./overview.md)
`;

// 3. 결과 확인
const result = await analyzer.analyze(markdown, './example.md');
console.log('Document ID:', result.id);
console.log('Parent:', result.relationships.parent[0].title);

// ❌ 나쁜 예시 코드 (설명 없음)
const a = new FractalDocumentAnalyzer();
const r = await a.analyze(m, f);
console.log(r);
```

---

## 📊 예시 커버리지 추적

### 스크립트

```bash
#!/bin/bash
# count-examples.sh

echo "=== Examples Coverage ==="

# 전체 문서 수
total=$(find docs/nextFractal -name "*.md" | wc -l)

# Examples 태그 있는 문서 수
with_examples=$(grep -r "# Examples #Examples" docs/nextFractal | wc -l)

# 커버리지 계산
coverage=$(echo "scale=1; $with_examples * 100 / $total" | bc)

echo "Documents: $total"
echo "With Examples: $with_examples"
echo "Coverage: ${coverage}%"
```

---

## Troubleshooting #Troubleshooting

### 1. 예시 vs 테스트 선택

**질문**: "실행 가능한 코드는 Tests인가 Examples인가?"

**답변**:
- **자동화된 검증이 목적** → Tests
- **사람이 이해하고 따라하기가 목적** → Examples
- **둘 다 필요** → Tests + Examples 모두 작성

```markdown
# Tests #Tests
* [Automated](../../../../tests/feature.test.ts) @type:test

# Examples #Examples
* [Tutorial](./examples/tutorial.md) @type:example
  * 테스트 코드를 기반으로 작성
  * 주석과 설명 추가
```

---

### 2. 예시 중복 방지

```markdown
# ❌ 중복
# Examples #Examples
* [Example 1](./ex1.md)
* [Example 1 Again](./ex1.md)  # 같은 파일

# ✅ 올바른 구조
# Examples #Examples
* [Basic Example](./examples/basic.md)
  * 기본 사용법
  * 여러 패턴 포함
```

---

### 3. 예시 문서 위치

**원칙**: 명세/가이드와 가까운 곳에 `examples/` 디렉토리

```
docs/nextFractal/core/
├── parser-implementation.md (명세)
└── examples/
    ├── basic-parsing.md
    ├── advanced-parsing.md
    └── custom-config.md
```

---

## Automation #Automation

### 예시 코드 실행 테스트

```typescript
// tests/verify-examples.test.ts
import { extractCodeBlocks } from './helpers';

describe('Documentation Examples', () => {
  it('should execute code in basic-usage.md', async () => {
    const markdown = fs.readFileSync('docs/examples/basic-usage.md', 'utf-8');
    const codeBlocks = extractCodeBlocks(markdown, 'typescript');

    for (const code of codeBlocks) {
      expect(() => eval(code)).not.toThrow();
    }
  });
});
```

---

## FutureExpansion #FutureExpansion

### 계획 기능

1. **Interactive Examples**: 브라우저에서 실행 가능한 예시
2. **Example Validation**: 예시 코드 자동 검증
3. **Example Templates**: 재사용 가능한 예시 템플릿

```bash
# 향후 구현 예정
npm run cli -- fractal --validate-examples docs/feature.md
```

---

*Last Updated: 2025-10-13*
