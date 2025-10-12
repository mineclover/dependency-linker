---
id: {domain}/pipelines/{type}/{pipeline-name}
type: pipeline
status: implemented
version: 1.0.0
---

# {Pipeline Name}

> {이 파이프라인이 하는 일}

---

## 📍 위치 #Location

**경로:** {Domain} › Pipelines › {Type} › **{Name}**
**타입:** `pipeline`
**상태:** `implemented`

---

## 🔼 상위 문서 #Parent

* [Pipelines Index](../README.md)
  * @index
  * Pipeline collection

---

## 📝 개요 #Overview

### 목적
{이 파이프라인의 비즈니스 목적}

### Input
* [{Input Contract}](../../contracts/{type}/{contract}.md)
  * @contract
  * {input description}

### Output
* [{Output Contract}](../../contracts/{type}/{contract}.md)
  * @contract
  * {output description}

---

## 🔗 의존성 #Dependencies

### Functions

* [{Validation Function}](../../functions/validation/{function}.md)
  * @function
  * #uses
  * !required
  * {function purpose}

* [{Business Logic}](../../functions/business/{function}.md)
  * @function
  * #uses
  * !required
  * {function purpose}

### Effects

* [{Repository}](../../effects/repositories/{repo}.md)
  * @effect
  * #uses
  * !required
  * {data access}

* [{External Service}](../../effects/external/{service}.md)
  * @effect
  * #uses
  * !required
  * @external:{domain}
  * {external integration}

---

## 👥 관련 문서 #Siblings

### 순서 #Siblings.Before

* [{Previous Pipeline}](../{type}/{pipeline}.md)
  * @pipeline
  * Executes before this pipeline

### 순서 #Siblings.After

* [{Next Pipeline}](../{type}/{pipeline}.md)
  * @pipeline
  * Executes after this pipeline

### 대안 #Siblings.Related

* [{Alternative Pipeline}](../{type}/{pipeline}.md)
  * @pipeline
  * #alternative
  * Alternative implementation approach

---

## 📦 하위 문서 #Children

### Stages

* [Stage 1: {Stage Name}](./stages/{stage1}.md)
  * @stage
  * {stage purpose}

* [Stage 2: {Stage Name}](./stages/{stage2}.md)
  * @stage
  * {stage purpose}

* [Stage 3: {Stage Name}](./stages/{stage3}.md)
  * @stage
  * {stage purpose}

---

## 📄 내용 #Content

### Pipeline Flow

```mermaid
graph LR
    A[Input] --> B[Validate]
    B --> C[Transform]
    C --> D[Execute]
    D --> E[Output]

    B -.->|Error| F[Error Handler]
    C -.->|Error| F
    D -.->|Error| F
```

### Stage Details

#### 1. Validation Stage
- **Purpose:** {validation purpose}
- **Rules:** {validation rules}
- **Error Handling:** {how errors are handled}

#### 2. Transform Stage
- **Purpose:** {transformation purpose}
- **Logic:** {transformation logic}
- **Error Handling:** {how errors are handled}

#### 3. Execute Stage
- **Purpose:** {execution purpose}
- **Side Effects:** {what side effects occur}
- **Error Handling:** {how errors are handled}

### Error Handling Strategy

| Error Type | Handling | Retry | Fallback |
|------------|----------|-------|----------|
| {ValidationError} | {Strategy} | {Yes/No} | {Fallback action} |
| {BusinessError} | {Strategy} | {Yes/No} | {Fallback action} |
| {SystemError} | {Strategy} | {Yes/No} | {Fallback action} |

### Performance Characteristics

- **Average Latency:** {Xms}
- **P95 Latency:** {Xms}
- **P99 Latency:** {Xms}
- **Throughput:** {X req/s}
- **Concurrency:** {X parallel executions}

---

## 🔍 메타 #Meta

**생성:** {YYYY-MM-DD}
**성능 목표:** p95 < {X}ms
**에러율 목표:** < {X}%
**모니터링:** {Monitoring dashboard URL}

---

## 구현 #Implements

* [{Feature}](../../discovery/features/{feature}.md)
  * @feature
  * Implements this feature specification

---

## 참조 #References

* [{Design Pattern}]({url})
  * @external:reference
  * Pipeline pattern reference

* [{Best Practices}]({url})
  * @external:reference
  * Implementation best practices
