---
id: dependency-rules/discovery/rules/layer-direction
type: rule
status: active
severity: warning
---

# Layer Direction Rule

> 아키텍처 레이어 간 의존성 방향을 강제하여 계층 구조를 유지합니다

---

## 📍 위치 #Location

**Features** › Dependency Rules › Discovery › Rules › **Layer Direction**

## 🔼 상위 문서 #Parent

* [Rules Catalog](./README.md)
  * @catalog
  * 모든 룰 정의의 인덱스

## 📝 개요 #Overview

### 목적

소프트웨어 아키텍처의 레이어 구조를 유지하기 위해 레이어 간 의존성 방향을 강제합니다.

**레이어 아키텍처란?**
```
┌─────────────────┐
│   Presentation  │ (UI, CLI)
├─────────────────┤
│   Application   │ (Use Cases, Services)
├─────────────────┤
│     Domain      │ (Business Logic)
├─────────────────┤
│  Infrastructure │ (Database, External APIs)
└─────────────────┘

규칙: 상위 레이어 → 하위 레이어 의존 (역방향 금지)
```

**위반 시 문제점**:

- 🟡 **아키텍처 침식**: 레이어 경계가 무너짐
- 🟡 **테스트 어려움**: 하위 레이어가 상위 레이어 의존 시 단위 테스트 불가
- 🟡 **재사용성 저하**: 도메인 로직이 특정 UI에 의존
- 🟡 **유지보수 복잡도**: 변경 영향 범위 예측 어려움

### 적용 범위

- ✅ 파일 레벨 의존성
- ✅ 심볼 레벨 의존성
- ✅ 레이어가 명확한 프로젝트
- ❌ 레이어 구조가 없는 평면적 프로젝트

---

## 🔗 의존성 #Dependencies

### Namespace System

* [Namespace Management](../../../namespace-management/)
  * @feature
  * #uses
  * !required
  * 레이어를 네임스페이스로 매핑

### GraphDB 쿼리

* [GraphDatabase](../../../../src/database/GraphDatabase.ts)
  * @code
  * #uses
  * !required
  * 네임스페이스 간 의존성 쿼리

### 시나리오

* [cross-namespace](../../../cross-namespace/)
  * @feature
  * #applies-to
  * 크로스 네임스페이스 의존성 분석

---

## 📄 내용 #Content

### 룰 정의

**규칙**: 정의된 레이어 순서에서 상위 레이어는 하위 레이어에만 의존할 수 있습니다.

**형식적 정의**:
```
레이어 순서: L1 > L2 > L3 > L4

∀ files A ∈ Li, B ∈ Lj:
  depends(A → B) ⇒ i < j  (i가 j보다 상위 레이어)
```

**레이어 매핑 (dependency-linker 프로젝트)**:
```yaml
Layer 1 (최상위):
  cli: src/cli/**

Layer 2:
  api: src/api/**
  namespace: src/namespace/**

Layer 3:
  core: src/core/**
  parsers: src/parsers/**
  scenarios: src/scenarios/**

Layer 4:
  database: src/database/**
  graph: src/graph/**

Layer 5 (최하위):
  utils: src/utils/**
  types: src/types/**
```

### 검증 방법

#### 레이어 정의 파일

```json
// .dependency-linker/layers.json
{
  "layers": [
    {
      "name": "cli",
      "level": 1,
      "patterns": ["src/cli/**"]
    },
    {
      "name": "api",
      "level": 2,
      "patterns": ["src/api/**", "src/namespace/**"]
    },
    {
      "name": "core",
      "level": 3,
      "patterns": ["src/core/**", "src/parsers/**", "src/scenarios/**"]
    },
    {
      "name": "database",
      "level": 4,
      "patterns": ["src/database/**", "src/graph/**"]
    },
    {
      "name": "utils",
      "level": 5,
      "patterns": ["src/utils/**", "src/types/**"]
    }
  ],
  "allowedDependencies": {
    "cli": ["api", "core", "database", "utils"],
    "api": ["core", "database", "utils"],
    "core": ["database", "utils"],
    "database": ["utils"],
    "utils": []
  }
}
```

#### 검증 알고리즘

```typescript
function validateLayerDirection(): RuleViolation[] {
  const layers = loadLayerConfig();
  const violations: RuleViolation[] = [];

  // 1. 모든 파일을 레이어에 매핑
  const fileLayerMap = mapFilesToLayers(layers);

  // 2. GraphDB에서 의존성 엣지 조회
  const edges = db.query(`
    SELECT source, target, edge_type
    FROM edges
    WHERE edge_type IN ('imports_file', 'depends_on')
  `);

  // 3. 각 엣지에 대해 레이어 규칙 검증
  for (const edge of edges) {
    const sourceLayer = fileLayerMap[edge.source];
    const targetLayer = fileLayerMap[edge.target];

    if (!sourceLayer || !targetLayer) continue; // 매핑 안 된 파일은 스킵

    // 상위 레이어 → 하위 레이어 의존 체크
    if (sourceLayer.level > targetLayer.level) {
      violations.push({
        source: edge.source,
        target: edge.target,
        sourceLayer: sourceLayer.name,
        targetLayer: targetLayer.name,
        message: `Layer violation: ${sourceLayer.name} (L${sourceLayer.level}) depends on ${targetLayer.name} (L${targetLayer.level})`
      });
    }
  }

  return violations;
}
```

### 위반 보고 포맷

```json
{
  "ruleId": "layer-direction",
  "severity": "warning",
  "violations": [
    {
      "source": "src/database/GraphDatabase.ts",
      "target": "src/cli/main.ts",
      "sourceLayer": "database",
      "targetLayer": "cli",
      "message": "Layer violation: database (L4) depends on cli (L1)",
      "suggestion": "Move shared logic to a lower layer or use dependency inversion"
    }
  ]
}
```

### 예외 사항

#### 1. Utility 레이어
```typescript
// utils는 모든 레이어가 의존 가능
import { formatDate } from '../utils/date';
```

#### 2. Type-only imports
```typescript
// 타입만 import는 허용 (Phase 2 검토)
import type { DatabaseConfig } from '../cli/config';
```

#### 3. 테스트 파일
```typescript
// 테스트는 모든 레이어에 접근 가능
// tests/integration/full-flow.test.ts
import { CLI } from '../../src/cli/main';
import { GraphDatabase } from '../../src/database/GraphDatabase';
```

#### 4. 명시적 예외 목록
```json
// .dependency-linker/layer-exceptions.json
{
  "exceptions": [
    {
      "source": "src/database/GraphDatabase.ts",
      "target": "src/cli/config.ts",
      "reason": "Configuration is cross-cutting concern",
      "approvedBy": "architecture-team",
      "date": "2025-10-12"
    }
  ]
}
```

### 수정 제안 (Phase 3)

위반 검출 시 자동 제안:

1. **Dependency Inversion (의존성 역전)**
   ```typescript
   // Before: Database → CLI (위반)
   class GraphDatabase {
     constructor(private config: CLIConfig) {}
   }

   // After: Interface 추출
   interface DatabaseConfig {
     path: string;
   }
   class GraphDatabase {
     constructor(private config: DatabaseConfig) {}
   }
   ```

2. **레이어 재배치**
   ```typescript
   // src/database/config.ts → src/core/config.ts
   // Config를 중간 레이어로 이동
   ```

3. **공통 레이어 추가**
   ```yaml
   # 새 레이어 추가
   shared:
     level: 3.5
     patterns: ["src/shared/**"]
   ```

### 실전 예시

#### 검출 예상 위반

```yaml
Violation 1:
  source: src/database/GraphDatabase.ts (L4)
  target: src/namespace/ConfigManager.ts (L2)
  reason: Database가 Namespace에 의존
  fix: ConfigManager를 core로 이동 또는 Interface 추출

Violation 2:
  source: src/parsers/TypeScriptParser.ts (L3)
  target: src/cli/logger.ts (L1)
  reason: Parser가 CLI logger에 의존
  fix: Logger를 utils로 이동
```

### 레이어 아키텍처 변형

#### Clean Architecture
```yaml
layers:
  - presentation: src/cli/**
  - application: src/api/**, src/namespace/**
  - domain: src/core/**, src/scenarios/**
  - infrastructure: src/database/**, src/parsers/**
```

#### Hexagonal Architecture (Ports & Adapters)
```yaml
layers:
  - adapters: src/cli/**, src/api/**
  - ports: src/core/interfaces/**
  - domain: src/core/**, src/scenarios/**
  - infrastructure: src/database/**, src/parsers/**
```

### 성능 고려사항

- **파일 매핑**: O(F) where F = 파일 수
- **엣지 검증**: O(E) where E = 엣지 수
- **전체**: O(F + E)
- **대규모 프로젝트**: 레이어 매핑 캐싱 필요

---

## 🔍 메타 #Meta

**생성**: 2025-10-12
**심각도**: 🟡 Warning
**적용 범위**: file, namespace
**실행 시점**: pre-commit, ci
**태그**: `layer`, `architecture`, `clean-architecture`

