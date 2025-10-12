---
id: demos/index
type: catalog
status: active
version: 1.0.0
---

# Fractal Document Structure Demos

> Practical examples demonstrating fractal document relationships

---

## 📍 위치 #Location

**경로:** Demos › **Index**
**타입:** `catalog`
**상태:** `active`

---

## 📝 개요 #Overview

### 목적
프랙탈 문서 구조의 실제 사용 예제를 제공합니다.

### 범위
- ✅ Feature-driven development workflow
- ✅ Idea → Experiment → Feature flow
- ✅ Contract definitions and implementations
- ❌ Full production documentation (example only)

---

## 📦 하위 문서 #Children

### Ideas

* [Quick Reorder Idea](./ideas/quick-reorder-idea.md)
  * @idea
  * Customer feedback derived idea

### Experiments

* [Reorder Button Experiment](./experiments/reorder-button-experiment.md)
  * @experiment
  * Validates quick reorder hypothesis

### Features

* [Quick Reorder Feature](./features/quick-reorder-feature.md)
  * @feature
  * Production feature specification

### Contracts

* [Check Availability Query](./contracts/check-availability-query.md)
  * @contract
  * Inventory availability contract

---

## 📄 내용 #Content

### Demo Structure

이 데모는 다음 플로우를 보여줍니다:

```
[Customer Feedback]
       ↓
 [Idea Document] ─────────→ 아이디어 제안
       ↓
 [Experiment] ────────────→ 가설 검증
       ↓
 [Feature Spec] ──────────→ 기능 명세
       ↓
 [Contract] ──────────────→ 계약 정의
```

### Relationship Types Demonstrated

- **Parent/Children**: Hierarchical structure
- **Dependencies**: Required resources and validations
- **Siblings.Before**: Sequential workflow
- **Origin**: Idea derivation
- **Implements**: Feature implementation

---

## 🔍 메타 #Meta

**생성:** 2025-10-12
**작성자:** Documentation Team
**태그:** `demo`, `example`, `tutorial`

---

## 참조 #References

* [Fractal Document Structure Specification](../07-specifications/fractal-document-structure.md)
  * @specification
  * Complete specification reference
