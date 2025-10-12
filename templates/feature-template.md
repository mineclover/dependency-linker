---
id: {domain}/features/{feature-name}
type: feature
status: draft
version: 1.0.0
---

# {Feature Name}

> {1-2 sentence feature description}

---

## 📍 위치 #Location

**경로:** {Domain} › Features › **{Feature Name}**
**타입:** `feature`
**상태:** `draft`

---

## 🔼 상위 문서 #Parent

* [Features Index](./README.md)
  * @index
  * Feature collection parent

---

## 📝 개요 #Overview

### 목적
{What problem does this feature solve?}

### 범위
- ✅ {In-scope item 1}
- ✅ {In-scope item 2}
- ❌ {Out-of-scope item}

---

## 🔗 의존성 #Dependencies

### 검증 데이터

* [{Experiment Name}](../experiments/{experiment}.md)
  * @experiment
  * #validated-by
  * !required
  * {validation results}

### 도메인 모델

* [{Type/Aggregate}](../../design/types/{type}.md)
  * @type
  * #uses
  * !required
  * {usage description}

### 외부 서비스

* [{External Service}](../../{domain}/contracts/{contract}.md)
  * @contract
  * #requires
  * !required
  * @external:{domain}
  * {integration description}

---

## 👥 관련 문서 #Siblings

### 이전 단계 #Siblings.Before

* [{Previous Phase}](../analysis/{doc}.md)
  * @analysis
  * {relationship}

### 다음 단계 #Siblings.After

* [{Next Phase}](../../design/README.md)
  * @phase
  * {relationship}

### 관련 기능 #Siblings.Related

* [{Related Feature}](./{feature}.md)
  * @feature
  * #{complementary|alternative}
  * {relationship}

---

## 📦 하위 문서 #Children

### User Stories

* [{US-ID}: {Story Title}](../user-stories/{us-id}.md)
  * @user-story
  * {story purpose}

### Acceptance Criteria

* [{AC Title}](../acceptance-criteria/{ac-id}.md)
  * @acceptance-criteria
  * {criteria purpose}

---

## 📄 내용 #Content

### 기능 설명

{Detailed feature description}

**핵심 플로우:**
1. {Step 1}
2. {Step 2}
3. {Step 3}

### 성공 지표

| 지표 | 기준선 | 목표 | 실험 결과 |
|------|--------|------|-----------|
| {Metric 1} | {Baseline} | {Target} | {Result} |
| {Metric 2} | {Baseline} | {Target} | {Result} |

### 기술적 고려사항

{Technical considerations}

---

## 🔍 메타 #Meta

**생성:** {YYYY-MM-DD}
**수정:** {YYYY-MM-DD}
**작성자:** {Team Name}
**태그:** `{tag1}`, `{tag2}`, `{tag3}`

---

## 출처 #Origin

* [{Original Idea}](../ideas/{idea}.md)
  * @idea
  * Derived from customer feedback

---

## 참조 #References

* [{External Resource}]({url})
  * @external:research
  * {reference description}
