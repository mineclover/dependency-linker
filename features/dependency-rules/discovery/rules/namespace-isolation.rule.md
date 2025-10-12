---
id: dependency-rules/discovery/rules/namespace-isolation
type: rule
status: active
severity: warning
---

# Namespace Isolation Rule

> 네임스페이스 간 의존성을 제한하여 모듈 경계를 명확히 합니다

---

## 📍 위치 #Location

**Features** › Dependency Rules › Discovery › Rules › **Namespace Isolation**

## 🔼 상위 문서 #Parent

* [Rules Catalog](./README.md)
  * @catalog
  * 모든 룰 정의의 인덱스

## 📝 개요 #Overview

### 목적

네임스페이스 간 의존성을 제한하여 모듈 간 결합도를 낮추고 아키텍처 경계를 유지합니다.

**네임스페이스 격리란?**
```
┌──────────────┐     ┌──────────────┐
│   source     │────▶│    tests     │  (허용: 테스트 → 소스)
└──────────────┘     └──────────────┘
       ▲                     │
       └─────────────────────┘        (금지: 소스 → 테스트)

┌──────────────┐     ┌──────────────┐
│     docs     │     │   configs    │  (격리: 서로 독립)
└──────────────┘     └──────────────┘
```

**위반 시 문제점**:

- 🟡 **모듈 경계 침식**: 네임스페이스의 목적이 불명확
- 🟡 **순환 의존성**: 네임스페이스 간 양방향 의존
- 🟡 **배포 복잡도**: 독립 배포 불가능
- 🟡 **재사용 어려움**: 특정 네임스페이스에 강하게 결합

### 적용 범위

- ✅ 네임스페이스 간 파일 의존성
- ✅ 크로스 네임스페이스 의존성
- ✅ 심볼 레벨 의존성
- ❌ 네임스페이스 내부 의존성

---

## 🔗 의존성 #Dependencies

### Namespace System

* [Namespace Management](../../../namespace-management/)
  * @feature
  * #uses
  * !required
  * 네임스페이스 정의 및 관리

### Cross-Namespace Dependencies

* [Cross-Namespace Dependencies](../../../cross-namespace/)
  * @feature
  * #uses
  * !required
  * 크로스 네임스페이스 의존성 추적

### GraphDB

* [NamespaceGraphDB](../../../../src/namespace/NamespaceGraphDB.ts)
  * @code
  * #uses
  * !required
  * 네임스페이스 메타데이터가 포함된 엣지 쿼리

---

## 📄 내용 #Content

### 룰 정의

**규칙**: 네임스페이스 간 의존성은 명시적으로 허용된 방향으로만 발생해야 합니다.

**형식적 정의**:
```
∀ namespaces N1, N2:
  depends(N1 → N2) ⇒ allowed(N1, N2)
```

**dependency-linker 네임스페이스 구조**:
```yaml
source:
  patterns: ["src/**/*.ts"]
  role: 프로덕션 코드
  dependencies: []  # 다른 네임스페이스 의존 금지

tests:
  patterns: ["tests/**/*.ts"]
  role: 테스트 코드
  dependencies: ["source"]  # source만 의존 허용

docs:
  patterns: ["docs/**/*.md", "*.md"]
  role: 문서
  dependencies: []  # 독립적

configs:
  patterns: ["*.config.*", "tsconfig.json"]
  role: 설정 파일
  dependencies: []  # 독립적
```

### 검증 방법

#### 네임스페이스 의존성 정의 파일

```json
// .dependency-linker/namespace-rules.json
{
  "namespaces": {
    "source": {
      "allowedDependencies": [],
      "isolation": "strict"
    },
    "tests": {
      "allowedDependencies": ["source"],
      "isolation": "relaxed"
    },
    "docs": {
      "allowedDependencies": [],
      "isolation": "strict"
    },
    "configs": {
      "allowedDependencies": [],
      "isolation": "strict"
    }
  },
  "globalExceptions": [
    {
      "from": "tests",
      "to": "configs",
      "reason": "Tests need to load test configs",
      "patterns": ["tests/**/*.test.ts"]
    }
  ]
}
```

#### 검증 알고리즘

```typescript
function validateNamespaceIsolation(): RuleViolation[] {
  const rules = loadNamespaceRules();
  const violations: RuleViolation[] = [];

  // 1. NamespaceGraphDB에서 크로스 네임스페이스 의존성 조회
  const crossDeps = db.getCrossNamespaceDependencies();

  // 2. 각 의존성에 대해 허용 여부 검증
  for (const dep of crossDeps) {
    const sourceNs = dep.sourceNamespace;
    const targetNs = dep.targetNamespace;

    // 허용된 의존성인지 확인
    const allowed = rules.namespaces[sourceNs]?.allowedDependencies.includes(targetNs);

    // 전역 예외 확인
    const isException = rules.globalExceptions.some(ex =>
      ex.from === sourceNs &&
      ex.to === targetNs &&
      matchesPattern(dep.sourceFile, ex.patterns)
    );

    if (!allowed && !isException) {
      violations.push({
        sourceFile: dep.sourceFile,
        targetFile: dep.targetFile,
        sourceNamespace: sourceNs,
        targetNamespace: targetNs,
        message: `Namespace isolation violated: ${sourceNs} → ${targetNs}`,
        edgeType: dep.edgeType
      });
    }
  }

  return violations;
}
```

### 위반 보고 포맷

```json
{
  "ruleId": "namespace-isolation",
  "severity": "warning",
  "violations": [
    {
      "sourceFile": "src/parsers/TypeScriptParser.ts",
      "targetFile": "tests/fixtures/sample.ts",
      "sourceNamespace": "source",
      "targetNamespace": "tests",
      "edgeType": "imports_file",
      "message": "Namespace isolation violated: source → tests",
      "suggestion": "Production code should not depend on test files"
    }
  ]
}
```

### 예외 사항

#### 1. 테스트가 소스 의존 (허용)
```typescript
// tests/unit/parser.test.ts
import { TypeScriptParser } from '../../src/parsers/TypeScriptParser';
// ✅ 허용: tests → source
```

#### 2. 소스가 테스트 의존 (금지)
```typescript
// src/parsers/TypeScriptParser.ts
import { testFixture } from '../../tests/fixtures/sample';
// ❌ 금지: source → tests
```

#### 3. 문서가 소스 참조 (검토 중)
```markdown
<!-- docs/api.md -->
See [TypeScriptParser](../src/parsers/TypeScriptParser.ts)
```
- **현재**: 의존성으로 간주 안 됨 (마크다운 링크)
- **Phase 2**: 문서 → 소스 의존성 추적 및 검증 검토

#### 4. 설정 파일 간 의존 (허용 고려)
```typescript
// tsconfig.json
{
  "extends": "./tsconfig.base.json"
}
// configs 네임스페이스 내부 의존은 허용
```

### 네임스페이스 격리 전략

#### Strict Isolation (엄격한 격리)
```yaml
source:
  isolation: strict
  allowedDependencies: []

# 장점: 최대 독립성
# 단점: 공유 코드 관리 복잡
```

#### Relaxed Isolation (완화된 격리)
```yaml
source:
  isolation: relaxed
  allowedDependencies: ["utils", "types"]

# 장점: 공유 코드 재사용
# 단점: 결합도 증가 가능
```

#### Layer-based Isolation (레이어 기반)
```yaml
# Layer Direction Rule과 조합
presentation:
  allowedDependencies: ["application", "domain"]

application:
  allowedDependencies: ["domain"]

domain:
  allowedDependencies: []
```

### 실전 예시

#### 검출 예상 위반

```yaml
Violation 1:
  source: src/database/GraphDatabase.ts (source)
  target: tests/helpers/db-setup.ts (tests)
  reason: 프로덕션 코드가 테스트 헬퍼 의존
  fix: db-setup 로직을 src/utils/로 이동

Violation 2:
  source: src/cli/main.ts (source)
  target: docs/cli-usage.md (docs)
  reason: 소스 코드가 문서 의존 (마크다운 import)
  fix: 문서 경로를 상수로 관리하거나 제거

Violation 3:
  source: configs/jest.config.js (configs)
  target: src/utils/test-utils.ts (source)
  reason: 설정이 소스 코드 의존
  fix: test-utils를 configs/test-utils.js로 이동
```

### Monorepo 시나리오

```yaml
# 패키지별 네임스페이스
packages/core:
  allowedDependencies: []

packages/ui:
  allowedDependencies: ["packages/core"]

packages/api:
  allowedDependencies: ["packages/core"]

# 규칙: ui와 api는 서로 의존 금지
```

### 수정 제안 (Phase 3)

1. **공유 네임스페이스 추가**
   ```yaml
   # source와 tests 모두 의존 가능한 shared 추가
   shared:
     patterns: ["src/shared/**"]
     allowedDependencies: []
   ```

2. **파일 이동**
   ```bash
   # 위반 파일을 허용된 네임스페이스로 이동
   mv tests/helpers/db-setup.ts src/utils/db-setup.ts
   ```

3. **예외 추가** (최후 수단)
   ```json
   {
     "from": "source",
     "to": "tests",
     "reason": "Legacy dependency, will be refactored",
     "deadline": "2025-12-31"
   }
   ```

### 성능 고려사항

- **크로스 의존성 쿼리**: O(E) where E = 크로스 네임스페이스 엣지 수
- **규칙 검증**: O(V) where V = 위반 수
- **전체**: O(E + V)
- **대규모 프로젝트**: 네임스페이스 메타데이터 인덱싱 필요

### 점진적 적용 전략

```yaml
Phase 1: 경고만
  severity: warning
  action: report

Phase 2: 신규 코드만 강제
  severity: error
  scope: "git diff --name-only"

Phase 3: 전체 강제
  severity: error
  scope: all
  exceptions: legacy.json
```

---

## 🔍 메타 #Meta

**생성**: 2025-10-12
**심각도**: 🟡 Warning
**적용 범위**: namespace, file
**실행 시점**: pre-commit, ci
**태그**: `namespace`, `isolation`, `module-boundaries`

