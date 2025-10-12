---
id: {domain}/contracts/{type}/{contract-name}
type: contract
status: active
version: 1.0.0
---

# {Contract Name}

> {이 계약이 정의하는 것}

---

## 📍 위치 #Location

**경로:** {Domain} › Contracts › {Commands|Events|Queries} › **{Name}**
**타입:** `contract`
**상태:** `active`

---

## 🔼 상위 문서 #Parent

* [Contracts Index](../README.md)
  * @index
  * Contract collection

---

## 📝 개요 #Overview

### 목적
{이 계약의 목적과 사용 시나리오}

### 계약 타입
- [ ] Command (요청/명령)
- [ ] Event (알림/이벤트)
- [ ] Query (조회/쿼리)

### 도메인 경계
- **Provider:** {Which domain provides this}
- **Consumers:** {Which domains consume this}

---

## 🔗 의존성 #Dependencies

### 타입 정의

* [{Type Definition}](../../design/types/{type}.md)
  * @type
  * #uses
  * !required
  * {type usage description}

### 관련 계약

* [{Related Contract}](../{type}/{contract}.md)
  * @contract
  * #related
  * !optional
  * {relationship}

---

## 👥 관련 문서 #Siblings

### 관련 계약 #Siblings.Related

* [{Complementary Contract}](../{type}/{contract}.md)
  * @contract
  * #complementary
  * {relationship}

---

## 📦 하위 문서 #Children

### 구현 #Implements

* [{Pipeline}](../../implementation/pipelines/{pipeline}.md)
  * @pipeline
  * Implementation of this contract

* [{Test Suite}](../../tests/contracts/{contract}.test.md)
  * @test
  * Contract test specifications

---

## 📄 내용 #Content

### 계약 스키마

```typescript
/**
 * {Contract description}
 */
type {ContractName} = {
  // Request/Event/Query structure
  field1: string;
  field2: number;
  field3?: boolean;
}

/**
 * {Response description if applicable}
 */
type {ContractName}Response = {
  // Response structure
  result: ResultType;
  status: Status;
}
```

### 검증 규칙

**필수 검증:**
- [ ] {Validation rule 1}
- [ ] {Validation rule 2}
- [ ] {Validation rule 3}

**선택적 검증:**
- [ ] {Optional validation 1}
- [ ] {Optional validation 2}

### 에러 처리

| Error Code | Description | Action |
|------------|-------------|--------|
| {ERROR_CODE_1} | {Description} | {How to handle} |
| {ERROR_CODE_2} | {Description} | {How to handle} |

### 예제

**요청 예제:**
```typescript
const request: {ContractName} = {
  field1: "example",
  field2: 42,
  field3: true
}
```

**응답 예제:**
```typescript
const response: {ContractName}Response = {
  result: { /* ... */ },
  status: "success"
}
```

---

## 🔍 메타 #Meta

**생성:** {YYYY-MM-DD}
**버전:** {X.Y.Z}
**프로토콜:** {REST | gRPC | Event Bus | etc.}
**SLA:** {Response time | Availability}

---

## 참조 #References

* [{API Documentation}]({url})
  * @external:api
  * External API documentation

* [{RFC/Spec}]({url})
  * @external:spec
  * Protocol specification
