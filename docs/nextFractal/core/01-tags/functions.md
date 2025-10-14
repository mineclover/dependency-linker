---
rdfId: dependency-linker/docs/nextFractal/core/tags/functions.md
type: specification
status: stable
---

# Tag System Functions (Layer 3: Pure Logic)

**레이어 정의**: 순수 함수 로직 - "어떻게 처리"하는가 (부수효과 없음)

**의존성**: contracts.md (인터페이스), types.md (데이터 모델)

**피의존성**: effects.md, pipelines.md, flows.md

---

# Parent #Parent

* [Tag System Overview](./README.md) @type:specification

# Dependencies #Dependencies

* [Contracts](./contracts.md) @type:specification - 태그 인터페이스 정의
* [Types](./types.md) @type:specification - 데이터 모델

---

## Overview #Overview

이 문서는 Fractal Document System의 **순수 함수(Pure Functions)**를 명세합니다.

모든 함수는:
- **부수효과 없음** (No side effects): 파일 I/O, DB 접근, 네트워크 호출 없음
- **동일 입력 → 동일 출력** (Deterministic): 예측 가능한 동작
- **테스트 용이** (Testable): 단위 테스트 100% 커버리지 가능
- **합성 가능** (Composable): 작은 함수 → 큰 함수 조합 가능

**Layer 구분**:
- ✅ Layer 3 (functions.md): 순수 함수 (이 문서)
- ❌ Layer 4 (effects.md): 부수효과 함수 (파일 읽기, DB 쓰기 등)

---

## Function Categories #FunctionCategories

| Category | Description | Key Functions | Document |
|----------|-------------|---------------|----------|
| **Parsing** | 태그 및 메타데이터 파싱 | parseHeadingTag, parseMetadata, parseRelationshipLink | [parsing.md](./functions/parsing.md) |
| **Validation** | 규칙 검증 및 에러 탐지 | validateCardinality, validateRelationships, detectCircularDependency | [validation.md](./functions/validation.md) |
| **Transformation** | 데이터 정규화 및 변환 | normalizeRelationshipItem, buildDependencyGraph | [transformation.md](./functions/transformation.md) |
| **Query** | 관계 필터링 및 탐색 | filterRelationshipsByMetadata, findTransitiveDependencies | [query.md](./functions/query.md) |
| **Utility** | 헬퍼 함수 | isInternalLink, extractTagFromHeading | [utility.md](./functions/utility.md) |
| **Composition** | 함수 합성 패턴 | 복합 검증, 링크 추출 패턴 | [composition.md](./functions/composition.md) |

## Children #Children

* [Parsing Functions](./functions/parsing.md) @type:specification !required
* [Validation Functions](./functions/validation.md) @type:specification !required
* [Transformation Functions](./functions/transformation.md) @type:specification !required
* [Query Functions](./functions/query.md) @type:specification !required
* [Utility Functions](./functions/utility.md) @type:specification !required
* [Composition Examples](./functions/composition.md) @type:specification !recommended

---

## Design Principles #DesignPrinciples

### Pure Function Constraints
- **No Side Effects**: 모든 함수는 외부 상태를 변경하지 않음
- **Referential Transparency**: 같은 입력은 항상 같은 출력
- **Composability**: 작은 함수를 조합하여 큰 함수 생성

### Function Signature Pattern
```typescript
function functionName(
  input: InputType,
  config?: ConfigType
): OutputType | null
```

### Error Handling Strategy
- **Return null**: 파싱 실패 시 (optional data)
- **Return ValidationResult**: 검증 실패 시 (에러 리스트 포함)
- **Never throw**: 순수 함수는 예외를 던지지 않음

---

*Last Updated: 2025-10-14*
*Layer: 3 (Functions)*
*Dependencies: contracts.md, types.md*
