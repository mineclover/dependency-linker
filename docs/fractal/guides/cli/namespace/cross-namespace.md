---
id: "fractal/guides/cli-cross-namespace"
type: "reference"
status: "active"
---

# cross-namespace - 크로스 네임스페이스 의존성 분석

**명령어**: 네임스페이스 간 의존성 추적 및 검증

## 개요

`cross-namespace` 명령어는 서로 다른 네임스페이스 간의 의존성 관계를 분석하여 아키텍처 위반을 검출합니다.

# Parent #Parent

* [Namespace Commands](./README.md) - 네임스페이스 명령어 그룹

# Siblings.Related #Siblings.Related

* [namespace](./namespace.md) - 네임스페이스 관리
* [Inference Commands](../inference/README.md) - 의존성 추론

---

## 기본 사용법

```bash
npm run cli -- cross-namespace [options]
```

## 옵션

| 옵션 | 설명 | 기본값 |
|------|------|--------|
| `-a, --analyze` | 네임스페이스 간 의존성 분석 | false |
| `-s, --source <namespace>` | 소스 네임스페이스 | - |
| `-t, --target <namespace>` | 대상 네임스페이스 | - |
| `--database <path>` | 데이터베이스 경로 | - |

## 사용 시나리오

### 1. 네임스페이스 간 의존성 분석

```bash
# 두 네임스페이스 간 의존성
npm run cli -- cross-namespace --analyze frontend backend

# 특정 방향 의존성만 확인
npm run cli -- cross-namespace --from backend --to frontend

# 양방향 의존성 확인
npm run cli -- cross-namespace --from backend --to frontend && \
npm run cli -- cross-namespace --from frontend --to backend
```

**출력 예시**:
```
🔗 Cross-Namespace Dependencies: backend → frontend

Total Dependencies: 12

Direct File Dependencies:
  src/backend/auth/controller.ts → src/frontend/types/auth.ts
  src/backend/user/service.ts → src/frontend/components/User.tsx
  ... (10 more)

Dependency Types:
  import: 8
  type_reference: 3
  re-export: 1

⚠️  Architecture Violation Detected!
  Rule: Backend should not depend on Frontend
  Severity: High
  Impact: Tight coupling, deployment issues

Recommendations:
  1. Move shared types to 'shared' namespace
  2. Use DTOs for backend-frontend communication
  3. Implement proper API contracts
```

### 2. 순환 의존성 검출

```bash
# 전체 순환 의존성 검출
npm run cli -- cross-namespace --circular

# 특정 네임스페이스 포함 순환 의존성
npm run cli -- cross-namespace --circular --namespace backend

# 상세 순환 경로 표시
npm run cli -- cross-namespace --circular --verbose
```

**출력 예시**:
```
🔄 Circular Dependencies Detected: 3

1. auth ↔ users
   Path: auth/service.ts → users/repository.ts → auth/types.ts
   Length: 3 hops
   Severity: Medium

2. posts ↔ comments
   Path: posts/model.ts → comments/service.ts → posts/types.ts
   Length: 3 hops
   Severity: Medium

3. backend ↔ shared
   Path: backend/utils.ts → shared/types.ts → backend/constants.ts
   Length: 3 hops
   Severity: Low

Total Affected Files: 9
Total Affected Namespaces: 5

Recommended Actions:
  1. Extract common interfaces
  2. Use dependency injection
  3. Implement mediator pattern
```

### 3. 의존성 통계

```bash
# 전체 크로스 의존성 통계
npm run cli -- cross-namespace --stats

# 특정 네임스페이스 기준 통계
npm run cli -- cross-namespace --stats --namespace backend

# JSON 형식으로 통계
npm run cli -- cross-namespace --stats --format json
```

**출력 예시**:
```
📊 Cross-Namespace Dependency Statistics

Total Namespaces: 5
Total Cross-namespace Dependencies: 127

By Source Namespace:
  frontend → backend: 12
  frontend → shared: 45
  backend → shared: 38
  auth → users: 15
  posts → comments: 17

By Dependency Type:
  import: 89 (70%)
  type_reference: 28 (22%)
  re-export: 10 (8%)

Dependency Density:
  frontend: High (57 outgoing)
  backend: Medium (38 outgoing)
  shared: Low (0 outgoing)
  auth: Medium (15 outgoing)
  posts: Medium (17 outgoing)

Architecture Health:
  Violations: 12 ⚠️
  Circular Dependencies: 3 ⚠️
  Proper Dependencies: 112 ✅
  Health Score: 88%
```

### 4. 의존성 그래프 생성

```bash
# SVG 그래프 생성
npm run cli -- cross-namespace --graph --format svg --output deps.svg

# HTML 인터랙티브 그래프
npm run cli -- cross-namespace --graph --format html --output deps.html

# JSON 데이터
npm run cli -- cross-namespace --graph --format json --output deps.json

# Graphviz DOT 형식
npm run cli -- cross-namespace --graph --format dot --output deps.dot
```

**HTML 그래프 예시**:
```html
<!DOCTYPE html>
<html>
<body>
  <div id="graph">
    <!-- Interactive force-directed graph -->
    <svg>
      <!-- Nodes: Namespaces -->
      <circle cx="100" cy="100" r="30" fill="blue" />
      <text x="100" y="105">frontend</text>

      <!-- Edges: Dependencies -->
      <line x1="100" y1="100" x2="200" y2="100" stroke="gray" />
      <text x="150" y="95">12 deps</text>
    </svg>
  </div>
</body>
</html>
```

## 아키텍처 검증 패턴

### Clean Architecture 검증

```bash
# Domain 레이어 순수성 검증 (의존성 없어야 함)
npm run cli -- cross-namespace --from domain --stats
# Expected: 0 outgoing dependencies

# Application이 Domain만 의존하는지 검증
npm run cli -- cross-namespace --from application --to domain --stats
npm run cli -- cross-namespace --from application --to infrastructure --stats
# Expected: 0 to infrastructure

# Presentation의 의존성 검증
npm run cli -- cross-namespace --from presentation --to domain --stats
# Expected: 0 (should go through application)
```

### Microservices 경계 검증

```bash
# 서비스 간 의존성 검증
npm run cli -- cross-namespace --from auth-service --to user-service --stats
# Expected: Only through API contracts

# 순환 의존성 검출 (서비스 간 없어야 함)
npm run cli -- cross-namespace --circular --namespace auth-service
# Expected: 0 circular dependencies
```

### Feature Module 독립성

```bash
# Feature 간 의존성 확인
npm run cli -- cross-namespace --analyze feature-a feature-b

# Common 모듈만 의존해야 함
npm run cli -- cross-namespace --from feature-a --stats | grep -v "common"
# Expected: No dependencies except to common
```

## CI/CD 통합

### Pre-commit Hook

```bash
#!/bin/bash
# .git/hooks/pre-commit

# 순환 의존성 검출
CIRCULAR=$(npm run cli -- cross-namespace --circular --quiet)
if [ -n "$CIRCULAR" ]; then
  echo "❌ Circular dependencies detected!"
  echo "$CIRCULAR"
  exit 1
fi

# 아키텍처 위반 검출
VIOLATIONS=$(npm run cli -- cross-namespace --stats | grep "Violations:" | awk '{print $2}')
if [ "$VIOLATIONS" -gt 0 ]; then
  echo "⚠️  Architecture violations: $VIOLATIONS"
  exit 1
fi

echo "✅ Dependency checks passed"
```

### Pull Request 검증

```yaml
# .github/workflows/pr-check.yml
name: Dependency Check
on: [pull_request]

jobs:
  check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - run: npm install
      - name: Check Cross-namespace Dependencies
        run: |
          npm run cli -- cross-namespace --stats --format json > deps.json
          node scripts/validate-architecture.js deps.json
```

### 정기 리포트

```bash
#!/bin/bash
# scripts/weekly-dependency-report.sh

DATE=$(date +%Y-%m-%d)
REPORT_DIR="reports/$DATE"
mkdir -p "$REPORT_DIR"

# 통계 리포트
npm run cli -- cross-namespace --stats > "$REPORT_DIR/stats.txt"

# 그래프 생성
npm run cli -- cross-namespace --graph --format svg --output "$REPORT_DIR/graph.svg"

# 순환 의존성 리포트
npm run cli -- cross-namespace --circular > "$REPORT_DIR/circular.txt"

echo "Report generated: $REPORT_DIR"
```

## 활용 예시

### 리팩토링 영향 분석

```bash
# 변경 전 의존성 저장
npm run cli -- cross-namespace --stats --format json > before.json

# 리팩토링 작업...

# 변경 후 비교
npm run cli -- cross-namespace --stats --format json > after.json
diff before.json after.json
```

### 모듈 분리 계획

```bash
# 1. 현재 의존성 파악
npm run cli -- cross-namespace --from old-module --stats

# 2. 순환 의존성 확인
npm run cli -- cross-namespace --circular --namespace old-module

# 3. 의존성 그래프 시각화
npm run cli -- cross-namespace --graph --format html --output analysis.html

# 4. 분리 후 검증
npm run cli -- cross-namespace --from new-module-a --to new-module-b
```

---

**Last Updated**: 2025-10-12
**Command Type**: Cross-namespace Analysis
**Architecture Validation**: Clean Architecture, Microservices, Feature Modules
**Output Formats**: text, json, svg, html, dot
