---
rdfId: dependency-linker/docs/nextFractal/core/tags/siblings.md
id: fractal-tag-siblings
type: specification
status: stable
version: 1.0.0
---

# Siblings 태그 그룹

같은 레벨(같은 Parent)에 있는 형제 문서 간의 관계를 정의하는 태그 그룹입니다.

# Parent #Parent

* [Tag System](./README.md) @type:specification - 태그 시스템

# Dependencies #Dependencies

* [FractalRelationshipConfig.ts](../../../../src/parsers/markdown/FractalRelationshipConfig.ts) @type:implementation !required - 설정 파일에 등록 필요

# Siblings.Related #Siblings.Related

* [Parent Tag](./parent.md) @type:specification #relation:complementary - 부모 태그 (계층 구조 정의)
* [Children Tag](./children.md) @type:specification #relation:complementary - 자식 태그 (계층 구조 정의)

---

## Overview #Overview

### 목적

같은 계층(동일한 Parent)에 있는 문서 간의 **순서 관계**와 **연관 관계**를 명시합니다.

### 3가지 Siblings 타입

1. **Siblings.Before**: 이전 단계 (순서 관계)
2. **Siblings.After**: 다음 단계 (순서 관계)
3. **Siblings.Related**: 관련 문서 (연관 관계)

---

## Specification #Specification

### 필드 정보

| 태그 | 필드명 | 카디널리티 | 목적 |
|------|--------|-----------|------|
| `Siblings.Before` | siblingsBefore | 0..N | 이전 단계 문서 |
| `Siblings.After` | siblingsAfter | 0..N | 다음 단계 문서 |
| `Siblings.Related` | siblingsRelated | 0..N | 관련 문서 |

**필수 여부**: 모두 선택적

### 관계 시각화

```
         Parent
            ↓
    ┌───────┼───────┐
    ↓       ↓       ↓
  Doc A   Doc B   Doc C   ← 같은 레벨 (Siblings)

순서 관계:
  Doc A → Doc B → Doc C
    ↑       ↑       ↑
  Before  Current After

연관 관계:
  Doc B ↔ Doc D (Related, 다른 브랜치)
```

---

## 💡 Siblings.Before (이전 단계)

### 목적

학습 경로나 순차적 프로세스에서 **현재 문서 이전에 읽어야 할 문서**를 명시합니다.

### 사용 예시

#### 1. 학습 경로

```markdown
# Siblings.Before #Siblings.Before

* [Installation Guide](./01-installation.md) @type:guide - 설치 가이드
  * 환경 설정
  * 의존성 설치
```

**시나리오**: 현재 문서가 "Basic Usage"이고, "Installation" 먼저 봐야 함

---

#### 2. 여러 선행 단계

```markdown
# Siblings.Before #Siblings.Before

* [Core Concepts](./01-concepts.md) @type:guide !required - 핵심 개념
  * 용어 정의
  * 기본 원리
* [Setup Guide](./02-setup.md) @type:guide !required - 설정 가이드
  * 프로젝트 초기화
```

**패턴**: 여러 선행 조건이 있는 경우

---

#### 3. 강도 표시

```markdown
# Siblings.Before #Siblings.Before

* [Prerequisites](./00-prerequisites.md) @type:guide !required - 필수 선행 지식
* [Background](./00-background.md) @type:guide !recommended - 배경 지식 (권장)
```

**강도**:
- `!required`: 반드시 먼저 읽어야 함
- `!recommended`: 읽으면 이해에 도움
- (생략): 선택적 참고

---

## 💡 Siblings.After (다음 단계)

### 목적

학습 경로나 순차적 프로세스에서 **현재 문서 다음에 읽을 문서**를 명시합니다.

### 사용 예시

#### 1. 학습 경로

```markdown
# Siblings.After #Siblings.After

* [Advanced Features](./03-advanced.md) @type:guide - 고급 기능
  * 고급 API
  * 최적화 기법
```

**시나리오**: 현재 문서가 "Basic Usage"이고, 다음은 "Advanced Features"

---

#### 2. 여러 다음 단계 (분기)

```markdown
# Siblings.After #Siblings.After

* [Web Development](./04-web.md) @type:guide #relation:alternative - 웹 개발 경로
  * React 통합
  * API 서버
* [CLI Development](./04-cli.md) @type:guide #relation:alternative - CLI 개발 경로
  * 명령어 도구
  * 스크립트 자동화
```

**패턴**: 학습 경로 분기 (사용자가 선택)

---

#### 3. 순차적 체인

```markdown
# Siblings.Before #Siblings.Before

* [Step 2: Configuration](./02-configuration.md) @type:guide !required

# Siblings.After #Siblings.After

* [Step 4: Deployment](./04-deployment.md) @type:guide !required
```

**패턴**: Before와 After로 명확한 순서 체인 형성

---

## 💡 Siblings.Related (관련 문서)

### 목적

같은 도메인이나 **순서 관계 없이 관련된 형제 문서**를 명시합니다.

### 사용 예시

#### 1. 보완 관계

```markdown
# Siblings.Related #Siblings.Related

* [Best Practices](./best-practices.md) @type:guide #relation:complementary - 모범 사례
  * 코드 스타일
  * 성능 팁
* [Common Pitfalls](./pitfalls.md) @type:guide #relation:complementary - 주의사항
  * 일반적 실수
  * 해결 방법
```

**관계**: `#relation:complementary` (보완 관계)

---

#### 2. 대안 관계

```markdown
# Siblings.Related #Siblings.Related

* [REST API Approach](./rest-api.md) @type:guide #relation:alternative - REST API 방식
  * 장점: 단순함
  * 단점: 유연성 제한
* [GraphQL Approach](./graphql.md) @type:guide #relation:alternative - GraphQL 방식
  * 장점: 유연한 쿼리
  * 단점: 복잡도 증가
```

**관계**: `#relation:alternative` (대안 관계)

---

#### 3. 비교 관계

```markdown
# Siblings.Related #Siblings.Related

* [Namespace System](./namespace-system.md) @type:specification #relation:comparison - 네임스페이스 시스템
  * 파일 그룹핑
  * 배치 분석
* [Scenario System](./scenario-system.md) @type:specification #relation:comparison - 시나리오 시스템
  * 분석 방법 조합
  * 수평 확장
```

**관계**: `#relation:comparison` (비교 관계)

---

## RelationshipMetadata #RelationshipMetadata

### #relation 값

| 값 | 의미 | 사용 시점 |
|---|------|----------|
| `complementary` | 보완 관계 | 함께 읽으면 완전한 이해 |
| `alternative` | 대안 관계 | 같은 목적, 다른 접근 |
| `comparison` | 비교 관계 | 비교/대조가 필요한 경우 |
| `prerequisite` | 선행 관계 | Before 대신 Related 사용 시 |
| `followup` | 후속 관계 | After 대신 Related 사용 시 |

---

## 🎯 사용 패턴

### 패턴 1: 선형 학습 경로

```markdown
# 01-installation.md
# Siblings.After #Siblings.After
* [Basic Usage](./02-basic-usage.md) @type:guide

# 02-basic-usage.md
# Siblings.Before #Siblings.Before
* [Installation](./01-installation.md) @type:guide !required

# Siblings.After #Siblings.After
* [Advanced Features](./03-advanced.md) @type:guide

# 03-advanced.md
# Siblings.Before #Siblings.Before
* [Basic Usage](./02-basic-usage.md) @type:guide !required
```

**결과**: Installation → Basic Usage → Advanced Features

---

### 패턴 2: 분기형 학습 경로

```markdown
# 02-basic-usage.md
# Siblings.After #Siblings.After
* [Web Development](./03-web.md) @type:guide #relation:alternative
* [CLI Development](./03-cli.md) @type:guide #relation:alternative
* [Library Development](./03-library.md) @type:guide #relation:alternative
```

**결과**: Basic Usage → (Web | CLI | Library) 선택

---

### 패턴 3: 관련 문서 그룹

```markdown
# type-system.md
# Siblings.Related #Siblings.Related
* [Query System](./query-system.md) @type:specification #relation:complementary
* [Parser System](./parser-system.md) @type:specification #relation:complementary
* [Validation System](./validation-system.md) @type:specification #relation:complementary
```

**결과**: 4개 시스템이 모두 관련됨 (순서 없음)

---

### 패턴 4: Before + After + Related 조합

```markdown
# Siblings.Before #Siblings.Before
* [Setup](./01-setup.md) @type:guide !required

# Siblings.After #Siblings.After
* [Deployment](./03-deployment.md) @type:guide

# Siblings.Related #Siblings.Related
* [Best Practices](./best-practices.md) @type:guide #relation:complementary
* [Troubleshooting](./troubleshooting.md) @type:guide #relation:complementary
```

**결과**: 순서(Before/After) + 보완(Related) 모두 명시

---

## ✅ 검증 규칙

### 1. 양방향 일관성 (권장)

**규칙**:
```typescript
{
  name: "siblings-bidirectional-consistency",
  check: async (relationships, metadata, context) => {
    // A의 After에 B가 있으면, B의 Before에 A가 있어야 함
    for (const after of relationships.siblingsAfter) {
      const afterDoc = await context.documentLoader(after.path);
      const hasBackReference = afterDoc?.relationships.siblingsBefore.some(
        b => b.path === context.currentFilePath
      );
      if (!hasBackReference) return false;
    }
    return true;
  },
  message: "Siblings.After should have corresponding Siblings.Before",
  level: "warning",
  enabled: false // 향후 구현
}
```

---

### 2. 순환 참조 방지

**규칙**:
```typescript
{
  name: "siblings-no-cycles",
  check: (relationships) => {
    // A → B → A 같은 순환 방지
    // DFS로 Before/After 체인 검증
    return true; // 향후 구현
  },
  message: "Circular siblings chain detected",
  level: "error",
  enabled: false
}
```

---

### 3. 같은 Parent 확인 (향후)

**규칙**:
```typescript
{
  name: "siblings-same-parent",
  check: async (relationships, metadata, context) => {
    const currentParent = relationships.parent[0]?.path;

    for (const sibling of [...relationships.siblingsBefore, ...relationships.siblingsAfter, ...relationships.siblingsRelated]) {
      const siblingDoc = await context.documentLoader(sibling.path);
      const siblingParent = siblingDoc?.relationships.parent[0]?.path;

      if (currentParent !== siblingParent) return false;
    }
    return true;
  },
  message: "Siblings should have the same parent",
  level: "warning",
  enabled: false
}
```

---

## CodeIntegration #CodeIntegration

### DocumentRelationships 인터페이스

```typescript
export interface DocumentRelationships {
  // ...기존 필드들
  siblingsBefore: RelationshipItem[];
  siblingsAfter: RelationshipItem[];
  siblingsRelated: RelationshipItem[];
}
```

---

### FractalRelationshipConfig 등록

```typescript
export const DEFAULT_RELATIONSHIP_TYPES: RelationshipTypeConfig[] = [
  // ...기존 타입들
  {
    field: "siblingsBefore",
    tag: "Siblings.Before",
    cardinality: "0..N",
    description: "이전 단계 문서 (학습 경로)",
    required: false,
  },
  {
    field: "siblingsAfter",
    tag: "Siblings.After",
    cardinality: "0..N",
    description: "다음 단계 문서 (학습 경로)",
    required: false,
  },
  {
    field: "siblingsRelated",
    tag: "Siblings.Related",
    cardinality: "0..N",
    description: "관련 문서 (같은 도메인)",
    required: false,
  },
];
```

---

### 분석 예시

```typescript
const analyzer = new FractalDocumentAnalyzer();
const result = await analyzer.analyze(markdown, filePath);

// 학습 경로 추출
console.log('Learning Path:');
result.relationships.siblingsBefore.forEach(before => {
  console.log(`  ← ${before.title}`);
});
console.log(`  [Current: ${result.id}]`);
result.relationships.siblingsAfter.forEach(after => {
  console.log(`  → ${after.title}`);
});

// 관련 문서 추출
console.log('\nRelated Documents:');
result.relationships.siblingsRelated.forEach(related => {
  const relation = related.metadata.relation || 'related';
  console.log(`  ↔ ${related.title} (${relation})`);
});
```

---

## LearningPathVisualization #LearningPathVisualization

### CLI 도구 (향후)

```bash
# 학습 경로 그래프 생성
npm run cli -- fractal --learning-path docs/guides/

# 출력:
01-installation.md
  ↓
02-basic-usage.md
  ↓ (branch)
  ├─ 03-web.md
  ├─ 03-cli.md
  └─ 03-library.md
```

---

### 프로그래밍 방식

```typescript
async function buildLearningPath(startFile: string): Promise<string[]> {
  const analyzer = new FractalDocumentAnalyzer();
  const path: string[] = [startFile];
  let current = startFile;

  while (true) {
    const markdown = fs.readFileSync(current, 'utf-8');
    const result = await analyzer.analyze(markdown, current);

    if (result.relationships.siblingsAfter.length === 0) break;

    // 첫 번째 After를 따라감 (단순 선형 경로)
    const next = result.relationships.siblingsAfter[0].path;
    path.push(next);
    current = next;
  }

  return path;
}

// 사용
const path = await buildLearningPath('docs/guides/01-installation.md');
console.log('Learning Path:', path.join(' → '));
```

---

## Troubleshooting #Troubleshooting

### 1. Before와 After가 서로 참조하지 않을 때

**증상**: A의 After에 B가 있지만, B의 Before에 A가 없음

**해결**:
```markdown
# A.md
# Siblings.After #Siblings.After
* [B](./B.md) @type:guide

# B.md
# Siblings.Before #Siblings.Before
* [A](./A.md) @type:guide  # 추가 필요
```

---

### 2. Siblings vs Dependencies 구분

**원칙**:
- **Siblings**: 같은 레벨, 같은 Parent (계층 구조)
- **Dependencies**: 다른 레벨 가능, 의존성 (기능 구조)

```markdown
# ✅ 올바른 사용
# Siblings.Related #Siblings.Related
* [Chapter 3](./chapter-3.md) @type:guide  # 같은 Parent

# Dependencies #Dependencies
* [Core Concepts](../concepts.md) @type:specification  # 다른 Parent
```

---

### 3. Before/After vs Related 선택

| 상황 | 사용할 태그 |
|------|-----------|
| 명확한 순서가 있음 | Before, After |
| 순서 없이 관련됨 | Related |
| 대안 관계 | Related + #relation:alternative |
| 보완 관계 | Related + #relation:complementary |

---

## FutureExpansion #FutureExpansion

### 계획 기능

1. **학습 경로 자동 생성**: Before/After 체인 자동 추출
2. **관계 시각화**: 형제 문서 그래프 다이어그램
3. **경로 추천**: 사용자 레벨에 맞는 학습 경로 제안

```bash
# 향후 구현 예정
npm run cli -- fractal --suggest-path docs/guides/ --level beginner
```

---

## 🎓 모범 사례

### 1. 명확한 순서가 있을 때는 Before/After

```markdown
# Siblings.Before #Siblings.Before
* [Step 1](./step-1.md) !required

# Siblings.After #Siblings.After
* [Step 3](./step-3.md)
```

---

### 2. 관련 주제는 Related + relation

```markdown
# Siblings.Related #Siblings.Related
* [Alternative Approach](./alt.md) #relation:alternative
* [Complementary Guide](./guide.md) #relation:complementary
```

---

### 3. 양방향 일관성 유지

```markdown
# A.md: After에 B
# Siblings.After #Siblings.After
* [B](./B.md)

# B.md: Before에 A
# Siblings.Before #Siblings.Before
* [A](./A.md)
```

---

## References #References

### 관련 태그
* [Parent Tag](./parent.md) @type:specification - 계층 구조 상위
* [Children Tag](./children.md) @type:specification - 계층 구조 하위
* [Dependencies Tag](./dependencies.md) @type:specification - 의존성 관계

### 메타데이터
* [Metadata Annotations](../08-metadata-annotations.md) @type:specification - #relation 어노테이션

---

*Last Updated: 2025-10-13*
