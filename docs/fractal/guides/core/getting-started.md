---
rdfId: dependency-linker/docs/fractal/guides/core/getting-started.md
id: "fractal/guides/core/getting-started"
type: "guide"
status: "active"
version: "1.0.0"
---

# Getting Started

**시작하기**: dependency-linker 설치 및 첫 번째 분석

# Parent #Parent

* [Core Guides](./README.md) - 핵심 가이드 카테고리

## 🚀 시작하기

### 1. 설치

```bash
# npm으로 설치
npm install @context-action/dependency-linker

# 또는 yarn으로 설치
yarn add @context-action/dependency-linker

# 또는 pnpm으로 설치
pnpm add @context-action/dependency-linker
```

### 2. 기본 설정

```typescript
// 기본 import
import {
  GraphDatabase,
  analyzeFile,
  InferenceEngine,
  initializeAnalysisSystem
} from '@context-action/dependency-linker';

// 분석 시스템 초기화
initializeAnalysisSystem();
```

### 3. 첫 번째 분석

```typescript
// 간단한 파일 분석
const sourceCode = `
import React from 'react';
import { useState } from 'react';

export const App = () => {
  const [count, setCount] = useState(0);
  return <div>Count: {count}</div>;
};
`;

const result = await analyzeFile(sourceCode, 'typescript', 'src/App.tsx');
console.log(`파싱된 노드: ${result.parseMetadata.nodeCount}개`);
console.log(`실행 시간: ${result.performanceMetrics.totalExecutionTime}ms`);
```

---

## 다음 단계

설치와 첫 번째 분석을 완료했다면:

1. **[Basic Usage](./basic-usage.md)** - 데이터베이스 사용법과 핵심 기능 학습
2. **[Examples](./examples.md)** - 실전 예제로 패턴 익히기
3. **[Features](../features/README.md)** - 고급 기능 탐색

# Dependencies #Dependencies

이 문서는 자기 완결적이며 선행 지식이 필요하지 않습니다.

# Siblings.Related #Siblings.Related

* [Basic Usage](./basic-usage.md) - 핵심 기능 사용법
* [Setup Guide](../../getting-started/setup.md) - 상세 설치 가이드
* [CLI Commands](../cli/commands.md) - CLI 도구 사용법

---

**Last Updated**: 2025-10-12
**Difficulty**: ⭐ Beginner
**Estimated Time**: 10 minutes
