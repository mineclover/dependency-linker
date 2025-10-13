---
id: "fractal/getting-started/quickstart"
type: "guide"
status: "active"
---

# Quick Start

5분 만에 시작하는 dependency-linker

# Parent #Parent

* [Getting Started](./README.md) - 시작 가이드

# Children #Children

None

# Siblings.Related #Siblings.Related

* [Setup](./setup.md) - 상세 설치 가이드
* [User Guide](../guides/user-guide-complete.md) - 완전한 가이드

---

## Installation

```bash
npm install @context-action/dependency-linker
```

## Basic Usage

```typescript
import { initializeAnalysisSystem, analyzeSingleFile } from '@context-action/dependency-linker';

// 1. Initialize
initializeAnalysisSystem();

// 2. Analyze
const result = await analyzeSingleFile('/path/to/file.ts');

// 3. View results
console.log(`Nodes: ${result.stats.nodesCreated}`);
console.log(`Edges: ${result.stats.edgesCreated}`);
```

## CLI Usage

```bash
# Analyze file
analyze-file /path/to/file.ts

# Analyze project
analyze-file /path/to/project --recursive

# Create namespace
namespace-analyzer create-namespace src -p "src/**/*.ts"

# Analyze namespace
namespace-analyzer analyze src
```

## Next Steps

- [Complete User Guide](../guides/user-guide-complete.md)
- [Best Practices](../guides/best-practices.md)
- [Troubleshooting](../guides/troubleshooting.md)

---

**Last Updated**: 2025-10-13
