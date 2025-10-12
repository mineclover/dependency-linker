---
id: demos/contracts/check-availability
type: contract
status: active
version: 1.0.0
---

# Check Availability Query

> Real-time inventory availability check for product reordering

---

## 📍 위치 #Location

**경로:** Demos › Contracts › Queries › **Check Availability**
**타입:** `contract`
**상태:** `active`

---

## 🔼 상위 문서 #Parent

* [Demos Index](../README.md)
  * @catalog
  * Contract collection

---

## 📝 개요 #Overview

### 목적
Provide real-time inventory availability information for products in a reorder request, enabling the Quick Reorder feature to validate stock before adding items to cart.

### 계약 타입
- [ ] Command (요청/명령)
- [ ] Event (알림/이벤트)
- [x] Query (조회/쿼리)

### 도메인 경계
- **Provider:** Inventory Domain
- **Consumers:** Order Domain, Cart Service, Quick Reorder Feature

---

## 🔗 의존성 #Dependencies

### 타입 정의

* [Product Type](https://example.com/types/product)
  * @type
  * #uses
  * !required
  * Product identification and metadata

* [Inventory Status Type](https://example.com/types/inventory-status)
  * @type
  * #uses
  * !required
  * Stock level and availability status

### 관련 계약

* [Get Product Details Query](https://example.com/contracts/product-details)
  * @contract
  * #related
  * !optional
  * Additional product information

---

## 👥 관련 문서 #Siblings

### 관련 계약 #Siblings.Related

* [Reserve Inventory Command](https://example.com/contracts/reserve-inventory)
  * @contract
  * #complementary
  * Used after availability check to reserve stock

* [Inventory Changed Event](https://example.com/contracts/inventory-changed)
  * @contract
  * #complementary
  * Notifies consumers of stock level changes

---

## 📦 하위 문서 #Children

### 구현 #Implements

* [Inventory Query Pipeline](https://example.com/pipelines/inventory-query)
  * @pipeline
  * Implementation of this contract

* [Contract Test Suite](../tests/check-availability.test.md)
  * @test
  * Contract test specifications

---

## 📄 내용 #Content

### 계약 스키마

```typescript
/**
 * Check Availability Query Request
 *
 * Queries inventory system for product availability status.
 * Supports both single and batch product queries.
 */
type CheckAvailabilityQuery = {
  /**
   * List of products to check availability for
   * Maximum 50 products per request
   */
  products: ProductAvailabilityRequest[];

  /**
   * Optional warehouse location to check specific inventory
   */
  warehouseId?: string;

  /**
   * Request correlation ID for tracing
   */
  correlationId: string;
};

type ProductAvailabilityRequest = {
  /**
   * Product SKU identifier
   */
  productId: string;

  /**
   * Requested quantity (default: 1)
   */
  quantity?: number;
};

/**
 * Check Availability Query Response
 */
type CheckAvailabilityResponse = {
  /**
   * Availability results for each requested product
   */
  products: ProductAvailability[];

  /**
   * Overall query status
   */
  status: 'success' | 'partial' | 'error';

  /**
   * Timestamp of the query (ISO 8601)
   */
  timestamp: string;

  /**
   * Request correlation ID
   */
  correlationId: string;
};

type ProductAvailability = {
  /**
   * Product SKU identifier
   */
  productId: string;

  /**
   * Availability status
   */
  available: boolean;

  /**
   * Available quantity (null if unavailable)
   */
  quantityAvailable: number | null;

  /**
   * Estimated restock date (ISO 8601) if out of stock
   */
  restockDate?: string;

  /**
   * Alternative product suggestions if unavailable
   */
  alternatives?: AlternativeProduct[];
};

type AlternativeProduct = {
  productId: string;
  name: string;
  similarity: number; // 0.0 to 1.0
  available: boolean;
};
```

### 검증 규칙

**필수 검증:**
- [x] Request must contain at least 1 product
- [x] Maximum 50 products per request
- [x] All productId values must be valid SKUs
- [x] Quantity must be positive integer (1-9999)
- [x] correlationId must be valid UUID v4

**선택적 검증:**
- [ ] warehouseId validation (if provided)
- [ ] Rate limiting: max 100 requests per minute per client

### 에러 처리

| Error Code | Description | Action |
|------------|-------------|--------|
| INV_001 | Invalid product ID | Verify SKU format and existence |
| INV_002 | Quantity exceeds maximum | Reduce quantity or contact sales |
| INV_003 | Warehouse not found | Use default warehouse or correct ID |
| INV_004 | Rate limit exceeded | Implement exponential backoff |
| INV_500 | Inventory service unavailable | Retry with exponential backoff, max 3 attempts |

### 예제

**요청 예제:**
```typescript
const request: CheckAvailabilityQuery = {
  products: [
    {
      productId: "SKU-12345",
      quantity: 2
    },
    {
      productId: "SKU-67890",
      quantity: 1
    }
  ],
  correlationId: "550e8400-e29b-41d4-a716-446655440000"
};
```

**응답 예제 (성공):**
```typescript
const response: CheckAvailabilityResponse = {
  products: [
    {
      productId: "SKU-12345",
      available: true,
      quantityAvailable: 47
    },
    {
      productId: "SKU-67890",
      available: false,
      quantityAvailable: 0,
      restockDate: "2024-11-15T00:00:00Z",
      alternatives: [
        {
          productId: "SKU-67891",
          name: "Similar Product - Blue",
          similarity: 0.92,
          available: true
        }
      ]
    }
  ],
  status: "partial",
  timestamp: "2024-11-01T10:30:00Z",
  correlationId: "550e8400-e29b-41d4-a716-446655440000"
};
```

**응답 예제 (에러):**
```typescript
const errorResponse = {
  products: [],
  status: "error",
  timestamp: "2024-11-01T10:30:00Z",
  correlationId: "550e8400-e29b-41d4-a716-446655440000",
  error: {
    code: "INV_001",
    message: "Invalid product ID: SKU-INVALID",
    details: {
      invalidProducts: ["SKU-INVALID"]
    }
  }
};
```

---

## 🔍 메타 #Meta

**생성:** 2024-10-28
**버전:** 1.0.0
**프로토콜:** REST API (HTTP/JSON)
**SLA:**
- Availability: 99.9%
- Response time: p95 < 500ms, p99 < 1000ms
- Rate limit: 100 req/min per client

---

## 구현 #Implements

* [Quick Reorder Feature](../features/quick-reorder-feature.md)
  * @feature
  * Implements inventory validation for this feature

---

## 참조 #References

* [Inventory Service API Documentation](https://example.com/api/inventory)
  * @external:api
  * Complete REST API reference

* [gRPC Service Definition](https://example.com/proto/inventory)
  * @external:spec
  * Protocol buffer definitions

* [OpenAPI Specification](https://example.com/openapi/inventory.yaml)
  * @external:spec
  * Machine-readable API contract
