# 프랙탈 문서 구조 - 완전한 호환 구성 가이드

프랙탈 구조의 핵심인 **자기 유사성 (Self-Similarity)**을 모든 레벨에서 구현하는 완전한 구성도를 제시합니다.

---

## 🎯 1. 프랙탈 호환 디렉토리 구조

### 1.1 시스템 컨테이너 구조

```
project-root/
│
├── 📋 contracts/              # Layer 1: Interface
│   ├── commands/
│   ├── events/
│   └── queries/
│
├── 🏗️ types/                  # Layer 2: Model
│   ├── aggregates/
│   ├── value-objects/
│   └── phantom-types/
│
├── ⚙️ functions/              # Layer 3: Logic
│   ├── validation/
│   ├── calculation/
│   └── transformation/
│
├── 🔌 effects/                # Layer 4: Side Effects
│   ├── repositories/
│   ├── services/
│   └── external/
│
├── 🔗 pipelines/              # Layer 5: Orchestration
│   ├── commands/
│   ├── queries/
│   └── sagas/
│
├── 📚 flows/                  # Layer 6: Documentation
│   └── *.flow.md
│
├── 🏢 domains/                # Bounded Contexts (프랙탈 반복)
│   ├── order-management/     # 각 도메인도 동일한 구조
│   ├── inventory/
│   └── payment/
│
└── 🔧 infrastructure/         # 공통 인프라
    ├── monitoring/
    ├── security/
    └── testing/
```

---

### 1.2 도메인 컨테이너 구조 ⚠️ 프랙탈 반복!

```
domains/order-management/      # 전체 시스템과 동일한 구조!
│
├── 📋 contracts/              # Layer 1
│   ├── commands/
│   │   ├── create-order.command.md
│   │   ├── cancel-order.command.md
│   │   └── README.md
│   ├── events/
│   │   ├── order-created.event.md
│   │   ├── order-cancelled.event.md
│   │   └── README.md
│   └── queries/
│       ├── get-order.query.md
│       └── README.md
│
├── 🏗️ types/                  # Layer 2
│   ├── aggregates/
│   │   ├── order.adt.md
│   │   └── README.md
│   ├── value-objects/
│   │   ├── order-id.vo.md
│   │   ├── money.vo.md
│   │   └── README.md
│   └── phantom-types/
│       └── validated-order.phantom.md
│
├── ⚙️ functions/              # Layer 3
│   ├── validation/
│   │   ├── validate-order.md
│   │   ├── validate-payment.md
│   │   └── README.md
│   ├── calculation/
│   │   ├── calculate-total.md
│   │   ├── calculate-tax.md
│   │   └── README.md
│   └── transformation/
│       └── README.md
│
├── 🔌 effects/                # Layer 4
│   ├── repositories/
│   │   ├── order-repository.effect.md
│   │   └── README.md
│   ├── services/
│   │   ├── payment-service.effect.md
│   │   ├── notification-service.effect.md
│   │   └── README.md
│   └── external/
│       └── README.md
│
├── 🔗 pipelines/              # Layer 5
│   ├── commands/
│   │   ├── create-order.pipeline.md
│   │   ├── cancel-order.pipeline.md
│   │   └── README.md
│   └── queries/
│       ├── get-order.pipeline.md
│       └── README.md
│
├── 📚 flows/                  # Layer 6
│   ├── create-order.flow.md
│   ├── order-lifecycle.flow.md
│   └── README.md
│
├── 🧪 __tests__/              # 테스팅 (동일 구조 반복!)
│   ├── contracts/
│   ├── functions/
│   ├── effects/
│   └── pipelines/
│
└── 📖 README.md               # 도메인 개요
```

---

### 1.3 모듈 컨테이너 구조 ⚠️ 프랙탈 반복!

```
types/aggregates/order/        # Aggregate도 동일한 구조!
│
├── 📋 order.adt.md            # Layer 1: Type Contract
│
├── 🏗️ order-state.type.md     # Layer 2: State Model
│   ├── Draft
│   ├── Pending
│   ├── Confirmed
│   └── Cancelled
│
├── ⚙️ order.functions.md      # Layer 3: Pure Functions
│   ├── create
│   ├── confirm
│   ├── cancel
│   └── addItem
│
├── 🔌 order.effects.md        # Layer 4: Side Effects
│   ├── persist
│   ├── notify
│   └── publish
│
├── 🔗 order.pipeline.md       # Layer 5: State Machine
│   └── Order Lifecycle Pipeline
│
├── 📚 order.flow.md           # Layer 6: Documentation
│   └── Order State Transitions
│
└── 🧪 __tests__/
    ├── order.test.md
    └── order-transitions.test.md
```

---

## 🔄 2. 프랙탈 호환 시각화

### 2.1 재귀적 프랙탈 구조 (무한 중첩 가능)

```mermaid
graph TB
    subgraph "Container N: System"
        S_Contract[📋 Contracts]
        S_Type[🏗️ Types]
        S_Function[⚙️ Functions]
        S_Effect[🔌 Effects]
        S_Pipeline[🔗 Pipelines]
        S_Flow[📚 Flows]

        S_Contract --> S_Type --> S_Function --> S_Effect --> S_Pipeline --> S_Flow
    end

    subgraph "Container N+1: Domain (Order)"
        D_Contract[📋 Contracts]
        D_Type[🏗️ Types]
        D_Function[⚙️ Functions]
        D_Effect[🔌 Effects]
        D_Pipeline[🔗 Pipelines]
        D_Flow[📚 Flows]

        D_Contract --> D_Type --> D_Function --> D_Effect --> D_Pipeline --> D_Flow
    end

    subgraph "Container N+2: Module (Order)"
        A_Contract[📋 Type Contract]
        A_Type[🏗️ State Model]
        A_Function[⚙️ Functions]
        A_Effect[🔌 Effects]
        A_Pipeline[🔗 State Machine]
        A_Flow[📚 Flow Doc]

        A_Contract --> A_Type --> A_Function --> A_Effect --> A_Pipeline --> A_Flow
    end

    subgraph "Container N+3: ... (무한 반복 가능)"
        More[... 동일한 6개 레이어 구조 반복 ...]
    end

    S_Type -.->|contains| D_Contract
    D_Type -.->|contains| A_Contract
    A_Type -.->|contains| More

    style S_Contract fill:#e1f5ff
    style D_Contract fill:#e1f5ff
    style A_Contract fill:#e1f5ff
```

---

### 2.2 파일 레벨 프랙탈 구조

각 `.md` 파일 내부도 동일한 패턴을 따릅니다:

```markdown
# {EntityName}

## 📍 Navigation (Meta)
- 현재 위치
- 상위/하위 링크

## 📝 Overview (Contract)
- 무엇인가?
- 왜 필요한가?

## 🎯 Specification (Type)
- 타입 정의
- 제약 조건

## ⚙️ Behavior (Function)
- 동작 정의
- 순수 로직

## 🔌 Integration (Effect)
- 외부 의존성
- 부수효과

## 🔗 Composition (Pipeline)
- 조합 방법
- 사용 예시

## 📚 Documentation (Flow)
- 상세 설명
- 다이어그램

## 🔗 Relationships
- Upstream
- Downstream
- Dependencies

## 🔍 Metadata
- 버전, 상태, 태그
```

---

## 🔗 2.3 리소스 참조 시스템

### 리소스의 정의

**리소스(Resource)**는 프로젝트에서 **불변(Immutable) 또는 상수(Constant)**로 취급되는 참조 가능한 자산입니다:

```yaml
resource_types:
  templates:
    - 파일 템플릿 (README.template.md)
    - 코드 템플릿 (component.template.tsx)
    - 문서 템플릿 (api.template.md)

  configurations:
    - 설정 스키마 (config.schema.json)
    - 규칙 정의 (lint.rules.yml)
    - 타입 정의 (types.d.ts)

  constants:
    - 상수 집합 (constants.ts)
    - 환경 변수 템플릿 (.env.template)
    - 공통 유틸리티 (utils/common.ts)

  specifications:
    - API 스펙 (openapi.yaml)
    - 데이터베이스 스키마 (schema.sql)
    - 프로토콜 정의 (protocol.proto)
```

### 리소스 vs 코드 차이

```markdown
## 코드 (Mutable)
- 비즈니스 로직 구현
- 상태 변경 가능
- 프로젝트마다 다름
- 양방향 참조 가능

## 리소스 (Immutable/Constant)
- 재사용 가능한 템플릿/정의
- 변경 시 전체 영향
- 프로젝트 간 공유 가능
- **단방향 참조만 허용**
```

### 단방향 참조 원칙

**핵심 원칙**: 코드 → 리소스 (단방향), 리소스 ↛ 코드 (참조 금지)

```mermaid
graph LR
    subgraph "Source Code Layer"
        Component[component.tsx]
        Service[service.ts]
        Config[config.ts]
    end

    subgraph "Resource Layer"
        Template[template.tsx]
        Schema[schema.json]
        Constants[constants.ts]
    end

    Component -->|참조 가능| Template
    Service -->|참조 가능| Schema
    Config -->|참조 가능| Constants

    Template -.->|참조 금지| Component
    Schema -.->|참조 금지| Service
    Constants -.->|참조 금지| Config

    style Template fill:#e1f5ff
    style Schema fill:#e1f5ff
    style Constants fill:#e1f5ff
```

### 리소스 참조 표기법

소스 코드 참조와 유사한 형식을 사용하되, 리소스임을 불릿 코멘트로 명시:

```markdown
## 코드 참조 형식 (기존)
[[ClassName]](relative/path/to/file.ts:45)
- 파일 경로 + 라인 번호
- 양방향 추적 가능

## 리소스 참조 형식 (신규)
[[ComponentTemplate]](templates/component.template.tsx)
- 리소스: 템플릿 (불변)
- 참조 방향: 단방향 (코드 → 리소스)

[[APISchema]](schemas/api.schema.json)
- 리소스: 스키마 (불변)
- 참조 방향: 단방향 (코드 → 리소스)

[[AppConstants]](constants/app.constants.ts)
- 리소스: 상수 (불변)
- 참조 방향: 단방향 (코드 → 리소스)

## 리소스 참조 특징
- 일반 파일 경로 사용 (상대 경로 권장)
- 불릿 코멘트로 리소스 속성 명시
- 단방향 참조 원칙 문서화
```

### 리소스 참조 예제

#### 1. 템플릿 리소스 참조

```typescript
// src/generators/component-generator.ts

/**
 * React 컴포넌트 생성기
 *
 * 참조 리소스:
 * - [[ComponentTemplate]](../../templates/react-component.template.tsx)
 *   - 리소스: 템플릿 (불변)
 *   - 참조 방향: 단방향 (코드 → 리소스)
 *
 * @see [[ComponentGuidelines]](../../docs/component-guidelines.md)
 *   - 리소스: 문서 (불변)
 *   - 참조 방향: 단방향 (코드 → 리소스)
 */
export class ComponentGenerator {
  private template: string;

  constructor() {
    // 템플릿 리소스 로드 (단방향 참조)
    this.template = loadTemplate('../../templates/react-component.template.tsx');
  }

  generate(name: string): string {
    // 템플릿 기반 코드 생성
    return this.template.replace('{{ComponentName}}', name);
  }
}
```

#### 2. 스키마 리소스 참조

```typescript
// src/validators/api-validator.ts

/**
 * API 요청 검증기
 *
 * 참조 리소스:
 * - [[APISchema]](../../schemas/api.schema.json)
 *   - 리소스: 스키마 (불변)
 *   - 참조 방향: 단방향 (코드 → 리소스)
 */
import { APISchema } from '../../schemas/api.schema.json';

export class APIValidator {
  validate(request: unknown): boolean {
    // 스키마 리소스 기반 검증 (단방향 참조)
    return validateAgainstSchema(request, APISchema);
  }
}
```

#### 3. 상수 리소스 참조

```typescript
// src/config/app-config.ts

/**
 * 애플리케이션 설정
 *
 * 참조 리소스:
 * - [[AppConstants]](../../constants/app.constants.ts)
 *   - 리소스: 상수 (불변)
 *   - 참조 방향: 단방향 (코드 → 리소스)
 */
import {
  DEFAULT_TIMEOUT,
  MAX_RETRY_COUNT,
  API_VERSION
} from '../../constants/app.constants';

export const appConfig = {
  timeout: DEFAULT_TIMEOUT,      // 상수 리소스 참조 (단방향)
  maxRetry: MAX_RETRY_COUNT,     // 상수 리소스 참조 (단방향)
  apiVersion: API_VERSION        // 상수 리소스 참조 (단방향)
};
```

### 리소스 참조 규칙

```yaml
reference_rules:
  allowed:
    - "코드 → 리소스 (단방향 참조)"
    - "문서 → 리소스 (템플릿/스펙 설명)"
    - "리소스 → 리소스 (리소스 간 참조)"

  forbidden:
    - "리소스 → 코드 (역방향 참조 금지)"
    - "리소스 내 하드코딩된 코드 경로"

  benefits:
    - "리소스 독립성 유지"
    - "재사용성 극대화"
    - "변경 영향 범위 명확화"
    - "순환 참조 방지"
```

### 리소스 참조 검증

```bash
# 리소스 참조 무결성 검증
fractal validate-resources

# 검증 항목:
# ✅ 모든 리소스 참조가 유효한가?
# ✅ 역방향 참조가 없는가?
# ✅ 리소스가 실제로 존재하는가?
# ✅ 리소스 버전이 호환되는가?

# 출력 예시:
✅ templates/component.template.tsx
   - (status)

✅ schemas/api.schema.json
   - (status)

⚠️ constants/deprecated.constants.ts
   - (status)

❌ src/utils/helper.ts:15
   - references code from resource (역방향 참조 금지 위반)
```

### 리소스 버전 관리

```yaml
resource_versioning:
  # 파일명 또는 디렉토리 기반 버전 관리
  naming_convention: "[name]@[version].[ext]" 또는 "[name]/v[version]/"

  examples:
    file_based:
      - "templates/component.template@2.1.0.tsx"
      - "schemas/api.schema@v3.json"
      - "constants/app.constants@latest.ts"

    directory_based:
      - "templates/v2/component.template.tsx"
      - "schemas/v3/api.schema.json"
      - "constants/latest/app.constants.ts"

  metadata_based:
    # 파일 내부에 버전 메타데이터 포함
    - "// @version 2.1.0"
    - "/** @version v3 */"
    - "# Version: latest"

  compatibility:
    breaking_changes: "Major version bump (1.x → 2.x)"
    new_features: "Minor version bump (2.1 → 2.2)"
    bug_fixes: "Patch version bump (2.1.0 → 2.1.1)"
```

---

## 📐 3. 프랙탈 호환 템플릿 (개선)

### 3.1 Bounded Context README 템플릿

````markdown
# {BoundedContext} Domain

## 📍 Navigation
**컨테이너:** Domain
**Path:** `domains/{context}/`
**상위:** [[System Architecture]](../../README.md)

---

## 📝 Domain Overview

### Ubiquitous Language
| Term | Definition | Type |
|------|------------|------|
| Order | 고객의 구매 요청 | Aggregate |
| OrderItem | 주문 항목 | Entity |
| Money | 금액 | Value Object |

### Bounded Context Map
```mermaid
graph LR
    This[Order Management] -->|Customer-Supplier| Inventory
    This -->|Customer-Supplier| Payment
    This -->|Published Language| Notification
````

---

## 🎯 Domain Structure (프랙탈)

### Layer 1: Contracts 📋

```
contracts/
├── commands/          # 3 commands
├── events/           # 5 events
└── queries/          # 2 queries
```

**Entry Point:** [Contracts README](https://claude.ai/chat/contracts/README.md)

### Layer 2: Types 🏗️

```
types/
├── aggregates/       # 2 aggregates
├── value-objects/   # 5 value objects
└── phantom-types/   # 3 phantom types
```

**Entry Point:** [Types README](https://claude.ai/chat/types/README.md)

### Layer 3: Functions ⚙️

```
functions/
├── validation/      # 4 validators
├── calculation/     # 3 calculators
└── transformation/  # 2 transformers
```

**Entry Point:** [Functions README](https://claude.ai/chat/functions/README.md)

### Layer 4: Effects 🔌

```
effects/
├── repositories/    # 2 repositories
├── services/       # 3 services
└── external/       # 1 external API
```

**Entry Point:** [Effects README](https://claude.ai/chat/effects/README.md)

### Layer 5: Pipelines 🔗

```
pipelines/
├── commands/       # 3 command pipelines
└── queries/        # 2 query pipelines
```

**Entry Point:** [Pipelines README](https://claude.ai/chat/pipelines/README.md)

### Layer 6: Flows 📚

```
flows/
├── create-order.flow.md
├── cancel-order.flow.md
└── order-lifecycle.flow.md
```

**Entry Point:** [Flows README](https://claude.ai/chat/flows/README.md)

---

## 🔗 Cross-Context Integration

### Published Events (Outbound)

- [[OrderCreated]](https://claude.ai/chat/contracts/events/order-created.event.md) → Inventory, Payment, Notification
- [[OrderCancelled]](https://claude.ai/chat/contracts/events/order-cancelled.event.md) → Inventory, Payment

### Consumed Events (Inbound)

- [[PaymentProcessed]](https://claude.ai/payment/contracts/events/payment-processed.event.md) → Confirm Order
- [[InventoryReserved]](https://claude.ai/inventory/contracts/events/inventory-reserved.event.md) → Update Status

### Anti-Corruption Layer

**Location:** `integration/adapters/`

- [[InventoryAdapter]](https://claude.ai/chat/integration/adapters/inventory-adapter.md)
- [[PaymentAdapter]](https://claude.ai/chat/integration/adapters/payment-adapter.md)

---

## 📊 Domain Metrics

### Key Metrics

- **Commands/sec:** 50 avg, 200 peak
- **Events/sec:** 100 avg, 400 peak
- **Error Rate:** < 1%
- **p95 Latency:** < 500ms

### Health Dashboard

[Link to Grafana Dashboard]

---

## 🧪 Testing Strategy

### Test Structure (프랙탈 반복!)

```
__tests__/
├── contracts/       # Contract tests
├── functions/       # Unit tests
├── effects/         # Integration tests
└── pipelines/       # E2E tests
```

### Coverage Goals

- **Functions:** 100% (pure logic)
- **Effects:** 80% (integration)
- **Pipelines:** 90% (critical paths)

---

## 🔍 Quick Start Guide

### For Understanding (Top-Down)

1. Start: [Order Lifecycle Flow](https://claude.ai/chat/flows/order-lifecycle.flow.md)
2. Then: [Create Order Flow](https://claude.ai/chat/flows/create-order.flow.md)
3. Explore: [Contracts](https://claude.ai/chat/contracts/README.md)

### For Implementation (Bottom-Up)

1. Define: [Contract](https://claude.ai/chat/contracts/commands/your-command.command.md)
2. Model: [Type](https://claude.ai/chat/types/aggregates/your-type.adt.md)
3. Implement: [Function](https://claude.ai/chat/functions/validation/your-validation.md)
4. Integrate: [Pipeline](https://claude.ai/chat/pipelines/commands/your-pipeline.pipeline.md)

---

## 📚 Additional Resources

### Related Domains

- [[Inventory Management]](https://claude.ai/inventory/README.md)
- [[Payment Processing]](https://claude.ai/payment/README.md)

### Architecture Decisions

- [[ADR-001: Event Sourcing]](https://claude.ai/architecture/decisions/adr-001-event-sourcing.md)
- [[ADR-002: CQRS Pattern]](https://claude.ai/architecture/decisions/adr-002-cqrs.md)

---

## 🔍 Metadata

**Owner:** Order Team  
**Created:** 2025-01-01  
**Last Updated:** 2025-10-11  
**Status:** Active  
**Version:** 2.0.0

**Tags:** `domain`, `order`, `e-commerce`  
**Complexity:** Medium  
**Team Size:** 5 developers

````

---

### 3.2 Contracts Layer README 템플릿 (하위 레벨 프랙탈)

```markdown
# Order Management - Contracts

## 📍 Navigation
**레이어:** Contract
**도메인:** Order Management
**상위:** [[Order Management]](../README.md)
**최상위:** [[System Contracts]](../../../contracts/README.md)

---

## 📝 Overview

### Purpose
이 레이어는 Order Management 도메인의 **모든 인터페이스**를 정의합니다.

### Contract Types
- **Commands:** 시스템에 대한 요청 (Write)
- **Events:** 시스템에서 발생한 사건 (Notification)
- **Queries:** 시스템에 대한 조회 (Read)

---

## 🎯 Contract Registry

### Commands (3)
| Command | Purpose | Handler | Status |
|---------|---------|---------|--------|
| [[CreateOrder]](./commands/create-order.command.md) | 주문 생성 | [[Pipeline]](../pipelines/commands/create-order.pipeline.md) | Active |
| [[CancelOrder]](./commands/cancel-order.command.md) | 주문 취소 | [[Pipeline]](../pipelines/commands/cancel-order.pipeline.md) | Active |
| [[UpdateOrder]](./commands/update-order.command.md) | 주문 수정 | [[Pipeline]](../pipelines/commands/update-order.pipeline.md) | Deprecated |

### Events (5)
| Event | Trigger | Consumers | Status |
|-------|---------|-----------|--------|
| [[OrderCreated]](./events/order-created.event.md) | CreateOrder success | Inventory, Payment, Notification | Active |
| [[OrderCancelled]](./events/order-cancelled.event.md) | CancelOrder success | Inventory, Payment | Active |
| [[OrderConfirmed]](./events/order-confirmed.event.md) | Payment processed | Notification | Active |
| [[OrderFailed]](./events/order-failed.event.md) | Any stage failure | Monitoring | Active |
| [[OrderUpdated]](./events/order-updated.event.md) | UpdateOrder success | Analytics | Deprecated |

### Queries (2)
| Query | Purpose | Handler | Status |
|-------|---------|---------|--------|
| [[GetOrder]](./queries/get-order.query.md) | 주문 조회 | [[Pipeline]](../pipelines/queries/get-order.pipeline.md) | Active |
| [[ListOrders]](./queries/list-orders.query.md) | 주문 목록 | [[Pipeline]](../pipelines/queries/list-orders.pipeline.md) | Active |

---

## 🔄 Contract Lifecycle

```mermaid
stateDiagram-v2
    [*] --> Proposed: Define Contract
    Proposed --> Review: Submit for Review
    Review --> Active: Approved
    Review --> Proposed: Rejected
    Active --> Deprecated: Mark Deprecated
    Deprecated --> Removed: After 6 months
    Removed --> [*]
````

---

## 📐 Contract Structure (프랙탈 반복!)

### 각 Contract 파일 내부 구조

```
1. 📍 Navigation      (메타)
2. 📝 Overview        (개요)
3. 🎯 Specification   (스펙)
4. 🔗 Relationships   (관계)
5. 📊 Examples        (예시)
6. 🔍 Metadata        (메타데이터)
```

---

## 🔗 Relationships

### Upstream (Contracts → ?)

- None (Contracts 는 최상위 레이어)

### Downstream (Contracts → ...)

- **Types:** All types reference contracts
- **Functions:** Validation uses contract schemas
- **Pipelines:** All pipelines implement contracts

---

## 📊 Contract Metrics

### Current Stats

- **Total Contracts:** 10
- **Active:** 8
- **Deprecated:** 2
- **Breaking Changes (Last 6mo):** 1

### Version Distribution

|Version|Count|Oldest|Newest|
|---|---|---|---|
|1.x|3|2024-01|2024-06|
|2.x|5|2024-07|2025-10|
|3.x|2|2025-09|2025-10|

---

## 🛠️ Working with Contracts

### Creating New Contract

```bash
# CLI 도구 사용
fractal generate contract create-order --type command

# 생성되는 파일
contracts/commands/create-order.command.md
src/contracts/commands/create-order.command.ts
src/contracts/commands/__tests__/create-order.test.ts
```

### Versioning Strategy

```typescript
// Semantic Versioning
Major (X.0.0): Breaking change
Minor (0.X.0): Backward compatible addition
Patch (0.0.X): Documentation only

// Example: Add optional field
// v1.0.0 → v1.1.0 (Minor)
type CreateOrderCommand_v1_1 = CreateOrderCommand_v1_0 & {
  discountCode?: string  // optional = backward compatible
}
```

### Deprecation Process

1. Mark as deprecated in metadata
2. Add deprecation notice (3 months warning)
3. Update all consumers
4. Remove after 6 months

---

## 🧪 Testing Contracts

### Schema Validation

```typescript
// Every contract has schema validation
describe('CreateOrderCommand', () => {
  it('should validate valid command', () => {
    const command: CreateOrderCommand = {...}
    expect(validateCommand(command)).toEqual(E.right(command))
  })
  
  it('should reject invalid command', () => {
    const command = { type: 'CreateOrder' }  // missing payload
    expect(validateCommand(command)).toEqual(E.left(...))
  })
})
```

### Contract Testing (Consumer-Driven)

```typescript
// Pact tests for event consumers
describe('OrderCreated Event Consumer', () => {
  it('should handle OrderCreated event', async () => {
    await provider
      .given('Order exists')
      .uponReceiving('OrderCreated event')
      .withRequest(orderCreatedEvent)
      .willRespondWith(200)
  })
})
```

---

## 🔍 Metadata

**Layer:** Contract (Layer 1)  
**Domain:** Order Management  
**Owner:** Order Team  
**Last Updated:** 2025-10-11  
**Status:** Active

**Statistics:**

- Total Files: 10
- Documentation Coverage: 100%
- Test Coverage: 100%
- Breaking Changes (Last Year): 1

````

---

## 🔄 4. 프랙탈 네비게이션 시스템

### 4.1 Breadcrumb 네비게이션 (모든 파일에 적용)

```markdown
## 📍 Fractal Navigation

### Current Location
````

System (최상위) └── Domains └── Order Management (도메인) └── Contracts └── Commands └── 📄 create-order.command.md ⬅️ YOU ARE HERE

```

### Vertical Navigation (같은 위치, 다른 레벨)
- ⬆️ **Parent Domain:** [[Order Management]](../../README.md)
- ⬆️ **Parent Layer:** [[Contracts]](../README.md)
- ⬆️ **System Level:** [[System Contracts]](../../../../contracts/README.md)

### Horizontal Navigation (같은 레벨, 다른 레이어)
- ➡️ **Next Layer:** [[Types]](../../types/README.md)
- ➡️ **Implementation:** [[Pipeline]](../../pipelines/commands/create-order.pipeline.md)
- ➡️ **Documentation:** [[Flow]](../../flows/create-order.flow.md)

### Sibling Navigation (같은 레이어, 같은 레벨)
- 📋 [[CancelOrder Command]](./cancel-order.command.md)
- 📋 [[UpdateOrder Command]](./update-order.command.md)

### Cross-Level Navigation (다른 레벨의 같은 개념)
- 🌐 **System Command Template:** [[System/templates/command.template.md]](../../../../templates/command.template.md)
- 🌐 **Other Domain Commands:** [[Inventory/Commands]](../../../inventory/contracts/commands/README.md)
```

---

### 4.2 탐색 다이어그램

```mermaid
graph TB
    subgraph "Container: System"
        S_README[System README]
        S_Contracts[System Contracts]
        S_Templates[Templates]
    end

    subgraph "Container: Domain (Order)"
        D_README[Domain README]
        D_Contracts[Domain Contracts]
        D_Commands[Commands Index]
        D_CreateOrder[create-order.command.md]
    end

    subgraph "Container: Domain (Inventory)"
        I_README[Inventory README]
        I_Contracts[Inventory Contracts]
    end

    subgraph "Horizontal: Other Layers"
        D_Types[Types]
        D_Functions[Functions]
        D_Pipelines[Pipelines]
        D_Flows[Flows]
    end

    S_README -->|contains| D_README
    S_Contracts -->|template| D_Contracts
    S_Templates -->|instantiate| D_CreateOrder

    D_README -->|contains| D_Contracts
    D_Contracts -->|contains| D_Commands
    D_Commands -->|contains| D_CreateOrder

    D_README -.->|sibling| I_README

    D_Contracts -->|next layer| D_Types
    D_Types -->|next layer| D_Functions
    D_Functions -->|next layer| D_Pipelines
    D_Pipelines -->|document| D_Flows

    D_CreateOrder -.->|uses| D_Types
    D_CreateOrder -.->|implemented by| D_Pipelines

    style D_CreateOrder fill:#ffeb3b,stroke:#333,stroke-width:4px
```

---

## 📊 5. 프랙탈 호환 메트릭 및 시각화

### 5.1 계층별 건강도 대시보드

```
┌────────────────────────────────────────────────────────────┐
│               CONTAINER HEALTH: System                      │
├────────────────────────────────────────────────────────────┤
│  📋 Contracts: ✅ 95%  │  🏗️ Types: ✅ 98%                  │
│  ⚙️ Functions: ⚠️ 85%  │  🔌 Effects: ✅ 92%                 │
│  🔗 Pipelines: ✅ 94%  │  📚 Flows: ✅ 100%                  │
└────────────────────────────────────────────────────────────┘

┌────────────────────────────────────────────────────────────┐
│          CONTAINER HEALTH: Domain (Order Management)        │
├────────────────────────────────────────────────────────────┤
│  📋 Contracts: ✅ 100% │  🏗️ Types: ✅ 95%                  │
│  ⚙️ Functions: ⚠️ 88%  │  🔌 Effects: ✅ 91%                 │
│  🔗 Pipelines: ✅ 96%  │  📚 Flows: ✅ 100%                  │
├────────────────────────────────────────────────────────────┤
│  Commands/sec: 150  │  Latency p95: 340ms  │  Errors: 0.3% │
└────────────────────────────────────────────────────────────┘

┌────────────────────────────────────────────────────────────┐
│             CONTAINER HEALTH: Module (Order)                │
├────────────────────────────────────────────────────────────┤
│  📋 Contract: ✅ 100%  │  🏗️ State: ✅ 100%                 │
│  ⚙️ Functions: ✅ 100% │  🔌 Effects: ✅ 95%                 │
│  🔗 Pipeline: ✅ 98%   │  📚 Doc: ✅ 100%                    │
├────────────────────────────────────────────────────────────┤
│  Transitions/sec: 50  │  State Errors: 0.1%                 │
└────────────────────────────────────────────────────────────┘

... (더 깊은 컨테이너도 동일한 형식으로 무한 확장 가능) ...
```

---

### 5.2 프랙탈 복잡도 메트릭

```typescript
/**
 * 모든 컨테이너의 복잡도를 동일한 메트릭으로 측정 (무한 재귀 가능)
 */

type FractalMetrics = {
  containerType: string  // 'System', 'Domain', 'Module', 또는 사용자 정의 타입
  containerName: string  // 컨테이너 식별자
  depth: number          // 중첩 깊이 (0부터 시작, 제한 없음)
  layers: {
    contract: LayerMetrics
    type: LayerMetrics
    function: LayerMetrics
    effect: LayerMetrics
    pipeline: LayerMetrics
    flow: LayerMetrics
  }
  children?: FractalMetrics[]  // 하위 컨테이너들 (재귀적)
  health: HealthScore
  complexity: ComplexityScore
}

type LayerMetrics = {
  fileCount: number
  documentationCoverage: Percentage
  testCoverage: Percentage
  cyclomaticComplexity: number
  dependencies: {
    inbound: number
    outbound: number
  }
}

// 예시: Order Domain 컨테이너 메트릭 (재귀적 구조)
const orderDomainMetrics: FractalMetrics = {
  containerType: 'Domain',
  containerName: 'order-management',
  depth: 1,  // System이 0이므로 Domain은 1
  layers: {
    contract: {
      fileCount: 10,
      documentationCoverage: 100,
      testCoverage: 100,
      cyclomaticComplexity: 1,  // Contracts는 단순
      dependencies: { inbound: 0, outbound: 15 }
    },
    type: {
      fileCount: 7,
      documentationCoverage: 100,
      testCoverage: 95,
      cyclomaticComplexity: 3,
      dependencies: { inbound: 10, outbound: 12 }
    },
    // ... other layers
  },
  children: [
    // Order Aggregate (depth: 2)
    {
      containerType: 'Module',
      containerName: 'order',
      depth: 2,
      layers: { /* ... */ },
      children: [ /* ... 더 깊은 컨테이너들 ... */ ]
    }
  ],
  health: 94,  // 0-100
  complexity: 'Medium'  // Low | Medium | High
}
```

---

## 🔧 6. 프랙탈 호환 도구 체인

### 6.1 CLI 도구 - 프랙탈 인식

```bash
# 프랙탈 구조 검증
fractal validate
# ✅ System structure valid
# ✅ Domain: order-management structure valid
# ✅ Domain: inventory structure valid
# ✅ Aggregate: Order structure valid

# 프랙탈 생성 (레벨 지정)
fractal generate domain payment-processing
# Creates: domains/payment-processing/
#   ├── contracts/
#   ├── types/
#   ├── functions/
#   ├── effects/
#   ├── pipelines/
#   ├── flows/
#   └── README.md

fractal generate aggregate Invoice --domain billing
# Creates: domains/billing/types/aggregates/invoice/
#   ├── invoice.adt.md
#   ├── invoice-state.type.md
#   ├── invoice.functions.md
#   ├── invoice.effects.md
#   ├── invoice.pipeline.md
#   └── invoice.flow.md

# 프랙탈 네비게이션
fractal nav create-order.command.md
# 📍 Current: System > Order > Contracts > Commands > create-order
# 
# Navigate to:
#   1. Parent (Commands Index)
#   2. Domain (Order Management)
#   3. System (Root)
#   4. Related Type (Order ADT)
#   5. Implementation (Pipeline)
#   6. Documentation (Flow)

# 프랙탈 메트릭 (재귀적)
fractal metrics --level domain --domain order-management
# Order Management Domain Metrics:
#   Overall Health: 94%
#   Layer Breakdown:
#     📋 Contracts: 100%
#     🏗️ Types: 95%
#     ⚙️ Functions: 88%
#     ...
#   Sub-Aggregates:
#     ├── Order: 96%
#     └── OrderItem: 92%

# 프랙탈 다이어그램
fractal diagram --level system --format mermaid
fractal diagram --level domain --domain order-management --format svg
fractal diagram --level aggregate --type Order --format d3
```

---

### 6.2 IDE 플러그인 - 프랙탈 네비게이터

```typescript
// VSCode Extension: Fractal Navigator

/**
 * 컨텍스트에 따라 프랙탈 레벨 인식
 */
const detectFractalLevel = (filePath: string): FractalLevel => {
  if (filePath.includes('/domains/') && !filePath.includes('/types/aggregates/')) {
    return 'Domain'
  } else if (filePath.includes('/types/aggregates/') && filePath.split('/').length > 7) {
    return 'Aggregate'
  } else {
    return 'System'
  }
}

/**
 * 프랙탈 레벨에 따라 다른 네비게이션 제공
 */
const getNavigationOptions = (level: FractalLevel, currentFile: string) => {
  const options = []
  
  // 모든 레벨에서 공통
  options.push(
    { label: '⬆️ Parent', action: navigateToParent },
    { label: '⬇️ Children', action: navigateToChildren },
    { label: '↔️ Siblings', action: navigateToSiblings }
  )
  
  // 레벨별 추가 옵션
  switch (level) {
    case 'Domain':
      options.push(
        { label: '🌐 Other Domains', action: navigateToDomains },
        { label: '🔗 Cross-Domain Events', action: showCrossDomainEvents }
      )
      break
    case 'Aggregate':
      options.push(
        { label: '📊 State Machine', action: showStateMachine },
        { label: '🔄 Transitions', action: showTransitions }
      )
      break
  }
  
  return options
}

/**
 * 프랙탈 미니맵 (VSCode Sidebar)
 */
const renderFractalMinimap = (currentFile: string) => {
  const level = detectFractalLevel(currentFile)
  const context = parseFractalContext(currentFile)
  
  return `
    ┌─ System
    │  ├─ Domains
    │  │  ├─ Order Management ⬅️ YOU ARE HERE (Level 1)
    │  │  │  ├─ 📋 Contracts
    │  │  │  │  └─ Commands
    │  │  │  │     └─ create-order.command.md ⬅️ CURRENT FILE
    │  │  │  ├─ 🏗️ Types
    │  │  │  ├─ ⚙️ Functions
    │  │  │  ├─ 🔌 Effects
    │  │  │  ├─ 🔗 Pipelines
    │  │  │  └─ 📚 Flows
    │  │  ├─ Inventory
    │  │  └─ Payment
  `
}
```

---

## 🎓 7. 학습 경로 (프랙탈 이해)

### 7.1 프랙탈 개념 학습 순서

```mermaid
graph TD
    Start[시작] --> C0[첫 번째 컨테이너 이해]
    C0 --> Pattern[프랙탈 패턴 인식]
    Pattern --> C1[하위 컨테이너 이해]
    C1 --> Repeat[패턴 반복 확인]
    Repeat --> CN[더 깊은 컨테이너들...]
    CN --> Mastery[프랙탈 마스터: 무한 재귀 이해]

    C0 -.->|6 Layers| Layers
    C1 -.->|Same 6 Layers| Layers
    CN -.->|Same 6 Layers| Layers

    subgraph Layers[모든 컨테이너 동일]
        Contract[📋 Contract]
        Type[🏗️ Type]
        Function[⚙️ Function]
        Effect[🔌 Effect]
        Pipeline[🔗 Pipeline]
        Flow[📚 Flow]
    end
```

---

### 7.2 역할별 프랙탈 진입점

```markdown
## 🎯 Learning Path: Junior Developer

### Week 1: 첫 번째 컨테이너 이해
**Goal:** 최상위 컨테이너 구조 파악

1. **Day 1-2:** [System README](./README.md)
   - 어떤 하위 컨테이너들이 있는가?
   - 각 컨테이너의 책임은?

2. **Day 3-4:** [System Contracts](./contracts/README.md)
   - 시스템 전체의 Contract 개요
   - Contract 간 관계 파악

3. **Day 5:** [System Flow](./flows/README.md)
   - 주요 비즈니스 플로우 이해

**✅ Checkpoint:** "모든 컨테이너가 6개 레이어로 구성되어 있음을 이해했다"

---

### Week 2: 하위 컨테이너 - 패턴 인식
**Goal:** 하위 컨테이너에서 동일한 패턴 확인

1. **Day 1:** [Order Domain README](./domains/order-management/README.md)
   - ⚠️ "어? 상위 컨테이너와 구조가 똑같네?"
   - 프랙탈 패턴 인식!

2. **Day 2-3:** [Order Contracts](./domains/order-management/contracts/README.md)
   - 하위 컨테이너의 Contract 탐색
   - 상위 컨테이너와 비교

3. **Day 4-5:** [Order Pipeline](./domains/order-management/pipelines/README.md)
   - Pipeline이 어떻게 Layer를 조합하는지 이해

**✅ Checkpoint:** "모든 컨테이너가 같은 6개 레이어 구조구나!"

---

### Week 3: 더 깊은 컨테이너 - 패턴 마스터
**Goal:** 어느 깊이에서든 동일한 패턴 확인

1. **Day 1:** [Order Module](./domains/order-management/types/aggregates/order/README.md)
   - ⚠️ "더 깊은 컨테이너도 6개 레이어가 있네?"
   - 무한 재귀 프랙탈 완전 이해!

2. **Day 2-5:** 실습 - 새 컨테이너 설계
   - 프랙탈 패턴 적용하여 설계
   - 코드 리뷰 및 피드백

**✅ Checkpoint:** "어느 깊이에서든 같은 방식으로 접근할 수 있다!"

---

### Week 4+: 무한 확장 이해
**Goal:** 프랙탈의 진정한 의미 체득

1. **실습:** 필요에 따라 더 깊은 컨테이너 생성
   - Depth 4, 5, 6... 제한 없음
   - 각 깊이마다 동일한 6개 레이어
   - 필요한 만큼 깊게, 필요한 만큼 얕게

**✅ Final Checkpoint:** "프랙탈은 제한이 없다. 필요에 따라 무한히 확장 가능하다!"
```

---

## 🏆 8. 프랙탈 호환성 검증 체크리스트

### ✅ 모든 컨테이너 공통 검증 (재귀적 적용)

```markdown
- [ ] 6개 레이어 디렉토리/파일 존재
  - [ ] contracts/ (또는 {name}.adt.md)
  - [ ] types/ (또는 {name}-state.type.md)
  - [ ] functions/ (또는 {name}.functions.md)
  - [ ] effects/ (또는 {name}.effects.md)
  - [ ] pipelines/ (또는 {name}.pipeline.md)
  - [ ] flows/ (또는 {name}.flow.md)

- [ ] 각 레이어에 적절한 문서 존재 (README.md 또는 전용 파일)

- [ ] 하위 컨테이너 디렉토리 존재 (필요한 경우)

- [ ] 컨테이너 README에 프랙탈 구조 설명

- [ ] 아키텍처/State 다이어그램 포함

- [ ] 상위 컨테이너와 일관된 구조 유지
```

---

### 📝 컨테이너 타입별 추가 검증

#### 시스템 컨테이너 (최상위)
```markdown
- [ ] domains/ 또는 modules/ 디렉토리로 하위 컨테이너 조직
- [ ] 전체 시스템 아키텍처 다이어그램
- [ ] 프랙탈 구조 설명 문서
```

#### 도메인/모듈 컨테이너 (중간 레벨)
```markdown
- [ ] 상위 컨테이너와 동일한 6개 레이어 구조
- [ ] 하위 컨테이너 디렉토리 (필요 시)
- [ ] Cross-container integration 문서화
```

#### 리프 컨테이너 (가장 깊은 레벨)
```markdown
- [ ] 6개 레이어를 파일로 구현 ({name}.*.md)
- [ ] State machine 또는 흐름 다이어그램
- [ ] 더 이상 하위 컨테이너 없음
```

---

### ✅ 파일 레벨: 각 .md 문서

```markdown
- [ ] 📍 Navigation 섹션 (프랙탈 위치 명시)

- [ ] 📝 Overview 섹션

- [ ] 🎯 Specification 섹션

- [ ] 🔗 Relationships 섹션
  - [ ] Upstream
  - [ ] Downstream
  - [ ] Dependencies

- [ ] 🔍 Metadata 섹션

- [ ] 동일한 구조가 모든 문서에 반복
```

---

## 📊 9. 최종 프랙탈 구조 요약

### 9.1 무한 재귀 프랙탈 구조

```
┌─────────────────────────────────────────────────────────┐
│ Container (Depth 0): SYSTEM                             │
│ ┌─────────────────────────────────────────────────────┐ │
│ │ 📋 Contracts → 🏗️ Types → ⚙️ Functions →           │ │
│ │ → 🔌 Effects → 🔗 Pipelines → 📚 Flows              │ │
│ └─────────────────────────────────────────────────────┘ │
│                                                         │
│ ┌─────────────────────────────────────────────────────┐ │
│ │ Container (Depth 1): DOMAIN (Order Management)      │ │
│ │ ┌───────────────────────────────────────────────┐   │ │
│ │ │ 📋 Contracts → 🏗️ Types → ⚙️ Functions →     │   │ │
│ │ │ → 🔌 Effects → 🔗 Pipelines → 📚 Flows        │   │ │
│ │ └───────────────────────────────────────────────┘   │ │
│ │                                                     │ │
│ │ ┌───────────────────────────────────────────────┐   │ │
│ │ │ Container (Depth 2): MODULE (Order)           │   │ │
│ │ │ ┌─────────────────────────────────────────┐   │   │ │
│ │ │ │ 📋 Contract → 🏗️ State → ⚙️ Functions  │   │   │ │
│ │ │ │ → 🔌 Effects → 🔗 Pipeline → 📚 Doc     │   │   │ │
│ │ │ └─────────────────────────────────────────┘   │   │ │
│ │ │                                               │   │ │
│ │ │ ┌───────────────────────────────────────┐     │   │ │
│ │ │ │ Container (Depth 3): ...              │     │   │ │
│ │ │ │ 📋 → 🏗️ → ⚙️ → 🔌 → 🔗 → 📚          │     │   │ │
│ │ │ │                                       │     │   │ │
│ │ │ │ ... (무한 재귀 가능) ...              │     │   │ │
│ │ │ └───────────────────────────────────────┘     │   │ │
│ │ └───────────────────────────────────────────────┘   │ │
│ └─────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────┘
```

---

### 9.2 핵심 프랙탈 원칙

```typescript
const FRACTAL_PRINCIPLES = {

  // 1. 자기 유사성 (Self-Similarity) - 무한 재귀
  selfSimilarity: {
    rule: "모든 컨테이너는 동일한 6개 레이어 구조를 가짐 (깊이 제한 없음)",
    depth: "0부터 시작하여 무한히 중첩 가능",
    layers: ['Contract', 'Type', 'Function', 'Effect', 'Pipeline', 'Flow'],
    example: "depth 0 (System), depth 1 (Domain), depth 2 (Module), depth N (무한)"
  },

  // 2. 재귀적 구성 (Recursive Composition)
  recursiveComposition: {
    rule: "각 컨테이너는 하위 컨테이너들의 집합이거나 리프 노드",
    depthControl: "필요에 따라 깊이 결정, 제한 없음",
    example: "System → Domains → Modules → SubModules → ... (필요한 만큼)"
  },

  // 3. 단방향 의존성 (Unidirectional Dependency)
  unidirectionalDependency: {
    rule: "의존성은 항상 Contract → Type → Function → Effect → Pipeline → Flow",
    enforcement: "컴파일 타임 검증",
    scope: "각 컨테이너 내부에서 독립적으로 적용"
  },

  // 4. 경계 존중 (Boundary Respect)
  boundaryRespect: {
    rule: "각 컨테이너는 자신의 경계 내에서만 동작",
    crossBoundary: "Anti-Corruption Layer 필수",
    depth: "모든 깊이의 컨테이너에 동일하게 적용"
  },

  // 5. 문서-코드 일체 (Doc-Code Unity)
  docCodeUnity: {
    rule: "문서와 코드는 항상 동기화",
    source: "TypeScript 타입이 단일 진실 원천",
    recursion: "모든 깊이의 컨테이너에서 동일하게 적용"
  },

  // 6. 무한 확장성 (Infinite Scalability) - 새로운 원칙
  infiniteScalability: {
    rule: "프랙탈 구조는 어떤 깊이로든 확장 가능",
    limitation: "제한은 필요에 의해서만, 구조적 제약은 없음",
    flexibility: "3단계도, 10단계도, 100단계도 가능"
  }
}
```

---

## 🚀 10. 다음 단계

### Phase 1: 프랙탈 템플릿 구현

```bash
# 1. System 레벨 템플릿 생성
mkdir -p templates/{system,domain,aggregate}

# 2. 각 레벨별 README 템플릿
touch templates/system/README.template.md
touch templates/domain/README.template.md
touch templates/aggregate/README.template.md

# 3. CLI 도구 개발
npm init @fractal-docs/cli
```

### Phase 2: 기존 프로젝트 마이그레이션

```bash
# 1. 현재 구조 분석
fractal analyze ./current-project

# 2. 프랙탈 구조로 변환 계획 생성
fractal plan migrate --from ./current-project --to ./fractal-project

# 3. 단계별 마이그레이션 실행
fractal migrate --phase 1  # Contracts
fractal migrate --phase 2  # Types
# ...
```

### Phase 3: 자동화 및 도구 통합

```bash
# 1. Pre-commit hook 설정
fractal install hooks

# 2. CI/CD 통합
fractal integrate ci --provider github-actions

# 3. IDE 플러그인 설치
code --install-extension fractal-navigator
```

---

이제 **진정한 무한 재귀 프랙탈 구조**가 완성되었습니다!

- ✅ 모든 컨테이너 (모든 깊이) 에서 동일한 6개 레이어
- ✅ 각 컨테이너는 독립적이면서도 같은 패턴 반복
- ✅ 완전한 네비게이션 시스템 (깊이 제한 없음)
- ✅ 검증 가능한 구조 (재귀적 검증)
- ✅ 무한 확장성: 필요에 따라 어떤 깊이로든 확장 가능

## 🔄 10. 무한 재귀 프랙탈의 실전 적용

### 10.1 깊이 결정 가이드

**얕은 구조 (Depth 0-2):**
```
System → Domains → Modules
# 작은 프로젝트, 빠른 프로토타입
# 예: 스타트업 MVP, 개인 프로젝트
```

**중간 구조 (Depth 0-4):**
```
System → Domains → Modules → SubModules → Components
# 중규모 프로젝트, 명확한 도메인
# 예: 엔터프라이즈 애플리케이션, SaaS 제품
```

**깊은 구조 (Depth 0-6+):**
```
System → Divisions → Departments → Teams → Domains → Modules → Components → Elements
# 대규모 조직, 복잡한 시스템
# 예: 대기업 ERP, 금융 시스템, OS
```

### 10.2 확장 예제: E-commerce 플랫폼

**Depth 0: 전체 플랫폼**
```
ecommerce-platform/
├── 📋 contracts/    # 플랫폼 전체 계약
├── 🏗️ types/        # 플랫폼 전체 타입
└── ... (6 layers)
```

**Depth 1: 비즈니스 도메인**
```
ecommerce-platform/domains/
├── customer-management/  # 고객 관리
├── order-processing/     # 주문 처리
├── inventory-management/ # 재고 관리
└── payment-processing/   # 결제 처리
```

**Depth 2: 도메인 내 모듈**
```
order-processing/types/aggregates/
├── order/           # 주문 모듈
├── order-item/      # 주문 항목 모듈
└── shipping/        # 배송 모듈
```

**Depth 3: 모듈 내 서브모듈**
```
order/submodules/
├── draft-order/     # 임시 주문
├── confirmed-order/ # 확정 주문
└── cancelled-order/ # 취소 주문
```

**Depth 4: 서브모듈 내 컴포넌트**
```
confirmed-order/components/
├── payment-info/    # 결제 정보
├── delivery-info/   # 배송 정보
└── status-tracker/  # 상태 추적
```

**Depth 5+: 필요시 더 깊게...**
```
payment-info/details/
├── credit-card/     # 신용카드
├── bank-transfer/   # 계좌 이체
└── digital-wallet/  # 디지털 지갑
```

### 10.3 깊이별 실전 팁

**Depth 0-2 (필수):**
- 모든 프로젝트의 기본 구조
- 명확한 도메인 분리
- 핵심 모듈 식별

**Depth 3-4 (권장):**
- 복잡한 비즈니스 로직 정리
- 팀 간 책임 분리
- 재사용 가능한 컴포넌트

**Depth 5+ (선택적):**
- 극도로 복잡한 시스템
- 레거시 코드 정리
- 마이크로서비스 아키텍처

### 10.4 안티패턴: 과도한 깊이

**❌ 잘못된 예:**
```
System → A → B → C → D → E → F → G → H → I → J
# 불필요하게 깊은 구조는 복잡도만 증가
```

**✅ 올바른 예:**
```
System → Core Domains → Modules → (필요시) SubModules
# 필요한 만큼만, 명확한 목적으로
```

### 10.5 실전 체크리스트

```markdown
- [ ] 깊이 0-2는 반드시 구현 (최소 구조)
- [ ] 각 컨테이너는 명확한 책임 가짐
- [ ] 깊이 증가 시 복잡도 감소 확인
- [ ] 모든 깊이에서 6개 레이어 유지
- [ ] 과도한 깊이 경계 (보통 5-6 이상은 재고)
- [ ] 팀의 이해도와 유지보수 고려
```

추가 질문이나 특정 부분의 더 깊은 구현이 필요하시면 말씀해주세요!
