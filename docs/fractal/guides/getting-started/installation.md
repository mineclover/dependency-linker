---
id: "fractal/guides/getting-started/installation"
type: "guide"
status: "active"
---

# Installation

**설치**: Dependency Linker 패키지 설치 및 초기 import 설정

# Parent #Parent

* [Getting Started](./README.md) - 시작하기 가이드

# Siblings.Related #Siblings.Related

* [First Analysis](./first-analysis.md) - 다음 단계: 첫 분석
* [Basic Configuration](./basic-configuration.md) - 기본 설정

---

## Package Installation

### Using npm

```bash
npm install @context-action/dependency-linker
```

### Using yarn

```bash
yarn add @context-action/dependency-linker
```

### Using pnpm

```bash
pnpm add @context-action/dependency-linker
```

---

## System Requirements

- **Node.js**: 18.0.0 or higher
- **TypeScript**: 5.0.0 or higher (if using TypeScript)
- **Memory**: Minimum 2GB RAM
- **Disk Space**: ~50MB for package + dependencies

---

## Basic Import

### ESM (Recommended)

```typescript
import {
  GraphDatabase,
  analyzeFile,
  InferenceEngine,
  initializeAnalysisSystem
} from '@context-action/dependency-linker';

// Initialize analysis system
initializeAnalysisSystem();
```

### CommonJS

```javascript
const {
  GraphDatabase,
  analyzeFile,
  InferenceEngine,
  initializeAnalysisSystem
} = require('@context-action/dependency-linker');

// Initialize analysis system
initializeAnalysisSystem();
```

---

## Verify Installation

Create a test file to verify installation:

```typescript
// test-installation.ts
import { initializeAnalysisSystem } from '@context-action/dependency-linker';

console.log('🔍 Testing Dependency Linker installation...');

try {
  initializeAnalysisSystem();
  console.log('✅ Installation successful!');
} catch (error) {
  console.error('❌ Installation failed:', error);
}
```

Run the test:

```bash
npx ts-node test-installation.ts
# Expected output: ✅ Installation successful!
```

---

## Next Steps

After successful installation:

1. **[First Analysis](./first-analysis.md)** - Run your first file analysis
2. **[Basic Configuration](./basic-configuration.md)** - Set up project configuration

---

## Troubleshooting

### Issue: Module not found

**Symptom**: `Error: Cannot find module '@context-action/dependency-linker'`

**Solution**:
```bash
# Clear npm cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Issue: TypeScript errors

**Symptom**: Type errors during import

**Solution**:
```bash
# Ensure TypeScript version >= 5.0
npm install -D typescript@latest
```

### Issue: Permission denied

**Symptom**: `EACCES: permission denied`

**Solution**:
```bash
# Use sudo (not recommended) or fix npm permissions
npm config set prefix ~/.npm-global
export PATH=~/.npm-global/bin:$PATH
```

---

**Last Updated**: 2025-10-13
**Installation Time**: 2-5 minutes
**Next**: [First Analysis](./first-analysis.md)
