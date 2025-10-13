# 프랙탈 문서 템플릿

단일 템플릿으로 모든 레벨의 문서를 작성합니다.

---

## 📋 템플릿 구조

```markdown
# 제목
부모 링크 (직계 부모 1개)
↓
개요 (이 문서의 책임)
↓
내용 (핵심 정의)
↓
하위 요소 (직접 자식만) ← 컨테이너 문서만
↓
사용 예제
```

---

## 🎯 핵심 원칙

### 1. 직계 관계만
- **부모**: 직계 부모 1개만 링크
- **자식**: 직접 자식만 나열 (손자는 자식이 핸들링)

### 2. 책임 분할
- **상위 문서**: 하위 요소 목록 제공 (핸들링)
- **현재 문서**: 자신의 내용/기능만 정의

### 3. 프랙탈 반복
- 모든 레벨에서 동일한 구조
- 컨테이너/리프 노드 모두 적용 가능

---

## 📝 사용법

### Step 1: 템플릿 복사

```bash
cp templates/template.md path/to/your-doc.md
```

### Step 2: 기본 정보 채우기

1. **제목**: `{문서 제목}` → 실제 제목
2. **요약**: `{1줄 요약}` → 핵심 내용
3. **부모**: `{부모 문서}` → 직계 부모 링크
4. **경로**: `{상대 경로}` → 현재 위치

### Step 3: 내용 작성

1. **개요**: 이 문서의 책임 설명
2. **내용**: 핵심 개념/기능 정의
3. **하위 요소**: (컨테이너만) 직접 자식 나열
4. **예제**: 실행 가능한 예제

---

## 📂 문서 타입별 예시

### 도메인 컨테이너 (Feature 폴더 포함)

```markdown
# Order Management Domain

부모: [[System]](../../README.md)

개요: 주문 관리 도메인의 전체 구조

내용: (도메인 개요)

하위 요소:
- order/        (Feature 폴더 - 확장 가능!)
- order-item/   (Feature 폴더 - 확장 가능!)
- shipping/     (Feature 폴더 - 확장 가능!)
```

**핵심**: Layer 폴더가 아닌 **Feature 폴더**로 구성

### Feature 컨테이너 (Layer 파일 포함)

```markdown
# Order Feature

부모: [[Order Management]](../README.md)

개요: 주문 생성, 수정, 취소 기능

내용: (기능 개요)

하위 요소:
- order.contracts.md   (Layer 1: Interface)
- order.types.md       (Layer 2: Model)
- order.functions.md   (Layer 3: Logic)
- order.effects.md     (Layer 4: Side Effects)
- order.pipelines.md   (Layer 5: Orchestration)
- order.flows.md       (Layer 6: Documentation)
```

**핵심**: 각 Feature는 **고정된 6개 Layer 파일** 포함

### Layer 파일 (세부 문서)

```markdown
# Order Contracts

부모: [[Order Feature]](./README.md)

개요: Order 기능의 모든 Commands, Events, Queries 정의

내용: (계약 스펙)

하위 요소: (없음 - Layer 파일은 리프 노드)

예제: (실행 코드)
```

**핵심**: Layer 파일은 **더 이상 하위 요소 없음**

---

## ⚡ 빠른 참조

### 필수 섹션
- ✅ 위치 (부모 링크)
- ✅ 개요 (책임)
- ✅ 내용 (정의)
- ✅ 예제 (실행 가능)

### 조건부 섹션
- 🔀 하위 요소 (컨테이너만)

### 금지 사항
- ❌ Upstream/Downstream/Dependencies
- ❌ 직계 외 관계 추적
- ❌ 전체 구조 스캔 요구

---

**Last Updated**: 2025-10-13
