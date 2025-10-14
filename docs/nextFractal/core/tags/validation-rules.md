---
rdfId: dependency-linker/docs/nextFractal/core/tags/validation-rules.md
id: fractal-validation-rules
type: specification
status: stable
version: 1.0.0
---

# 프랙탈 문서 검증 규칙

프랙탈 문서 시스템의 검증 규칙 명세와 사용 가이드입니다.

# Parent #Parent

* [Tag System](./README.md) @type:specification - 태그 시스템

# Dependencies #Dependencies

* [FractalRelationshipConfig.ts](../../../../src/parsers/markdown/FractalRelationshipConfig.ts) @type:implementation !required - 검증 규칙 구현

---

## Overview #Overview

### 목적

프랙탈 문서의 **품질과 일관성을 보장**하기 위한 자동 검증 시스템입니다.

### 핵심 원칙

1. **조기 발견**: 문서 작성 시점에 문제 발견
2. **명확한 메시지**: 문제 원인과 해결 방법 제시
3. **단계적 엄격도**: Warning과 Error 구분
4. **확장 가능**: 새로운 규칙 추가 용이

---

## 🔧 검증 규칙 목록

### Core Tag 검증 규칙

#### 1. parent-required (⚠️ Warning)

**목적**: Root 문서를 제외한 모든 문서는 Parent가 필요

**검증 로직**:
```typescript
check: (relationships, metadata) => {
  // Root 문서는 Parent 필수 아님
  if (metadata?.root === true) {
    return true;
  }
  return relationships.parent.length > 0;
}
```

**메시지**: "Missing parent document (required for non-root documents)"

**활성화**: ✅ 기본 활성화

**예외 처리**:
- Frontmatter에 `root: true` 있으면 통과

**해결 방법**:
```markdown
# Parent #Parent

* [Core Systems](../README.md) @type:architecture - 상위 문서
```

---

#### 2. parent-single (⚠️ Warning)

**목적**: 모든 문서는 정확히 1개의 Parent만 가져야 함

**검증 로직**:
```typescript
check: (relationships) => relationships.parent.length <= 1
```

**메시지**: "Multiple parent documents found (should have only one)"

**활성화**: ✅ 기본 활성화

**위반 예시**:
```markdown
# ❌ 잘못된 사용
# Parent #Parent

* [System A](./system-a.md)
* [System B](./system-b.md)  # 2개의 Parent!
```

**해결 방법**:
```markdown
# ✅ 올바른 사용
# Parent #Parent

* [Main System](../README.md)  # 가장 직접적인 상위 문서 1개만

# Siblings.Related #Siblings.Related

* [Related System A](./system-a.md)
* [Related System B](./system-b.md)
```

---

#### 3. children-parent-consistency (⚠️ Warning)

**목적**: Children이 이 문서를 Parent로 참조하는지 확인

**검증 로직**:
```typescript
// ValidationContext를 사용한 양방향 일관성 검증
const result = await validateBidirectionalConsistency(context);
if (!result.valid) {
  for (const issue of result.issues) {
    warnings.push(`Bidirectional consistency: ${issue}`);
  }
}
```

**활성화**: ❌ 기본 비활성화 (DocumentLoader 필요)

**활성화 방법**:
```typescript
import { createDocumentLoader } from './utils';

const loader = createDocumentLoader();
const analyzer = new FractalDocumentAnalyzer(globalFractalConfig, loader);
globalFractalConfig.setRuleEnabled("children-parent-consistency", true);
```

**검증 내용**:
1. Children → Parent 일관성: 자식 문서가 현재 문서를 Parent로 참조하는지
2. Parent → Children 일관성: 부모 문서가 현재 문서를 Children에 포함하는지

**구현 상태**: ✅ 완료 (FractalValidationContext.ts)

---

#### 4. no-circular-dependencies (❌ Error)

**목적**: 순환 의존성 방지

**검증 로직**:
```typescript
// DFS 기반 순환 검출
const result = detectCircularDependencies(context);
if (!result.valid) {
  for (const cycle of result.cycles) {
    errors.push(`Circular dependency: ${cycle.join(" → ")}`);
  }
}
```

**메시지**: "Circular dependency detected"

**활성화**: ❌ 기본 비활성화 (DocumentGraph 필요)

**활성화 방법**:
```typescript
// 배치 분석으로 전체 그래프 구축
const graphBuilder = new DocumentGraphBuilder();
// ... 모든 문서 추가 ...
const graph = graphBuilder.getGraph();

// 각 문서 검증
for (const [filePath, node] of graph.entries()) {
  const context: ValidationContext = {
    currentFilePath: filePath,
    currentRelationships: node.relationships,
    documentGraph: graph,
  };

  const result = detectCircularDependencies(context);
  // 순환 검출 처리
}
```

**순환 참조 예시**:
```
A.md (depends on C.md)
  ↓
B.md (depends on A.md)
  ↓
C.md (depends on B.md)
  ↓
A.md (순환!)
```

**검출 예시**:
```
❌ test-circular-a.md:
   - test-circular-a → test-circular-c → test-circular-b → test-circular-a
```

**구현 상태**: ✅ 완료 (FractalValidationContext.ts)
- DFS 알고리즘 사용
- Dependencies 관계 순환 검출
- Parent-Children 관계 순환 검출

---

### Feature Specification 검증 규칙

#### 5. feature-needs-requirements (⚠️ Warning)

**목적**: 기능 문서는 Requirements가 있어야 함

**검증 로직**:
```typescript
check: (relationships, metadata) => {
  if (metadata?.type === "feature") {
    return relationships.requirements.length > 0;
  }
  return true;
}
```

**메시지**: "Feature documents should have requirements"

**활성화**: ✅ 기본 활성화

**트리거 조건**: Frontmatter에 `type: feature`

**해결 방법**:
```markdown
---
type: feature
---

# Requirements #Requirements

* [Functional Requirements](./requirements/functional.md) @type:requirements !required
```

---

#### 6. api-system-needs-docs (❌ Error)

**목적**: API 시스템은 API 문서가 필수

**검증 로직**:
```typescript
check: (relationships, metadata) => {
  if (metadata?.tags?.includes("api-server") ||
      metadata?.tags?.includes("api-system")) {
    return relationships.api.length > 0;
  }
  return true;
}
```

**메시지**: "API systems should have API documentation"

**활성화**: ✅ 기본 활성화

**트리거 조건**: Frontmatter `tags`에 "api-server" 또는 "api-system"

**해결 방법**:
```markdown
---
tags: ["api-server", "backend"]
---

# API #API

* [REST API Spec](./api/rest-api.md) @type:api !required - REST API 명세
* [GraphQL Schema](./api/graphql.md) @type:api - GraphQL 스키마
```

---

#### 7. specification-needs-tests (⚠️ Warning)

**목적**: 명세 문서는 테스트가 권장됨

**검증 로직**:
```typescript
check: (relationships, metadata) => {
  if (metadata?.type === "specification") {
    return relationships.tests.length > 0;
  }
  return true;
}
```

**메시지**: "Specification documents should have tests"

**활성화**: ❌ 기본 비활성화 (권장 사항)

**활성화 방법**:
```typescript
globalFractalConfig.setRuleEnabled("specification-needs-tests", true);
```

---

#### 8. implementation-needs-specification (⚠️ Warning)

**목적**: 구현 문서는 명세를 참조해야 함

**검증 로직**:
```typescript
check: (relationships, metadata) => {
  if (metadata?.type === "implementation") {
    return relationships.specifications.length > 0;
  }
  return true;
}
```

**메시지**: "Implementation documents should reference specifications"

**활성화**: ✅ 기본 활성화

**트리거 조건**: Frontmatter에 `type: implementation`

**해결 방법**:
```markdown
---
type: implementation
---

# Specifications #Specifications

* [Parser Specification](../specs/parser-spec.md) @type:specification !required
```

---

#### 9. usecase-needs-requirements (⚠️ Warning)

**목적**: UseCases가 있으면 Requirements도 있어야 함 (추적성)

**검증 로직**:
```typescript
check: (relationships, metadata) => {
  if (relationships.useCases.length > 0) {
    return relationships.requirements.length > 0;
  }
  return true;
}
```

**메시지**: "Documents with use cases should also have requirements for traceability"

**활성화**: ✅ 기본 활성화

**이유**: Requirements → UseCases 추적성 보장

**해결 방법**:
```markdown
# Requirements #Requirements

* [User Requirements](./requirements/user.md) @type:requirements !required

# UseCases #UseCases

* [Login Flow](./usecases/login.md) @type:usecase !required
  * Requirement: UR-001 (User authentication)
```

---

### 일반 검증 규칙

#### 10. no-empty-relationships (⚠️ Warning)

**목적**: 관계가 전혀 없는 문서 방지

**검증 로직**:
```typescript
check: (relationships) => {
  const allEmpty = Object.values(relationships).every((items) => items.length === 0);
  return !allEmpty;
}
```

**메시지**: "Document has no relationships defined"

**활성화**: ❌ 기본 비활성화 (너무 엄격함)

**사용 시나리오**: 완전히 고립된 문서 방지

---

## 📊 검증 규칙 상태 요약

| 규칙 이름 | 심각도 | 활성화 | 구현 상태 | 대상 |
|----------|--------|--------|----------|------|
| parent-required | ⚠️ Warning | ✅ Yes | ✅ 완료 | 모든 문서 (Root 제외) |
| parent-single | ⚠️ Warning | ✅ Yes | ✅ 완료 | 모든 문서 |
| children-parent-consistency | ⚠️ Warning | ❌ No | ✅ 완료 | Children 있는 문서 |
| no-circular-dependencies | ❌ Error | ❌ No | ✅ 완료 | Dependencies 있는 문서 |
| feature-needs-requirements | ⚠️ Warning | ✅ Yes | ✅ 완료 | type: feature |
| api-system-needs-docs | ❌ Error | ✅ Yes | ✅ 완료 | tags: api-server |
| specification-needs-tests | ⚠️ Warning | ❌ No | ✅ 완료 | type: specification |
| implementation-needs-specification | ⚠️ Warning | ✅ Yes | ✅ 완료 | type: implementation |
| usecase-needs-requirements | ⚠️ Warning | ✅ Yes | ✅ 완료 | UseCases 있는 문서 |
| no-empty-relationships | ⚠️ Warning | ❌ No | ✅ 완료 | 모든 문서 |

**전체 규칙**: 10개 (100% 구현 완료)
**활성화된 규칙**: 6/10 (60%)
**Error 규칙**: 1개 (api-system-needs-docs)
**Warning 규칙**: 9개
**고급 검증**: 2개 (children-parent-consistency, no-circular-dependencies)

---

## ProgrammaticUsage #ProgrammaticUsage

### 기본 사용

```typescript
import { FractalDocumentAnalyzer } from './FractalDocumentAnalyzer';

const analyzer = new FractalDocumentAnalyzer();
const result = await analyzer.analyze(markdown, filePath);

// 검증 결과 확인
if (result.errors.length > 0) {
  console.error('Validation errors:', result.errors);
}

if (result.warnings.length > 0) {
  console.warn('Validation warnings:', result.warnings);
}
```

---

### 규칙 활성화/비활성화

```typescript
import { globalFractalConfig } from './FractalRelationshipConfig';

// 규칙 비활성화
globalFractalConfig.setRuleEnabled("parent-required", false);

// 규칙 활성화
globalFractalConfig.setRuleEnabled("specification-needs-tests", true);
globalFractalConfig.setRuleEnabled("no-circular-dependencies", true);
```

---

### 커스텀 규칙 추가

```typescript
import { globalFractalConfig } from './FractalRelationshipConfig';

globalFractalConfig.addValidationRule({
  name: "custom-rule",
  check: (relationships, metadata) => {
    // 커스텀 검증 로직
    if (metadata?.status === "production") {
      return relationships.tests.length > 0 &&
             relationships.examples.length > 0;
    }
    return true;
  },
  message: "Production documents must have tests and examples",
  level: "error",
  enabled: true,
});
```

---

### 커스텀 Config 사용

```typescript
import {
  FractalDocumentAnalyzer,
  FractalRelationshipConfigManager,
  DEFAULT_RELATIONSHIP_TYPES,
  DEFAULT_METADATA_PARSERS,
  DEFAULT_VALIDATION_RULES,
} from './FractalDocumentAnalyzer';

// 커스텀 설정 생성
const customRules = [
  ...DEFAULT_VALIDATION_RULES,
  {
    name: "my-custom-rule",
    check: (relationships) => relationships.children.length > 0,
    message: "Every document should have children",
    level: "warning",
    enabled: true,
  },
];

const customConfig = new FractalRelationshipConfigManager(
  DEFAULT_RELATIONSHIP_TYPES,
  DEFAULT_METADATA_PARSERS,
  customRules,
);

// 커스텀 설정으로 analyzer 생성
const analyzer = new FractalDocumentAnalyzer(customConfig);
```

---

## 🧪 테스트 예시

### 테스트 1: Feature 문서 검증

**입력**:
```markdown
---
type: feature
---

# Parent #Parent
* [Core](../README.md)

# Dependencies #Dependencies
* [Spec](./spec.md)
```

**결과**:
```
⚠️  Warning: Feature documents should have requirements
```

---

### 테스트 2: API 시스템 검증

**입력**:
```markdown
---
tags: ["api-server"]
type: implementation
---

# Parent #Parent
* [Core](../README.md)
```

**결과**:
```
❌ Error: API systems should have API documentation
⚠️  Warning: Implementation documents should reference specifications
```

---

### 테스트 3: UseCases 추적성 검증

**입력**:
```markdown
---
type: guide
---

# Parent #Parent
* [Core](../README.md)

# UseCases #UseCases
* [Login](./usecases/login.md)
```

**결과**:
```
⚠️  Warning: Documents with use cases should also have requirements for traceability
```

---

## Troubleshooting #Troubleshooting

### 1. Warning이 너무 많이 발생

**문제**: 모든 문서에 Warning 발생

**해결**:
1. 규칙 비활성화:
   ```typescript
   globalFractalConfig.setRuleEnabled("parent-required", false);
   ```

2. Root 문서 표시:
   ```yaml
   ---
   root: true
   ---
   ```

---

### 2. Error 무시하고 싶음

**문제**: api-system-needs-docs가 너무 엄격함

**해결**:
```typescript
// Error 규칙은 비활성화 권장하지 않음
// 대신 문서 수정
```

```markdown
# API #API

* [Placeholder API](./api/placeholder.md) @type:api - 향후 작성 예정
```

---

### 3. 커스텀 검증 추가

**문제**: 프로젝트별 특수 규칙 필요

**해결**:
```typescript
// 프로젝트별 config 파일 생성
// config/fractal-validation.ts

import { globalFractalConfig } from '@context-action/dependency-linker';

export function setupProjectValidation() {
  globalFractalConfig.addValidationRule({
    name: "project-specific-rule",
    check: (relationships, metadata) => {
      // 프로젝트별 로직
      return true;
    },
    message: "Project-specific validation failed",
    level: "warning",
    enabled: true,
  });
}
```

---

## 🔥 배치 분석 및 고급 검증

### 전체 문서 그래프 분석

비활성화된 고급 검증 규칙을 사용하려면 배치 분석이 필요합니다.

#### 배치 분석 스크립트

```bash
npx ts-node scripts/batch-fractal-validation.ts "docs/**/*.md"
```

**출력 예시**:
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

---

### DocumentLoader 구현

양방향 일관성 검증을 위한 문서 로더:

```typescript
import { readFileSync, existsSync } from "fs";
import { FractalDocumentAnalyzer } from "./FractalDocumentAnalyzer";
import type { DocumentLoader } from "./FractalValidationContext";

const createDocumentLoader = (): DocumentLoader => {
  return async (filePath: string) => {
    if (!existsSync(filePath)) {
      return null;
    }

    const markdown = readFileSync(filePath, "utf-8");
    const analyzer = new FractalDocumentAnalyzer();
    const result = await analyzer.analyze(markdown, filePath);

    return {
      relationships: result.relationships,
      metadata: {
        id: result.id,
        type: result.type,
        status: result.status,
      },
    };
  };
};

// 사용 예제
const loader = createDocumentLoader();
const analyzer = new FractalDocumentAnalyzer(globalFractalConfig, loader);
globalFractalConfig.setRuleEnabled("children-parent-consistency", true);
```

---

### DocumentGraph 구축

순환 의존성 검증을 위한 그래프 구축:

```typescript
import { glob } from "glob";
import { DocumentGraphBuilder } from "./FractalValidationContext";

// 1. 모든 문서 찾기
const files = glob.sync("docs/**/*.md");

// 2. 그래프 구축
const graphBuilder = new DocumentGraphBuilder();
const analyzer = new FractalDocumentAnalyzer();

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

const graph = graphBuilder.getGraph();

// 3. 순환 의존성 검증
for (const [filePath, node] of graph.entries()) {
  const context: ValidationContext = {
    currentFilePath: filePath,
    currentRelationships: node.relationships,
    currentMetadata: node.metadata,
    documentGraph: graph,
  };

  const result = detectCircularDependencies(context);
  if (!result.valid) {
    console.error(`Circular dependency in ${filePath}`);
    result.cycles.forEach(cycle => {
      console.error(`  - ${cycle.join(" → ")}`);
    });
  }
}
```

---

## FutureExpansion #FutureExpansion

### 계획된 검증 규칙

1. **Link 유효성 검증**:
   - 파일 존재 확인 (구현 가능)
   - 외부 링크 접근 가능 여부 (HTTP HEAD 요청)

2. ✅ **순환 참조 검증** (완료):
   - Parent-Children cycle (완료)
   - Dependency cycle (완료)

3. **Traceability Matrix 검증**:
   - Requirements → Specifications
   - Specifications → Implementation
   - Implementation → Tests

4. **Metadata 일관성 검증**:
   - status 값 제한 (draft, stable, deprecated)
   - type 값 제한 (specification, implementation, guide, etc.)
   - version 형식 (semver)

---

## CICDIntegration #CICDIntegration

### GitHub Actions 예시

```yaml
name: Validate Fractal Docs

on: [push, pull_request]

jobs:
  validate:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: npm install
      - run: npm run build
      - run: |
          npx ts-node scripts/validate-all-docs.ts
```

### 검증 스크립트

```typescript
// scripts/validate-all-docs.ts
import { glob } from 'glob';
import { readFileSync } from 'fs';
import { FractalDocumentAnalyzer } from '../src/parsers/markdown/FractalDocumentAnalyzer';

async function validateAll() {
  const files = glob.sync('docs/**/*.md');
  const analyzer = new FractalDocumentAnalyzer();

  let errorCount = 0;
  let warningCount = 0;

  for (const file of files) {
    const markdown = readFileSync(file, 'utf-8');
    const result = await analyzer.analyze(markdown, file);

    if (result.errors.length > 0) {
      console.error(`❌ ${file}:`);
      result.errors.forEach(e => console.error(`  - ${e}`));
      errorCount += result.errors.length;
    }

    if (result.warnings.length > 0) {
      console.warn(`⚠️  ${file}:`);
      result.warnings.forEach(w => console.warn(`  - ${w}`));
      warningCount += result.warnings.length;
    }
  }

  console.log(`\n📊 Summary:`);
  console.log(`Files: ${files.length}`);
  console.log(`Errors: ${errorCount}`);
  console.log(`Warnings: ${warningCount}`);

  process.exit(errorCount > 0 ? 1 : 0);
}

validateAll().catch(console.error);
```

---

*Last Updated: 2025-10-13*
