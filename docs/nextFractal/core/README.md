---
rdfId: dependency-linker/docs/nextFractal/core/README.md
id: fractal-core-system
type: architecture
status: stable
version: 1.0.0
root: true
---

# 프랙탈 Core 시스템

프랙탈 문서 시스템의 핵심 인프라: 태그 시스템, 파서, 검증 엔진

## Parent #Parent

* [Fractal Document Overview](../overview.md) @type:guide !required - 프랙탈 문서 시스템 개요

# Children #Children

* [Tag System](./tags/README.md) @type:specification !required - 6-layer 구조 태그 시스템 (15개 태그)
* [Symbol System](./symbol-system.md) @type:feature !required - 심볼 참조 시스템
* [Template](./template.md) @type:template !required - 문서 작성 템플릿
* [Core Principles](./core-principles.md) @type:guide !recommended - 6가지 설계 원칙
* [Workflow](./workflow.md) @type:guide !recommended - 5단계 작성 프로세스
* [Template Guide](./template-guide.md) @type:guide !recommended - 템플릿 사용법
* [Parser Implementation](./parser-implementation.md) @type:specification !optional - 파서 구현 명세
* [Metadata Annotations](./metadata-annotations.md) @type:specification !optional - 메타데이터 어노테이션 시스템
* [Hierarchy Management](./hierarchy-management.md) @type:feature !optional - 동적 계층 관리

# Dependencies #Dependencies

* [Tag System](./tags/README.md) @type:specification !required - 태그 시스템은 모든 관계의 기초

# Implements #Implements

* [Parser Implementation](../../src/parsers/markdown/) @type:implementation !required - 마크다운 파서 구현
* [Fractal Analyzers](../../src/parsers/markdown/FractalDocumentAnalyzer.ts) @type:implementation !required - 문서 분석기

# Tests #Tests

* [Parser Tests](../../tests/parsers/) @type:test !required - 파서 단위 테스트
* [Fractal Config Tests](../../tests/fractal-config-extensibility.test.ts) @type:test !recommended - 설정 확장성 테스트

# Siblings.Related #Siblings.Related

* [Conventions](../conventions/README.md) @type:convention #relation:complementary - 컨벤션 시스템
* [Example System](../example/README.md) @type:example #relation:complementary - 실제 적용 예시

# References #References

* [Markdown Specification](https://commonmark.org/) @external:specification - CommonMark 명세
* [YAML Specification](https://yaml.org/spec/) @external:specification - YAML 명세

---

## 🎯 개요

### Core 시스템이란?

프랙탈 문서 시스템을 구동하는 **핵심 인프라 계층**입니다.

**3대 핵심 기능**:
1. **관계 태그 시스템** (15개 태그) - 문서 간 연결 정의
2. **문서 분석 파서** - 마크다운 파싱 및 관계 추출
3. **검증 규칙 엔진** (10개 규칙) - 문서 품질 자동 검증

---

## 📚 구성 요소

### 1. 태그 시스템 (Tag System)

**문서**: [tags/README.md](./tags/README.md)

**목적**: 문서 간 관계를 명시적으로 표현

**15개 등록 태그**:

#### Core Tags (핵심 구조)
- `Parent` (1) - 상위 문서
- `Children` (0..N) - 하위 문서
- `Dependencies` (0..N) - 의존 관계

#### Extended Tags (확장 관계)
- `Tests` (0..N) - 테스트 코드
- `Examples` (0..N) - 사용 예시
- `Implements` (0..N) - 구현체
- `Origin` (0..N) - 출처
- `References` (0..N) - 참조 자료

#### Feature Specification Tags
- `Specifications` (0..N) - 상세 명세
- `UseCases` (0..N) - 사용 사례
- `Requirements` (0..N) - 요구사항
- `API` (0..N) - API 문서

#### Sibling Tags (형제 관계)
- `Siblings.Before` (0..N) - 이전 단계
- `Siblings.After` (0..N) - 다음 단계
- `Siblings.Related` (0..N) - 관련 문서

**사용 예시**:
```markdown
# Parent #Parent
* [Overview](../overview.md) @type:guide

# Children #Children
* [Symbol System](./symbol-system.md) @type:feature

# Dependencies #Dependencies
* [Parser System](./parser/document-analyzer.md) @type:specification !required
```

---

### 2. 파서 시스템 (Parser System)

**문서**: [parser/document-analyzer.md](./parser/document-analyzer.md)

**목적**: 프랙탈 문서 분석 및 관계 추출

**핵심 컴포넌트**:

#### FractalDocumentAnalyzer
- Frontmatter 파싱 (YAML)
- 관계 태그 추출
- 메타데이터 파싱
- 검증 규칙 실행
- 결과 시각화

#### FractalHeadingTagParser
- 헤딩 태그 인식: `# Title #TagName`
- 코드 펜스 내부 무시
- 섹션 추출 및 그룹화

#### FractalRelationshipConfig
- 관계 타입 설정
- 메타데이터 파서 등록
- 검증 규칙 관리

**API 예시**:
```typescript
const analyzer = new FractalDocumentAnalyzer();
const result = await analyzer.analyze(markdown, filePath);

// 결과: relationships, sections, warnings, errors
console.log(result.relationships.parent);
console.log(result.relationships.dependencies);
```

---

### 3. 검증 시스템 (Validation System)

**문서**: [tags/validation-rules.md](./tags/validation-rules.md)

**목적**: 문서 품질 자동 검증

**10개 검증 규칙** (100% 구현 완료):

| 규칙 | 레벨 | 설명 |
|------|------|------|
| parent-required | Warning | Root 제외 Parent 필수 |
| parent-single | Warning | Parent는 1개만 |
| children-parent-consistency | Warning | 양방향 일관성 검증 |
| no-circular-dependencies | Error | 순환 의존성 검출 |
| feature-needs-requirements | Warning | Feature는 Requirements 필요 |
| api-system-needs-docs | Error | API 시스템은 API 문서 필수 |
| specification-needs-tests | Warning | 명세는 Tests 권장 |
| implementation-needs-specification | Warning | 구현은 명세 필요 |
| usecase-needs-requirements | Warning | UseCase는 Requirements 필요 |
| no-empty-relationships | Warning | 관계 없는 문서 방지 |

**고급 검증**:
- **양방향 일관성**: Children ↔ Parent 관계 검증
- **순환 의존성 검출**: DFS 알고리즘 기반
- **DocumentGraph**: 전체 문서 그래프 분석

---

### 4. 메타데이터 시스템 (Metadata Annotations)

**문서**: [metadata-annotations.md](./metadata-annotations.md)

**목적**: 관계 항목에 추가 정보 표현

**5가지 어노테이션**:

| 어노테이션 | 형식 | 예시 | 의미 |
|-----------|------|------|------|
| @type | `@type:value` | `@type:specification` | 문서 타입 |
| #relation | `#relation:value` | `#relation:complementary` | 관계 특성 |
| !strength | `!required` | `!required` | 의존성 강도 |
| @external | `@external:domain` | `@external:library` | 외부 도메인 |
| description | `- text` | `- 파서 명세` | 텍스트 설명 |

**사용 예시**:
```markdown
* [Parser System](./parser/document-analyzer.md) @type:specification !required - 파서 명세
  * 문서 분석 파서 제공
  * 필수 의존성
```

---

### 5. 용어집 (Glossary)

**문서**: [glossary.md](./glossary.md)

**목적**: 50+ 핵심 용어 정의 및 참조

**카테고리**:
- 문서 구조 (Fractal Document, Frontmatter, Root Document)
- 관계 태그 (15개 태그 정의)
- 메타데이터 (@type, #relation, !strength)
- 검증 시스템 (Validation Rule, Circular Dependency)
- 파서 시스템 (FractalDocumentAnalyzer, FractalRelationshipConfig)
- 배치 분석 (DocumentGraph, DocumentLoader)
- 문서 타입 (specification, implementation, guide)

---

## 🔧 주요 기능

### 1. 관계 추출 (Relationship Extraction)

```typescript
const analyzer = new FractalDocumentAnalyzer();
const result = await analyzer.analyze(markdown, filePath);

// 추출된 관계
result.relationships.parent       // 상위 문서 (1개)
result.relationships.children     // 하위 문서 (0..N)
result.relationships.dependencies // 의존성 (0..N)
result.relationships.tests        // 테스트 (0..N)
// ... 15개 관계 타입 전부
```

---

### 2. 검증 실행 (Validation Execution)

```typescript
const analyzer = new FractalDocumentAnalyzer();
const result = await analyzer.analyze(markdown, filePath);

// 검증 결과
console.log('Warnings:', result.warnings);
console.log('Errors:', result.errors);

// 예시 출력:
// Warnings: ["Parent should be exactly 1 (or 0 for root documents)"]
// Errors: []
```

---

### 3. 양방향 일관성 검증 (Bidirectional Consistency)

```typescript
import { FractalDocumentAnalyzer } from './FractalDocumentAnalyzer';

const documentLoader = async (filePath: string) => {
  const markdown = fs.readFileSync(filePath, 'utf-8');
  const tempAnalyzer = new FractalDocumentAnalyzer();
  return await tempAnalyzer.analyze(markdown, filePath);
};

const analyzer = new FractalDocumentAnalyzer(globalFractalConfig, documentLoader);
const result = await analyzer.analyze(markdown, filePath);

// Children-Parent 일관성 자동 검증
// warnings에 불일치 포함됨
```

---

### 4. 순환 의존성 검출 (Circular Dependency Detection)

```typescript
import { DocumentGraphBuilder, detectCircularDependencies } from './FractalValidationContext';

// 1. 문서 그래프 구축
const builder = new DocumentGraphBuilder();
for (const file of files) {
  const result = await analyzer.analyze(markdown, file);
  builder.addDocument(file, result.relationships, result.metadata);
}

const graph = builder.getGraph();

// 2. 순환 의존성 검출
for (const [filePath, node] of graph.entries()) {
  const context = {
    currentFilePath: filePath,
    currentRelationships: node.relationships,
    documentGraph: graph,
  };

  const result = detectCircularDependencies(context);
  if (!result.valid) {
    console.error('Cycles found:', result.cycles);
  }
}
```

---

## GettingStarted #GettingStarted

### Step 1: 용어 이해하기

[Glossary](./glossary.md)에서 핵심 용어 학습:
- Fractal Document
- Relationship Tag
- DocumentRelationships
- Validation Rule

---

### Step 2: 태그 시스템 파악하기

[Tag System](./tags/README.md)에서 15개 태그 학습:
- 어떤 태그가 있는지
- 각 태그의 목적과 카디널리티
- 사용 예시

---

### Step 3: 문서 작성해보기

[Template](./template.md)을 복사하여 첫 문서 작성:
```bash
cp docs/nextFractal/core/template.md docs/my-document.md
```

[Template Guide](./template-guide.md)로 템플릿 기능 학습

---

### Step 4: 검증 실행하기

```bash
npm run build
node dist/cli/fractal-analyzer.js --validate docs/my-document.md
```

---

### Step 5: 워크플로우 적용하기

[Workflow](./workflow.md)로 5단계 작성 프로세스 학습

---

## 📊 시스템 통계

### 구현 완성도

| 구성 요소 | 완성도 | 상태 |
|----------|--------|------|
| 태그 시스템 | 15/15 태그 | ✅ 100% |
| 파서 시스템 | 3/3 컴포넌트 | ✅ 100% |
| 검증 규칙 | 10/10 규칙 | ✅ 100% |
| 메타데이터 | 5/5 어노테이션 | ✅ 100% |
| 용어집 | 50+ 용어 | ✅ 100% |

---

### 문서화 완성도

| 문서 타입 | 개수 | 상태 |
|----------|------|------|
| Tag 명세 | 15 | ✅ 완료 |
| Parser 명세 | 3 | ✅ 완료 |
| Validation 명세 | 1 | ✅ 완료 |
| 가이드 | 4 | ✅ 완료 |
| 참조 문서 | 1 | ✅ 완료 |

---

## 🔍 핵심 인사이트

### 1. 명시적 관계 표현

```markdown
# ❌ 암묵적 (나쁜 예)
"이 문서는 Parser 시스템에 의존합니다."

# ✅ 명시적 (좋은 예)
# Dependencies #Dependencies
* [Parser System](./parser/document-analyzer.md) @type:specification !required
```

---

### 2. 검증 가능한 구조

```typescript
// 자동 검증 가능
const hasParent = result.relationships.parent.length === 1;
const hasCircularDeps = detectCircularDependencies(context);
```

---

### 3. 플러그인 기반 확장

```typescript
// 새 태그 추가 (코드 변경 최소화)
config.addRelationshipType({
  field: 'newTag',
  tag: 'NewTag',
  cardinality: '0..N',
  description: '새로운 관계 타입',
});
```

---

## 🎓 학습 경로

### 초보자 (Beginner)

1. [Overview](../overview.md) - 프랙탈 문서란?
2. [Glossary](./glossary.md) - 핵심 용어 10개
3. [Template Guide](./template-guide.md) - 템플릿 사용법
4. [Workflow](./workflow.md) - 5단계 프로세스

---

### 중급자 (Intermediate)

1. [Tag System](./tags/README.md) - 15개 태그 마스터
2. [Validation Rules](./tags/validation-rules.md) - 10개 규칙 이해
3. [Metadata Annotations](./metadata-annotations.md) - 메타데이터 활용
4. [Example System](../example/README.md) - 실전 적용

---

### 고급자 (Advanced)

1. [Parser Implementation](./parser-implementation.md) - 파서 구현 명세
2. [Document Analyzer](./parser/document-analyzer.md) - 분석기 API
3. [Validation Context](./tags/validation-rules.md#advanced) - 고급 검증
4. [Symbol System](./symbol-system.md) - 심볼 참조 시스템

---

## Troubleshooting #Troubleshooting

### Q1: 태그가 인식되지 않아요

**A**: [Tag System README](./tags/README.md)에서 등록된 태그인지 확인
- 15개 등록 태그 목록 확인
- `FractalRelationshipConfig.ts`에 등록 여부 확인

---

### Q2: 검증 경고가 나와요

**A**: [Validation Rules](./tags/validation-rules.md)에서 규칙 확인
- 어떤 규칙이 위반되었는지
- 해결 방법 섹션 참고

---

### Q3: 상대 경로가 틀려요

**A**: 문서 위치 기준으로 상대 경로 계산
```markdown
# ❌ 잘못된 경로
* [Parent](../README.md)  # 존재하지 않음

# ✅ 올바른 경로
* [Parent](../overview.md)  # 실제 존재하는 파일
```

---

### Q4: Frontmatter 파싱이 안 돼요

**A**: YAML 문법 확인
```yaml
✅ 올바른:
---
id: my-doc
type: specification
status: stable
---

❌ 잘못된:
---
id my-doc        # 콜론 누락
type:specification # 공백 누락
```

---

## FuturePlans #FuturePlans

### Phase 1: 완성도 100% 달성 ✅

- ✅ 15개 태그 명세 작성
- ✅ 10개 검증 규칙 구현
- ✅ 고급 검증 인프라 (양방향 일관성, 순환 의존성)
- ✅ 용어집 작성 (50+ 용어)

---

### Phase 2: 도구 확장 (진행 중)

- 🚧 CLI 도구 개선
- 🚧 배치 분석 최적화
- 🚧 VS Code 확장 (문법 하이라이팅)

---

### Phase 3: 고급 기능 (계획)

- 📋 시각화 도구 (관계 그래프)
- 📋 자동 링크 수정
- 📋 학습 경로 자동 생성

---

## RelatedDocuments #RelatedDocuments

### Core 시스템 상세
* [Glossary](./glossary.md) @type:reference - 50+ 핵심 용어
* [Tag System](./tags/README.md) @type:specification - 15개 관계 태그
* [Parser System](./parser/document-analyzer.md) @type:specification - 문서 분석 파서
* [Validation Rules](./tags/validation-rules.md) @type:specification - 10개 검증 규칙

### 사용 가이드
* [Workflow](./workflow.md) @type:guide - 5단계 작성 프로세스
* [Template Guide](./template-guide.md) @type:guide - 템플릿 사용법
* [Core Principles](./core-principles.md) @type:guide - 6가지 설계 원칙

### 전체 시스템
* [Overview](../overview.md) @type:guide - 프랙탈 문서 시스템 개요
* [Examples](../example/README.md) @type:example - 실제 적용 예시
* [Conventions](../conventions/README.md) @type:architecture - 컨벤션 시스템

---

*Last Updated: 2025-10-13*
*Version: 1.0.0*
