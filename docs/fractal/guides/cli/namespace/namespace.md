---
id: "fractal/guides/cli-namespace"
type: "reference"
status: "active"
---

# namespace - 네임스페이스 관리

**명령어**: 네임스페이스 분석, 최적화, 통계

## 개요

`namespace` 명령어는 glob 패턴으로 정의된 파일 그룹(네임스페이스)의 의존성을 분석하고 최적화합니다.

# Parent #Parent

* [Namespace Commands](./README.md) - 네임스페이스 명령어 그룹

# Siblings.Related #Siblings.Related

* [cross-namespace](./cross-namespace.md) - 네임스페이스 간 의존성
* [Analysis Commands](../analysis/README.md) - 파일 분석

---

## 기본 사용법

```bash
npm run cli -- namespace [options]
```

## 옵션

| 옵션 | 설명 | 기본값 |
|------|------|--------|
| `-a, --analyze` | 네임스페이스 분석 | false |
| `-o, --optimize` | 네임스페이스 최적화 | false |
| `-s, --stats` | 네임스페이스 통계 | false |
| `--database <path>` | 데이터베이스 경로 | - |

## 네임스페이스 정의

`.dependency-linker.json` 파일에서 네임스페이스를 정의합니다:

```json
{
  "namespaces": {
    "frontend": {
      "filePatterns": ["src/frontend/**/*.tsx", "src/frontend/**/*.ts"],
      "semanticTags": ["ui", "react", "client"]
    },
    "backend": {
      "filePatterns": ["src/backend/**/*.ts"],
      "semanticTags": ["api", "server", "node"]
    },
    "shared": {
      "filePatterns": ["src/shared/**/*.ts"],
      "semanticTags": ["common", "utility"]
    }
  }
}
```

## 사용 시나리오

### 1. 네임스페이스 분석

```bash
# 모든 네임스페이스 분석
npm run cli -- namespace --analyze

# 특정 네임스페이스 분석
npm run cli -- namespace --analyze --name frontend

# 여러 네임스페이스 분석
npm run cli -- namespace --analyze --name frontend --name backend
```

**출력 예시**:
```
📦 Namespace Analysis: frontend

Configuration:
  File Patterns: src/frontend/**/*.tsx, src/frontend/**/*.ts
  Semantic Tags: ui, react, client

Files Matched:
  Total: 42 files
  TypeScript: 38 files
  TSX: 4 files

Dependency Analysis:
  Internal Dependencies: 156
  External Dependencies: 23
  Cross-namespace Dependencies: 12

Nodes Created:
  Files: 42
  Classes: 28
  Functions: 67
  Interfaces: 15

Edges Created:
  imports_file: 156
  calls: 234
  implements: 15
  type_reference: 89
```

### 2. 네임스페이스 최적화

```bash
# 최적화 제안 생성
npm run cli -- namespace --optimize

# 특정 네임스페이스 최적화
npm run cli -- namespace --optimize --name backend

# 최적화 후 재분석
npm run cli -- namespace --optimize --name frontend && \
npm run cli -- namespace --analyze --name frontend
```

**출력 예시**:
```
🔧 Namespace Optimization: backend

Issues Detected:
  1. Circular Dependencies: 3 detected
     - src/backend/auth/service.ts ↔ src/backend/auth/middleware.ts
     - Suggestion: Extract common interface

  2. Excessive Cross-namespace Imports: 45
     - backend → frontend: 12 (should be 0)
     - Suggestion: Move shared code to 'shared' namespace

  3. Unused Files: 5
     - src/backend/old-api.ts (no references)
     - Suggestion: Remove or archive

Optimization Recommendations:
  ✅ Extract AuthInterface to shared namespace
  ✅ Move utility functions to shared namespace
  ✅ Remove 5 unused files
  ✅ Fix 3 circular dependencies

Estimated Impact:
  - Reduced cross-namespace dependencies: 45 → 12
  - Removed circular dependencies: 3 → 0
  - Code quality score: 72% → 89%
```

### 3. 네임스페이스 통계

```bash
# 전체 통계
npm run cli -- namespace --stats

# 특정 네임스페이스 통계
npm run cli -- namespace --stats --name frontend

# 상세 통계 (JSON)
npm run cli -- namespace --stats --format json
```

**출력 예시**:
```
📊 Namespace Statistics

Total Namespaces: 3

frontend:
  Files: 42
  Lines of Code: 8,234
  Nodes: 110 (Classes: 28, Functions: 67, Interfaces: 15)
  Edges: 494
  Complexity: Medium
  Quality Score: 85%

backend:
  Files: 38
  Lines of Code: 6,789
  Nodes: 95 (Classes: 32, Functions: 48, Interfaces: 15)
  Edges: 412
  Complexity: High
  Quality Score: 72%

shared:
  Files: 15
  Lines of Code: 1,234
  Nodes: 28 (Classes: 8, Functions: 15, Interfaces: 5)
  Edges: 89
  Complexity: Low
  Quality Score: 92%

Cross-namespace Dependencies:
  frontend → backend: 12
  frontend → shared: 45
  backend → shared: 38
  backend → frontend: 3 ⚠️ (architectural violation)

Overall Health:
  Total Dependencies: 98
  Circular Dependencies: 3 ⚠️
  Architectural Violations: 3 ⚠️
  Average Quality Score: 83%
```

## 아키텍처 패턴

### Layered Architecture

```json
{
  "namespaces": {
    "presentation": {
      "filePatterns": ["src/presentation/**/*.ts"],
      "semanticTags": ["ui", "view"]
    },
    "application": {
      "filePatterns": ["src/application/**/*.ts"],
      "semanticTags": ["service", "use-case"]
    },
    "domain": {
      "filePatterns": ["src/domain/**/*.ts"],
      "semanticTags": ["entity", "business-logic"]
    },
    "infrastructure": {
      "filePatterns": ["src/infrastructure/**/*.ts"],
      "semanticTags": ["database", "external"]
    }
  }
}
```

**의존성 규칙**:
- `presentation` → `application` ✅
- `application` → `domain` ✅
- `domain` → (no dependencies) ✅
- `infrastructure` → `domain` ✅

### Feature-based Architecture

```json
{
  "namespaces": {
    "auth": {
      "filePatterns": ["src/features/auth/**/*.ts"],
      "semanticTags": ["authentication", "security"]
    },
    "users": {
      "filePatterns": ["src/features/users/**/*.ts"],
      "semanticTags": ["user-management"]
    },
    "posts": {
      "filePatterns": ["src/features/posts/**/*.ts"],
      "semanticTags": ["content"]
    },
    "common": {
      "filePatterns": ["src/common/**/*.ts"],
      "semanticTags": ["shared", "utility"]
    }
  }
}
```

## 활용 예시

### 코드 품질 관리

```bash
# 주기적 분석 (CI/CD)
npm run cli -- namespace --analyze --stats

# 최적화 리포트
npm run cli -- namespace --optimize --format json > optimization-report.json

# 품질 점수 추적
npm run cli -- namespace --stats --name frontend | grep "Quality Score"
```

### 아키텍처 검증

```bash
# 크로스 네임스페이스 의존성 확인
npm run cli -- cross-namespace --stats

# 순환 의존성 검출
npm run cli -- namespace --optimize | grep "Circular"

# 아키텍처 위반 검출
npm run cli -- cross-namespace --analyze --from backend --to frontend
```

### 리팩토링 계획

```bash
# 1. 현재 상태 분석
npm run cli -- namespace --analyze --name backend --stats

# 2. 최적화 제안 받기
npm run cli -- namespace --optimize --name backend

# 3. 크로스 의존성 확인
npm run cli -- cross-namespace --stats

# 4. 리팩토링 후 재검증
npm run cli -- namespace --analyze --name backend --stats
```

---

**Last Updated**: 2025-10-12
**Command Type**: Namespace Management
**Configuration**: `.dependency-linker.json`
**Architecture Patterns**: Layered, Feature-based, Domain-driven
