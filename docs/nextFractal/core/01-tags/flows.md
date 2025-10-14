---
rdfId: dependency-linker/docs/nextFractal/core/tags/flows.md
---

# Tag System Flows (Layer 6: Documentation & Why)

**레이어 정의**: 문서화 및 설계 이유 - "왜" 이렇게 설계했는가, "어떻게" 사용하는가

**의존성**: contracts.md, types.md, functions.md, effects.md, pipelines.md (모든 하위 레이어)

**피의존성**: 없음 (최상위 레이어)

---

# Parent #Parent

* [Tag System Overview](./README.md) @type:specification

# Dependencies #Dependencies

* [Contracts](./contracts.md) @type:specification - 태그 인터페이스 정의
* [Types](./types.md) @type:specification - 데이터 모델
* [Functions](./functions.md) @type:specification - 순수 로직
* [Effects](./effects.md) @type:specification - 부수효과
* [Pipelines](./pipelines.md) @type:specification - 오케스트레이션

---

## Overview #Overview

이 문서는 Fractal Document System의 **사용 흐름(Flows)**과 **설계 이유(Design Rationale)**를 설명합니다.

Layer 6는:
- **Why (왜)**: 설계 결정의 배경과 이유
- **How to Use (사용법)**: 실전 적용 가이드
- **Architecture (아키텍처)**: 전체 시스템 구조
- **Migration (마이그레이션)**: 기존 시스템에서 전환하는 방법

---

## ArchitectureDiagram #ArchitectureDiagram

### 전체 시스템 구조

```
┌─────────────────────────────────────────────────────────────┐
│                    flows.md (Layer 6)                       │
│                  Why + How + Architecture                    │
└─────────────────────────────────────────────────────────────┘
                            ↑ 의존
┌─────────────────────────────────────────────────────────────┐
│                 pipelines.md (Layer 5)                      │
│              Orchestration + Workflows                       │
│  - analyzeDocument(), analyzeDirectory()                    │
│  - validateDocumentGraph(), generateReport()                 │
└─────────────────────────────────────────────────────────────┘
                            ↑ 의존
┌───────────────────────────┬─────────────────────────────────┐
│   functions.md (Layer 3)  │   effects.md (Layer 4)          │
│   Pure Logic              │   Side Effects                  │
│ - parseHeadingTag()       │ - readDocument()                │
│ - validateCardinality()   │ - storeAnalysisResult()         │
│ - buildDependencyGraph()  │ - checkFileExists()             │
└───────────────────────────┴─────────────────────────────────┘
                            ↑ 의존
┌─────────────────────────────────────────────────────────────┐
│                    types.md (Layer 2)                        │
│                   Data Model                                 │
│  - RelationshipItem, DocumentRelationships                   │
│  - FractalAnalysisResult, ValidationResult                   │
└─────────────────────────────────────────────────────────────┘
                            ↑ 의존
┌─────────────────────────────────────────────────────────────┐
│                  contracts.md (Layer 1)                      │
│                Interface Contracts                           │
│  - 15개 태그 Contract (Parent, Children, Dependencies, ...)  │
│  - Extension Contract, Metadata Contract                     │
└─────────────────────────────────────────────────────────────┘
```

### 의존성 흐름

**Unidirectional (단방향)**:
```
Layer 1 (contracts.md)
  ↓
Layer 2 (types.md)
  ↓
Layer 3 (functions.md) + Layer 4 (effects.md)
  ↓
Layer 5 (pipelines.md)
  ↓
Layer 6 (flows.md)
```

**핵심 원칙**:
- ✅ **상위 → 하위 참조 가능** (flows.md → types.md 가능)
- ❌ **하위 → 상위 참조 금지** (types.md → flows.md 불가)
- ✅ **순환 의존성 없음** (Circular dependency free)

---

## DesignDecisions #DesignDecisions

### 왜 6-Layer 구조인가?

**문제**: 기존 15개 개별 파일 구조의 한계
- ❌ **파일 증가**: 새 태그 = 새 파일 (O(n) 복잡도)
- ❌ **관심사 혼재**: What/How/Why 모두 한 파일에
- ❌ **의존성 불명확**: 어떤 파일을 먼저 읽어야 하는가?
- ❌ **동기화 어려움**: 문서-코드 매핑이 15개 파일에 분산

**해결**: 6-Layer 구조
- ✅ **일정한 복잡도**: 태그 개수 무관하게 항상 6개 파일 (O(1))
- ✅ **관심사 분리**: Layer별로 명확한 책임 (Contracts/Types/Functions/Effects/Pipelines/Flows)
- ✅ **명확한 의존성**: 단방향 흐름 (Layer 1 → 6)
- ✅ **자동화 가능**: contracts.md → types.md 자동 생성 가능

---

### 왜 Contracts가 Layer 1인가?

**이유**: **인터페이스가 가장 안정적**
- Contracts는 태그의 **의미론적 정의** (Parent는 무엇인가?)
- Types, Functions은 Contract의 **구현** (Parent를 어떻게 파싱?)
- Contract 변경 = 전체 시스템 재설계 (드묾)
- Implementation 변경 = 내부 로직만 변경 (빈번함)

**예시**:
```
Contract 변경 (큰 변화):
  "Parent 태그의 카디널리티를 1 → 0..N으로"
  → types.md, functions.md, pipelines.md 모두 수정 필요

Implementation 변경 (작은 변화):
  "parseHeadingTag()의 정규식 성능 개선"
  → functions.md만 수정, Contract는 동일
```

---

### 왜 Functions와 Effects를 분리했는가?

**이유**: **테스트 용이성 + 합성 가능성**

**순수 함수 (functions.md)**:
- ✅ **100% 예측 가능**: 동일 입력 → 동일 출력
- ✅ **테스트 단순**: Mock 불필요, 단순 입출력 검증
- ✅ **합성 가능**: `f(g(x))`처럼 자유롭게 조합

**부수효과 (effects.md)**:
- ⚠️ **비결정적**: 파일 없음, 네트워크 실패 등
- ⚠️ **테스트 복잡**: Mock fs, DB, network 필요
- ⚠️ **합성 제한**: Effect 순서가 중요 (side effects)

**분리 효과**:
```typescript
// ✅ 순수 함수는 빠르게 유닛 테스트
describe("parseHeadingTag", () => {
  it("should parse tag", () => {
    const result = parseHeadingTag("## Overview #Overview");
    expect(result).toEqual({ tag: "Overview", content: "Overview" });
  });
  // No mocks, no setup, just input → output
});

// ⚠️ Effect는 통합 테스트
describe("readDocument", () => {
  it("should read file", async () => {
    // Setup: Create temp file
    const tempFile = await createTempFile("content");

    const content = await readDocument(tempFile);
    expect(content).toBe("content");

    // Cleanup: Delete temp file
    await deleteTempFile(tempFile);
  });
});
```

---

### 왜 Pipelines를 별도 Layer로?

**이유**: **재사용 가능한 워크플로우**

Pipeline 없이:
```typescript
// ❌ 모든 곳에서 동일한 로직 반복
async function analyzeInFeatureA(filePath: string) {
  const content = await readDocument(filePath);
  const parsed = parseDocument(content);
  const validated = validateRelationships(parsed);
  await storeResult(db, filePath, validated);
  return validated;
}

async function analyzeInFeatureB(filePath: string) {
  const content = await readDocument(filePath); // 중복!
  const parsed = parseDocument(content);        // 중복!
  const validated = validateRelationships(parsed); // 중복!
  // ... 다른 로직
}
```

Pipeline 사용:
```typescript
// ✅ Pipeline은 재사용 가능한 워크플로우
async function analyzeInFeatureA(filePath: string) {
  return await analyzeDocument(filePath, options); // 1줄
}

async function analyzeInFeatureB(filePath: string) {
  return await analyzeDocument(filePath, options); // 1줄
}

// Pipeline 자체는 pipelines.md에 한 번만 정의
```

---

## UsageFlows #UsageFlows

### Flow 1: 단일 문서 분석

**사용 케이스**: Feature 문서 하나 분석하기

**단계**:
```typescript
import { analyzeDocument } from "./pipelines.md";

// Step 1: 파일 경로 준비
const filePath = "./docs/features/user-authentication.md";

// Step 2: 분석 실행
const result = await analyzeDocument(filePath, {
  validateLinks: true,
  extractSections: true
});

// Step 3: 결과 사용
if (result.validation.valid) {
  console.log(`✅ Valid: ${filePath}`);
  console.log(`  Parent: ${result.relationships.parent[0]?.title}`);
  console.log(`  Children: ${result.relationships.children.length}`);
  console.log(`  Implements: ${result.relationships.implements.length}`);
} else {
  console.error(`❌ Invalid: ${filePath}`);
  result.validation.errors.forEach(err => {
    console.error(`  - ${err.message}`);
  });
}
```

**Layer 흐름**:
```
User Code
  ↓ calls
pipelines.md::analyzeDocument()
  ↓ uses
effects.md::readDocument()           (파일 읽기)
  ↓ uses
functions.md::parseDocument()        (파싱)
functions.md::validateRelationships() (검증)
  ↓ uses
types.md::FractalAnalysisResult     (결과 타입)
  ↓ implements
contracts.md::Parent, Children, ... (태그 Contract)
```

---

### Flow 2: 디렉토리 전체 분석

**사용 케이스**: 프로젝트 전체 문서 품질 검증

**단계**:
```typescript
import { analyzeDirectory, validateDocumentGraph } from "./pipelines.md";

// Step 1: 배치 분석
const batchResult = await analyzeDirectory("./docs", {
  recursive: true,
  concurrency: 10,
  validateLinks: true
});

console.log(`Analyzed ${batchResult.summary.totalDocuments} documents`);
console.log(`  Valid: ${batchResult.summary.validDocuments}`);
console.log(`  Errors: ${batchResult.summary.errorCount}`);
console.log(`  Warnings: ${batchResult.summary.warningCount}`);

// Step 2: 그래프 검증
const graphValidation = await validateDocumentGraph(batchResult.documents);

if (!graphValidation.valid) {
  console.error("\n❌ Graph validation failed:");

  // Circular dependencies
  if (graphValidation.cycles.length > 0) {
    console.error(`\n  Circular Dependencies (${graphValidation.cycles.length}):`);
    graphValidation.cycles.forEach(cycle => {
      console.error(`    - ${cycle.join(" → ")}`);
    });
  }

  // Broken links
  if (graphValidation.brokenLinks.length > 0) {
    console.error(`\n  Broken Links (${graphValidation.brokenLinks.length}):`);
    graphValidation.brokenLinks.forEach(link => {
      console.error(`    - ${link.source} → ${link.target} (${link.field})`);
    });
  }

  // Bidirectional inconsistencies
  if (graphValidation.inconsistencies.length > 0) {
    console.error(`\n  Inconsistencies (${graphValidation.inconsistencies.length}):`);
    graphValidation.inconsistencies.forEach(issue => {
      console.error(`    - ${issue.reason}`);
    });
  }
}

// Step 3: 리포트 생성
await generateAnalysisReport(batchResult, "./analysis-report.md");
console.log("\n📄 Report generated: ./analysis-report.md");
```

---

### Flow 3: CI/CD 통합

**사용 케이스**: GitHub Actions에서 문서 품질 검증

**파일**: `.github/workflows/validate-docs.yml`
```yaml
name: Validate Fractal Documents

on:
  push:
    branches: [main, develop]
  pull_request:
    paths:
      - 'docs/**/*.md'

jobs:
  validate:
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v3

      - uses: actions/setup-node@v3
        with:
          node-version: '18'

      - name: Install dependencies
        run: npm install

      - name: Analyze documents
        run: |
          npx ts-node scripts/validate-fractal-docs.ts

      - name: Upload report
        if: always()
        uses: actions/upload-artifact@v3
        with:
          name: analysis-report
          path: analysis-report.md
```

**스크립트**: `scripts/validate-fractal-docs.ts`
```typescript
import { analyzeDirectory, validateDocumentGraph } from "../src/tag-system/pipelines";

async function main() {
  const batchResult = await analyzeDirectory("./docs", {
    recursive: true,
    validateLinks: true
  });

  const graphValidation = await validateDocumentGraph(batchResult.documents);

  // Exit code
  if (!graphValidation.valid || batchResult.summary.errorCount > 0) {
    console.error("❌ Validation failed");
    process.exit(1);
  }

  console.log("✅ All documents valid");
  process.exit(0);
}

main().catch(error => {
  console.error("Fatal error:", error);
  process.exit(1);
});
```

---

### Flow 4: 캐시 기반 분석 (성능 최적화)

**사용 케이스**: 대규모 문서에서 빠른 재분석

**단계**:
```typescript
import { analyzeWithCache, analyzeChangedDocuments } from "./pipelines.md";
import { openDatabase } from "./effects.md";

// DB 연결
const db = await openDatabase("./cache.db");

// 첫 실행: 전체 분석 + 캐싱
for (const filePath of allFiles) {
  const result = await analyzeWithCache(filePath, db, {
    validateLinks: true
  });
  // 첫 실행: 파일 읽기 → 파싱 → 검증 → DB 저장
}

// 두 번째 실행: 변경된 파일만
const incrementalResult = await analyzeChangedDocuments("./docs", db, {});

console.log(`Modified: ${incrementalResult.modified.length}`);
console.log(`Added: ${incrementalResult.added.length}`);
console.log(`Deleted: ${incrementalResult.deleted.length}`);
console.log(`Unchanged (skipped): ${incrementalResult.unchanged.length}`);

// 성능 향상:
// - 100 files, 첫 실행: ~10초
// - 100 files, 5개 변경, 재실행: ~0.5초 (20x faster)
```

---

## MigrationGuide #MigrationGuide

### 기존 시스템에서 6-Layer로 마이그레이션

**시나리오**: 15개 개별 파일 → 6개 레이어 파일

**Phase 1: 분석** (1-2일)
```bash
# 1. 현재 구조 파악
ls docs/nextFractal/core/tags/
# => parent.md, children.md, dependencies.md, ... (15개 파일)

# 2. 각 파일 내용 분류
# - Interface 정의 (Contract) → contracts.md
# - TypeScript 타입 → types.md
# - 파싱/검증 로직 → functions.md
# - 파일 I/O, DB 로직 → effects.md
# - 워크플로우 → pipelines.md
# - 사용 가이드 → flows.md
```

**Phase 2: Layer 파일 생성** (2-3일)
```bash
# 1. contracts.md 생성
# - 15개 파일의 "정의" 섹션 통합
# - 각 태그 Contract 명세

# 2. types.md 생성
# - FractalRelationshipConfig.ts의 타입 정의 문서화
# - RelationshipItem, DocumentRelationships 등

# 3. functions.md 생성
# - FractalHeadingTagParser.ts의 순수 함수 문서화
# - parseHeadingTag(), parseMetadata() 등

# 4. effects.md 생성
# - 파일 I/O, DB 접근 함수 문서화
# - readDocument(), storeAnalysisResult() 등

# 5. pipelines.md 생성
# - FractalDocumentAnalyzer.ts의 워크플로우 문서화
# - analyzeDocument(), analyzeDirectory() 등

# 6. flows.md 생성
# - 사용 가이드, 설계 이유, 아키텍처 다이어그램
```

**Phase 3: 링크 업데이트** (1일)
```bash
# 1. 기존 15개 파일로의 링크 찾기
grep -r "\./parent\.md" docs/

# 2. 새 레이어 파일로 링크 변경
# Before: [Parent Tag](./parent.md)
# After: [Parent Tag](./contracts.md#1-parent-tag-contract)

# 3. 자동화 스크립트 사용 가능
npx ts-node scripts/migrate-links.ts
```

**Phase 4: 검증** (0.5일)
```bash
# 1. 모든 링크 유효성 확인
npm run cli -- fractal --health-check docs/nextFractal/

# 2. 문서 읽기 테스트
# - 각 레이어를 순차적으로 읽어보며 이해 가능성 확인

# 3. 의존성 흐름 확인
# - Layer 1 → 2 → 3/4 → 5 → 6 흐름 검증
```

**Phase 5: 기존 파일 정리** (0.5일)
```bash
# 1. 기존 15개 파일 아카이브
mkdir docs/nextFractal/core/tags/archive
mv docs/nextFractal/core/tags/parent.md docs/nextFractal/core/tags/archive/
# ... 나머지 파일들

# 2. README.md 업데이트
# - 6-layer 구조 설명
# - 각 레이어 링크
# - Migration 완료 공지
```

---

## BestPractices #BestPractices

### 1. Layer 의존성 규칙 준수

**DO**:
```typescript
// ✅ flows.md → contracts.md (상위 → 하위)
import type { TagName } from "./contracts.md";

// ✅ pipelines.md → functions.md (상위 → 하위)
import { parseHeadingTag } from "./functions.md";

// ✅ functions.md → types.md (상위 → 하위)
import type { RelationshipItem } from "./types.md";
```

**DON'T**:
```typescript
// ❌ types.md → flows.md (하위 → 상위 금지)
import { UsageFlow } from "./flows.md"; // 순환 의존성!

// ❌ contracts.md → functions.md (하위 → 상위 금지)
import { parseHeadingTag } from "./functions.md"; // 역방향!
```

---

### 2. 순수 함수 우선

**DO**:
```typescript
// ✅ 순수 함수로 먼저 구현
function parseHeadingTag(heading: string): { tag: string; content: string } {
  const pattern = /^(.+?)\s+#([\w.]+)$/;
  const match = heading.match(pattern);
  // ... 순수 로직
}

// ✅ Effect는 필요할 때만
async function readAndParse(filePath: string) {
  const content = await readDocument(filePath); // Effect
  return parseHeadingTag(content); // Pure function
}
```

**DON'T**:
```typescript
// ❌ 순수 함수에 Effect 섞기
function parseHeadingTag(filePath: string): { tag: string; content: string } {
  const content = fs.readFileSync(filePath, "utf-8"); // Effect in pure function!
  // ...
}
```

---

### 3. Pipeline으로 워크플로우 캡슐화

**DO**:
```typescript
// ✅ Pipeline으로 재사용 가능한 워크플로우
async function analyzeDocument(filePath: string) {
  const content = await readDocument(filePath);
  const parsed = parseDocument(content);
  const validated = validateRelationships(parsed);
  return { parsed, validated };
}

// 여러 곳에서 재사용
await analyzeDocument("./docs/a.md");
await analyzeDocument("./docs/b.md");
```

**DON'T**:
```typescript
// ❌ 매번 동일한 단계를 반복
async function featureA() {
  const content = await readDocument("./docs/a.md");
  const parsed = parseDocument(content);
  const validated = validateRelationships(parsed);
  // ...
}

async function featureB() {
  const content = await readDocument("./docs/b.md"); // 중복!
  const parsed = parseDocument(content);             // 중복!
  const validated = validateRelationships(parsed);   // 중복!
  // ...
}
```

---

### 4. 에러 처리 명확히

**DO**:
```typescript
// ✅ Result 타입으로 에러 명시
type Result<T, E> =
  | { ok: true; value: T }
  | { ok: false; error: E };

async function safeAnalyze(filePath: string): Promise<Result<FractalAnalysisResult, AnalysisError>> {
  try {
    const result = await analyzeDocument(filePath);
    return { ok: true, value: result };
  } catch (error) {
    return {
      ok: false,
      error: { type: "analysis-failed", message: error.message }
    };
  }
}

// 호출자는 에러 확인 필수
const result = await safeAnalyze(filePath);
if (!result.ok) {
  console.error(result.error);
}
```

**DON'T**:
```typescript
// ❌ 에러를 무시하거나 숨기기
async function badAnalyze(filePath: string) {
  try {
    return await analyzeDocument(filePath);
  } catch {
    return null; // 에러 정보 손실!
  }
}
```

---

## TroubleshootingGuide #TroubleshootingGuide

### 문제 1: "Circular dependency detected"

**증상**:
```
Error: Circular dependency detected: ./docs/a.md → ./docs/b.md → ./docs/a.md
```

**원인**: A → B → A 순환 의존성

**해결**:
```typescript
// 1. 순환 감지 실행
const graph = buildDependencyGraph(documents);
const cycle = detectCircularDependency(graph, "./docs/a.md");

// 2. 순환 경로 확인
console.log(cycle); // ["./docs/a.md", "./docs/b.md", "./docs/a.md"]

// 3. 순환 제거 (문서 수정)
// a.md에서 b.md Dependencies 제거
// 또는 b.md에서 a.md Dependencies 제거
```

---

### 문제 2: "Parent cardinality violation"

**증상**:
```
Error: parent must satisfy cardinality: 1
```

**원인**: Parent 링크가 0개 또는 2개 이상

**해결**:
```markdown
<!-- ❌ 잘못된 (Parent 0개) -->
# Feature Document

## Overview #Overview

<!-- ✅ 올바른 (Parent 1개) -->
# Feature Document

# Parent #Parent

* [Features](../README.md) @type:reference
```

---

### 문제 3: "Broken link"

**증상**:
```
Warning: Link target does not exist: ./missing.md
```

**원인**: 링크가 가리키는 파일이 없음

**해결**:
```bash
# 1. 깨진 링크 찾기
node dist/cli/main-simple.js fractal --health-check ./docs/

# 2. 파일 생성 또는 링크 수정
# - ./missing.md 생성
# - 또는 링크를 올바른 경로로 수정
```

---

## PerformanceOptimization #PerformanceOptimization

### 최적화 1: 캐싱

```typescript
// ✅ DB 캐시 사용
const result = await analyzeWithCache(filePath, db, options);
// 첫 실행: 파일 읽기 + 파싱 + 검증 + DB 저장
// 두 번째 실행: DB에서 로드 (10-50x faster)
```

### 최적화 2: 병렬 처리

```typescript
// ✅ 병렬 분석 (concurrency 조절)
const result = await analyzeDirectory("./docs", {
  recursive: true,
  concurrency: 10 // 10개 파일 동시 분석
});

// 성능:
// - 100 files, concurrency 1: ~30초
// - 100 files, concurrency 10: ~5초 (6x faster)
```

### 최적화 3: 증분 분석

```typescript
// ✅ 변경된 파일만 재분석
const result = await analyzeChangedDocuments("./docs", db, {});
console.log(`Analyzed ${result.modified.length} files`);
console.log(`Skipped ${result.unchanged.length} files`);

// 성능:
// - 100 files, 5 changed: ~0.5초 (60x faster)
```

---

## FutureEnhancements #FutureEnhancements

### 1. 자동 코드 생성

**contracts.md → types.md 자동 생성**
```typescript
// 도구: scripts/generate-types-from-contracts.ts
// Input: contracts.md
// Output: types.md (TypeScript 타입 정의)

// 예:
// Contract: "Parent (field: parent, cardinality: 1)"
// → Type: parent: RelationshipItem[] (정확히 1개 검증)
```

### 2. Circular dependency 자동 수정

**제안**: 순환 의존성 자동 감지 + 수정 제안
```typescript
// 도구: scripts/fix-circular-deps.ts
// 1. 순환 감지
// 2. 최소 제거 링크 계산 (최소 컷)
// 3. 수정 제안 생성
// 4. 사용자 확인 후 자동 수정
```

### 3. Bidirectional consistency 자동 수정

**제안**: Children ↔ Parent 일관성 자동 유지
```typescript
// 도구: scripts/sync-bidirectional.ts
// 1. Children 링크 추가 시 → 대상 문서의 Parent 자동 업데이트
// 2. Parent 링크 변경 시 → 이전 Parent의 Children 제거
```

---

## References #References

### 외부 자료

* [Fractal Document Structure Specification](../../07-specifications/fractal-document-structure.md) @type:specification
* [Document Health Check Guide](../features/document-health-check.md) @type:reference
* [Heading Tag Convention](../conventions/heading-tag-convention.md) @type:convention

### 코드 구현

* [FractalDocumentAnalyzer.ts](../../../src/parsers/markdown/FractalDocumentAnalyzer.ts) @type:implementation
* [FractalRelationshipConfig.ts](../../../src/parsers/markdown/FractalRelationshipConfig.ts) @type:implementation
* [FractalHeadingTagParser.ts](../../../src/parsers/markdown/FractalHeadingTagParser.ts) @type:implementation

---

*Last Updated: 2025-10-14*
*Layer: 6 (Flows)*
*Dependencies: contracts.md, types.md, functions.md, effects.md, pipelines.md*
*This is the top layer with no dependents*
