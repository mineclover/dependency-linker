---
rdfId: dependency-linker/docs/nextFractal/core/tags/parent.md
id: fractal-tag-parent
type: specification
status: stable
version: 1.0.0
---

# Parent 태그

상위 문서와의 계층 관계를 정의하는 핵심 태그입니다.

# Parent #Parent

* [Tag System](./README.md) @type:specification - 태그 시스템

# Dependencies #Dependencies

* [FractalRelationshipConfig.ts](../../../../src/parsers/markdown/FractalRelationshipConfig.ts) @type:implementation !required - 설정 파일에 등록됨

# Siblings.Related #Siblings.Related

* [Children Tag](./children.md) @type:specification #relation:inverse - 역관계 태그

---

## Overview #Overview

### 목적

프랙탈 문서 시스템의 **계층 구조를 정의**하는 가장 중요한 태그입니다.

### 핵심 원칙

1. **단일 부모 원칙**: 모든 문서는 정확히 1개의 Parent를 가짐 (Root 제외)
2. **계층 추적**: 문서 간 상하 관계를 명확히 정의
3. **순환 금지**: Parent-Children 순환 참조 불가
4. **필수 태그**: Root 문서를 제외한 모든 문서에 필수

---

## Specification #Specification

### 필드 정보

**필드명**: `parent`
**태그**: `Parent`
**카디널리티**: `1` (정확히 1개, Root는 0개)
**필수 여부**: 필수 (Root 제외)

### 관계 방향

```
Parent Document (상위)
       ↓
Current Document (현재)
       ↓
Children Documents (하위)
```

---

## Examples #Examples

### 1. 기본 사용 (단일 Parent)

```markdown
# Parent #Parent

* [Core Systems](../README.md) @type:architecture - 핵심 시스템 개요
```

**설명**: 현재 문서의 상위 문서는 `Core Systems`

---

### 2. 깊은 계층 구조

```markdown
# Level 1: Root
docs/README.md (Parent 없음)

# Level 2: Main Categories
docs/core/README.md
  # Parent #Parent
  * [Documentation Root](../README.md)

# Level 3: Subcategories
docs/core/parser/README.md
  # Parent #Parent
  * [Core Systems](../README.md)

# Level 4: Detailed Specs
docs/core/parser/algorithm.md
  # Parent #Parent
  * [Parser System](./README.md)
```

**특징**: 제한 없는 깊이 지원

---

### 3. Parent + Children 양방향 관계

**Parent 문서** (`docs/core/README.md`):
```markdown
# Children #Children

* [Parser System](./parser/README.md) @type:specification
* [Analyzer System](./analyzer/README.md) @type:specification
* [Storage System](./storage/README.md) @type:specification
```

**Child 문서** (`docs/core/parser/README.md`):
```markdown
# Parent #Parent

* [Core Systems](../README.md) @type:architecture
```

**목적**: 양방향 추적 가능

---

### 4. 문서 타입별 Parent

**Architecture → Specification**:
```markdown
# Parent #Parent

* [System Architecture](../architecture.md) @type:architecture
```

**Specification → Implementation**:
```markdown
# Parent #Parent

* [Parser Specification](../specs/parser-spec.md) @type:specification
```

**Implementation → Test**:
```markdown
# Parent #Parent

* [Parser Implementation](../src/parser.ts) @type:implementation
```

---

### 5. Root 문서 (Parent 없음)

```markdown
---
id: documentation-root
type: architecture
status: stable
---

# Documentation System

This is the root document of the fractal documentation system.

**Note**: Root documents do not have a Parent tag.

# Children #Children

* [Core Systems](./core/README.md) @type:architecture
* [User Guides](./guides/README.md) @type:guide
* [API Reference](./api/README.md) @type:specification
```

---

## ValidationRules #ValidationRules

### 1. Parent 필수 (Root 제외)

```typescript
{
  name: "parent-required",
  check: (relationships) => {
    return relationships.parent.length > 0;
  },
  message: "Missing parent document (required for non-root documents)",
  level: "warning",
  enabled: true
}
```

**예외**: 문서 메타데이터에 `root: true` 표시된 경우

---

### 2. 단일 Parent 원칙

```typescript
{
  name: "parent-single",
  check: (relationships) => {
    return relationships.parent.length <= 1;
  },
  message: "Multiple parent documents found (should have only one)",
  level: "warning",
  enabled: true
}
```

**위반 예시**:
```markdown
# ❌ 잘못된 사용
# Parent #Parent

* [System A](./system-a.md)
* [System B](./system-b.md)  # 2개의 Parent!
```

---

### 3. 순환 참조 방지 (향후)

```typescript
{
  name: "parent-no-circular",
  check: (relationships, allDocuments) => {
    // A → B → C → A 같은 순환 검사
    return !hasCircularReference(relationships, allDocuments);
  },
  message: "Circular reference detected in Parent-Children chain",
  level: "error",
  enabled: false  // 향후 구현
}
```

**순환 참조 예시**:
```
A.md (Parent: C.md)
  ↓
B.md (Parent: A.md)
  ↓
C.md (Parent: B.md)
  ↓
A.md (순환!)
```

---

### 4. Parent 파일 존재 확인 (향후)

```typescript
{
  name: "parent-file-exists",
  check: (relationships) => {
    const parent = relationships.parent[0];
    if (parent && !parent.metadata.external) {
      return fs.existsSync(parent.path);
    }
    return true;
  },
  message: "Parent document file not found",
  level: "error",
  enabled: false
}
```

---

## GuideByDocType #GuideByDocType

### Root Document (루트 문서)

```markdown
---
id: root
type: architecture
status: stable
root: true  # Root 표시
---

# Documentation Root

**Note**: This is a root document (no Parent).

# Children #Children

* [Main Category 1](./cat1/README.md)
* [Main Category 2](./cat2/README.md)
```

---

### Category Document (카테고리 문서)

```markdown
# Parent #Parent

* [Documentation Root](../README.md) @type:architecture

# Children #Children

* [Subcategory 1](./sub1/README.md)
* [Subcategory 2](./sub2/README.md)
```

---

### Leaf Document (말단 문서)

```markdown
# Parent #Parent

* [Category](../README.md) @type:specification

**Note**: This document has no Children (leaf node).
```

---

## RelatedTagCombinations #RelatedTagCombinations

### Parent + Children (양방향)

**Parent 문서**:
```markdown
# Children #Children

* [Child 1](./child1.md)
* [Child 2](./child2.md)
```

**Child 문서**:
```markdown
# Parent #Parent

* [Parent Doc](../parent.md)
```

**목적**: 계층 구조 양방향 탐색

---

### Parent + Dependencies

```markdown
# Parent #Parent

* [System Overview](../README.md) @type:architecture

# Dependencies #Dependencies

* [Core Concepts](../../concepts.md) @type:specification !required
  * Parent와 다른 의존성
```

**차이점**:
- Parent: 계층 구조 (상하 관계)
- Dependencies: 지식 의존성 (이해 선행 조건)

---

### Parent + Siblings

```markdown
# Parent #Parent

* [Category](../README.md)

# Siblings.Before #Siblings.Before

* [Previous Topic](./previous.md)

# Siblings.After #Siblings.After

* [Next Topic](./next.md)
```

**목적**: 같은 Parent 하에서 순서 관계 정의

---

## CodeIntegration #CodeIntegration

### DocumentRelationships 인터페이스

```typescript
export interface DocumentRelationships {
  /** 상위 문서 (1개) */
  parent: RelationshipItem[];
  // ...기타 필드들
}
```

---

### FractalRelationshipConfig 등록

```typescript
export const DEFAULT_RELATIONSHIP_TYPES: RelationshipTypeConfig[] = [
  {
    field: "parent",
    tag: "Parent",
    cardinality: "1",
    description: "상위 문서 (1개 필수)",
    required: true,  // 필수 태그
  },
  // ...기타 타입들
];
```

---

### 분석 예시

```typescript
const analyzer = new FractalDocumentAnalyzer();
const result = await analyzer.analyze(markdown, filePath);

// Parent 확인
if (result.relationships.parent.length === 0) {
  console.log('⚠️ Root document or missing parent');
} else if (result.relationships.parent.length === 1) {
  const parent = result.relationships.parent[0];
  console.log(`✅ Parent: ${parent.title} (${parent.path})`);
} else {
  console.log(`❌ Multiple parents: ${result.relationships.parent.length}`);
}

// 계층 레벨 계산
const level = calculateHierarchyLevel(result);
console.log(`Document hierarchy level: ${level}`);
```

---

## 📝 Parent 태그 작성 가이드

### 패턴

```markdown
# Parent #Parent

* [Title](relative-path) @type:document-type - Description
```

### 요소

| 요소 | 필수 | 설명 | 예시 |
|------|------|------|------|
| Title | Y | Parent 문서 제목 | Core Systems |
| relative-path | Y | 상대 경로 | ../README.md |
| @type | N | 문서 타입 | @type:architecture |
| Description | N | 설명 | 핵심 시스템 개요 |

---

### 상대 경로 계산

```
현재 문서: docs/core/parser/algorithm.md
Parent: docs/core/parser/README.md
상대 경로: ./README.md

현재 문서: docs/core/parser/algorithm.md
Parent: docs/core/README.md
상대 경로: ../README.md

현재 문서: docs/core/parser/algorithm.md
Parent: docs/README.md
상대 경로: ../../README.md
```

---

## 📊 Parent 추적

### 계층 구조 시각화

```typescript
async function visualizeHierarchy(filePath: string): Promise<void> {
  const analyzer = new FractalDocumentAnalyzer();
  const result = await analyzer.analyze(
    readFileSync(filePath, 'utf-8'),
    filePath
  );

  // Parent 체인 추적
  let current = result;
  const chain: string[] = [current.id];

  while (current.relationships.parent.length > 0) {
    const parentPath = current.relationships.parent[0].path;
    const parentDoc = await analyzer.analyze(
      readFileSync(parentPath, 'utf-8'),
      parentPath
    );
    chain.unshift(parentDoc.id);
    current = parentDoc;
  }

  // 출력
  console.log('Hierarchy:');
  chain.forEach((id, level) => {
    console.log('  '.repeat(level) + '└─ ' + id);
  });
}
```

**출력 예시**:
```
Hierarchy:
└─ documentation-root
  └─ core-systems
    └─ parser-system
      └─ parser-algorithm
```

---

### 스크립트

```bash
#!/bin/bash
# check-parent-coverage.sh

echo "=== Parent Tag Coverage ==="

# 전체 문서 수
total=$(find docs -name "*.md" | wc -l)

# Parent 태그 있는 문서 수
with_parent=$(grep -r "# Parent #Parent" docs | wc -l)

# Root 문서 수 (Parent 없어야 함)
roots=$(grep -r "root: true" docs | wc -l)

# 예상 커버리지
expected=$((total - roots))
coverage=$(echo "scale=1; $with_parent * 100 / $expected" | bc)

echo "Total Documents: $total"
echo "Root Documents: $roots"
echo "Expected with Parent: $expected"
echo "Actual with Parent: $with_parent"
echo "Coverage: ${coverage}%"
```

---

## Troubleshooting #Troubleshooting

### 1. Parent vs Dependencies 혼동

**질문**: "이것은 Parent인가 Dependency인가?"

**답변**:
- **계층 구조 (상하 관계)** → Parent
- **지식 의존성 (선행 조건)** → Dependencies

```markdown
# ✅ 올바른 사용
# Parent #Parent
* [System Overview](../README.md)  # 계층 상위

# Dependencies #Dependencies
* [Core Concepts](../../concepts.md)  # 이해 필요한 지식
```

---

### 2. 여러 Parent 후보

**문제**: 문서가 여러 카테고리에 속하는 것처럼 보임

**해결**: 가장 직접적인 상위 문서 1개만 선택
```markdown
# ❌ 잘못된 접근
# Parent #Parent
* [Category A](./cat-a.md)
* [Category B](./cat-b.md)

# ✅ 올바른 접근
# Parent #Parent
* [Main Category](../README.md)  # 가장 직접적인 Parent

# Siblings.Related #Siblings.Related
* [Related in Cat-A](./cat-a/related.md)
* [Related in Cat-B](./cat-b/related.md)
```

---

### 3. Root 문서 식별

**방법 1**: Frontmatter에 명시
```yaml
---
root: true
---
```

**방법 2**: Parent 태그 없음 + 최상위 경로
```markdown
# 파일: docs/README.md
# (Parent 태그 없음)

# Children #Children
* [Category 1](./cat1/README.md)
```

---

## Automation #Automation

### Parent 유효성 검증

```typescript
// tests/validate-parent.test.ts
import { validateParentStructure } from './helpers';

describe('Parent Structure Validation', () => {
  it('should have exactly one parent (except roots)', async () => {
    const allDocs = findAllMarkdownFiles('docs');

    for (const doc of allDocs) {
      const result = await analyzer.analyze(
        readFileSync(doc, 'utf-8'),
        doc
      );

      const isRoot = result.metadata?.root === true;
      const parentCount = result.relationships.parent.length;

      if (isRoot) {
        expect(parentCount).toBe(0);
      } else {
        expect(parentCount).toBe(1);
      }
    }
  });

  it('should have valid parent paths', async () => {
    const allDocs = findAllMarkdownFiles('docs');

    for (const doc of allDocs) {
      const result = await analyzer.analyze(
        readFileSync(doc, 'utf-8'),
        doc
      );

      for (const parent of result.relationships.parent) {
        expect(fs.existsSync(parent.path)).toBe(true);
      }
    }
  });
});
```

---

## FutureExpansion #FutureExpansion

### 계획 기능

1. **Breadcrumb Generation**: Parent 체인 자동 생성
2. **Hierarchy Visualization**: 계층 구조 다이어그램
3. **Circular Detection**: 순환 참조 자동 감지

```bash
# 향후 구현 예정
npm run cli -- fractal --breadcrumb docs/core/parser/algorithm.md
npm run cli -- fractal --tree docs/README.md
npm run cli -- fractal --check-circular docs/
```

---

*Last Updated: 2025-10-13*
