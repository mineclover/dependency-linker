---
id: "docs/guides/document-expansion"
type: "guide"
status: "active"
---

# 문서 확장 가이드 (Document Expansion Guide)

프랙탈 문서 시스템에서 문서를 효과적으로 확장하는 방법론과 모범 사례입니다.

# Parent

[Documentation Hub](../README.md) - Central entry point for all documentation

## 📋 목차

1. [프랙탈 문서 시스템 개요](#프랙탈-문서-시스템-개요)
2. [문서 확장 전략](#문서-확장-전략)
3. [확장 패턴과 시나리오](#확장-패턴과-시나리오)
4. [실전 예제](#실전-예제)
5. [Best Practices](#best-practices)
6. [체크리스트](#체크리스트)

---

## 프랙탈 문서 시스템 개요

### 핵심 개념

프랙탈 문서는 **계층적 관계를 명시적으로 표현**하는 문서 구조입니다:

```
📄 Parent Document (부모 문서)
├── 📄 Child Document 1 (자식 문서)
│   ├── 📄 Grandchild 1.1
│   └── 📄 Grandchild 1.2
├── 📄 Child Document 2
└── 📄 Child Document 3
```

### 관계 타입

| 관계 | 설명 | 표기법 |
|------|------|--------|
| **Parent** | 상위 문서 (1개만 존재) | `# Parent` 섹션 |
| **Children** | 하위 문서 (여러 개 가능) | `# Children` 섹션 |
| **Dependencies** | 의존 문서 (관련 필수 문서) | `# Dependencies` 섹션 |
| **Siblings.Related** | 형제 문서 (동일 레벨 관련 문서) | `# Siblings.Related` 섹션 |

### YAML 프론트매터

모든 문서는 메타데이터를 포함합니다:

```yaml
---
id: "docs/category/document-name"
type: "guide" | "reference" | "specification" | "document"
status: "active" | "draft" | "deprecated"
---
```

---

## 문서 확장 전략

### 1️⃣ 수평 확장 (Horizontal Expansion)

**목적**: 같은 레벨에 새로운 문서 추가

**언제 사용**:
- 새로운 기능이나 주제 추가
- 카테고리 내 문서 확장
- 형제 문서 간 연결 강화

**전략**:
```
기존: docs/05-advanced-features/
├── performance-optimization.md
└── namespace-scenario-guide.md

추가: docs/05-advanced-features/
├── performance-optimization.md
├── namespace-scenario-guide.md
└── caching-strategy.md  ← 새 문서
```

**구현 단계**:

```markdown
# Step 1: 새 문서 생성
docs/05-advanced-features/caching-strategy.md

# Step 2: YAML 프론트매터 작성
---
id: "docs/advanced-features/caching-strategy"
type: "guide"
status: "active"
---

# Step 3: Parent 관계 설정
# Parent

[Advanced Features](./README.md) - Advanced features section

# Step 4: 부모 문서 업데이트 (README.md)
## #Children
* [Performance Optimization](./performance-optimization.md)
* [Namespace Scenario Guide](./namespace-scenario-guide.md)
* [Caching Strategy](./caching-strategy.md)  ← 추가

# Step 5: 형제 문서 연결 (선택사항)
## #Siblings.Related
* [Performance Optimization](./performance-optimization.md) - Caching affects performance
```

---

### 2️⃣ 수직 확장 (Vertical Expansion - Depth)

**목적**: 기존 문서 아래 하위 문서 추가

**언제 사용**:
- 특정 주제를 상세히 분해
- 복잡한 내용을 여러 문서로 분할
- 계층 깊이 증가

**전략**:
```
기존: docs/04-core-systems/query-system.md

추가: docs/04-core-systems/query-system/
├── README.md (기존 내용)
├── query-execution.md  ← 새 하위 문서
├── query-optimization.md  ← 새 하위 문서
└── query-debugging.md  ← 새 하위 문서
```

**구현 단계**:

```markdown
# Step 1: 디렉토리 구조 생성
mkdir docs/04-core-systems/query-system/

# Step 2: 기존 문서를 README.md로 이동
mv docs/04-core-systems/query-system.md \
   docs/04-core-systems/query-system/README.md

# Step 3: 새 하위 문서 생성
docs/04-core-systems/query-system/query-execution.md
---
id: "docs/core-systems/query-system/query-execution"
type: "guide"
status: "active"
---

# Query Execution

Query 실행 프로세스에 대한 상세 가이드입니다.

# Parent

[Query System](./README.md) - Query system overview

# Step 4: 부모 문서(README.md) 업데이트
## #Children
* [Query Execution](./query-execution.md) - Query execution process
* [Query Optimization](./query-optimization.md) - Performance optimization
* [Query Debugging](./query-debugging.md) - Debugging and troubleshooting
```

---

### 3️⃣ 연결 강화 (Connection Strengthening)

**목적**: 기존 문서 간 관계 명시

**언제 사용**:
- 관련 문서 간 연결 필요
- 독자의 학습 경로 개선
- 문서 간 의존성 명확화

**전략**:

```markdown
# Dependencies 섹션 추가
## #Dependencies
* [Type System](../04-core-systems/type-system.md) - Essential type definitions
* [Query System](../04-core-systems/query-system.md) - Query execution context

# Siblings.Related 섹션 추가
## #Siblings.Related
* [Performance Optimization](./performance-optimization.md) - Related optimization techniques
* [Caching Strategy](./caching-strategy.md) - Complementary caching approach
```

---

## 확장 패턴과 시나리오

### 패턴 1: 새 카테고리 추가

**시나리오**: 새로운 문서 카테고리 생성 (예: `09-troubleshooting`)

```bash
# 1. 디렉토리 생성
mkdir docs/09-troubleshooting/

# 2. README.md 생성
cat > docs/09-troubleshooting/README.md << 'EOF'
---
id: "docs/troubleshooting"
type: "guide"
status: "active"
---

# Troubleshooting

문제 해결 가이드 모음입니다.

# Parent

[Documentation Hub](../README.md) - Central entry point for all documentation

## 📚 문서 목록

- **[Common Issues](./common-issues.md)** - 일반적인 문제 및 해결법
- **[Error Messages](./error-messages.md)** - 에러 메시지 가이드
- **[Debugging Guide](./debugging-guide.md)** - 디버깅 전략

## #Children
* [Common Issues](./common-issues.md)
* [Error Messages](./error-messages.md)
* [Debugging Guide](./debugging-guide.md)
EOF

# 3. 메인 README.md 업데이트
# docs/README.md에 추가:
### 🔧 [09-troubleshooting](./09-troubleshooting/README.md)
**문제 해결**
- [Common Issues](./09-troubleshooting/common-issues.md) - 일반적인 문제
- [Debugging Guide](./09-troubleshooting/debugging-guide.md) - 디버깅 가이드

## #Children (마지막에 추가)
* [Troubleshooting](./09-troubleshooting/README.md)
```

---

### 패턴 2: 기능 문서 세분화

**시나리오**: 복잡한 기능을 여러 문서로 분할

**Before** (단일 문서):
```
docs/05-advanced-features/performance-optimization.md (3000 lines)
```

**After** (분할):
```
docs/05-advanced-features/performance-optimization/
├── README.md (개요 + 목차)
├── caching.md (캐싱 전략)
├── batching.md (배치 처리)
├── parallelization.md (병렬 처리)
└── memory-management.md (메모리 관리)
```

**구현**:

```markdown
# 1. README.md (개요 문서)
---
id: "docs/advanced-features/performance-optimization"
type: "guide"
status: "active"
---

# Performance Optimization

성능 최적화 전략 모음입니다.

# Parent

[Advanced Features](../README.md) - Advanced features section

## 📚 최적화 전략

- **[Caching](./caching.md)** - 캐싱 시스템으로 6배 성능 향상
- **[Batching](./batching.md)** - 배치 처리로 처리량 증가
- **[Parallelization](./parallelization.md)** - 병렬 처리로 속도 개선
- **[Memory Management](./memory-management.md)** - 메모리 최적화

## #Children
* [Caching Strategy](./caching.md)
* [Batch Processing](./batching.md)
* [Parallel Execution](./parallelization.md)
* [Memory Management](./memory-management.md)

# 2. 각 하위 문서
# docs/05-advanced-features/performance-optimization/caching.md
---
id: "docs/advanced-features/performance-optimization/caching"
type: "guide"
status: "active"
---

# Caching Strategy

캐싱 시스템 구현과 최적화 전략입니다.

# Parent

[Performance Optimization](./README.md) - Performance optimization strategies

## #Siblings.Related
* [Batch Processing](./batching.md) - Combines well with caching
* [Memory Management](./memory-management.md) - Cache memory considerations
```

---

### 패턴 3: 크로스 레퍼런스 강화

**시나리오**: 서로 다른 카테고리 문서 간 연결

```markdown
# docs/04-core-systems/type-system.md

## #Dependencies
* [Core Specification](../07-specifications/CORE-SPECIFICATION.md) - Type definitions
* [API Reference](../03-api-reference/API.md) - Type usage in API

## #Siblings.Related
* [Query System](./query-system.md) - Types used in queries
* [Parser System](./parser-system.md) - Types returned by parsers
```

---

## 실전 예제

### 예제 1: API 문서 확장

**목표**: API Reference에 새 API 문서 추가

```bash
# 현재 구조
docs/03-api-reference/
├── README.md
├── API.md
├── single-file-analysis-api.md
└── NODE-LISTING-API.md

# 추가할 문서
docs/03-api-reference/batch-analysis-api.md
```

**Step-by-Step**:

```markdown
# 1️⃣ 새 문서 생성
# File: docs/03-api-reference/batch-analysis-api.md

---
id: "docs/api-reference/batch-analysis-api"
type: "reference"
status: "active"
---

# Batch Analysis API

여러 파일을 동시에 분석하는 배치 API입니다.

# Parent

[API Reference](./README.md) - API documentation section

## 개요

`ParserManager`의 배치 분석 기능을 활용한 고성능 API입니다.

## API 시그니처

\`\`\`typescript
async function analyzeFiles(
  files: FileInput[],
  options?: BatchAnalysisOptions
): Promise<BatchAnalysisResult>
\`\`\`

## 파라미터

### `files: FileInput[]`
분석할 파일 목록입니다.

\`\`\`typescript
interface FileInput {
  path: string;
  content: string;
  language: SupportedLanguage;
}
\`\`\`

### `options?: BatchAnalysisOptions`
배치 분석 옵션입니다.

\`\`\`typescript
interface BatchAnalysisOptions {
  concurrency?: number;  // 동시 실행 수 (기본값: 5)
  cache?: boolean;       // 캐싱 사용 여부 (기본값: true)
  timeout?: number;      // 타임아웃 (ms)
}
\`\`\`

## 반환값

\`\`\`typescript
interface BatchAnalysisResult {
  results: ParseResult[];
  errors: ParseError[];
  stats: {
    total: number;
    success: number;
    failed: number;
    duration: number;
  };
}
\`\`\`

## 사용 예제

\`\`\`typescript
import { analyzeFiles } from '@context-action/dependency-linker';

const files = [
  { path: 'src/auth.ts', content: code1, language: 'typescript' },
  { path: 'src/db.ts', content: code2, language: 'typescript' },
  { path: 'src/api.ts', content: code3, language: 'typescript' },
];

const result = await analyzeFiles(files, {
  concurrency: 3,
  cache: true,
});

console.log(\`Analyzed \${result.stats.success} files successfully\`);
\`\`\`

## 성능 고려사항

- **동시성**: `concurrency` 옵션으로 병렬 처리 수 조절
- **캐싱**: 동일 파일 재분석 시 캐시 활용
- **메모리**: 대용량 파일 배치는 메모리 사용량 주의

## #Dependencies
* [Performance Optimization](../05-advanced-features/PERFORMANCE-OPTIMIZATION.md) - Batch performance tips
* [Parser System](../04-core-systems/PARSER_SYSTEM.md) - Underlying parser system

## #Siblings.Related
* [Single File Analysis API](./single-file-analysis-api.md) - For single file analysis
* [Node Listing API](./NODE-LISTING-API.md) - For retrieving analysis results

---

# 2️⃣ 부모 문서 업데이트
# File: docs/03-api-reference/README.md

## 📚 문서 목록

- **[API](./API.md)** - 완전한 API 문서
- **[Single File Analysis API](./single-file-analysis-api.md)** - 단일 파일 분석 API
- **[Batch Analysis API](./batch-analysis-api.md)** - 배치 파일 분석 API  ← 추가
- **[Node Listing API](./NODE-LISTING-API.md)** - 노드 목록 API

## #Children
* [API Documentation](./API.md)
* [Single File Analysis API](./single-file-analysis-api.md)
* [Batch Analysis API](./batch-analysis-api.md)  ← 추가
* [Node Listing API](./NODE-LISTING-API.md)

---

# 3️⃣ 메인 README.md 업데이트
# File: docs/README.md

### 🔧 [03-api-reference](./03-api-reference/README.md)
**API 문서**
- [API](./03-api-reference/API.md) - 완전한 API 문서
- [Single File Analysis API](./03-api-reference/single-file-analysis-api.md) - 단일 파일 분석 API
- [Batch Analysis API](./03-api-reference/batch-analysis-api.md) - 배치 분석 API  ← 추가
- [Node Listing API](./03-api-reference/NODE-LISTING-API.md) - 노드 목록 API
```

---

### 예제 2: 새 카테고리 + 문서 추가

**목표**: 운영(Operations) 카테고리 추가

```bash
# 새 구조
docs/10-operations/
├── README.md
├── deployment.md
├── monitoring.md
└── maintenance.md
```

**구현**:

```markdown
# 1️⃣ 카테고리 README 생성
# File: docs/10-operations/README.md

---
id: "docs/operations"
type: "guide"
status: "active"
---

# Operations Guide

운영 관련 가이드 모음입니다.

# Parent

[Documentation Hub](../README.md) - Central entry point for all documentation

## 📚 운영 가이드

### 배포 (Deployment)
- **[Deployment Guide](./deployment.md)** - 배포 프로세스 및 전략

### 모니터링 (Monitoring)
- **[Monitoring Setup](./monitoring.md)** - 모니터링 시스템 구성

### 유지보수 (Maintenance)
- **[Maintenance Tasks](./maintenance.md)** - 정기 유지보수 작업

## 📖 관련 문서

### 개발 관련
- **[Development Guide](../06-development/README.md)** - 개발 가이드
- **[Testing Strategy](../06-development/testing-strategy.md)** - 테스트 전략

### 성능 관련
- **[Performance Optimization](../05-advanced-features/PERFORMANCE-OPTIMIZATION.md)** - 성능 최적화

## #Children
* [Deployment Guide](./deployment.md)
* [Monitoring Setup](./monitoring.md)
* [Maintenance Tasks](./maintenance.md)

## #Dependencies
* [Development Guide](../06-development/README.md) - Development workflow knowledge required
* [Core Systems](../04-core-systems/README.md) - System architecture understanding

---

# 2️⃣ 하위 문서 생성
# File: docs/10-operations/deployment.md

---
id: "docs/operations/deployment"
type: "guide"
status: "active"
---

# Deployment Guide

프로덕션 배포 프로세스와 전략입니다.

# Parent

[Operations Guide](./README.md) - Operations documentation section

## 배포 환경

### Development
- **목적**: 개발 및 테스트
- **자동 배포**: PR merge 시 자동

### Staging
- **목적**: 프로덕션 전 검증
- **배포 프로세스**: 수동 승인 필요

### Production
- **목적**: 실제 서비스
- **배포 프로세스**: 다단계 승인 + 롤백 계획

## 배포 절차

### 1. Pre-deployment 체크리스트
- [ ] 모든 테스트 통과
- [ ] 코드 리뷰 완료
- [ ] 문서 업데이트
- [ ] 롤백 계획 수립

### 2. Deployment 실행
\`\`\`bash
# Stage 1: Build
npm run build

# Stage 2: Test
npm test

# Stage 3: Deploy
npm run deploy:production
\`\`\`

### 3. Post-deployment 검증
- [ ] Health check 통과
- [ ] 모니터링 메트릭 정상
- [ ] 사용자 피드백 모니터링

## #Dependencies
* [Testing Strategy](../06-development/testing-strategy.md) - Pre-deployment testing
* [Monitoring Setup](./monitoring.md) - Post-deployment monitoring

## #Siblings.Related
* [Monitoring Setup](./monitoring.md) - Monitor deployed systems
* [Maintenance Tasks](./maintenance.md) - Post-deployment maintenance

---

# 3️⃣ 메인 README.md 업데이트
# File: docs/README.md

### 🚀 [10-operations](./10-operations/README.md)
**운영 가이드**  ← 추가
- [Deployment Guide](./10-operations/deployment.md) - 배포 프로세스
- [Monitoring Setup](./10-operations/monitoring.md) - 모니터링 구성
- [Maintenance Tasks](./10-operations/maintenance.md) - 유지보수 작업

## #Children (마지막에 추가)
* [Operations Guide](./10-operations/README.md)
```

---

## Best Practices

### ✅ DO (권장사항)

#### 1. 명확한 계층 구조
```markdown
✅ Good: 명확한 Parent-Children 관계
docs/04-core-systems/
├── README.md (Parent)
├── query-system.md (Child)
├── parser-system.md (Child)
└── type-system.md (Child)

❌ Bad: 불명확한 관계
docs/
├── query.md
├── query-advanced.md
├── query-tips.md (어디에 속하는지 불분명)
```

#### 2. 일관된 ID 명명
```yaml
✅ Good: 계층 구조 반영
---
id: "docs/core-systems/query-system/execution"
type: "guide"
status: "active"
---

❌ Bad: 불규칙한 명명
---
id: "query-exec-doc"
type: "guide"
status: "active"
---
```

#### 3. 양방향 링크
```markdown
✅ Good: 부모-자식 양방향 연결

# Parent Document (README.md)
## #Children
* [Query System](./query-system.md)

# Child Document (query-system.md)
# Parent
[Core Systems](./README.md)

❌ Bad: 단방향만 연결
# 자식 문서에서 부모 링크 누락
```

#### 4. Dependencies 명시
```markdown
✅ Good: 의존 문서 명확히 표시
## #Dependencies
* [Type System](../04-core-systems/type-system.md) - Required type definitions
* [Parser System](../04-core-systems/parser-system.md) - Underlying parser

❌ Bad: 의존성 암시적으로만 언급
"이 문서는 Type System을 먼저 읽어야 합니다."
```

#### 5. 상태 관리
```yaml
✅ Good: 명확한 상태
---
status: "active"     # 현재 사용 중
status: "draft"      # 작성 중
status: "deprecated" # 더 이상 사용 안 함
---

❌ Bad: 불명확한 상태
---
status: "wip"  # 의미 모호
---
```

---

### ❌ DON'T (피해야 할 사항)

#### 1. 순환 참조
```markdown
❌ Bad: 순환 참조 발생
# A.md
## #Children
* [B.md](./B.md)

# B.md
## #Children
* [A.md](./A.md)  ← 순환!
```

#### 2. 과도한 계층 깊이
```markdown
❌ Bad: 6단계 이상 깊이
docs/category/sub1/sub2/sub3/sub4/sub5/document.md

✅ Good: 3-4단계 유지
docs/category/subcategory/document.md
```

#### 3. 불필요한 문서 분할
```markdown
❌ Bad: 과도한 분할 (각 100줄 미만)
docs/query-system/
├── introduction.md
├── setup.md
├── usage.md
├── advanced.md
└── conclusion.md

✅ Good: 적절한 분할 (각 300-500줄)
docs/query-system.md (통합)
또는
docs/query-system/
├── README.md (개요 + 기본)
└── advanced.md (고급)
```

#### 4. 중복 내용
```markdown
❌ Bad: 여러 문서에 같은 내용 반복
# query-system.md에 파서 설명
# parser-system.md에 파서 설명

✅ Good: 단일 진실 공급원 (Single Source of Truth)
# parser-system.md에만 파서 설명
# query-system.md에서 링크:
"파서 시스템에 대한 자세한 내용은 [Parser System](../parser-system.md) 참조"
```

---

## 체크리스트

### 📝 새 문서 생성 시

- [ ] **YAML 프론트매터** 작성 (id, type, status)
- [ ] **제목과 설명** 명확히 작성
- [ ] **Parent 섹션** 추가 (상위 문서 링크)
- [ ] **핵심 내용** 작성
- [ ] **Children 섹션** 추가 (하위 문서가 있는 경우)
- [ ] **Dependencies 섹션** 추가 (필요한 경우)
- [ ] **관련 문서 링크** 추가
- [ ] **부모 문서 업데이트** (Children 목록에 추가)
- [ ] **메인 README.md 업데이트** (카테고리 목록에 추가)

### 🔄 기존 문서 수정 시

- [ ] **변경 사항 확인** (내용이 다른 문서와 충돌하지 않는지)
- [ ] **링크 검증** (깨진 링크 없는지)
- [ ] **관계 재검토** (Parent, Children, Dependencies 여전히 유효한지)
- [ ] **관련 문서 업데이트** (이 문서를 참조하는 다른 문서들)
- [ ] **메인 README.md 확인** (인덱스 정보가 최신인지)

### 📂 새 카테고리 생성 시

- [ ] **디렉토리 생성** (번호 기반 명명: `10-category-name/`)
- [ ] **README.md 생성** (카테고리 개요)
- [ ] **초기 문서 3-5개** 작성 (카테고리 내용 구체화)
- [ ] **메인 README.md 업데이트** (새 카테고리 추가)
- [ ] **관련 카테고리 연결** (Dependencies, Siblings.Related)
- [ ] **문서 통계 업데이트** (총 문서 수, 카테고리 수)

### 🔗 문서 간 연결 강화 시

- [ ] **Dependencies 명시** (필수 의존 문서)
- [ ] **Siblings.Related 추가** (관련 형제 문서)
- [ ] **양방향 링크 확인** (A→B면 B→A도 확인)
- [ ] **학습 경로 제안** (독자의 다음 단계 안내)
- [ ] **크로스 레퍼런스** (다른 카테고리 문서 연결)

---

## 문서 확장 의사결정 트리

```
┌─────────────────────────────┐
│ 새 내용을 추가해야 하나요?   │
└─────────────┬───────────────┘
              │
              ├─ YES → 새 주제인가요?
              │         │
              │         ├─ YES → 새 문서 생성 (수평 확장)
              │         │         │
              │         │         ├─ 같은 카테고리? → 형제 문서로 추가
              │         │         └─ 다른 카테고리? → 새 카테고리 검토
              │         │
              │         └─ NO → 기존 주제 확장인가요?
              │                   │
              │                   ├─ 내용이 많다 (>500줄)
              │                   │   → 하위 문서로 분할 (수직 확장)
              │                   │
              │                   └─ 내용이 적다 (<500줄)
              │                       → 기존 문서에 섹션 추가
              │
              └─ NO → 기존 문서 개선만 필요
                        │
                        ├─ 내용 추가/수정
                        ├─ 링크 추가/수정
                        └─ 관계 재정의
```

---

## 실전 팁

### 💡 Tip 1: 문서 크기 가이드라인

| 문서 유형 | 권장 길이 | 비고 |
|-----------|----------|------|
| **개요 (README)** | 200-400 줄 | 카테고리 전체 개요 |
| **가이드 (Guide)** | 300-600 줄 | 단일 주제 상세 설명 |
| **참조 (Reference)** | 400-800 줄 | API 또는 명세 |
| **튜토리얼 (Tutorial)** | 200-400 줄 | 단계별 실습 |

### 💡 Tip 2: 문서 분할 시점

다음 경우 문서를 분할하세요:

1. **길이**: 단일 문서가 800줄 초과
2. **복잡도**: 5개 이상의 독립적인 주제
3. **독자**: 초급/중급/고급 대상이 혼재
4. **유지보수**: 한 사람이 관리하기 어려움

### 💡 Tip 3: 링크 전략

```markdown
# 절대 경로 사용 (추천)
[Setup Guide](./01-getting-started/Setup-Guide.md)

# 상대 경로 사용 (같은 디렉토리 내)
[Caching Strategy](./caching-strategy.md)

# 앵커 링크 (문서 내 섹션)
[Best Practices](#best-practices)
```

### 💡 Tip 4: 문서 검증

새 문서 작성 후 다음을 확인하세요:

```bash
# 1. 깨진 링크 확인
find docs -name "*.md" -exec grep -H "\[.*\](.*)" {} \;

# 2. YAML 프론트매터 검증
find docs -name "*.md" -exec head -5 {} \;

# 3. 프랙탈 관계 검증 (Node.js 스크립트)
npx ts-node scripts/validate-fractal-structure.ts
```

---

## 추가 리소스

### 참고 문서
- **[CLAUDE.md](../../CLAUDE.md)** - 문서 작성 가이드라인
- **[Documentation Hub](../README.md)** - 전체 문서 구조
- **[YAML Parsing Report](../yaml-parsing-stability-report.md)** - 프론트매터 파싱

### 도구
- **프랙탈 문서 분석기**: `src/parsers/markdown/FractalDocumentAnalyzer.ts`
- **검증 스크립트**: `scripts/validate-fractal-structure.ts`
- **자동 생성**: `scripts/generate-doc-template.ts`

---

## 마무리

프랙탈 문서 시스템의 핵심은 **명시적인 관계 표현**과 **일관된 구조**입니다.

### 핵심 원칙
1. **단일 진실 공급원** (Single Source of Truth)
2. **명시적 관계** (Explicit Relationships)
3. **일관된 구조** (Consistent Structure)
4. **양방향 링크** (Bidirectional Links)
5. **적절한 분할** (Appropriate Granularity)

이 가이드를 따르면 확장 가능하고 유지보수하기 쉬운 문서 시스템을 구축할 수 있습니다.

---

**Last Updated**: 2025-10-12
**Version**: 1.0.0
**Status**: Active
