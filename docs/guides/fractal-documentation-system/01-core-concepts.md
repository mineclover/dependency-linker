---
id: "docs/guides/fractal-system/core-concepts"
type: "guide"
status: "active"
---

# Core Concepts - 프랙탈 문서의 핵심 개념

프랙탈 문서 시스템의 이론적 기반과 핵심 개념입니다.

# Parent

[Fractal Documentation System](./README.md) - Fractal documentation system overview

## 1. 자기 유사성 (Self-Similarity)

### 정의
모든 레벨에서 동일한 메타구조가 반복됩니다.

### 문서 레벨에서의 자기 유사성

```yaml
# Level 0 (Root)
---
id: "docs/system"
type: "guide"
---
# System
# Parent: [Hub]
# Children: [A, B, C]

# Level 1 (Category)
---
id: "docs/system/category-a"
type: "guide"
---
# Category A
# Parent: [System]
# Children: [A1, A2, A3]

# Level 2 (Topic)
---
id: "docs/system/category-a/topic-a1"
type: "guide"
---
# Topic A1
# Parent: [Category A]
# Children: [A1.1, A1.2]
```

**동일한 패턴**: YAML 프론트매터 + Parent + Children + 내용

### 시각적 표현

```
📄 (id, type, status) + Parent + Children + Content
├── 📄 (id, type, status) + Parent + Children + Content
│   ├── 📄 (id, type, status) + Parent + Children + Content
│   └── 📄 (id, type, status) + Parent + Children + Content
└── 📄 (id, type, status) + Parent + Children + Content
    └── 📄 (id, type, status) + Parent + Children + Content
```

---

## 2. 계층적 반복 (Hierarchical Recursion)

### 재귀적 구조

프랙탈 문서는 재귀적으로 정의됩니다:

```typescript
interface FractalDocument {
  metadata: {
    id: string;
    type: DocumentType;
    status: DocumentStatus;
  };

  parent?: FractalDocument;      // 재귀: 부모도 FractalDocument
  children: FractalDocument[];   // 재귀: 자식들도 FractalDocument
  dependencies: FractalDocument[]; // 재귀: 의존 문서도 FractalDocument

  content: string;
}
```

### 재귀 종료 조건

1. **Leaf Node**: 자식이 없는 문서 (최하위 레벨)
2. **Max Depth**: 최대 깊이 도달 (5-6 레벨)
3. **Circular Reference**: 순환 참조 방지

### 재귀 패턴 예제

```
function traverseFractal(doc: FractalDocument, depth: number = 0) {
  // 종료 조건
  if (depth > MAX_DEPTH || !doc.children.length) {
    return;
  }

  // 현재 문서 처리
  processDocument(doc);

  // 재귀: 자식 문서들 순회
  for (const child of doc.children) {
    traverseFractal(child, depth + 1);  // 재귀 호출
  }
}
```

---

## 3. 명시적 관계 (Explicit Relations)

### 관계 타입

| 관계 | 방향 | 다중성 | 의미 |
|------|------|--------|------|
| **Parent** | ↑ 상향 | 1:1 | 상위 문서 (필수) |
| **Children** | ↓ 하향 | 1:N | 하위 문서들 (선택) |
| **Dependencies** | → 수평 | N:N | 필수 의존 문서 (선택) |
| **Siblings.Before** | ← 순서 | N:1 | 이전 단계 형제 (선택) |
| **Siblings.After** | → 순서 | N:1 | 다음 단계 형제 (선택) |
| **Siblings.Related** | ↔ 양방향 | N:N | 관련 형제 문서 (선택) |

### 관계 그래프

```
        [Parent]
           ↓
    ┌──────┼──────┐
    ↓      ↓      ↓
[Child1][Child2][Child3]
    ↓      ↓      ↓
[Depend] [Depend] [Depend]

Sibling Relations:
[Child1] ←→ [Child2] ←→ [Child3]
```

### 양방향 연결

```markdown
# Document A (Parent)
## #Children
* [Document B](./b.md)

# Document B (Child)
# Parent
[Document A](../a.md)
```

**일관성 규칙**: A의 Children에 B가 있으면, B의 Parent는 A여야 함

---

## 4. 프랙탈 차원 (Fractal Dimension)

### 수학적 정의

```
Hausdorff Dimension:
D = lim(ε→0) [log N(ε) / log(1/ε)]

where:
  N(ε) = ε 크기로 커버하는데 필요한 조각 수
  ε = 측정 스케일
```

### 문서 시스템에 적용

```
D = log(N) / log(S)

where:
  N = 평균 자식 문서 수
  S = 스케일 비율 (보통 2)

Example:
  평균 4개 자식 → D = log(4)/log(2) = 2.0
  평균 3개 자식 → D = log(3)/log(2) ≈ 1.585
  평균 2개 자식 → D = log(2)/log(2) = 1.0
```

### 차원과 복잡도

| 차원 범위 | 상태 | 특징 |
|-----------|------|------|
| **D < 1.2** | 너무 선형적 | 구조화 부족, 단순 나열 |
| **1.2 ≤ D < 1.5** | 적절한 선형 | 기본적인 계층 구조 |
| **1.5 ≤ D ≤ 2.0** | ✅ 이상적 | 균형 잡힌 프랙탈 구조 |
| **2.0 < D ≤ 2.5** | 복잡함 | 많은 분기, 관리 가능 |
| **D > 2.5** | ⚠️ 과도한 복잡도 | 인지 과부하, 재구조화 필요 |

---

## 5. 프랙탈 탐색 (Fractal Navigation)

### 탐색 패턴

#### 깊이 우선 (Depth-First)
```
System
├── Category A
│   ├── Topic A1
│   │   └── Detail A1.1  ← 깊이 우선: 계속 깊이 들어감
│   └── Topic A2
└── Category B
```

#### 너비 우선 (Breadth-First)
```
System
├── Category A  ← 먼저 모든 카테고리 확인
├── Category B
└── Category C
    ├── Topic C1  ← 그 다음 각 카테고리의 주제들
    └── Topic C2
```

#### 맥락적 탐색 (Contextual)
```
현재 위치: Topic A1

상향 맥락:
  Topic A1 ← Category A ← System

하향 맥락:
  Topic A1 → Detail A1.1 → Implementation

수평 맥락 (Siblings):
  Topic A0 ← Topic A1 → Topic A2
```

---

## 6. 프랙탈 불변량 (Fractal Invariants)

### 구조 불변량

모든 레벨에서 유지되어야 하는 속성들:

```yaml
✅ Structural Invariants:
  - 모든 문서는 YAML 프론트매터를 가짐
  - 모든 문서는 Parent 섹션을 가짐 (루트 제외)
  - Parent-Children 관계는 양방향
  - 순환 참조 없음
  - id는 경로 구조를 반영

✅ Content Invariants:
  - 제목은 id의 마지막 세그먼트와 일치
  - 섹션 구조는 일관적
  - 링크는 상대 경로 또는 절대 경로

✅ Semantic Invariants:
  - 자식은 부모의 주제를 세분화
  - Dependencies는 이해를 위한 필수 문서
  - Siblings는 동일 레벨의 관련 문서
```

---

## 7. 프랙탈 변환 (Fractal Transformations)

### 확장 변환 (Expansion)

```
Before:
📄 Big Document (1000 lines)

After:
📄 Overview (200 lines)
├── 📄 Part 1 (300 lines)
├── 📄 Part 2 (300 lines)
└── 📄 Part 3 (200 lines)
```

### 축소 변환 (Contraction)

```
Before:
📄 Parent
├── 📄 Child 1 (50 lines)
├── 📄 Child 2 (50 lines)
└── 📄 Child 3 (50 lines)

After:
📄 Merged Document (150 lines + integration)
```

### 재구조화 변환 (Restructuring)

```
Before (Topic-Based):
📄 Query System
├── 📄 TypeScript Queries
├── 📄 Java Queries
└── 📄 Python Queries

After (Layer-Based):
📄 Query System
├── 📄 Query Definition
│   ├── 📄 TypeScript
│   ├── 📄 Java
│   └── 📄 Python
└── 📄 Query Execution
    ├── 📄 TypeScript
    ├── 📄 Java
    └── 📄 Python
```

---

## 8. 프랙탈 메타데이터

### 프랙탈 속성

```yaml
---
id: "docs/guides/fractal-system/core-concepts"
type: "guide"
status: "active"

# Fractal Metadata
fractal_level: 1              # 프랙탈 깊이
fractal_parent_id: "docs/guides/fractal-system"
fractal_children_count: 0
fractal_dimension: 1.585
fractal_path: "system > guides > fractal > concepts"

# Quality Metrics
completeness: 0.95            # 완성도 (0-1)
consistency: 0.98             # 일관성 (0-1)
connectivity: 0.87            # 연결성 (0-1)
---
```

# Children

This document has no children (leaf node at fractal level 1).

# Dependencies

* [README.md](./README.md) - Overview of fractal documentation system
* [Document Expansion Guide](../document-expansion-guide.md) - Practical expansion patterns

# Siblings.Related

* [Structural Elements](./02-structural-elements.md) - Document structure details
* [Implementation Details](./03-implementation-details.md) - Implementation specifics

---

**Last Updated**: 2025-10-12
**Fractal Level**: 1
**Fractal Dimension**: ~1.585 (system-wide)
**Parent Dimension**: ~1.585 (inherited)
