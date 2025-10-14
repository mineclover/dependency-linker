---
rdfId: dependency-linker/docs/nextFractal/core/hierarchy-management.md
id: fractal-hierarchy-management
type: feature
status: stable
version: 1.0.0
---

# 계층 관리 (Hierarchy Management)

프랙탈 문서에서 심볼의 계층을 동적으로 조정하는 시스템입니다.

# Parent #Parent

* [Overview](../overview.md) @type:guide - 프랙탈 문서 구조 개요

# Dependencies #Dependencies

* [Symbol System](./02-symbol-system.md) @type:feature !required - 심볼 시스템

# Siblings.Related #Siblings.Related

* [Workflow](./05-workflow.md) @type:guide #relation:complementary - 작업 흐름
* [Core Principles](./04-core-principles.md) @type:guide #relation:complementary - 핵심 원칙

# References #References

* [Code Refactoring Patterns](https://refactoring.com/) @external:reference - 리팩토링 패턴

---

## 📊 재사용성과 계층

### 기본 원칙

구현 중 **재사용성이 높은 심볼**이 나타날 경우, 심볼 자체의 **계층을 높여야** 합니다.

**이유**:
- 심볼은 기본적으로 아래로 뻗어나갑니다
- 여러 심볼에서 필요로 한다면 → 더 높은 계층에 위치해야 합니다

### 재사용성 판단 기준

| 재사용 횟수 | 권장 위치 | 설명 |
|------------|----------|------|
| 1-2회 | 현재 위치 유지 | 지역적 사용 |
| 3-5회 | 상위 컨테이너 | 모듈 내 공유 |
| 6회 이상 | 공유 영역 | 프로젝트 전역 공유 |

---

## 🔼 계층을 높인다는 의미

### 코드 작성 방식의 예시

```typescript
// Case 1: 함수 스코프 내 선언
function example() {
  const helper = () => {}  // 지역 사용
}

// Case 2: 파일 export
export const helper = () => {}  // 파일 내 공유

// Case 3: 공유 폴더로 이동
// shared/helper.ts
export const helper = () => {}  // 여러 파일에서 공유
```

### 접근 경로 변화

```
./type.ts          # 같은 폴더 (Case 1)
../type.ts         # 한 단계 위 (Case 2)
../../type.ts      # 두 단계 위 (Case 3)
../../../type.ts   # 세 단계 위 (전역 공유)
```

---

## 📝 문서에 적용

### 계층 상승 프로세스

이러한 개념을 **문서에도 동일하게 적용**합니다.

#### Before: 특정 Feature 전용

```
feature-a/
├── types.md
│   ## ValidationResult    # feature-a에서만 사용
│
└── functions.md
    Uses: [ValidationResult](./types.md#validationresult)
```

#### After: 재사용성 발견

여러 feature에서 `ValidationResult`를 사용하게 되면:

```
shared/
├── types.md
│   ## ValidationResult    # 여러 feature에서 공유
│
feature-a/
└── functions.md
    Uses: [ValidationResult](../shared/types.md#validationresult)
```

### 이동 트리거

**계층 상승이 필요한 시점**:
1. 다른 feature에서 같은 심볼 참조 시도
2. 심볼이 3개 이상의 파일에서 사용될 때
3. 심볼이 공통 패턴으로 인식될 때

---

## 🔄 동적 조정 예시

### 단계별 계층 변화

```
Step 1: Local (지역)
feature-a/
├── helper.md              # feature-a 전용

↓ (feature-b에서도 필요)

Step 2: Module (모듈)
features/
├── shared/
│   └── helper.md          # feature-a, feature-b 공유
├── feature-a/
└── feature-b/

↓ (다른 모듈에서도 필요)

Step 3: Global (전역)
shared/
├── helper.md              # 프로젝트 전역 공유

features/
├── feature-a/
├── feature-b/
└── feature-c/
```

### 경로 업데이트

계층 상승 시 모든 참조 경로를 업데이트해야 합니다:

```markdown
<!-- Before: feature-a/functions.md -->
[Helper](./helper.md#function)

<!-- After: feature-a/functions.md -->
[Helper](../../shared/helper.md#function)
```

---

## 🎯 계층 결정 가이드

### Decision Tree

```
심볼 재사용 필요?
├─ No → 현재 위치 유지
└─ Yes → 몇 개 파일에서 사용?
    ├─ 2-3개 (같은 feature) → feature 내 shared/
    ├─ 4-6개 (같은 모듈) → module shared/
    └─ 7개 이상 (여러 모듈) → 프로젝트 shared/
```

### 계층 상승 체크리스트

- [ ] 재사용 횟수 확인 (3회 이상?)
- [ ] 사용 범위 파악 (feature/module/project?)
- [ ] 새 위치 결정 (어느 계층?)
- [ ] 파일 이동
- [ ] 모든 참조 경로 업데이트
- [ ] `symbol.md` 인덱스 업데이트

---

## 🔍 계층 조정의 신호

### 상승 신호 (Promotion Signals)

다음과 같은 상황에서 계층 상승을 고려하세요:

1. **중복 정의**: 같은 내용이 여러 곳에 반복됨
2. **복사-붙여넣기**: 다른 파일에 복사해서 사용
3. **Cross-Reference**: 다른 feature에서 참조 필요
4. **공통 패턴**: 여러 곳에서 유사한 개념 사용

### 하강 신호 (Demotion Signals)

다음과 같은 상황에서 계층 하강을 고려하세요:

1. **단일 사용**: 한 곳에서만 사용됨
2. **과도한 추상화**: 너무 일반화되어 실용성 떨어짐
3. **불필요한 간접성**: 참조 경로가 지나치게 복잡
4. **특정 Feature 종속**: 특정 feature에만 의미 있음

---

## BestPractices #BestPractices

### 점진적 상승

처음부터 전역 공유로 만들지 말고, 필요에 따라 점진적으로 상승:

```
Local → Feature Shared → Module Shared → Project Shared
```

### 명확한 네이밍

계층이 높아질수록 더 일반적인 이름 사용:

```
Local:   UserValidation
Feature: Validation
Module:  Validator
Global:  ValidatorBase
```

### 문서화

계층 변경 시 변경 이유를 문서화:

```markdown
## ValidationResult

공유 검증 결과 타입입니다.

**계층 변경 이력**:
- v1.0: feature-a/types.md (지역)
- v1.5: features/shared/types.md (feature-b, feature-c에서도 사용)
- v2.0: shared/types.md (프로젝트 전역 공유)
```

---

## 🌟 핵심 가치

### 동적 진화
문서 구조가 사용 패턴에 따라 자연스럽게 진화합니다.

### 재사용 극대화
공유 심볼을 쉽게 발견하고 재사용할 수 있습니다.

### 유지보수성
계층이 적절하게 조정되어 있으면 변경 영향 범위가 명확합니다.

### 코드와 일관성
코드의 리팩토링 원칙을 문서에도 동일하게 적용합니다.

---

*Last Updated: 2025-10-13*
