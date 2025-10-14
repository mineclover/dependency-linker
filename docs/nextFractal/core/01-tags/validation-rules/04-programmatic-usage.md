---
rdfId: dependency-linker/docs/nextFractal/core/tags/validation-rules/programmatic-usage.md
id: fractal-validation-programmatic-usage
type: guide
status: stable
version: 1.0.0
---

# Programmatic Usage Guide

Guide for using validation rules programmatically in your code.

# Parent #Parent

* [Validation Rules](../validation-rules.md) @type:specification - Main validation system

# Dependencies #Dependencies

* [FractalRelationshipConfig.ts](../../../../../src/parsers/markdown/FractalRelationshipConfig.ts) @type:implementation !required - Configuration manager
* [FractalDocumentAnalyzer.ts](../../../../../src/parsers/markdown/FractalDocumentAnalyzer.ts) @type:implementation !required - Document analyzer

---

## Overview #Overview

프랙탈 문서 검증 시스템을 프로그래밍 방식으로 사용하는 방법을 설명합니다:

1. **기본 사용법**: 문서 분석 및 검증 결과 확인
2. **규칙 활성화/비활성화**: 프로젝트별 규칙 설정
3. **커스텀 규칙 추가**: 프로젝트 특화 검증 로직
4. **커스텀 Config 사용**: 완전한 설정 제어

---

## 기본 사용법 #BasicUsage

### 문서 분석

```typescript
import { FractalDocumentAnalyzer } from './FractalDocumentAnalyzer';

// Analyzer 생성
const analyzer = new FractalDocumentAnalyzer();

// 문서 분석
const result = await analyzer.analyze(markdown, filePath);

// 검증 결과 확인
if (result.errors.length > 0) {
  console.error('Validation errors:', result.errors);
  // Error 처리 (예: 빌드 실패)
}

if (result.warnings.length > 0) {
  console.warn('Validation warnings:', result.warnings);
  // Warning 처리 (예: 로그 기록)
}

// 성공 시
console.log('Document validated successfully');
console.log('Relationships:', result.relationships);
console.log('Metadata:', result.metadata);
```

### 결과 구조

```typescript
interface AnalysisResult {
  // 관계
  relationships: {
    parent: RelationshipLink[];
    children: RelationshipLink[];
    dependencies: RelationshipLink[];
    specifications: RelationshipLink[];
    // ... 기타 관계 타입
  };

  // 메타데이터
  id?: string;
  type?: string;
  status?: string;
  version?: string;
  metadata?: Record<string, any>;

  // 검증 결과
  errors: string[];
  warnings: string[];
}
```

---

## 규칙 활성화/비활성화 #RuleManagement

### Global Config 사용

```typescript
import { globalFractalConfig } from './FractalRelationshipConfig';

// 규칙 비활성화
globalFractalConfig.setRuleEnabled("parent-required", false);

// 규칙 활성화
globalFractalConfig.setRuleEnabled("specification-needs-tests", true);
globalFractalConfig.setRuleEnabled("no-circular-dependencies", true);

// 규칙 상태 확인
const isEnabled = globalFractalConfig.isRuleEnabled("parent-required");
console.log(`parent-required is ${isEnabled ? 'enabled' : 'disabled'}`);
```

### 프로젝트별 설정 파일

```typescript
// config/validation-rules.ts
import { globalFractalConfig } from '@context-action/dependency-linker';

export function setupValidationRules() {
  // Core 규칙 비활성화 (Root 문서 많은 경우)
  globalFractalConfig.setRuleEnabled("parent-required", false);

  // 엄격한 규칙 활성화 (Production 환경)
  globalFractalConfig.setRuleEnabled("specification-needs-tests", true);
  globalFractalConfig.setRuleEnabled("no-empty-relationships", true);

  console.log('Validation rules configured for production');
}

// 앱 초기화 시
setupValidationRules();
```

---

## 커스텀 규칙 추가 #CustomRules

### 단순 규칙 추가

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

### 복잡한 규칙 예시

```typescript
// 버전 관리 규칙
globalFractalConfig.addValidationRule({
  name: "version-format",
  check: (relationships, metadata) => {
    if (!metadata?.version) return true;

    // Semver 형식 검증
    const semverRegex = /^\d+\.\d+\.\d+(-[a-z0-9]+)?$/;
    return semverRegex.test(metadata.version);
  },
  message: "Version must follow semver format (e.g., 1.0.0 or 1.0.0-beta)",
  level: "warning",
  enabled: true,
});

// 문서 상태 규칙
globalFractalConfig.addValidationRule({
  name: "valid-status",
  check: (relationships, metadata) => {
    if (!metadata?.status) return true;

    const validStatuses = ["draft", "review", "stable", "deprecated"];
    return validStatuses.includes(metadata.status);
  },
  message: "Status must be one of: draft, review, stable, deprecated",
  level: "error",
  enabled: true,
});

// 문서 타입별 Children 규칙
globalFractalConfig.addValidationRule({
  name: "parent-needs-children",
  check: (relationships, metadata) => {
    // Parent 문서는 Children이 있어야 함
    if (metadata?.role === "parent" || metadata?.type === "directory") {
      return relationships.children.length > 0;
    }
    return true;
  },
  message: "Parent documents should have children",
  level: "warning",
  enabled: false, // 기본 비활성화
});
```

---

## 커스텀 Config 사용 #CustomConfig

### 완전한 Config 생성

```typescript
import {
  FractalDocumentAnalyzer,
  FractalRelationshipConfigManager,
  DEFAULT_RELATIONSHIP_TYPES,
  DEFAULT_METADATA_PARSERS,
  DEFAULT_VALIDATION_RULES,
} from './FractalDocumentAnalyzer';

// 커스텀 검증 규칙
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

// 커스텀 Config 생성
const customConfig = new FractalRelationshipConfigManager(
  DEFAULT_RELATIONSHIP_TYPES,
  DEFAULT_METADATA_PARSERS,
  customRules,
);

// 커스텀 Config로 Analyzer 생성
const analyzer = new FractalDocumentAnalyzer(customConfig);
```

### 관계 타입 커스터마이징

```typescript
import { DEFAULT_RELATIONSHIP_TYPES } from './FractalRelationshipConfig';

// 커스텀 관계 타입 추가
const customRelationshipTypes = [
  ...DEFAULT_RELATIONSHIP_TYPES,
  {
    name: "Extends",
    headingPattern: /^#+\s+Extends\s+#Extends$/i,
    description: "Inheritance relationship for components",
  },
  {
    name: "Supersedes",
    headingPattern: /^#+\s+Supersedes\s+#Supersedes$/i,
    description: "Replaces older documents",
  },
];

const customConfig = new FractalRelationshipConfigManager(
  customRelationshipTypes,
  DEFAULT_METADATA_PARSERS,
  DEFAULT_VALIDATION_RULES,
);
```

---

## 실전 사용 패턴 #Patterns

### 패턴 1: CLI 도구 통합

```typescript
// cli/validate-docs.ts
import { glob } from 'glob';
import { readFileSync } from 'fs';
import { FractalDocumentAnalyzer } from '../src/parsers/markdown/FractalDocumentAnalyzer';

async function validateDocs(pattern: string) {
  const files = glob.sync(pattern);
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

  console.log(`\n📊 Summary: ${files.length} files, ${errorCount} errors, ${warningCount} warnings`);
  return errorCount === 0;
}

// 사용
validateDocs('docs/**/*.md').then(success => {
  process.exit(success ? 0 : 1);
});
```

### 패턴 2: Build 플러그인

```typescript
// build/validate-plugin.ts
export function fractalValidationPlugin() {
  return {
    name: 'fractal-validation',
    async buildStart() {
      const analyzer = new FractalDocumentAnalyzer();
      const files = glob.sync('docs/**/*.md');

      for (const file of files) {
        const markdown = readFileSync(file, 'utf-8');
        const result = await analyzer.analyze(markdown, file);

        if (result.errors.length > 0) {
          throw new Error(`Validation failed for ${file}:\n${result.errors.join('\n')}`);
        }
      }
    },
  };
}
```

### 패턴 3: 문서 생성 시 검증

```typescript
// utils/create-doc.ts
import { FractalDocumentAnalyzer } from '../src/parsers/markdown/FractalDocumentAnalyzer';

async function createDocument(template: string, filePath: string) {
  // 템플릿으로 문서 생성
  const markdown = generateFromTemplate(template);

  // 즉시 검증
  const analyzer = new FractalDocumentAnalyzer();
  const result = await analyzer.analyze(markdown, filePath);

  if (result.errors.length > 0) {
    throw new Error(`Invalid document template:\n${result.errors.join('\n')}`);
  }

  // 파일 저장
  writeFileSync(filePath, markdown);
  console.log(`✅ Created validated document: ${filePath}`);
}
```

---

*Last Updated: 2025-10-14*
