---
id: demos/experiments/reorder-button
type: experiment
status: completed
version: 1.0.0
---

# Reorder Button Experiment

> A/B test validating customer interest in one-click reorder functionality

---

## 📍 위치 #Location

**경로:** Demos › Experiments › **Reorder Button**
**타입:** `experiment`
**상태:** `completed`

---

## 🔼 상위 문서 #Parent

* [Demos Index](../README.md)
  * @catalog
  * Demo collection parent

---

## 📝 개요 #Overview

### 목적
Validate the Quick Reorder hypothesis through an A/B test measuring customer engagement and conversion rates with a reorder button feature.

### 범위
- ✅ Order history page UI modification
- ✅ Click tracking and analytics
- ✅ Conversion funnel analysis
- ✅ Customer feedback collection
- ❌ Full checkout flow integration (limited to cart addition)

---

## 🔗 의존성 #Dependencies

### 테스트 대상

* [Analytics Platform](https://example.com/analytics)
  * @external:tool
  * #requires
  * !required
  * Event tracking and analysis

### 참고 자료

* [A/B Testing Guidelines](https://example.com/testing)
  * @external:methodology
  * Statistical significance requirements

---

## 👥 관련 문서 #Siblings

### 이전 단계 #Siblings.Before

* [Quick Reorder Idea](../ideas/quick-reorder-idea.md)
  * @idea
  * Original hypothesis being tested

### 다음 단계 #Siblings.After

* [Quick Reorder Feature](../features/quick-reorder-feature.md)
  * @feature
  * Production implementation based on experiment results

---

## 📦 하위 문서 #Children

### 테스트 결과

* [Experiment Results Dashboard](https://example.com/dashboard)
  * @external:data
  * Complete A/B test metrics and analysis

---

## 📄 내용 #Content

### 실험 설계

**가설:**
Adding a "Reorder" button to the order history page will increase repeat purchases by at least 15% compared to the control group.

**실험 그룹:**
- **Control (A)**: Standard order history page
- **Treatment (B)**: Order history page with "Reorder" button

**성공 지표:**
- Primary: Reorder conversion rate (orders placed within 7 days)
- Secondary: Click-through rate on reorder button
- Secondary: Average time to complete reorder

**실험 기간:** 2024-10-01 to 2024-10-21 (3 weeks)
**샘플 크기:** 10,000 users per group (20,000 total)

### 실험 결과

| 지표 | Control (A) | Treatment (B) | Improvement | P-value |
|------|-------------|---------------|-------------|---------|
| Reorder Rate | 8.2% | 12.4% | +51.2% | < 0.001 |
| Button CTR | N/A | 23.7% | N/A | N/A |
| Avg Time to Reorder | 4.2 min | 1.8 min | -57.1% | < 0.001 |
| Cart Abandonment | 31.2% | 28.5% | -8.7% | 0.032 |

**통계적 유의성:** ✅ Achieved (p < 0.001)
**비즈니스 임팩트:** ✅ Exceeds 15% target improvement

### 주요 발견사항

**긍정적 결과:**
1. 재주문율이 목표치(15%)를 크게 초과 (51.2% 증가)
2. 주문 완료 시간이 57% 감소하여 고객 경험 개선
3. 장바구니 이탈률도 소폭 감소

**개선 필요 사항:**
1. 재고 부족 상품에 대한 명확한 안내 필요 (23% of clicks)
2. 가격 변동 알림 요구 (18% of feedback)
3. 배송지 변경 옵션 필요 (12% of feedback)

### 고객 피드백

**정성적 인사이트:**
- "너무 편리해요! 자주 사는 물건 바로 주문할 수 있어서 좋아요" (긍정적)
- "가격이 바뀐 걸 몰랐어요, 미리 알려주면 좋겠어요" (가격 투명성)
- "다른 주소로 보내고 싶은데 어떻게 바꾸나요?" (배송지 변경)

---

## 🔍 메타 #Meta

**생성:** 2024-09-20
**실험 기간:** 2024-10-01 ~ 2024-10-21
**담당자:** Product & Data Analytics Team
**실험 도구:** Optimizely, Google Analytics, Mixpanel

---

## 출처 #Origin

* [Quick Reorder Idea](../ideas/quick-reorder-idea.md)
  * @idea
  * Hypothesis derived from this idea

---

## 참조 #References

* [Experiment Design Document](https://example.com/exp-design)
  * @external:documentation
  * Detailed experimental methodology

* [Statistical Analysis Report](https://example.com/stats)
  * @external:data
  * Complete statistical analysis
