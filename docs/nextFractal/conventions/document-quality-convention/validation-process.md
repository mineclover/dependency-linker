---
rdfId: dependency-linker/docs/nextFractal/conventions/document-quality-convention/validation-process.md
id: document-quality-validation-process
type: specification
status: stable
version: 1.0.0
---

# 4. Validation Process (검증 프로세스) #ValidationProcess

### 4.1 Pre-commit Hook

**목적**: 문서 커밋 전 자동 검증

**설정**:
```bash
# .husky/pre-commit
#!/bin/sh
npm run lint:docs
```

**린트 스크립트** (package.json):
```json
{
  "scripts": {
    "lint:docs": "node scripts/lint-fractal-docs.sh",
    "lint:docs:fix": "node scripts/lint-fractal-docs.sh --fix"
  }
}
```

**검증 순서**:
```
1. Format Validation (에러 시 중단)
   ↓
2. Auto-fix 실행 (--fix 옵션 시)
   ↓
3. Lint Check (경고만 출력, 커밋 진행)
```

---

### 4.2 CI/CD Integration

**GitHub Actions 예시**:
```yaml
name: Document Quality Check

on:
  pull_request:
    paths:
      - 'docs/**/*.md'

jobs:
  lint-docs:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3

      - name: Setup Node
        uses: actions/setup-node@v3
        with:
          node-version: '18'

      - name: Install dependencies
        run: npm ci

      - name: Build CLI
        run: npm run build

      - name: Format Validation
        run: npm run cli -- fractal --batch docs/nextFractal --recursive

      - name: Section Complexity Check
        run: npm run check:section-complexity:batch docs/nextFractal --recursive

      - name: Health Check
        run: npm run cli -- fractal --health-check docs/nextFractal --recursive

      - name: Comment Results
        uses: actions/github-script@v6
        with:
          script: |
            // PR에 검증 결과 코멘트
```

---

### 4.3 Validation Levels

**3단계 엄격도**:

| Level | Format | Auto-fix | Lint | 용도 |
|-------|--------|----------|------|------|
| **Strict** | 필수 | 불가 | 필수 | Production |
| **Standard** | 필수 | 가능 | 경고 | Development |
| **Relaxed** | 경고 | 가능 | 선택 | Draft/Experiment |

**설정 예시**:
```bash
# Strict mode (CI/CD)
npm run cli -- fractal --validate docs/ --strict --no-fix

# Standard mode (로컬 개발)
npm run cli -- fractal --validate docs/ --fix

# Relaxed mode (초안 작성)
npm run cli -- fractal --validate docs/ --relaxed
```
