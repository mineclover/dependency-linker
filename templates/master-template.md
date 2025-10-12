---
id: {domain}/{layer}/{document-name}
type: {document-type}
status: {draft|in-review|approved|implemented|deprecated}
version: 1.0.0
---

# {Document Title}

> {1-2 sentence summary}

---

## 📍 위치 #Location

**경로:** {breadcrumb}
**타입:** `{type}`
**상태:** `{status}`

---

## 🔼 상위 문서 #Parent

* [{Parent Title}]({relative-path})
  * @{parent-type}
  * {why this parent}

---

## 📝 개요 #Overview

### 목적
{이 문서가 존재하는 이유}

### 범위
{이 문서가 다루는 것 / 다루지 않는 것}

---

## 🔗 의존성 #Dependencies

### {Dependency Category}

* [{Dependency Title}]({path})
  * @{type}
  * #{relation}
  * !{required|recommended|optional}
  * {why needed}

---

## 👥 관련 문서 #Siblings

### 이전 단계 #Siblings.Before

* [{Previous Doc}]({path})
  * @{type}
  * {relationship}

### 다음 단계 #Siblings.After

* [{Next Doc}]({path})
  * @{type}
  * {relationship}

### 관련 문서 #Siblings.Related

* [{Related Doc}]({path})
  * @{type}
  * {relationship}

---

## 📦 하위 문서 #Children

### {Children Category}

* [{Child Title}]({path})
  * @{type}
  * {purpose}

---

## 📄 내용 #Content

{실제 문서 내용}

### 주요 내용

{main content sections}

---

## 🔍 메타 #Meta

**생성:** {date}
**수정:** {date}
**작성자:** {author}
**태그:** `{tag1}`, `{tag2}`

---

## 출처 #Origin

* [{Source Document}]({path})
  * @{type}
  * {derivation note}

---

## 구현 #Implements

* [{Implementation}]({path})
  * @{type}
  * {implementation note}

---

## 참조 #References

* [{Reference Title}]({url})
  * @external:{domain}
  * {reference note}
