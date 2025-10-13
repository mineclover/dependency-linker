---
id: "fractal/guides/features/namespace"
type: "guide"
status: "active"
---

# Namespace Guide

**Namespace 시스템**: Glob 기반 파일 조직화 및 배치 분석

# Parent #Parent

* [Feature Guides](./README.md) - 기능별 가이드 카테고리

## 📁 Namespace 설정

### 1. 설정 파일 생성

`deps.config.json` 파일을 생성합니다:

```json
{
  "namespaces": {
    "source": {
      "projectName": "my-project",
      "filePatterns": ["src/**/*.ts", "src/**/*.tsx"],
      "excludePatterns": ["src/**/*.test.ts", "src/**/*.spec.ts"],
      "description": "Source code files",
      "semanticTags": ["source", "production"],
      "scenarios": ["basic-structure", "file-dependency"]
    },
    "tests": {
      "filePatterns": ["tests/**/*.ts", "**/*.test.ts", "**/*.spec.ts"],
      "excludePatterns": ["node_modules/**"],
      "description": "Test files",
      "semanticTags": ["test", "quality-assurance"],
      "scenarios": ["method-analysis", "symbol-dependency"]
    },
    "docs": {
      "filePatterns": ["docs/**/*.md", "README.md"],
      "description": "Documentation files",
      "semanticTags": ["documentation", "markdown"]
    }
  },
  "default": "source"
}
```

### 2. 프로그래밍 방식 설정

```typescript
import { ConfigManager } from '@context-action/dependency-linker';

const configManager = new ConfigManager();

// 네임스페이스 설정
await configManager.setNamespaceConfig('source', {
  projectName: 'my-project',
  filePatterns: ['src/**/*.ts', 'src/**/*.tsx'],
  excludePatterns: ['src/**/*.test.ts'],
  semanticTags: ['source', 'production'],
  scenarios: ['basic-structure', 'file-dependency']
}, 'deps.config.json');

console.log('✅ 네임스페이스 설정 완료');
```

### 3. CLI 사용

```bash
# 네임스페이스 목록 조회
npm run cli namespace list

# 특정 네임스페이스 분석
npm run cli analyze-namespace --namespace=source

# 모든 네임스페이스 분석
npm run cli analyze-all

# 크로스 네임스페이스 의존성 분석
npm run cli cross-namespace --detailed
```

### 4. 네임스페이스 분석

```typescript
import { NamespaceDependencyAnalyzer } from '@context-action/dependency-linker';

const analyzer = new NamespaceDependencyAnalyzer();

// 특정 네임스페이스 분석
const result = await analyzer.analyzeNamespace('source', {
  baseDir: './src',
  configPath: './deps.config.json'
});

console.log(`분석된 파일: ${result.files.length}개`);
console.log(`발견된 관계: ${result.graph.edges.size}개`);
```

---

## 활용 패턴

### Monorepo 구조
각 패키지를 별도 네임스페이스로 관리하여 패키지 간 의존성을 명확히 추적

### 계층형 아키텍처
도메인, 애플리케이션, 인프라 레이어를 네임스페이스로 분리하여 계층 규칙 검증

### 멀티 프레임워크
React, Vue, Angular 등 프레임워크별 네임스페이스로 기술 스택 분리 관리

# Dependencies #Dependencies

* [Core Guides](../core/README.md) - 기본 사용법 이해 필요
* [Core Systems](../../systems/README.md) - 시스템 아키텍처 이해 권장

# Siblings.Related #Siblings.Related

* [Inference Engine](./inference.md) - 의존성 추론
* [Symbol Analysis](./symbol-analysis.md) - 심볼 수준 분석
* [CLI Commands](../cli/commands.md) - CLI 사용법

---

**Last Updated**: 2025-10-12
**Difficulty**: ⭐⭐ Intermediate
**Estimated Time**: 20 minutes
