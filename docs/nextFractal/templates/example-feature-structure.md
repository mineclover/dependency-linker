# Order Feature Example

> Feature 폴더 + Layer 파일 구조로 무한 확장 가능한 프랙탈 문서 예제

---

## 📍 위치

**부모**: [[Order Management Domain]](../../domains/order-management/README.md)

**현재 경로**: `domains/order-management/order/`

---

## 📝 개요

Order 기능은 주문의 생성, 수정, 취소를 담당하는 핵심 비즈니스 기능입니다.

**핵심 책임**:
- 주문 생명주기 관리 (Draft → Confirmed → Cancelled)
- 주문 검증 및 계산
- 주문 상태 변경 및 이벤트 발행

**확장 가능성**:
- ✅ 새로운 Feature 추가: `order-item/`, `shipping/` 폴더 생성
- ✅ Layer 파일은 고정: 항상 6개 파일 (*.contracts, *.types, *.functions, *.effects, *.pipelines, *.flows)

---

## 🎯 내용

### Feature 기반 구조의 장점

**❌ 기존 Layer 폴더 방식**:
```
contracts/
├── commands/
│   ├── create-order.md
│   └── cancel-order.md  # 새 명령어 추가 시 여기에 추가
└── events/
    └── order-created.md
```
→ 기능 추가 시 여러 폴더를 수정해야 함

**✅ 새로운 Feature 폴더 방식**:
```
order/                        # Feature 1 (독립적)
├── order.contracts.md        # 모든 Commands + Events + Queries
├── order.types.md            # 모든 Types
├── order.functions.md        # 모든 Functions
├── order.effects.md          # 모든 Effects
├── order.pipelines.md        # 모든 Pipelines
└── order.flows.md            # 모든 Flows

shipping/                     # Feature 2 (신규 추가!)
├── shipping.contracts.md
├── shipping.types.md
└── ... (6개 파일)
```
→ 기능 추가 시 새 폴더만 생성

### Layer 파일 역할

#### 1. {feature}.contracts.md - Interface
**책임**: 이 Feature의 모든 계약 정의
- Commands: CreateOrder, CancelOrder, UpdateOrder
- Events: OrderCreated, OrderCancelled, OrderUpdated
- Queries: GetOrder, ListOrders

#### 2. {feature}.types.md - Model
**책임**: 이 Feature의 모든 타입 정의
- Aggregates: Order
- Entities: OrderLine
- Value Objects: OrderId, Money, OrderStatus
- Enums: OrderState (Draft, Pending, Confirmed, Cancelled)

#### 3. {feature}.functions.md - Logic
**책임**: 이 Feature의 모든 순수 로직
- Validation: validateOrder, validatePayment
- Calculation: calculateTotal, calculateTax, calculateShipping
- Transformation: orderToDTO, dtoToOrder

#### 4. {feature}.effects.md - Side Effects
**책임**: 이 Feature의 모든 외부 의존성
- Repositories: OrderRepository (save, findById, delete)
- Services: PaymentService, NotificationService
- External APIs: Inventory API integration

#### 5. {feature}.pipelines.md - Orchestration
**책임**: 이 Feature의 모든 플로우 조합
- Command Handlers: CreateOrderHandler, CancelOrderHandler
- Query Handlers: GetOrderHandler, ListOrdersHandler
- Sagas: Order fulfillment saga

#### 6. {feature}.flows.md - Documentation
**책임**: 이 Feature의 모든 워크플로우 문서
- State Machine: Order lifecycle diagram
- Sequence Diagrams: Create order flow, Cancel order flow
- Decision Trees: Payment method selection

---

## 📦 하위 요소

### Layer 1: Interface
- [[Order Contracts]](./order.contracts.md) - Commands, Events, Queries 정의

### Layer 2: Model
- [[Order Types]](./order.types.md) - Aggregates, Value Objects, Enums 정의

### Layer 3: Logic
- [[Order Functions]](./order.functions.md) - 순수 함수 및 계산 로직

### Layer 4: Side Effects
- [[Order Effects]](./order.effects.md) - Repository, Service 통합

### Layer 5: Orchestration
- [[Order Pipelines]](./order.pipelines.md) - Command/Query 핸들러

### Layer 6: Documentation
- [[Order Flows]](./order.flows.md) - 워크플로우 다이어그램

---

## 💡 사용 예제

### 예제 1: 새 Feature 추가하기

**시나리오**: Shipping 기능 추가

```bash
# 1. 새 Feature 폴더 생성
mkdir domains/order-management/shipping/

# 2. 6개 Layer 파일 생성
touch domains/order-management/shipping/shipping.contracts.md
touch domains/order-management/shipping/shipping.types.md
touch domains/order-management/shipping/shipping.functions.md
touch domains/order-management/shipping/shipping.effects.md
touch domains/order-management/shipping/shipping.pipelines.md
touch domains/order-management/shipping/shipping.flows.md
touch domains/order-management/shipping/README.md

# 3. 부모 문서(domains/order-management/README.md) 업데이트
# "하위 요소" 섹션에 [[Shipping]](./shipping/README.md) 추가
```

**결과**:
```
domains/order-management/
├── README.md                   # 부모: order/, shipping/ 나열
├── order/
│   ├── README.md               # 6개 Layer 파일 나열
│   ├── order.contracts.md
│   └── ... (5개 더)
└── shipping/                   # ✅ 신규 추가 완료!
    ├── README.md               # 6개 Layer 파일 나열
    ├── shipping.contracts.md
    └── ... (5개 더)
```

### 예제 2: 기존 Feature의 Layer 파일 확인

**시나리오**: Order의 Commands 확인

```bash
# Order Feature의 Contracts 파일 확인
cat domains/order-management/order/order.contracts.md
```

**내용 예시**:
```markdown
# Order Contracts

## Commands

### CreateOrderCommand
- Input: { customerId, items[] }
- Output: OrderId
- Validation: customerId exists, items not empty

### CancelOrderCommand
- Input: { orderId, reason }
- Output: void
- Validation: order exists, order not shipped

## Events

### OrderCreatedEvent
- Payload: { orderId, customerId, total }
- Consumers: Inventory, Payment, Notification

### OrderCancelledEvent
- Payload: { orderId, reason }
- Consumers: Inventory, Payment
```

### 예제 3: 직계 관계 확인

**Order Management Domain의 직계 관계**:
```
Order Management Domain (부모)
├── order/            (직접 자식 1)
├── order-item/       (직접 자식 2)
└── shipping/         (직접 자식 3)
```

**order/ Feature의 직계 관계**:
```
order/ (부모)
├── order.contracts.md   (직접 자식 1)
├── order.types.md       (직접 자식 2)
├── order.functions.md   (직접 자식 3)
├── order.effects.md     (직접 자식 4)
├── order.pipelines.md   (직접 자식 5)
└── order.flows.md       (직접 자식 6)
```

**금지 사항**:
- ❌ order/ → order-item/ 링크 (형제 관계, 직계 아님)
- ❌ order/ → order.types.md의 손자 요소 링크
- ❌ order.contracts.md → Payment Domain 링크 (외부 도메인)

**허용 사항**:
- ✅ order/ → order.contracts.md (부모 → 자식)
- ✅ order.contracts.md → order/ README (자식 → 부모)
- ✅ order/ README에 order-item/ 언급 (형제 소개)

---

## 🔄 확장 패턴

### 수평 확장 (Feature 추가)

**단계**:
1. 새 Feature 폴더 생성
2. 6개 Layer 파일 생성 (템플릿 복사)
3. README.md 작성
4. 부모 문서의 "하위 요소" 섹션에 추가

**예시**:
```
domains/order-management/
├── order/          # 기존
├── payment/        # 추가 1
├── inventory/      # 추가 2
└── notification/   # 추가 3
```

### 수직 확장 (Layer 내부 상세화)

**각 Layer 파일 내부**는 필요시 상세한 섹션으로 확장:

```markdown
# order.contracts.md

## Commands (3개)
### CreateOrderCommand
...

### CancelOrderCommand
...

### UpdateOrderCommand
...

## Events (5개)
### OrderCreatedEvent
...

(more events...)

## Queries (2개)
### GetOrderQuery
...

### ListOrdersQuery
...
```

---

## ✅ 체크리스트

### Feature 생성 시
- [ ] Feature 폴더 생성 (`{feature-name}/`)
- [ ] 6개 Layer 파일 생성 (`{feature}.*.md`)
- [ ] README.md 작성 (6개 Layer 파일 나열)
- [ ] 부모 문서 업데이트 (하위 요소 섹션)

### Feature 문서 작성 시
- [ ] 각 Layer 파일은 해당 역할만 담당
- [ ] Contracts: Commands + Events + Queries
- [ ] Types: Aggregates + Value Objects + Enums
- [ ] Functions: 순수 로직만
- [ ] Effects: 외부 의존성만
- [ ] Pipelines: 조합 로직만
- [ ] Flows: 워크플로우 다이어그램만

### 관계 설정 시
- [ ] README.md는 6개 Layer 파일만 나열 (직접 자식)
- [ ] 각 Layer 파일은 부모(README.md)만 링크
- [ ] 형제 Feature는 언급만 (링크 X)
- [ ] 외부 도메인은 언급만 (링크 X)

---

**작성일**: 2025-10-13
**수정일**: 2025-10-13
