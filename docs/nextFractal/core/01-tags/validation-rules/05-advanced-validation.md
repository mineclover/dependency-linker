---
rdfId: dependency-linker/docs/nextFractal/core/tags/validation-rules/advanced-validation.md
id: fractal-validation-advanced
type: guide
status: stable
version: 1.0.0
---

# Advanced Validation Guide

Guide for batch analysis, document loading, and graph-based validation.

# Parent #Parent

* [Validation Rules](../validation-rules.md) @type:specification - Main validation system

# Dependencies #Dependencies

* [FractalValidationContext.ts](../../../../../src/parsers/markdown/FractalValidationContext.ts) @type:implementation !required - Validation context and graph
* [FractalDocumentAnalyzer.ts](../../../../../src/parsers/markdown/FractalDocumentAnalyzer.ts) @type:implementation !required - Document analyzer

# Siblings.Related #Siblings.Related

* [Core Tag Rules](./01-core-tag-rules.md) - children-parent-consistency, no-circular-dependencies rules

---

## Overview #Overview

고급 검증 기능은 **전체 문서 네트워크 분석**을 제공합니다:

1. **배치 분석**: 여러 문서 동시 검증
2. **DocumentLoader**: 양방향 일관성 검증
3. **DocumentGraph**: 순환 의존성 검출
4. **전체 그래프 통계**: 문서 네트워크 분석

이러한 기능들은 개별 문서 검증을 넘어서 **문서 간 관계의 일관성**을 보장합니다.

---

## 배치 분석 #BatchAnalysis

### 배치 분석 스크립트

전체 문서 그래프를 구축하고 검증하는 스크립트:

```bash
npx ts-node scripts/batch-fractal-validation.ts "docs/**/*.md"
```

### 출력 예시

```
🔍 Batch Fractal Document Validation

📁 Found 33 documents

🏗️  Building document graph...
   ✅ Loaded 33/33 documents

📊 Graph Statistics:
   Total Documents: 33
   Total Dependencies: 54
   Total Parent-Child Links: 51

🔄 Checking for circular dependencies...
   ✅ No circular dependencies found!

🔄 Checking for Parent-Children cycles...
   ✅ No Parent-Children cycles found!

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📋 Validation Summary:
   Total Documents Analyzed: 33
   Failed to Load: 0
   Dependency Cycles: 0
   Parent-Children Cycles: 0

✅ All validations passed!
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

### 배치 분석 구현

```typescript
import { glob } from 'glob';
import { readFileSync } from 'fs';
import { resolve } from 'path';
import { FractalDocumentAnalyzer } from './FractalDocumentAnalyzer';
import { DocumentGraphBuilder, detectCircularDependencies } from './FractalValidationContext';

async function batchValidation(pattern: string) {
  // 1. 문서 찾기
  const files = glob.sync(pattern);
  console.log(`📁 Found ${files.length} documents\n`);

  // 2. 그래프 구축
  console.log('🏗️  Building document graph...');
  const graphBuilder = new DocumentGraphBuilder();
  const analyzer = new FractalDocumentAnalyzer();

  let loadedCount = 0;
  for (const file of files) {
    try {
      const markdown = readFileSync(file, 'utf-8');
      const result = await analyzer.analyze(markdown, resolve(file));

      graphBuilder.addDocument(
        resolve(file),
        result.relationships,
        {
          id: result.id,
          type: result.type,
          status: result.status,
        }
      );
      loadedCount++;
    } catch (error) {
      console.error(`   ❌ Failed to load ${file}: ${error.message}`);
    }
  }

  console.log(`   ✅ Loaded ${loadedCount}/${files.length} documents\n`);

  const graph = graphBuilder.getGraph();

  // 3. 그래프 통계
  const stats = graphBuilder.getStatistics();
  console.log('📊 Graph Statistics:');
  console.log(`   Total Documents: ${stats.totalDocuments}`);
  console.log(`   Total Dependencies: ${stats.totalDependencies}`);
  console.log(`   Total Parent-Child Links: ${stats.totalParentChildLinks}\n`);

  // 4. 순환 검증
  console.log('🔄 Checking for circular dependencies...');
  let cycleCount = 0;

  for (const [filePath, node] of graph.entries()) {
    const context = {
      currentFilePath: filePath,
      currentRelationships: node.relationships,
      currentMetadata: node.metadata,
      documentGraph: graph,
    };

    const result = detectCircularDependencies(context);
    if (!result.valid) {
      console.error(`   ❌ ${filePath}:`);
      result.cycles.forEach(cycle => {
        console.error(`      - ${cycle.join(" → ")}`);
      });
      cycleCount += result.cycles.length;
    }
  }

  if (cycleCount === 0) {
    console.log('   ✅ No circular dependencies found!\n');
  }

  // 5. 요약
  console.log('━'.repeat(40));
  console.log('📋 Validation Summary:');
  console.log(`   Total Documents Analyzed: ${files.length}`);
  console.log(`   Failed to Load: ${files.length - loadedCount}`);
  console.log(`   Dependency Cycles: ${cycleCount}`);
  console.log(`\n${cycleCount === 0 ? '✅ All validations passed!' : '❌ Validation failed!'}`);
  console.log('━'.repeat(40));

  return cycleCount === 0;
}

// 실행
batchValidation('docs/**/*.md').catch(console.error);
```

---

## DocumentLoader 구현 #DocumentLoader

### DocumentLoader 인터페이스

양방향 일관성 검증을 위한 문서 로더:

```typescript
import { readFileSync, existsSync } from "fs";
import { FractalDocumentAnalyzer } from "./FractalDocumentAnalyzer";
import type { DocumentLoader } from "./FractalValidationContext";

const createDocumentLoader = (): DocumentLoader => {
  return async (filePath: string) => {
    // 파일 존재 확인
    if (!existsSync(filePath)) {
      return null;
    }

    try {
      // 파일 읽기
      const markdown = readFileSync(filePath, "utf-8");

      // 문서 분석
      const analyzer = new FractalDocumentAnalyzer();
      const result = await analyzer.analyze(markdown, filePath);

      // 필요한 정보만 반환
      return {
        relationships: result.relationships,
        metadata: {
          id: result.id,
          type: result.type,
          status: result.status,
        },
      };
    } catch (error) {
      console.error(`Failed to load document ${filePath}:`, error);
      return null;
    }
  };
};
```

### DocumentLoader 사용

```typescript
import { globalFractalConfig } from './FractalRelationshipConfig';

// 1. DocumentLoader 생성
const loader = createDocumentLoader();

// 2. Analyzer에 주입
const analyzer = new FractalDocumentAnalyzer(globalFractalConfig, loader);

// 3. children-parent-consistency 규칙 활성화
globalFractalConfig.setRuleEnabled("children-parent-consistency", true);

// 4. 문서 분석 (양방향 검증 포함)
const result = await analyzer.analyze(markdown, filePath);

// 5. 일관성 경고 확인
if (result.warnings.some(w => w.includes('Bidirectional consistency'))) {
  console.warn('Found bidirectional consistency issues:');
  result.warnings
    .filter(w => w.includes('Bidirectional consistency'))
    .forEach(w => console.warn(`  - ${w}`));
}
```

### 양방향 일관성 검증 예시

**Parent 문서 (parent.md)**:
```markdown
# Children #Children

* [Child Document](./child.md)
```

**Child 문서 (child.md)**:
```markdown
# Parent #Parent

* [Parent Document](./parent.md)  ✅ 일관성 있음
```

**일관성 없는 경우**:
```markdown
# Child 문서에 Parent 섹션 없음
# 또는
# Parent #Parent

* [Other Document](./other.md)  ❌ parent.md를 참조하지 않음
```

---

## DocumentGraph 구축 #DocumentGraph

### DocumentGraphBuilder 사용

```typescript
import { glob } from "glob";
import { readFileSync } from "fs";
import { resolve } from "path";
import { DocumentGraphBuilder } from "./FractalValidationContext";
import { FractalDocumentAnalyzer } from "./FractalDocumentAnalyzer";

// 1. 모든 문서 찾기
const files = glob.sync("docs/**/*.md");

// 2. 그래프 빌더 생성
const graphBuilder = new DocumentGraphBuilder();
const analyzer = new FractalDocumentAnalyzer();

// 3. 모든 문서를 그래프에 추가
for (const file of files) {
  const markdown = readFileSync(file, "utf-8");
  const result = await analyzer.analyze(markdown, resolve(file));

  graphBuilder.addDocument(
    resolve(file),
    result.relationships,
    {
      id: result.id,
      type: result.type,
      status: result.status,
    }
  );
}

// 4. 그래프 가져오기
const graph = graphBuilder.getGraph();

// 5. 그래프 통계
const stats = graphBuilder.getStatistics();
console.log('Graph Statistics:', stats);
```

### DocumentGraph 구조

```typescript
type DocumentGraph = Map<string, DocumentNode>;

interface DocumentNode {
  filePath: string;
  relationships: ParsedRelationships;
  metadata?: {
    id?: string;
    type?: string;
    status?: string;
    [key: string]: any;
  };
}
```

### 그래프 순회 예시

```typescript
// 모든 문서의 의존성 출력
for (const [filePath, node] of graph.entries()) {
  console.log(`\n📄 ${filePath}`);

  if (node.relationships.dependencies.length > 0) {
    console.log('  Dependencies:');
    node.relationships.dependencies.forEach(dep => {
      console.log(`    - ${dep.target} (${dep.type})`);
    });
  }

  if (node.relationships.parent.length > 0) {
    console.log('  Parent:');
    node.relationships.parent.forEach(p => {
      console.log(`    - ${p.target}`);
    });
  }
}
```

---

## 순환 의존성 검출 #CircularDependency

### DFS 기반 검출

```typescript
import { detectCircularDependencies, ValidationContext } from './FractalValidationContext';

// 각 문서에 대해 순환 검증
for (const [filePath, node] of graph.entries()) {
  const context: ValidationContext = {
    currentFilePath: filePath,
    currentRelationships: node.relationships,
    currentMetadata: node.metadata,
    documentGraph: graph,
  };

  const result = detectCircularDependencies(context);

  if (!result.valid) {
    console.error(`❌ Circular dependency in ${filePath}`);
    result.cycles.forEach(cycle => {
      console.error(`   - ${cycle.join(" → ")}`);
    });
  }
}
```

### 순환 검출 결과 구조

```typescript
interface CircularDependencyResult {
  valid: boolean;
  cycles: string[][];  // 발견된 순환 경로들
}

// 예시 결과
{
  valid: false,
  cycles: [
    ["A.md", "C.md", "B.md", "A.md"],
    ["X.md", "Y.md", "X.md"]
  ]
}
```

### 순환 타입

1. **Dependencies 순환**:
   ```
   A.md → B.md → C.md → A.md
   ```

2. **Parent-Children 순환**:
   ```
   A.md (parent of B.md)
     ↓
   B.md (parent of C.md)
     ↓
   C.md (parent of A.md)  # 순환!
   ```

---

## 전체 그래프 통계 #Statistics

### 통계 수집

```typescript
const stats = graphBuilder.getStatistics();

console.log('Document Network Statistics:');
console.log(`  Total Documents: ${stats.totalDocuments}`);
console.log(`  Total Dependencies: ${stats.totalDependencies}`);
console.log(`  Total Parent-Child Links: ${stats.totalParentChildLinks}`);
console.log(`  Average Dependencies per Document: ${
  (stats.totalDependencies / stats.totalDocuments).toFixed(2)
}`);
```

### 통계 구조

```typescript
interface GraphStatistics {
  totalDocuments: number;
  totalDependencies: number;
  totalParentChildLinks: number;
  documentsByType?: Map<string, number>;
  documentsByStatus?: Map<string, number>;
}
```

### 추가 분석 예시

```typescript
// 문서 타입별 집계
const typeCount = new Map<string, number>();
for (const [_, node] of graph.entries()) {
  const type = node.metadata?.type || 'unknown';
  typeCount.set(type, (typeCount.get(type) || 0) + 1);
}

console.log('\nDocuments by Type:');
for (const [type, count] of typeCount.entries()) {
  console.log(`  ${type}: ${count}`);
}

// 고립된 문서 찾기
const isolatedDocs = [];
for (const [filePath, node] of graph.entries()) {
  const hasAnyRelationship = Object.values(node.relationships)
    .some(rels => rels.length > 0);

  if (!hasAnyRelationship) {
    isolatedDocs.push(filePath);
  }
}

if (isolatedDocs.length > 0) {
  console.log('\n⚠️  Isolated Documents:');
  isolatedDocs.forEach(doc => console.log(`  - ${doc}`));
}
```

---

## 성능 최적화 #Performance

### 캐싱 전략

```typescript
class CachedDocumentLoader implements DocumentLoader {
  private cache = new Map<string, DocumentData | null>();

  async load(filePath: string): Promise<DocumentData | null> {
    // 캐시 확인
    if (this.cache.has(filePath)) {
      return this.cache.get(filePath);
    }

    // 파일 로드 및 분석
    const data = await loadAndAnalyze(filePath);

    // 캐시 저장
    this.cache.set(filePath, data);

    return data;
  }

  clearCache() {
    this.cache.clear();
  }
}
```

### 병렬 처리

```typescript
// 병렬로 문서 로드
const results = await Promise.all(
  files.map(file => analyzer.analyze(readFileSync(file, 'utf-8'), file))
);

// 그래프에 순차 추가
results.forEach((result, index) => {
  graphBuilder.addDocument(
    resolve(files[index]),
    result.relationships,
    result.metadata
  );
});
```

---

*Last Updated: 2025-10-14*
