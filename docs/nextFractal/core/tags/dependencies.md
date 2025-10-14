---
rdfId: dependency-linker/docs/nextFractal/core/tags/dependencies.md
id: fractal-tag-dependencies
type: specification
status: stable
version: 1.0.0
---

# Dependencies 태그

문서 이해에 필요한 선행 지식과 의존 관계를 정의하는 핵심 태그입니다.

# Parent #Parent

* [Tag System](./README.md) @type:specification - 태그 시스템

# Dependencies #Dependencies

* [FractalRelationshipConfig.ts](../../../../src/parsers/markdown/FractalRelationshipConfig.ts) @type:implementation !required - 설정 파일에 등록됨

# Siblings.Related #Siblings.Related

* [Parent Tag](./parent.md) @type:specification #relation:different-purpose - 다른 목적의 관계
* [Children Tag](./children.md) @type:specification #relation:different-purpose - 다른 목적의 관계

---

## Overview #Overview

### 목적

문서를 이해하거나 구현하기 위해 **먼저 알아야 할 선행 지식**을 명시합니다.

### Parent vs Dependencies

| 구분 | Parent | Dependencies |
|------|--------|--------------|
| 관계 | 계층 구조 (part-of) | 지식 의존성 (depends-on) |
| 개수 | 정확히 1개 | 0개 이상 |
| 방향 | 상하 관계 | 선행 조건 |
| 예시 | "이 문서는 X의 일부" | "이 문서는 Y를 알아야 이해 가능" |

---

## Specification #Specification

### 필드 정보

**필드명**: `dependencies`
**태그**: `Dependencies`
**카디널리티**: `0..N` (선택적, 복수)
**필수 여부**: 선택 (독립 문서는 없음)

### 의존성 강도

| 강도 | 표기 | 의미 |
|------|------|------|
| Required | `!required` | 필수 선행 지식 (없으면 이해 불가) |
| Recommended | `!recommended` | 권장 선행 지식 (도움이 됨) |
| Optional | (없음) | 선택적 참고 자료 |

---

## Examples #Examples

### 1. 기본 사용 (강도 표시)

```markdown
# Dependencies #Dependencies

* [Type System](./types.md) @type:specification !required - 타입 정의
  * 모든 타입의 기본 정의
* [Parser Basics](./parser-basics.md) @type:guide !recommended - 파싱 기초
  * 파싱 개념 이해에 도움
* [Performance Guide](./performance.md) @type:guide - 성능 최적화
  * 선택적 참고 자료
```

---

### 2. 계층적 의존성

```markdown
# Level 1: Foundation
docs/core/types.md
  # Dependencies #Dependencies
  (없음 - 기초 문서)

# Level 2: Basic Components
docs/core/parser.md
  # Dependencies #Dependencies
  * [Type System](./types.md) !required

# Level 3: Advanced Features
docs/core/analyzer.md
  # Dependencies #Dependencies
  * [Type System](./types.md) !required
  * [Parser](./parser.md) !required
  * [Graph Theory](./graph.md) !recommended
```

**특징**: 의존성 체인 형성

---

### 3. 외부 의존성

```markdown
# Dependencies #Dependencies

* [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/) @external:documentation !recommended - TypeScript 공식 문서
* [Tree-sitter Documentation](https://tree-sitter.github.io/tree-sitter/) @external:documentation !required - Tree-sitter 파서
* [Internal Type System](./types.md) @type:specification !required - 내부 타입 시스템
```

**패턴**: 외부 + 내부 의존성 혼합

---

### 4. 도메인별 의존성

```markdown
# Dependencies #Dependencies

## Conceptual (개념적 이해)
* [Graph Theory](./concepts/graph.md) @type:concept !required
* [AST Basics](./concepts/ast.md) @type:concept !required

## Technical (기술적 구현)
* [Parser API](./api/parser.md) @type:api !required
* [Storage Interface](./api/storage.md) @type:api !recommended

## Implementation (구현 참조)
* [Reference Implementation](./impl/reference.md) @type:implementation
```

---

### 5. 버전별 의존성

```markdown
# Dependencies #Dependencies

* [Core v2 API](./api/v2/core.md) @type:api !required - 현재 버전
  * Version: 2.x
* [Migration Guide](./migration/v1-to-v2.md) @type:guide !recommended - v1 사용자용
  * v1에서 마이그레이션 시 필요
```

---

## ValidationRules #ValidationRules

### 1. 필수 의존성 충족 확인 (향후)

```typescript
{
  name: "required-dependencies-present",
  check: (relationships) => {
    const required = relationships.dependencies.filter(
      dep => dep.metadata.strength === 'required'
    );
    // 모든 필수 의존성 파일 존재 확인
    return required.every(dep =>
      dep.metadata.external || fs.existsSync(dep.path)
    );
  },
  message: "Required dependency file not found",
  level: "error",
  enabled: false
}
```

---

### 2. 순환 의존성 감지 (향후)

```typescript
{
  name: "no-circular-dependencies",
  check: (relationships, currentPath, visited = new Set()) => {
    if (visited.has(currentPath)) {
      return false; // 순환 감지
    }
    visited.add(currentPath);

    for (const dep of relationships.dependencies) {
      if (dep.metadata.external) continue;

      const depDoc = loadDocument(dep.path);
      if (!check(depDoc.relationships, dep.path, visited)) {
        return false;
      }
    }
    return true;
  },
  message: "Circular dependency detected",
  level: "error",
  enabled: false
}
```

**순환 의존성 예시**:
```
A.md (Dependencies: B.md)
  ↓
B.md (Dependencies: C.md)
  ↓
C.md (Dependencies: A.md)  # 순환!
```

---

### 3. 의존성 강도 일관성 (향후)

```typescript
{
  name: "dependency-strength-consistency",
  check: (relationships) => {
    // 같은 문서가 여러 강도로 참조되지 않도록
    const paths = new Map<string, string[]>();

    relationships.dependencies.forEach(dep => {
      const strength = dep.metadata.strength || 'optional';
      if (!paths.has(dep.path)) {
        paths.set(dep.path, []);
      }
      paths.get(dep.path)!.push(strength);
    });

    // 각 경로가 하나의 강도만 가지는지 확인
    for (const [path, strengths] of paths) {
      if (new Set(strengths).size > 1) {
        return false;
      }
    }
    return true;
  },
  message: "Same dependency with different strengths",
  level: "warning",
  enabled: false
}
```

---

## GuideByDocType #GuideByDocType

### Specification (명세 문서)

```markdown
# Dependencies #Dependencies

* [Core Concepts](./concepts.md) @type:concept !required - 기본 개념
* [Type System](./types.md) @type:specification !required - 타입 정의
* [Related Spec](./related-spec.md) @type:specification !recommended - 관련 명세
```

---

### Implementation (구현 문서)

```markdown
# Dependencies #Dependencies

* [Specification](./spec.md) @type:specification !required - 구현해야 할 명세
* [API Reference](./api.md) @type:api !required - 사용할 API
* [Design Patterns](./patterns.md) @type:guide !recommended - 권장 패턴
```

---

### Guide (가이드 문서)

```markdown
# Dependencies #Dependencies

* [Installation](./installation.md) @type:guide !required - 사전 설치
* [Basic Concepts](./concepts.md) @type:concept !required - 기본 개념
* [API Overview](./api-overview.md) @type:guide !recommended - API 개요
```

---

## RelatedTagCombinations #RelatedTagCombinations

### Dependencies + Parent

```markdown
# Parent #Parent

* [System Overview](../README.md) @type:architecture

# Dependencies #Dependencies

* [Core Concepts](../../concepts.md) @type:concept !required
  * Parent와 다른 경로의 의존성
```

**차이점**:
- Parent: 계층 구조 (이 문서가 어디에 속하는가)
- Dependencies: 지식 의존성 (무엇을 알아야 하는가)

---

### Dependencies + Specifications

```markdown
# Dependencies #Dependencies

* [Requirements](./requirements.md) @type:requirements !required
  * 무엇을 구현해야 하는가

# Specifications #Specifications

* [Technical Spec](./specs/technical.md) @type:specification !required
  * Requirements를 어떻게 구현할 것인가
```

**흐름**: Requirements → Specifications → Implements

---

### Dependencies + Implements + Tests

```markdown
# Dependencies #Dependencies

* [Specification](./spec.md) @type:specification !required
  * 구현할 명세

# Implements #Implements

* [Implementation](../../src/feature.ts) @type:implementation !required
  * 실제 구현 코드

# Tests #Tests

* [Unit Tests](../../tests/feature.test.ts) @type:test !required
  * 명세 준수 검증
```

**추적**: 의존성 → 구현 → 검증

---

## CodeIntegration #CodeIntegration

### DocumentRelationships 인터페이스

```typescript
export interface DocumentRelationships {
  /** 의존성 */
  dependencies: RelationshipItem[];
  // ...기타 필드들
}
```

---

### FractalRelationshipConfig 등록

```typescript
export const DEFAULT_RELATIONSHIP_TYPES: RelationshipTypeConfig[] = [
  // ...기타 타입들
  {
    field: "dependencies",
    tag: "Dependencies",
    cardinality: "0..N",
    description: "의존 문서 (선택적, 복수)",
    required: false,
  },
];
```

---

### 분석 예시

```typescript
const analyzer = new FractalDocumentAnalyzer();
const result = await analyzer.analyze(markdown, filePath);

// 의존성 강도별 분류
const required = result.relationships.dependencies.filter(
  d => d.metadata.strength === 'required'
);
const recommended = result.relationships.dependencies.filter(
  d => d.metadata.strength === 'recommended'
);
const optional = result.relationships.dependencies.filter(
  d => !d.metadata.strength
);

console.log(`Required: ${required.length}`);
console.log(`Recommended: ${recommended.length}`);
console.log(`Optional: ${optional.length}`);

// 외부 vs 내부
const external = result.relationships.dependencies.filter(
  d => d.metadata.external
);
const internal = result.relationships.dependencies.filter(
  d => !d.metadata.external
);

console.log(`External: ${external.length}`);
console.log(`Internal: ${internal.length}`);
```

---

## 📝 Dependencies 작성 가이드

### 패턴

```markdown
# Dependencies #Dependencies

* [Title](relative-path) @type:document-type !strength - Description
  * Additional context (optional)
  * Why this dependency is needed (optional)
```

### 순서 원칙

1. **강도 순서**: required → recommended → optional
   ```markdown
   * [Core Types](./types.md) !required
   * [Parser Basics](./parser.md) !recommended
   * [Performance Tips](./perf.md)
   ```

2. **레이어 순서**: 개념 → API → 구현
   ```markdown
   * [Concepts](./concepts.md) !required
   * [API Reference](./api.md) !required
   * [Reference Implementation](./impl.md) !recommended
   ```

3. **출처 순서**: 내부 → 외부
   ```markdown
   * [Internal Docs](./internal.md) !required
   * [External Spec](https://example.com) @external:specification
   ```

---

## 📊 의존성 분석

### 의존성 그래프 생성

```typescript
async function buildDependencyGraph(rootPath: string): Promise<Graph> {
  const analyzer = new FractalDocumentAnalyzer();
  const graph = new Map<string, Set<string>>();

  async function traverse(path: string, visited = new Set<string>()): Promise<void> {
    if (visited.has(path)) return;
    visited.add(path);

    const result = await analyzer.analyze(
      readFileSync(path, 'utf-8'),
      path
    );

    const deps = new Set<string>();
    for (const dep of result.relationships.dependencies) {
      if (!dep.metadata.external) {
        deps.add(dep.path);
        await traverse(dep.path, visited);
      }
    }

    graph.set(path, deps);
  }

  await traverse(rootPath);
  return graph;
}
```

---

### 순환 의존성 검출

```typescript
function detectCircularDependencies(graph: Graph): string[][] {
  const cycles: string[][] = [];

  function dfs(
    node: string,
    path: string[],
    visited: Set<string>
  ): void {
    if (path.includes(node)) {
      // 순환 발견
      const cycleStart = path.indexOf(node);
      cycles.push(path.slice(cycleStart).concat(node));
      return;
    }

    if (visited.has(node)) return;
    visited.add(node);

    const deps = graph.get(node) || new Set();
    for (const dep of deps) {
      dfs(dep, [...path, node], visited);
    }
  }

  for (const node of graph.keys()) {
    dfs(node, [], new Set());
  }

  return cycles;
}
```

---

### 스크립트

```bash
#!/bin/bash
# analyze-dependencies.sh

echo "=== Dependency Analysis ==="

# 독립 문서 (Dependencies 없음)
independent=$(find docs -name "*.md" -exec sh -c '
  if ! grep -q "# Dependencies #Dependencies" "$1"; then
    echo "$1"
  fi
' _ {} \; | wc -l)

# 의존 문서
dependent=$(grep -r "# Dependencies #Dependencies" docs | wc -l)

# 평균 의존성 수
total_deps=$(grep -A 20 "# Dependencies #Dependencies" docs -r | grep "^\*" | wc -l)
avg_deps=$(echo "scale=1; $total_deps / $dependent" | bc)

# 필수 의존성 비율
required_deps=$(grep "!required" docs -r | wc -l)
required_ratio=$(echo "scale=1; $required_deps * 100 / $total_deps" | bc)

echo "Independent documents: $independent"
echo "Dependent documents: $dependent"
echo "Avg dependencies: $avg_deps"
echo "Required dependencies: ${required_ratio}%"
```

---

## Troubleshooting #Troubleshooting

### 1. Dependencies vs Parent 혼동

**질문**: "이것은 Parent인가 Dependency인가?"

**답변**:
- **"이 문서는 X의 일부다"** → Parent (계층 구조)
- **"이 문서는 Y를 알아야 이해 가능"** → Dependencies (지식 의존성)

```markdown
# ✅ 올바른 사용
# Parent #Parent
* [System Overview](../README.md)  # 계층 구조

# Dependencies #Dependencies
* [Type System](./types.md)  # 이해 필요
* [Graph Theory](./graph.md)  # 배경 지식
```

---

### 2. 너무 많은 Dependencies

**문제**: 한 문서에 10개 이상의 Dependencies

**해결 1**: 강도 재평가
```markdown
# ❌ 모두 필수로 표시
# Dependencies #Dependencies
* [Dep 1](./dep1.md) !required
* [Dep 2](./dep2.md) !required
... (10+ items, all required)

# ✅ 강도 차등화
# Dependencies #Dependencies
* [Core Dep](./core.md) !required  # 진짜 필수만
* [Helper Dep](./helper.md) !recommended
* [Reference](./ref.md)  # 선택적 참고
```

**해결 2**: 문서 분리
```markdown
# 현재 문서를 2개로 분리
# Part 1: Basic (Dependencies: 3개)
# Part 2: Advanced (Dependencies: Part 1 + 5개)
```

---

### 3. 순환 의존성

**문제**: A → B → C → A

**해결**: 공통 기초 문서 추출
```markdown
# ❌ 순환 의존성
A.md (Dependencies: C.md)
B.md (Dependencies: A.md)
C.md (Dependencies: B.md)

# ✅ 공통 기초 추출
Foundation.md (Dependencies: 없음)
A.md (Dependencies: Foundation.md)
B.md (Dependencies: Foundation.md)
C.md (Dependencies: Foundation.md)
```

---

## Automation #Automation

### 의존성 검증 테스트

```typescript
// tests/validate-dependencies.test.ts
import { validateDependencies } from './helpers';

describe('Dependencies Validation', () => {
  it('should have no circular dependencies', async () => {
    const graph = await buildDependencyGraph('docs/README.md');
    const cycles = detectCircularDependencies(graph);

    expect(cycles).toHaveLength(0);
  });

  it('should have valid dependency paths', async () => {
    const allDocs = findAllMarkdownFiles('docs');

    for (const doc of allDocs) {
      const result = await analyzer.analyze(
        readFileSync(doc, 'utf-8'),
        doc
      );

      for (const dep of result.relationships.dependencies) {
        if (!dep.metadata.external) {
          expect(fs.existsSync(dep.path)).toBe(true);
        }
      }
    }
  });

  it('should have consistent dependency strengths', async () => {
    // 같은 문서가 다른 강도로 참조되지 않는지 확인
    const allDeps = collectAllDependencies();
    const duplicates = findDuplicateWithDifferentStrengths(allDeps);

    expect(duplicates).toHaveLength(0);
  });
});
```

---

### 의존성 그래프 시각화

```typescript
// scripts/visualize-dependencies.ts
import { generateDotFile } from './helpers';

async function visualizeDependencies(rootPath: string): Promise<void> {
  const graph = await buildDependencyGraph(rootPath);

  // DOT 형식으로 변환
  const dot = generateDotFile(graph);

  // Graphviz로 렌더링
  writeFileSync('dependencies.dot', dot);
  execSync('dot -Tpng dependencies.dot -o dependencies.png');

  console.log('Generated: dependencies.png');
}
```

**DOT 예시**:
```dot
digraph Dependencies {
  "docs/README.md" -> "docs/core/README.md";
  "docs/core/parser.md" -> "docs/core/types.md" [style=bold]; // required
  "docs/core/analyzer.md" -> "docs/core/parser.md" [style=bold];
  "docs/core/analyzer.md" -> "docs/core/graph.md" [style=dashed]; // recommended
}
```

---

## FutureExpansion #FutureExpansion

### 계획 기능

1. **Dependency Resolution**: 의존성 자동 해결 순서 계산
2. **Missing Dependency Detection**: 언급되었지만 Dependencies에 없는 문서 감지
3. **Dependency Impact Analysis**: 의존성 변경 영향 분석

```bash
# 향후 구현 예정
npm run cli -- fractal --resolve-dependencies docs/feature.md
npm run cli -- fractal --detect-missing-deps docs/
npm run cli -- fractal --impact-analysis docs/types.md
```

---

*Last Updated: 2025-10-13*
