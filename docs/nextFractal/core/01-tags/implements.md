---
rdfId: dependency-linker/docs/nextFractal/core/tags/implements.md
id: fractal-tag-implements
type: specification
status: stable
version: 1.0.0
---

# Implements 태그

명세를 실제로 구현한 코드, 시스템, 또는 문서와의 관계를 정의하는 태그입니다.

# Parent #Parent

* [Tag System](./README.md) @type:specification - 태그 시스템

# Dependencies #Dependencies

* [FractalRelationshipConfig.ts](../../../../src/parsers/markdown/FractalRelationshipConfig.ts) @type:implementation !required - 설정 파일에 등록 필요

# Siblings.Related #Siblings.Related

* [Tests Tag](./tests.md) @type:specification #relation:complementary - 테스트 태그와 함께 사용
* [Specifications Tag](./specifications.md) @type:specification #relation:inverse - 역관계

---

## Overview #Overview

### 목적

명세 문서와 실제 구현체 간의 **추적 가능한 관계**를 명시합니다.

### 사용 시나리오

1. **명세 → 구현**: 기능 명세가 실제 코드로 구현됨
2. **아키텍처 → 시스템**: 설계가 실제 시스템으로 구현됨
3. **인터페이스 → 구현체**: API 인터페이스의 구현체 추적
4. **프로토콜 → 라이브러리**: 표준 프로토콜의 구현 라이브러리

---

## Specification #Specification

### 필드 정보

**필드명**: `implements`
**태그**: `Implements`
**카디널리티**: `0..N` (선택적, 복수)
**필수 여부**: 명세 문서에서 권장

### 관계 방향

```
Specification/Architecture
          ↓
      Implements
          ↓
  Actual Implementation
          ↓
        Tests
```

---

## Examples #Examples

### 1. 기본 사용 (코드 구현체)

```markdown
# Implements #Implements

* [Parser Implementation](../../../../src/parsers/markdown/FractalDocumentAnalyzer.ts) @type:implementation !required - 문서 분석기 구현
```

**설명**:
- 상대 경로로 구현 파일 참조
- `@type:implementation` 메타데이터로 타입 명시
- `!required` 강도로 핵심 구현 표시

---

### 2. 여러 구현체 (멀티 플랫폼)

```markdown
# Implements #Implements

* [TypeScript Parser](../../../../src/parsers/typescript/TypeScriptParser.ts) @type:implementation !required - TypeScript 구현
  * Tree-sitter 기반
  * Query 시스템 통합
* [Java Parser](../../../../src/parsers/java/JavaParser.ts) @type:implementation !required - Java 구현
  * Tree-sitter 기반
  * AST 분석
* [Python Parser](../../../../src/parsers/python/PythonParser.ts) @type:implementation - Python 구현
  * 실험적 지원
```

**특징**:
- 언어/플랫폼별 구현 구분
- 강도 차별화 (required > optional)
- 들여쓰기로 구현 특징 상세화

---

### 3. 시스템 구현체

```markdown
# Implements #Implements

* [GraphDB Integration](../../../../src/integration/GraphAnalysisSystem.ts) @type:implementation !required - 그래프 DB 통합
  * SQLite 기반
  * 관계 저장 및 쿼리
* [CLI Tool](../../../../src/cli/namespace-analyzer.ts) @type:implementation !recommended - CLI 도구
  * 9개 명령어
  * 배치 분석 지원
```

**패턴**: 아키텍처 명세 → 여러 시스템 구현체

---

### 4. 외부 구현체 참조

```markdown
# Implements #Implements

* [Tree-sitter](https://tree-sitter.github.io/) @external:library !required - Tree-sitter 파서 라이브러리
* [Local Implementation](../../../../src/parsers/ParserManager.ts) @type:implementation !required - 파서 관리자
```

**목적**: 표준 프로토콜/인터페이스의 구현체 추적

---

### 5. 명세-구현-테스트 체인

```markdown
# Implements #Implements

* [FractalDocumentAnalyzer.ts](../../../../src/parsers/markdown/FractalDocumentAnalyzer.ts) @type:implementation !required - 문서 분석기

# Tests #Tests

* [Analyzer Tests](../../../../tests/fractal-document-analyzer.test.ts) @type:test !required - 분석기 단위 테스트
  * 구현 검증
  * 에지 케이스 커버
```

**흐름**: Specification → Implements → Tests

---

## ValidationRules #ValidationRules

### 1. 구현 문서는 명세 필요 (필수)

**규칙**:
```typescript
{
  name: "implementation-needs-specification",
  check: (relationships, metadata) => {
    if (metadata.type === "implementation") {
      return relationships.specifications.length > 0;
    }
    return true;
  },
  message: "Implementation documents should reference specifications",
  level: "warning",
  enabled: true
}
```

**적용**:
- `type: implementation` 문서에만 적용
- 역방향 추적성 보장

---

### 2. 명세는 구현체 권장

```typescript
{
  name: "specification-should-have-implements",
  check: (relationships, metadata) => {
    if (metadata.type === "specification") {
      return relationships.implements.length > 0;
    }
    return true;
  },
  message: "Specification documents should have implementations",
  level: "warning",
  enabled: false // 선택적 규칙
}
```

---

### 3. 구현 파일 존재 확인 (향후)

```typescript
{
  name: "implementation-file-exists",
  check: (relationships) => {
    return relationships.implements.every(item => {
      return !item.metadata.external && fs.existsSync(item.path);
    });
  },
  message: "Implementation file not found",
  level: "error",
  enabled: false // 향후 구현
}
```

---

## GuideByDocType #GuideByDocType

### Specification (명세)

```markdown
# Implements #Implements

* [Core Implementation](../../../../src/core/feature.ts) @type:implementation !required
  * 모든 API 구현
  * 타입 안정성 보장
* [Alternative Implementation](../../../../src/experimental/feature-v2.ts) @type:implementation
  * 실험적 구현
  * 성능 최적화
```

**특징**: 핵심 구현 + 대안 구현 구분

---

### Architecture (아키텍처)

```markdown
# Implements #Implements

* [Namespace System](../../../../src/namespace/NamespaceDependencyAnalyzer.ts) @type:implementation !required - 네임스페이스 분석기
* [Scenario System](../../../../src/scenario/BaseScenarioAnalyzer.ts) @type:implementation !required - 시나리오 분석기
* [GraphDB Integration](../../../../src/integration/GraphAnalysisSystem.ts) @type:implementation !required - 그래프 DB 통합
```

**특징**: 여러 시스템 구성 요소 추적

---

### API Interface (API 인터페이스)

```markdown
# Implements #Implements

* [REST API Server](../../../../src/api/server.ts) @type:implementation !required - REST API 서버
* [GraphQL Resolver](../../../../src/api/graphql-resolver.ts) @type:implementation - GraphQL 리졸버
* [CLI Interface](../../../../src/cli/commands.ts) @type:implementation !required - CLI 명령어
```

**특징**: 인터페이스의 여러 구현체 (REST, GraphQL, CLI)

---

## RelatedTagCombinations #RelatedTagCombinations

### Specifications ↔ Implements (역관계)

```markdown
# 명세 문서 (specification.md)
# Implements #Implements
* [Implementation](../../../../src/feature.ts) @type:implementation !required

# 구현 문서 (implementation.md)
# Specifications #Specifications
* [Specification](../spec/specification.md) @type:specification !required
```

**목적**: 양방향 추적성

---

### Implements + Tests

```markdown
# Implements #Implements

* [Feature Implementation](../../../../src/feature.ts) @type:implementation !required

# Tests #Tests

* [Feature Tests](../../../../tests/feature.test.ts) @type:test !required
  * 구현 검증
  * 100% 커버리지
```

**목적**: 구현 → 테스트 추적

---

### Dependencies + Implements

```markdown
# Dependencies #Dependencies

* [Type System](./types.md) @type:specification !required - 타입 정의

# Implements #Implements

* [Parser Implementation](../../../../src/parser.ts) @type:implementation !required
  * Type System 사용
```

**목적**: 의존성 + 구현 명시

---

## CodeIntegration #CodeIntegration

### DocumentRelationships 인터페이스

```typescript
export interface DocumentRelationships {
  // ...기존 필드들
  implements: RelationshipItem[];
}
```

---

### FractalRelationshipConfig 등록

```typescript
export const DEFAULT_RELATIONSHIP_TYPES: RelationshipTypeConfig[] = [
  // ...기존 타입들
  {
    field: "implements",
    tag: "Implements",
    cardinality: "0..N",
    description: "실제 구현체 (코드, 시스템)",
    required: false,
  },
];
```

---

### 분석 예시

```typescript
const analyzer = new FractalDocumentAnalyzer();
const result = await analyzer.analyze(markdown, filePath);

// Implements 관계 조회
if (result.relationships.implements.length > 0) {
  console.log('Implementations found:');
  result.relationships.implements.forEach(impl => {
    console.log(`  - ${impl.title} (${impl.metadata.type || 'unknown'})`);
    if (impl.metadata.external) {
      console.log(`    External: ${impl.metadata.external}`);
    }
  });
}

// 필수 구현체 필터링
const requiredImpls = result.relationships.implements.filter(
  i => i.metadata.strength === 'required'
);
console.log(`Required implementations: ${requiredImpls.length}`);
```

---

## CoverageTracking #CoverageTracking

### 명세별 구현 현황

```bash
# Implements 태그 사용 문서 수
grep -r "# Implements #Implements" docs/nextFractal/ | wc -l

# 필수 구현체 개수
grep -r "!required" docs/nextFractal/ | grep Implements | wc -l
```

---

### 프로그래밍 방식

```typescript
async function analyzeImplementationCoverage(directory: string): Promise<void> {
  const files = findMarkdownFiles(directory, true);
  const analyzer = new FractalDocumentAnalyzer();

  let totalSpecs = 0;
  let specsWithImpls = 0;

  for (const file of files) {
    const markdown = fs.readFileSync(file, 'utf-8');
    const result = await analyzer.analyze(markdown, file);

    if (result.type === 'specification') {
      totalSpecs++;
      if (result.relationships.implements.length > 0) {
        specsWithImpls++;
      }
    }
  }

  console.log(`Implementation Coverage: ${specsWithImpls}/${totalSpecs} (${(specsWithImpls/totalSpecs*100).toFixed(1)}%)`);
}
```

---

## 🔍 구현 검증

### 명세-구현 일치성 검증

```typescript
async function validateImplementation(
  specPath: string,
  implPath: string
): Promise<boolean> {
  const specAnalyzer = new FractalDocumentAnalyzer();
  const specMarkdown = fs.readFileSync(specPath, 'utf-8');
  const specResult = await specAnalyzer.analyze(specMarkdown, specPath);

  // 구현체가 명세를 참조하는지 확인
  const implMarkdown = fs.readFileSync(implPath, 'utf-8');
  const implResult = await specAnalyzer.analyze(implMarkdown, implPath);

  const referencesSpec = implResult.relationships.specifications.some(
    spec => path.resolve(spec.path) === path.resolve(specPath)
  );

  if (!referencesSpec) {
    console.warn(`⚠️  Implementation ${implPath} does not reference specification ${specPath}`);
    return false;
  }

  return true;
}
```

---

## Troubleshooting #Troubleshooting

### 1. 구현 파일 경로 오류

**증상**: 상대 경로가 틀려서 파일을 찾을 수 없음

**해결**:
```markdown
# ❌ 잘못된 경로
* [Implementation](./src/feature.ts)

# ✅ 올바른 경로 (문서 위치 기준)
* [Implementation](../../../../src/feature.ts)
```

---

### 2. Implements vs Specifications 구분

**원칙**:
- **Implements**: 명세 → 구현 (forward)
- **Specifications**: 구현 → 명세 (backward)

```markdown
# 명세 문서에서
# Implements #Implements
* [Implementation](../../../../src/feature.ts)

# 구현 문서에서
# Specifications #Specifications
* [Specification](../spec/feature.md)
```

---

### 3. 구현 강도 선택

| 강도 | 사용 시점 |
|------|----------|
| `!required` | 핵심 구현, 필수 기능 |
| `!recommended` | 중요하지만 선택적 구현 |
| (생략) | 실험적 구현, 대안 구현 |

---

### 4. 외부 vs 내부 구현

**내부 구현** (로컬 파일):
```markdown
* [Local Implementation](../../../../src/feature.ts) @type:implementation !required
```

**외부 구현** (라이브러리):
```markdown
* [External Library](https://github.com/org/lib) @external:library !required
```

---

## 🎨 디자인 패턴

### 1. 단일 구현 패턴

```markdown
# Implements #Implements

* [Single Implementation](../../../../src/feature.ts) @type:implementation !required
```

**사용**: 하나의 표준 구현만 있는 경우

---

### 2. 멀티 플랫폼 패턴

```markdown
# Implements #Implements

* [Node.js Implementation](../../../../src/nodejs/feature.js) @type:implementation !required
* [Browser Implementation](../../../../src/browser/feature.ts) @type:implementation !required
* [Deno Implementation](../../../../src/deno/feature.ts) @type:implementation
```

**사용**: 여러 플랫폼 지원

---

### 3. 계층형 구현 패턴

```markdown
# Implements #Implements

* [Base Implementation](../../../../src/base/feature.ts) @type:implementation !required
  * 추상 클래스
  * 공통 로직
* [Concrete Implementation A](../../../../src/impl-a/feature.ts) @type:implementation !required
  * 특정 케이스
* [Concrete Implementation B](../../../../src/impl-b/feature.ts) @type:implementation
  * 다른 케이스
```

**사용**: 상속/인터페이스 구현

---

### 4. 버전별 구현 패턴

```markdown
# Implements #Implements

* [v2 Implementation](../../../../src/v2/feature.ts) @type:implementation !required
  * 현재 버전
  * 프로덕션 사용
* [v1 Implementation](../../../../src/v1/feature.ts) @type:implementation
  * 레거시 버전
  * 하위 호환성
```

**사용**: 버전 관리, 마이그레이션

---

## FutureExpansion #FutureExpansion

### 계획 기능

1. **구현 상태 추적**: Implementation progress badge
2. **명세-구현 diff**: 명세 변경 시 구현 업데이트 필요 감지
3. **자동 링크 검증**: 구현 파일 존재 여부 자동 확인

```bash
# 향후 구현 예정
npm run cli -- fractal --validate-implementations docs/specification.md
```

---

## References #References

### 관련 태그
* [Specifications Tag](./specifications.md) @type:specification - 역관계
* [Tests Tag](./tests.md) @type:specification - 검증 관계
* [Dependencies Tag](./dependencies.md) @type:specification - 의존 관계

### 검증 규칙
* [Validation Rules](./validation-rules.md) @type:specification - implementation-needs-specification 규칙

---

*Last Updated: 2025-10-13*
