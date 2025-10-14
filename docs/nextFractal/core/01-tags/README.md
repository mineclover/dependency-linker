---
rdfId: dependency-linker/docs/nextFractal/core/tags/README.md
id: fractal-tag-system
type: specification
status: stable
version: 1.0.0
---

# 프랙탈 태그 시스템

프랙탈 문서에서 사용 가능한 모든 관계 태그의 명세와 등록 시스템입니다.

# Parent #Parent

* [Core Systems](../README.md) @type:specification - 코어 시스템 개요

# Children #Children

* [Contracts (Layer 1)](./contracts.md) @type:specification !required - 태그 인터페이스 정의
* [Types (Layer 2)](./types.md) @type:specification !required - 데이터 모델
* [Functions (Layer 3)](./functions.md) @type:specification !required - 순수 로직
* [Effects (Layer 4)](./effects.md) @type:specification !required - 부수효과
* [Pipelines (Layer 5)](./pipelines.md) @type:specification !required - 오케스트레이션
* [Flows (Layer 6)](./flows.md) @type:specification !required - 문서화 및 설계 이유

# Dependencies #Dependencies

* [6-Layer Structure Convention](../../conventions/02-6-layer-structure.md) @type:convention !required - 6-layer 구조 원칙

# Implements #Implements

* [FractalRelationshipConfig](../../../src/parsers/markdown/FractalRelationshipConfig.ts) @type:implementation !required - 태그 시스템 구현
* [FractalDocumentAnalyzer](../../../src/parsers/markdown/FractalDocumentAnalyzer.ts) @type:implementation !required - 문서 분석 구현
* [FractalHeadingTagParser](../../../src/parsers/markdown/FractalHeadingTagParser.ts) @type:implementation !required - 헤딩 태그 파싱 구현

# Tests #Tests

* [Fractal Config Tests](../../../tests/fractal-config-extensibility.test.ts) @type:test !required - 설정 확장성 테스트

# References #References

* [Markdown Specification](https://commonmark.org/) @external:specification - Markdown 앵커 링크 명세
* [TypeScript Handbook](https://www.typescriptlang.org/docs/) @external:documentation - TypeScript 타입 시스템

---

## Overview #Overview

### 목적

프랙탈 문서 시스템의 **15개 관계 태그**를 **6-Layer 구조**로 체계화하여 관리합니다.

**6-Layer 구조**는:
- ✅ **일정한 복잡도**: 태그 개수 무관하게 항상 6개 파일 (O(1) 복잡도)
- ✅ **명확한 의존성**: Layer 1 → 2 → 3/4 → 5 → 6 단방향 흐름
- ✅ **관심사 분리**: 각 레이어가 명확한 책임 (Contract/Type/Logic/Effect/Pipeline/Doc)
- ✅ **자동화 가능**: contracts.md → types.md 코드 생성 가능

### 설계 원칙

1. **Layer 기반 구조**: 파일 증가 대신 레이어 내부 확장 (O(1) 복잡도)
2. **단방향 의존성**: 상위 레이어만 하위 레이어 참조 (순환 없음)
3. **타입 안정성**: contracts.md ↔ types.md ↔ 구현 코드 100% 동기화
4. **확장성**: 새 태그 = 6개 레이어 각각에 섹션 추가

---

## 🏷️ 등록된 태그 목록

### Core Tags (핵심 구조)

| 태그 | 필드 | 카디널리티 | 목적 |
|------|------|-----------|------|
| `Parent` | parent | 1 | 상위 문서 (계층 구조) |
| `Children` | children | 0..N | 하위 문서 (분해/상세화) |
| `Dependencies` | dependencies | 0..N | 의존 관계 (필수 선행 지식) |

### Extended Tags (확장 관계)

| 태그 | 필드 | 카디널리티 | 목적 |
|------|------|-----------|------|
| `Tests` | tests | 0..N | 테스트 문서/코드 |
| `Examples` | examples | 0..N | 사용 예시 |
| `Implements` | implements | 0..N | 구현체 (코드/시스템) |
| `Origin` | origin | 0..N | 출처/근거 |
| `References` | references | 0..N | 참조 자료 |

### Feature Specification Tags (기능 명세)

| 태그 | 필드 | 카디널리티 | 목적 |
|------|------|-----------|------|
| `Specifications` | specifications | 0..N | 상세 기능 명세 문서 |
| `UseCases` | useCases | 0..N | 사용 사례 및 시나리오 |
| `Requirements` | requirements | 0..N | 요구사항 문서 |
| `API` | api | 0..N | API 문서 및 인터페이스 명세 |

### Sibling Tags (형제 관계)

| 태그 | 필드 | 카디널리티 | 목적 |
|------|------|-----------|------|
| `Siblings.Before` | siblingsBefore | 0..N | 이전 단계 |
| `Siblings.After` | siblingsAfter | 0..N | 다음 단계 |
| `Siblings.Related` | siblingsRelated | 0..N | 관련 문서 |

---

## 🏗️ 6-Layer 구조

### Layer 구성

```
Layer 6: flows.md        (Why + How + Architecture)
          ↑ 의존
Layer 5: pipelines.md    (Orchestration + Workflows)
          ↑ 의존
Layer 3: functions.md    Layer 4: effects.md
(Pure Logic)             (Side Effects)
          ↑ 의존 (둘 다)
Layer 2: types.md        (Data Model)
          ↑ 의존
Layer 1: contracts.md    (Interface Contracts)
```

### 각 레이어 설명

**Layer 1: [Contracts](./contracts.md)** - "무엇을" 정의
- 15개 태그의 인터페이스 명세
- 카디널리티, 의미론적 정의, Extension Contract
- 가장 안정적 (변경 시 전체 시스템 영향)

**Layer 2: [Types](./types.md)** - "어떤 데이터로" 표현
- TypeScript 타입 정의 (RelationshipItem, DocumentRelationships, etc.)
- Contract를 데이터 모델로 구체화
- IDE 자동완성 + 컴파일 타임 검증

**Layer 3: [Functions](./functions.md)** - "어떻게 처리" (순수 로직)
- parseHeadingTag(), validateCardinality() 등
- 부수효과 없는 순수 함수 (Pure Functions)
- 100% 예측 가능, 테스트 용이

**Layer 4: [Effects](./effects.md)** - "외부와 어떻게 상호작용" (부수효과)
- readDocument(), storeAnalysisResult() 등
- 파일 I/O, DB 접근, 네트워크 호출
- 비결정적, 에러 가능

**Layer 5: [Pipelines](./pipelines.md)** - "어떻게 조합" (오케스트레이션)
- analyzeDocument(), analyzeDirectory() 등
- Functions + Effects를 조합한 워크플로우
- 재사용 가능한 분석 파이프라인

**Layer 6: [Flows](./flows.md)** - "왜" + "사용법" (문서화)
- 설계 이유, 아키텍처 다이어그램, 사용 흐름
- 마이그레이션 가이드, Best Practices
- 최상위 레이어 (모든 하위 레이어 의존)

### 왜 6-Layer인가?

**문제**: 기존 15개 개별 파일 구조
- ❌ 새 태그 = 새 파일 (O(n) 복잡도)
- ❌ What/How/Why 혼재
- ❌ 의존성 불명확

**해결**: 6-Layer 구조
- ✅ 새 태그 = 6개 파일 내부 섹션 추가 (O(1) 복잡도)
- ✅ 레이어별 관심사 분리
- ✅ 명확한 단방향 의존성

### 레이어 읽기 순서

**처음 배우는 경우**:
1. contracts.md → "15개 태그가 무엇인지" 이해
2. flows.md → "어떻게 사용하는지" 실전 예제
3. types.md → "데이터 구조" 파악
4. pipelines.md → "전체 분석 워크플로우" 이해

**구현하는 경우**:
1. contracts.md → 인터페이스 확인
2. types.md → 타입 확인
3. functions.md → 순수 로직 구현
4. effects.md → I/O 구현
5. pipelines.md → 조합

**확장하는 경우** (새 태그 추가):
1. contracts.md에 새 Contract 추가
2. types.md에 필드 추가
3. functions.md에 파싱 로직 추가
4. effects.md에 저장 로직 추가 (필요시)
5. pipelines.md에 통합 (필요시)
6. flows.md에 사용 예시 추가

---

## 📐 태그 카테고리

### 1. 계층 관계 (Hierarchical)

**목적**: 문서의 상하 구조 표현

```
Parent (1개)
  ↓
Current Document
  ↓
Children (0..N개)
```

**특징**:
- Parent는 정확히 1개 (Root 문서 제외)
- Children은 무제한 (깊이 제한 없음)
- 순환 참조 금지

**사용 예시**:
```markdown
# Parent #Parent

* [Core Systems](../README.md) @type:architecture

# Children #Children

* [Type System](./types.md) @type:specification
* [Query System](./query.md) @type:specification
```

---

### 2. 의존 관계 (Dependency)

**목적**: 이해/구현을 위해 필요한 선행 지식

```
Dependencies
  ↓
Current Document
  ↓
Implements (구현)
```

**특징**:
- 강도 표시: `!required`, `!recommended`, `!optional`
- 순환 의존 주의
- 외부 의존성 지원: `@external:domain`

**사용 예시**:
```markdown
# Dependencies #Dependencies

* [Type System](./types.md) @type:specification !required - 타입 정의
* [Parser System](./parser.md) @type:specification !recommended - 파싱 로직
```

---

### 3. 검증 관계 (Validation)

**목적**: 테스트 및 검증 자료

```
Specification (명세)
  ↓
Tests (테스트)
  ↓
Examples (예시)
```

**특징**:
- Tests: 자동화된 테스트 코드
- Examples: 사용 예시 및 데모

**사용 예시**:
```markdown
# Tests #Tests

* [Unit Tests](../../../../tests/parser.test.ts) @type:test !required - 단위 테스트
* [Integration Tests](../../../../tests/integration.test.ts) @type:test - 통합 테스트

# Examples #Examples

* [Basic Usage](./examples/basic.md) @type:example - 기본 사용법
* [Advanced Usage](./examples/advanced.md) @type:example - 고급 사용법
```

---

### 4. 형제 관계 (Siblings)

**목적**: 같은 레벨의 문서 간 관계

```
Siblings.Before → Current → Siblings.After
                      ↕
              Siblings.Related
```

**특징**:
- Before/After: 순서 관계 (학습 경로)
- Related: 관련 주제 (같은 도메인)

**사용 예시**:
```markdown
# Siblings.Before #Siblings.Before

* [Setup Guide](./setup.md) @type:guide - 설치 가이드

# Siblings.After #Siblings.After

* [Advanced Features](./advanced.md) @type:guide - 고급 기능

# Siblings.Related #Siblings.Related

* [Best Practices](./best-practices.md) @type:guide #relation:complementary
```

---

## 🔧 태그 등록 프로세스

### Step 1: 태그 명세 작성

`tags/[tag-name].md` 파일 생성:

```markdown
---
id: fractal-tag-[name]
type: specification
status: stable
version: 1.0.0
---

# [TagName] 태그

## Purpose #Purpose
[태그의 목적과 사용 사례]

## 카디널리티
[1, N, 0..1, 0..N]

## 사용 예시
\```markdown
# [TagName] #[TagName]

* [Example](./example.md) @type:value
\```

## 검증 규칙
[필수 검증 규칙]
```

---

### Step 2: DocumentRelationships 업데이트

`src/parsers/markdown/FractalDocumentAnalyzer.ts`:

```typescript
export interface DocumentRelationships {
  // ...기존 필드들
  [newField]: RelationshipItem[];
}
```

---

### Step 3: FractalRelationshipConfig 등록

`src/parsers/markdown/FractalRelationshipConfig.ts`:

```typescript
export const DEFAULT_RELATIONSHIP_TYPES: RelationshipTypeConfig[] = [
  // ...기존 타입들
  {
    field: "[newField]",
    tag: "[TagName]",
    cardinality: "0..N",
    description: "[설명]",
    required: false,
  },
];
```

---

### Step 4: README.md 업데이트

`docs/nextFractal/core/tags/README.md`의 태그 목록에 추가:

```markdown
| `[TagName]` | [newField] | 0..N | [목적] |
```

---

### Step 5: 검증

```bash
# 1. 빌드
npm run build

# 2. 새 태그 사용 예시 작성
vim docs/example-with-new-tag.md

# 3. 검증
npm run cli -- fractal --validate docs/example-with-new-tag.md
```

---

## 📊 태그 사용 통계

### 필수 태그 (모든 문서)

- ✅ `Parent`: 100% (Root 제외)
- ✅ `Children`: 90% (Leaf 문서 제외)

### 권장 태그

- 📋 `Dependencies`: 80% (독립 문서 제외)
- 🧪 `Tests`: 60% (명세 문서)
- 📝 `Examples`: 50% (기능 문서)

### 선택 태그

- 🔗 `Siblings.*`: 30% (학습 경로)
- 🏗️ `Implements`: 40% (명세 문서)
- 📚 `References`: 70% (모든 문서)

---

## 🎯 태그 선택 가이드

### 명세 문서 (Specification)

```markdown
# Parent #Parent
* [상위 시스템](../parent.md)

# Dependencies #Dependencies
* [필수 지식](./required.md) !required

# Children #Children
* [상세 명세 1](./detail1.md)
* [상세 명세 2](./detail2.md)

# Tests #Tests
* [단위 테스트](../../tests/unit.test.ts)

# Examples #Examples
* [사용 예시](./examples.md)

# Implements #Implements
* [실제 구현](../../src/implementation.ts)

# References #References
* [공식 명세](https://spec.example.com) @external:specification
```

---

### 가이드 문서 (Guide)

```markdown
# Parent #Parent
* [문서 시스템](../README.md)

# Siblings.Before #Siblings.Before
* [이전 단계](./step1.md)

# Dependencies #Dependencies
* [기본 개념](./concepts.md) !required

# Children #Children
* [상세 가이드](./details.md)

# Examples #Examples
* [실전 예시](./examples.md)

# Siblings.After #Siblings.After
* [다음 단계](./step3.md)
```

---

### 구현 문서 (Implementation)

```markdown
# Parent #Parent
* [명세 문서](../spec.md)

# Dependencies #Dependencies
* [명세](../spec.md) !required
* [타입 정의](../types.md) !required

# Tests #Tests
* [단위 테스트](../../tests/unit.test.ts)
* [통합 테스트](../../tests/integration.test.ts)

# Examples #Examples
* [사용법](./usage.md)

# Siblings.Related #Siblings.Related
* [관련 구현](./related-impl.md) #relation:alternative
```

---

## 🔍 태그 검색

### CLI로 태그 사용 확인

```bash
# 특정 태그 사용 문서 찾기
grep -r "# Tests #Tests" docs/nextFractal/

# 태그별 통계
grep -r "# Dependencies #Dependencies" docs/nextFractal/ | wc -l
```

---

### 프로그래밍 방식 조회

```typescript
import { FractalDocumentAnalyzer } from './FractalDocumentAnalyzer';

const analyzer = new FractalDocumentAnalyzer();
const result = await analyzer.analyze(markdown, filePath);

// Tests 태그 사용 확인
if (result.relationships.tests.length > 0) {
  console.log('Test files:', result.relationships.tests);
}

// 모든 관계 타입 조회
const config = analyzer.config;
const allTypes = config.getRelationshipTypes();
console.log('Available tags:', allTypes.map(t => t.tag));
```

---

## 🐛 태그 문제 해결

### 1. 태그가 인식되지 않을 때

**증상**: `# NewTag #NewTag` 섹션이 파싱되지 않음

**원인**: 미등록 태그

**해결**:
1. `DEFAULT_RELATIONSHIP_TYPES`에 등록 확인
2. `DocumentRelationships` 인터페이스에 필드 추가
3. 빌드 후 재실행

---

### 2. 카디널리티 검증 실패

**증상**: Parent가 2개인데 경고 없음

**원인**: 검증 규칙 비활성화

**해결**:
```typescript
config.setRuleEnabled("parent-single", true);
```

---

### 3. 태그 중복

**증상**: 같은 태그가 여러 번 정의됨

**원인**: 문서 내 중복 섹션

**해결**:
```markdown
# ❌ 잘못된 사용
# Tests #Tests
* [Test 1](./test1.ts)

# Tests #Tests  # 중복!
* [Test 2](./test2.ts)

# ✅ 올바른 사용
# Tests #Tests
* [Test 1](./test1.ts)
* [Test 2](./test2.ts)
```

---

## FutureExpansion #FutureExpansion

### 계획된 태그

- `Alternatives`: 대안 구현/접근 방식
- `Deprecates`: 폐기 예정 문서
- `Migrations`: 마이그레이션 가이드
- `Troubleshooting`: 문제 해결

### 확장 절차

1. 태그 명세 작성 (tags/[name].md)
2. 코드 업데이트 (인터페이스 + 설정)
3. 기존 문서 마이그레이션
4. 검증 및 배포

---

*Last Updated: 2025-10-13*
