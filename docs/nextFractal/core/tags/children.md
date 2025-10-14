---
rdfId: dependency-linker/docs/nextFractal/core/tags/children.md
id: fractal-tag-children
type: specification
status: stable
version: 1.0.0
---

# Children 태그

하위 문서와의 계층 관계를 정의하는 핵심 태그입니다.

# Parent #Parent

* [Tag System](./README.md) @type:specification - 태그 시스템

# Dependencies #Dependencies

* [FractalRelationshipConfig.ts](../../../../src/parsers/markdown/FractalRelationshipConfig.ts) @type:implementation !required - 설정 파일에 등록됨

# Siblings.Related #Siblings.Related

* [Parent Tag](./parent.md) @type:specification #relation:inverse - 역관계 태그

---

## Overview #Overview

### 목적

프랙탈 문서 시스템의 **하위 구조를 정의**하여 문서 분해 및 상세화를 표현합니다.

### 핵심 원칙

1. **복수 자식 허용**: 0개 이상의 Children 가능
2. **분해 표현**: 상위 개념을 하위 개념으로 분해
3. **무제한 깊이**: 계층 깊이 제한 없음
4. **양방향 일관성**: Child의 Parent는 현재 문서여야 함

---

## Specification #Specification

### 필드 정보

**필드명**: `children`
**태그**: `Children`
**카디널리티**: `0..N` (선택적, 복수)
**필수 여부**: 선택 (Leaf 문서는 없음)

### 관계 방향

```
Current Document (상위)
       ↓
Children Documents (하위)
       ↓
Grandchildren Documents (손자)
```

---

## Examples #Examples

### 1. 기본 사용 (복수 Children)

```markdown
# Children #Children

* [Parser System](./parser/README.md) @type:specification - 파싱 시스템
* [Analyzer System](./analyzer/README.md) @type:specification - 분석 시스템
* [Storage System](./storage/README.md) @type:specification - 저장 시스템
```

**설명**: 현재 문서는 3개의 하위 시스템으로 분해됨

---

### 2. 계층적 분해

```markdown
# Level 1: System Overview
docs/core/README.md
  # Children #Children
  * [Parser](./parser/README.md)
  * [Analyzer](./analyzer/README.md)

# Level 2: Parser System
docs/core/parser/README.md
  # Children #Children
  * [Lexer](./lexer.md)
  * [Syntax Analyzer](./syntax.md)
  * [Semantic Analyzer](./semantic.md)

# Level 3: Lexer
docs/core/parser/lexer.md
  # Children #Children
  * [Token Types](./tokens.md)
  * [Tokenization Algorithm](./algorithm.md)
```

**특징**: 개념의 단계적 분해

---

### 3. Children 타입별 분류

```markdown
# Children #Children

* [Architecture Overview](./architecture.md) @type:architecture - 아키텍처 개요
* [Component Specification](./component-spec.md) @type:specification - 컴포넌트 명세
* [Implementation Guide](./implementation.md) @type:guide - 구현 가이드
* [API Reference](./api.md) @type:api - API 참조
```

**패턴**: 문서 타입으로 구분

---

### 4. Children with 메타데이터

```markdown
# Children #Children

* [Quick Start](./quickstart.md) @type:guide !recommended - 빠른 시작
  * 5분 안에 시작하기
  * 필수 개념만 포함
* [Complete Guide](./complete.md) @type:guide !required - 완전한 가이드
  * 전체 기능 설명
  * 모든 옵션 포함
* [Advanced Topics](./advanced.md) @type:guide - 고급 주제
  * 최적화 기법
  * 고급 패턴
```

**특징**: 중요도 및 상세 설명 포함

---

### 5. Leaf Document (Children 없음)

```markdown
# Parent #Parent

* [Parser System](../README.md) @type:specification

## 이 문서는 말단 문서

더 이상 분해되지 않는 구체적인 주제를 다룹니다.
```

---

## ValidationRules #ValidationRules

### 1. Children 파일 존재 확인 (향후)

```typescript
{
  name: "children-files-exist",
  check: (relationships) => {
    return relationships.children.every(child => {
      if (!child.metadata.external) {
        return fs.existsSync(child.path);
      }
      return true;
    });
  },
  message: "Child document file not found",
  level: "error",
  enabled: false
}
```

---

### 2. Children 역방향 검증 (향후)

```typescript
{
  name: "children-parent-consistency",
  check: (relationships, currentPath, allDocuments) => {
    // 각 Child 문서의 Parent가 현재 문서인지 확인
    return relationships.children.every(child => {
      const childDoc = allDocuments.get(child.path);
      if (childDoc) {
        const childParent = childDoc.relationships.parent[0];
        return childParent?.path === currentPath;
      }
      return true;
    });
  },
  message: "Child document's parent does not match current document",
  level: "warning",
  enabled: false
}
```

---

### 3. 순환 참조 방지 (향후)

```typescript
{
  name: "children-no-circular",
  check: (relationships, currentPath, visited = new Set()) => {
    if (visited.has(currentPath)) {
      return false; // 순환 감지
    }
    visited.add(currentPath);

    for (const child of relationships.children) {
      const childDoc = loadDocument(child.path);
      if (!check(childDoc.relationships, child.path, visited)) {
        return false;
      }
    }
    return true;
  },
  message: "Circular reference in Children hierarchy",
  level: "error",
  enabled: false
}
```

---

## GuideByDocType #GuideByDocType

### Category Document (카테고리 문서)

```markdown
# Parent #Parent

* [Documentation Root](../README.md)

# Children #Children

* [Subcategory 1](./sub1/README.md) @type:specification
* [Subcategory 2](./sub2/README.md) @type:specification
* [Subcategory 3](./sub3/README.md) @type:specification
```

**목적**: 하위 카테고리 나열

---

### System Overview (시스템 개요)

```markdown
# Children #Children

* [Architecture](./architecture.md) @type:architecture !required - 전체 아키텍처
* [Components](./components.md) @type:specification !required - 컴포넌트 상세
* [Data Flow](./data-flow.md) @type:specification !required - 데이터 흐름
* [API](./api.md) @type:api !required - 외부 인터페이스
```

**목적**: 시스템의 다양한 관점 제공

---

### Guide Document (가이드 문서)

```markdown
# Children #Children

* [Installation](./installation.md) @type:guide !required - 설치
* [Configuration](./configuration.md) @type:guide !required - 설정
* [Basic Usage](./basic-usage.md) @type:guide !required - 기본 사용
* [Advanced Features](./advanced.md) @type:guide - 고급 기능
* [Troubleshooting](./troubleshooting.md) @type:guide - 문제 해결
```

**목적**: 학습 경로 제공

---

## RelatedTagCombinations #RelatedTagCombinations

### Parent + Children (양방향 일관성)

**Current Document**:
```markdown
# Children #Children

* [Child 1](./child1.md)
* [Child 2](./child2.md)
```

**Child Document**:
```markdown
# Parent #Parent

* [Current Document](../current.md)
```

**검증**: Child의 Parent가 Current를 가리켜야 함

---

### Children + Siblings.Before/After

```markdown
# Children #Children

* [Step 1](./step1.md) @type:guide
* [Step 2](./step2.md) @type:guide
* [Step 3](./step3.md) @type:guide
```

**각 Child 문서**:
```markdown
# step1.md
# Siblings.After #Siblings.After
* [Step 2](./step2.md)

# step2.md
# Siblings.Before #Siblings.Before
* [Step 1](./step1.md)
# Siblings.After #Siblings.After
* [Step 3](./step3.md)
```

**목적**: Children 간 순서 관계 정의

---

### Children + Dependencies

```markdown
# Children #Children

* [Component A](./component-a.md) @type:specification
* [Component B](./component-b.md) @type:specification
  * Component B는 Component A에 의존

# 각 Child의 Dependencies
# component-b.md
# Dependencies #Dependencies
* [Component A](./component-a.md) !required
```

**차이점**:
- Children: 구조적 분해 (part-of 관계)
- Dependencies: 기능적 의존성 (depends-on 관계)

---

## CodeIntegration #CodeIntegration

### DocumentRelationships 인터페이스

```typescript
export interface DocumentRelationships {
  // ...기타 필드들
  /** 하위 문서 */
  children: RelationshipItem[];
}
```

---

### FractalRelationshipConfig 등록

```typescript
export const DEFAULT_RELATIONSHIP_TYPES: RelationshipTypeConfig[] = [
  // ...기타 타입들
  {
    field: "children",
    tag: "Children",
    cardinality: "0..N",
    description: "하위 문서",
    required: false,
  },
];
```

---

### 분석 예시

```typescript
const analyzer = new FractalDocumentAnalyzer();
const result = await analyzer.analyze(markdown, filePath);

// Children 확인
if (result.relationships.children.length === 0) {
  console.log('📄 Leaf document (no children)');
} else {
  console.log(`📂 ${result.relationships.children.length} children:`);
  result.relationships.children.forEach((child, index) => {
    console.log(`  ${index + 1}. ${child.title}`);
  });
}

// 계층 트리 생성
const tree = buildHierarchyTree(result);
console.log('Hierarchy:', tree);
```

---

## 📝 Children 태그 작성 가이드

### 패턴

```markdown
# Children #Children

* [Title](relative-path) @type:document-type - Description
  * Additional info (optional)
  * More details (optional)
```

### 순서 원칙

1. **논리적 순서**: 개념의 자연스러운 흐름
   ```markdown
   * [Introduction](./intro.md)
   * [Core Concepts](./concepts.md)
   * [Advanced Topics](./advanced.md)
   ```

2. **중요도 순서**: 필수 → 권장 → 선택
   ```markdown
   * [Essential Guide](./essential.md) !required
   * [Best Practices](./best-practices.md) !recommended
   * [Tips and Tricks](./tips.md)
   ```

3. **알파벳 순서**: 동등한 중요도
   ```markdown
   * [Component A](./comp-a.md)
   * [Component B](./comp-b.md)
   * [Component C](./comp-c.md)
   ```

---

## 📊 Children 분석

### 계층 깊이 분석

```typescript
function analyzeHierarchyDepth(rootPath: string): void {
  const analyzer = new FractalDocumentAnalyzer();
  const depths: Record<string, number> = {};

  function traverse(path: string, depth: number): void {
    depths[path] = depth;

    const doc = analyzer.analyze(
      readFileSync(path, 'utf-8'),
      path
    );

    for (const child of doc.relationships.children) {
      traverse(child.path, depth + 1);
    }
  }

  traverse(rootPath, 0);

  // 통계
  const maxDepth = Math.max(...Object.values(depths));
  const avgDepth = Object.values(depths).reduce((a, b) => a + b, 0) / Object.keys(depths).length;

  console.log(`Max depth: ${maxDepth}`);
  console.log(`Avg depth: ${avgDepth.toFixed(1)}`);
  console.log(`Total documents: ${Object.keys(depths).length}`);
}
```

---

### 너비 분석 (Breadth)

```typescript
function analyzeChildrenBreadth(directory: string): void {
  const allDocs = findMarkdownFiles(directory, true);
  const childrenCounts: number[] = [];

  for (const doc of allDocs) {
    const result = analyzer.analyze(
      readFileSync(doc, 'utf-8'),
      doc
    );
    childrenCounts.push(result.relationships.children.length);
  }

  console.log(`Max children: ${Math.max(...childrenCounts)}`);
  console.log(`Avg children: ${(childrenCounts.reduce((a, b) => a + b, 0) / childrenCounts.length).toFixed(1)}`);
  console.log(`Leaf documents: ${childrenCounts.filter(c => c === 0).length}`);
}
```

---

### 스크립트

```bash
#!/bin/bash
# analyze-children.sh

echo "=== Children Analysis ==="

# Leaf 문서 (Children 없음)
leaves=$(find docs -name "*.md" -exec sh -c '
  if ! grep -q "# Children #Children" "$1"; then
    echo "$1"
  fi
' _ {} \; | wc -l)

# Branch 문서 (Children 있음)
branches=$(grep -r "# Children #Children" docs | wc -l)

# 평균 Children 수
total_children=$(grep -A 20 "# Children #Children" docs -r | grep "^\*" | wc -l)
avg_children=$(echo "scale=1; $total_children / $branches" | bc)

echo "Leaf documents: $leaves"
echo "Branch documents: $branches"
echo "Avg children per branch: $avg_children"
```

---

## Troubleshooting #Troubleshooting

### 1. Children vs Dependencies 혼동

**질문**: "이것은 Child인가 Dependency인가?"

**답변**:
- **구조적 분해 (part-of)** → Children
- **기능적 의존 (depends-on)** → Dependencies

```markdown
# ✅ 올바른 사용
# Children #Children
* [Component A](./comp-a.md)  # 시스템의 부분

# Dependencies #Dependencies
* [Type System](./types.md)  # 이해 필요한 지식
```

---

### 2. 너무 많은 Children

**문제**: 한 문서에 10개 이상의 Children

**해결**: 중간 카테고리 도입
```markdown
# ❌ 너무 평면적
# Children #Children
* [Topic 1](./topic1.md)
* [Topic 2](./topic2.md)
... (10+ items)

# ✅ 계층화
# Children #Children
* [Category A](./cat-a/README.md)
  * Topic 1-5 포함
* [Category B](./cat-b/README.md)
  * Topic 6-10 포함
```

---

### 3. Children 순서 불명확

**문제**: Children 간 관계가 명확하지 않음

**해결**: Siblings 태그 활용
```markdown
# Parent 문서
# Children #Children
* [Step 1](./step1.md)
* [Step 2](./step2.md)
* [Step 3](./step3.md)

# 각 Child에 순서 명시
# step1.md
# Siblings.After #Siblings.After
* [Step 2](./step2.md)
```

---

## Automation #Automation

### Children 일관성 검증

```typescript
// tests/validate-children.test.ts
import { validateChildrenConsistency } from './helpers';

describe('Children Consistency Validation', () => {
  it('should have bidirectional consistency', async () => {
    const allDocs = findAllMarkdownFiles('docs');

    for (const doc of allDocs) {
      const parent = await analyzer.analyze(
        readFileSync(doc, 'utf-8'),
        doc
      );

      // 각 Child의 Parent 확인
      for (const child of parent.relationships.children) {
        const childDoc = await analyzer.analyze(
          readFileSync(child.path, 'utf-8'),
          child.path
        );

        const childParent = childDoc.relationships.parent[0];
        expect(childParent?.path).toBe(doc);
      }
    }
  });

  it('should not have circular references', async () => {
    const allDocs = findAllMarkdownFiles('docs');

    for (const doc of allDocs) {
      const visited = new Set<string>();
      expect(() => {
        checkCircular(doc, visited);
      }).not.toThrow();
    }
  });
});
```

---

### 계층 트리 생성

```typescript
// scripts/generate-tree.ts
async function generateHierarchyTree(rootPath: string): Promise<string> {
  const analyzer = new FractalDocumentAnalyzer();

  async function buildTree(path: string, indent: number = 0): Promise<string> {
    const result = await analyzer.analyze(
      readFileSync(path, 'utf-8'),
      path
    );

    let tree = '  '.repeat(indent) + `└─ ${result.id}\n`;

    for (const child of result.relationships.children) {
      tree += await buildTree(child.path, indent + 1);
    }

    return tree;
  }

  return await buildTree(rootPath);
}

// 사용
const tree = await generateHierarchyTree('docs/README.md');
console.log(tree);
```

**출력**:
```
└─ documentation-root
  └─ core-systems
    └─ parser-system
      └─ lexer
      └─ syntax-analyzer
    └─ analyzer-system
  └─ user-guides
```

---

## FutureExpansion #FutureExpansion

### 계획 기능

1. **Automatic TOC**: Children 기반 목차 자동 생성
2. **Hierarchy Validation**: 계층 구조 자동 검증
3. **Tree Visualization**: 시각적 계층 구조 다이어그램

```bash
# 향후 구현 예정
npm run cli -- fractal --generate-toc docs/README.md
npm run cli -- fractal --validate-hierarchy docs/
npm run cli -- fractal --visualize-tree docs/README.md --output tree.svg
```

---

*Last Updated: 2025-10-13*
