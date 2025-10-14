# Fractal CLI Usage Scenarios

프랙탈 CLI의 실전 사용 시나리오입니다.

## Parent #Parent

* [Fractal CLI](../fractal-cli.md) @type:specification - CLI 메인 문서

## Dependencies #Dependencies

* [Commands Reference](./01-commands.md) @type:documentation !required - CLI 명령어 레퍼런스

---

## 💡 실전 사용 시나리오

### 1. 단일 문서 작성 후 검증

```bash
# 1. 문서 작성
vim docs/nextFractal/core/new-feature.md

# 2. 검증
npm run cli -- fractal --validate docs/nextFractal/core/new-feature.md

# 3. 에러 발견 시 수정
vim docs/nextFractal/core/new-feature.md

# 4. 재검증
npm run cli -- fractal --validate docs/nextFractal/core/new-feature.md
```

---

### 2. 문서 관계 시각화

```bash
# 관계 그래프 출력
npm run cli -- fractal --graph docs/nextFractal/overview.md

# JSON으로 저장
npm run cli -- fractal --graph docs/nextFractal/overview.md --format json > graph.json

# JSON 데이터 활용 (jq 사용)
npm run cli -- fractal --graph docs/nextFractal/overview.md --format json | jq '.relationships.children'
```

---

### 3. 전체 문서 구조 검증

```bash
# 1. 전체 디렉토리 검증 (재귀)
npm run cli -- fractal --batch docs/nextFractal --recursive

# 2. 에러/경고 확인

# 3. 특정 디렉토리만 재검증
npm run cli -- fractal --batch docs/nextFractal/core
```

---

### 4. CI/CD 파이프라인 통합

```yaml
# .github/workflows/validate-docs.yml
name: Validate Fractal Documents

on:
  push:
    paths:
      - 'docs/nextFractal/**/*.md'
  pull_request:
    paths:
      - 'docs/nextFractal/**/*.md'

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
      - name: Validate Fractal Documents
        run: npm run cli -- fractal --batch docs/nextFractal --recursive
```

**특징**:
- 문서 변경 시 자동 검증
- 에러 발견 시 CI 실패 (exit code 1)

---

### 5. Pre-commit Hook

```bash
# .husky/pre-commit
#!/bin/sh
. "$(dirname "$0")/_/husky.sh"

# 변경된 .md 파일 검증
CHANGED_DOCS=$(git diff --cached --name-only --diff-filter=ACM | grep "docs/nextFractal/.*\.md$")

if [ -n "$CHANGED_DOCS" ]; then
  echo "🔍 Validating changed fractal documents..."
  for file in $CHANGED_DOCS; do
    npm run cli -- fractal --validate "$file" || exit 1
  done
fi
```

**특징**:
- 커밋 전 자동 검증
- 변경된 문서만 검증 (성능 최적화)

---

*Last Updated: 2025-10-14*
