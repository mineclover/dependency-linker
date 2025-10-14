---
rdfId: dependency-linker/docs/nextFractal/core/tags/validation-rules/integration-guide.md
id: fractal-validation-integration
type: guide
status: stable
version: 1.0.0
---

# Integration Guide

Testing examples, troubleshooting, CI/CD integration, and future expansion plans.

# Parent #Parent

* [Validation Rules](../validation-rules.md) @type:specification - Main validation system

# Dependencies #Dependencies

* [FractalDocumentAnalyzer.ts](../../../../../src/parsers/markdown/FractalDocumentAnalyzer.ts) @type:implementation !required - Document analyzer

---

## Overview #Overview

이 가이드는 검증 시스템의 **실전 통합과 문제 해결**을 다룹니다:

1. **테스트 예시**: 다양한 검증 시나리오
2. **문제 해결**: 일반적인 문제와 해결책
3. **CI/CD 통합**: 자동화된 검증 파이프라인
4. **미래 확장**: 계획된 검증 기능

---

## 테스트 예시 #TestExamples

### 테스트 1: Feature 문서 검증

**입력 문서**:
```markdown
---
type: feature
---

# Parent #Parent
* [Core](../README.md)

# Dependencies #Dependencies
* [Spec](./spec.md)
```

**검증 결과**:
```
⚠️  Warning: Feature documents should have requirements
```

**설명**: `type: feature`인 문서는 Requirements 섹션이 필요합니다.

**수정 방법**:
```markdown
---
type: feature
---

# Parent #Parent
* [Core](../README.md)

# Requirements #Requirements
* [Functional Requirements](./requirements/functional.md) @type:requirements !required

# Dependencies #Dependencies
* [Spec](./spec.md)
```

---

### 테스트 2: API 시스템 검증

**입력 문서**:
```markdown
---
tags: ["api-server"]
type: implementation
---

# Parent #Parent
* [Core](../README.md)
```

**검증 결과**:
```
❌ Error: API systems should have API documentation
⚠️  Warning: Implementation documents should reference specifications
```

**설명**:
- `tags: ["api-server"]`인 문서는 API 섹션 필수 (Error)
- `type: implementation`인 문서는 Specifications 섹션 권장 (Warning)

**수정 방법**:
```markdown
---
tags: ["api-server"]
type: implementation
---

# Parent #Parent
* [Core](../README.md)

# API #API
* [REST API Spec](./api/rest-api.md) @type:api !required

# Specifications #Specifications
* [Design Spec](../specs/design.md) @type:specification !required
```

---

### 테스트 3: UseCases 추적성 검증

**입력 문서**:
```markdown
---
type: guide
---

# Parent #Parent
* [Core](../README.md)

# UseCases #UseCases
* [Login](./usecases/login.md)
```

**검증 결과**:
```
⚠️  Warning: Documents with use cases should also have requirements for traceability
```

**설명**: UseCases가 있으면 Requirements도 있어야 추적성 보장

**수정 방법**:
```markdown
---
type: guide
---

# Parent #Parent
* [Core](../README.md)

# Requirements #Requirements
* [User Requirements](./requirements/user.md) @type:requirements !required

# UseCases #UseCases
* [Login](./usecases/login.md)
```

---

## 문제 해결 #Troubleshooting

### 문제 1: Warning이 너무 많이 발생

**증상**: 모든 문서에서 "Missing parent document" Warning 발생

**원인**:
- Root 문서가 `root: true` 설정을 하지 않음
- 실제로 Parent가 없는 문서들

**해결 방법 A**: Root 문서 표시
```yaml
---
root: true
---
```

**해결 방법 B**: 규칙 비활성화 (권장하지 않음)
```typescript
globalFractalConfig.setRuleEnabled("parent-required", false);
```

**권장**: 방법 A를 사용하여 문서 계층 구조를 명확히 하세요.

---

### 문제 2: Error를 무시하고 싶음

**증상**: `api-system-needs-docs` Error가 너무 엄격함

**원인**: API 시스템 문서에 API 섹션이 없음

**해결 방법 A**: API 문서 추가 (권장)
```markdown
# API #API

* [API Documentation](./api/README.md) @type:api !required - API 명세
```

**해결 방법 B**: Placeholder 문서 생성
```markdown
# API #API

* [API Placeholder](./api/placeholder.md) @type:api - 향후 작성 예정
```

**해결 방법 C**: 규칙 비활성화 (권장하지 않음)
```typescript
globalFractalConfig.setRuleEnabled("api-system-needs-docs", false);
```

**권장**: Error 규칙은 중요한 품질 기준이므로, 문서를 수정하세요.

---

### 문제 3: 커스텀 검증 추가

**시나리오**: 프로젝트별 특수 규칙 필요

**문제**: 기본 검증 규칙이 프로젝트 요구사항을 모두 만족하지 못함

**해결 방법**: 프로젝트별 Config 파일 생성

```typescript
// config/fractal-validation.ts

import { globalFractalConfig } from '@context-action/dependency-linker';

export function setupProjectValidation() {
  // 1. 프로젝트 특화 규칙 추가
  globalFractalConfig.addValidationRule({
    name: "production-needs-review",
    check: (relationships, metadata) => {
      if (metadata?.status === "production") {
        // Production 문서는 review 메타데이터 필요
        return metadata?.reviewed === true;
      }
      return true;
    },
    message: "Production documents must be reviewed",
    level: "error",
    enabled: true,
  });

  // 2. 버전 형식 검증
  globalFractalConfig.addValidationRule({
    name: "valid-version-format",
    check: (relationships, metadata) => {
      if (!metadata?.version) return true;
      return /^\d+\.\d+\.\d+$/.test(metadata.version);
    },
    message: "Version must follow semver format (e.g., 1.0.0)",
    level: "warning",
    enabled: true,
  });

  console.log('Project validation rules configured');
}

// 앱 초기화 시 호출
setupProjectValidation();
```

---

### 문제 4: 양방향 일관성 검증 실패

**증상**: "Bidirectional consistency" 경고 발생

**원인**: Parent와 Children 관계가 양방향으로 일치하지 않음

**예시**:
- Parent 문서가 Child를 Children에 포함
- 하지만 Child 문서는 Parent를 Parent로 참조하지 않음

**해결 방법**:

Parent 문서 (parent.md):
```markdown
# Children #Children
* [Child Document](./child.md)
```

Child 문서 (child.md) - 수정 전:
```markdown
# Parent #Parent
* [Other Document](./other.md)  ❌ 불일치
```

Child 문서 (child.md) - 수정 후:
```markdown
# Parent #Parent
* [Parent Document](./parent.md)  ✅ 일치
```

---

## CI/CD 통합 #CICD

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
        with:
          node-version: '18'
      - run: npm install
      - run: npm run build
      - name: Validate Documentation
        run: |
          npx ts-node scripts/validate-all-docs.ts
      - name: Upload validation report
        if: failure()
        uses: actions/upload-artifact@v3
        with:
          name: validation-report
          path: validation-report.txt
```

### 검증 스크립트

```typescript
// scripts/validate-all-docs.ts
import { glob } from 'glob';
import { readFileSync, writeFileSync } from 'fs';
import { FractalDocumentAnalyzer } from '../src/parsers/markdown/FractalDocumentAnalyzer';

async function validateAll() {
  const files = glob.sync('docs/**/*.md');
  const analyzer = new FractalDocumentAnalyzer();

  let errorCount = 0;
  let warningCount = 0;
  const report: string[] = [];

  for (const file of files) {
    const markdown = readFileSync(file, 'utf-8');
    const result = await analyzer.analyze(markdown, file);

    if (result.errors.length > 0) {
      console.error(`❌ ${file}:`);
      result.errors.forEach(e => {
        console.error(`  - ${e}`);
        report.push(`ERROR: ${file}: ${e}`);
      });
      errorCount += result.errors.length;
    }

    if (result.warnings.length > 0) {
      console.warn(`⚠️  ${file}:`);
      result.warnings.forEach(w => {
        console.warn(`  - ${w}`);
        report.push(`WARNING: ${file}: ${w}`);
      });
      warningCount += result.warnings.length;
    }
  }

  console.log(`\n📊 Summary:`);
  console.log(`Files: ${files.length}`);
  console.log(`Errors: ${errorCount}`);
  console.log(`Warnings: ${warningCount}`);

  // 리포트 저장
  writeFileSync('validation-report.txt', report.join('\n'));

  // Error가 있으면 실패
  process.exit(errorCount > 0 ? 1 : 0);
}

validateAll().catch(console.error);
```

### GitLab CI 예시

```yaml
# .gitlab-ci.yml
stages:
  - validate

validate_docs:
  stage: validate
  image: node:18
  script:
    - npm install
    - npm run build
    - npx ts-node scripts/validate-all-docs.ts
  artifacts:
    when: on_failure
    paths:
      - validation-report.txt
    expire_in: 1 week
  only:
    - merge_requests
    - main
```

### Pre-commit Hook

```bash
#!/bin/bash
# .git/hooks/pre-commit

# 변경된 마크다운 파일만 검증
changed_files=$(git diff --cached --name-only --diff-filter=ACMR | grep '\.md$')

if [ -n "$changed_files" ]; then
  echo "🔍 Validating changed markdown files..."

  for file in $changed_files; do
    npx ts-node scripts/validate-single-doc.ts "$file"
    if [ $? -ne 0 ]; then
      echo "❌ Validation failed for $file"
      echo "Fix validation errors before committing."
      exit 1
    fi
  done

  echo "✅ All changed documents validated successfully"
fi
```

---

## 미래 확장 #FutureExpansion

### 계획된 검증 규칙

#### 1. Link 유효성 검증

**목적**: 파일 링크와 외부 링크의 유효성 검증

**구현 계획**:
```typescript
globalFractalConfig.addValidationRule({
  name: "valid-internal-links",
  check: async (relationships, metadata, context) => {
    for (const link of getAllLinks(relationships)) {
      if (link.startsWith('http')) continue; // 외부 링크는 스킵

      const targetPath = resolvePath(context.currentFilePath, link);
      if (!existsSync(targetPath)) {
        return false;
      }
    }
    return true;
  },
  message: "All internal links must point to existing files",
  level: "error",
  enabled: false,
});
```

**상태**: 📋 계획됨

---

#### 2. 순환 참조 검증 (완료)

**목적**: Dependencies와 Parent-Children 순환 방지

**상태**: ✅ 완료 (FractalValidationContext.ts)
- DFS 알고리즘 사용
- Dependencies 관계 순환 검출
- Parent-Children 관계 순환 검출

---

#### 3. Traceability Matrix 검증

**목적**: 요구사항 추적성 보장

**구현 계획**:
```typescript
// Requirements → Specifications
globalFractalConfig.addValidationRule({
  name: "requirements-have-specifications",
  check: (relationships, metadata) => {
    if (metadata?.type === "requirements") {
      // Requirements 문서는 이를 참조하는 Specification이 있어야 함
      return hasReferringDocuments(relationships, "specification");
    }
    return true;
  },
  message: "Requirements should be referenced by specifications",
  level: "warning",
  enabled: false,
});

// Specifications → Implementation
// Implementation → Tests
// (유사한 규칙들)
```

**상태**: 📋 계획됨

---

#### 4. Metadata 일관성 검증

**목적**: 메타데이터 값 제한 및 형식 검증

**구현 계획**:
```typescript
// Status 값 제한
globalFractalConfig.addValidationRule({
  name: "valid-status-values",
  check: (relationships, metadata) => {
    if (!metadata?.status) return true;
    const validStatuses = ["draft", "review", "stable", "deprecated"];
    return validStatuses.includes(metadata.status);
  },
  message: "Status must be one of: draft, review, stable, deprecated",
  level: "error",
  enabled: false,
});

// Type 값 제한
globalFractalConfig.addValidationRule({
  name: "valid-type-values",
  check: (relationships, metadata) => {
    if (!metadata?.type) return true;
    const validTypes = [
      "specification", "implementation", "guide",
      "feature", "requirements", "api", "test"
    ];
    return validTypes.includes(metadata.type);
  },
  message: "Type must be a recognized document type",
  level: "warning",
  enabled: false,
});

// Version 형식 (semver)
globalFractalConfig.addValidationRule({
  name: "valid-version-format",
  check: (relationships, metadata) => {
    if (!metadata?.version) return true;
    return /^\d+\.\d+\.\d+(-[a-z0-9]+)?$/.test(metadata.version);
  },
  message: "Version must follow semver format (e.g., 1.0.0)",
  level: "warning",
  enabled: false,
});
```

**상태**: 📋 계획됨

---

### 확장 로드맵

| 기능 | 우선순위 | 상태 | 예상 완료 |
|-----|---------|------|----------|
| 순환 참조 검증 | 높음 | ✅ 완료 | 2025-10-13 |
| Link 유효성 검증 | 중간 | 📋 계획됨 | TBD |
| Traceability Matrix | 중간 | 📋 계획됨 | TBD |
| Metadata 일관성 | 낮음 | 📋 계획됨 | TBD |
| 외부 링크 검증 | 낮음 | 💡 아이디어 | TBD |

---

*Last Updated: 2025-10-14*
