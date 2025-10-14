---
rdfId: dependency-linker/docs/nextFractal/core/tags/functions/README.md
type: specification
status: stable
---

# Function Specifications

이 디렉토리는 Tag System의 순수 함수(Pure Functions)를 카테고리별로 상세하게 명세합니다.

# Parent #Parent

* [Tag System Functions](../functions.md) @type:specification

---

## 문서 구조 #Structure

각 함수 카테고리는 별도 파일로 관리됩니다:

| File | Category | Functions |
|------|----------|-----------|
| **parsing.md** | 파싱 함수 | parseHeadingTag, parseMetadata, parseRelationshipLink |
| **validation.md** | 검증 함수 | validateCardinality, validateRelationships, detectCircularDependency |
| **transformation.md** | 변환 함수 | normalizeRelationshipItem, buildDependencyGraph |
| **query.md** | 쿼리 함수 | filterRelationshipsByMetadata, findTransitiveDependencies |
| **utility.md** | 유틸리티 함수 | isInternalLink, extractTagFromHeading |
| **composition.md** | 합성 패턴 | 함수 조합 예제 |

---

## 문서 읽기 순서 #ReadingOrder

### 1. 순수 함수 기초 이해
1. [Parent: functions.md](../functions.md) - Pure Functions 개요
2. [Dependencies: contracts.md](../contracts.md) - 인터페이스 계약
3. [Dependencies: types.md](../types.md) - 데이터 모델

### 2. 카테고리별 상세 학습
1. **Parsing** ([parsing.md](./parsing.md)) - 태그 및 메타데이터 파싱
2. **Validation** ([validation.md](./validation.md)) - 규칙 검증
3. **Transformation** ([transformation.md](./transformation.md)) - 데이터 변환
4. **Query** ([query.md](./query.md)) - 관계 탐색
5. **Utility** ([utility.md](./utility.md)) - 헬퍼 함수
6. **Composition** ([composition.md](./composition.md)) - 함수 합성

---

*Last Updated: 2025-10-14*
