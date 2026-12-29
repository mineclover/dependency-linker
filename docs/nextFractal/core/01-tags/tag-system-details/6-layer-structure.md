---
rdfId: dependency-linker/docs/nextFractal/core/01-tags/tag-system-details/6-layer-structure.md
id: tag-system-6-layer-structure
type: specification
status: stable
version: 1.0.0
---

# 6-Layer 구조

## Parent #Parent

* [프랙탈 태그 시스템](./README.md) @type:specification - 상위 태그 시스템 문서

### Layer 구성

```
Layer 6: flows.md        (Why + How + Architecture)
          ↑ 의존
Layer 5: pipelines.md    (Orchestration + Workflows)
          ↑ 의존
Layer 3: functions.md    Layer 4: effects.md
(Pure Logic)             (Side Effects)
          ↑ 의존 (둘 다)
Layer 2: types.md        (Data Model)
          ↑ 의존
Layer 1: contracts.md    (Interface Contracts)
```

### 각 레이어 설명

**Layer 1: [Contracts](./contracts.md)** - "무엇을" 정의
- 15개 태그의 인터페이스 명세
- 카디널리티, 의미론적 정의, Extension Contract
- 가장 안정적 (변경 시 전체 시스템 영향)

**Layer 2: [Types](./types.md)** - "어떤 데이터로" 표현
- TypeScript 타입 정의 (RelationshipItem, DocumentRelationships, etc.)
- Contract를 데이터 모델로 구체화
- IDE 자동완성 + 컴파일 타임 검증

**Layer 3: [Functions](./functions.md)** - "어떻게 처리" (순수 로직)
- parseHeadingTag(), validateCardinality() 등
- 부수효과 없는 순수 함수 (Pure Functions)
- 100% 예측 가능, 테스트 용이

**Layer 4: [Effects](./effects.md)** - "외부와 어떻게 상호작용" (부수효과)
- readDocument(), storeAnalysisResult() 등
- 파일 I/O, DB 접근, 네트워크 호출
- 비결정적, 에러 가능

**Layer 5: [Pipelines](./pipelines.md)** - "어떻게 조합" (오케스트레이션)
- analyzeDocument(), analyzeDirectory() 등
- Functions + Effects를 조합한 워크플로우
- 재사용 가능한 분석 파이프라인

**Layer 6: [Flows](./flows.md)** - "왜 필요하고 어떻게 사용하는가?"
- 설계 이유, 아키텍처 다이어그램, 사용 흐름
- 마이그레이션 가이드, Best Practices
- 최상위 레이어 (모든 하위 레이어 의존)

### 왜 6-Layer인가?

**문제**: 기존 15개 개별 파일 구조
- ❌ 새 태그 = 새 파일 (O(n) 복잡도)
- ❌ What/How/Why 혼재
- ❌ 의존성 불명확

**해결**: 6-Layer 구조
- ✅ 새 태그 = 6개 파일 내부 섹션 추가 (O(1) 복잡도)
- ✅ 레이어별 관심사 분리
- ✅ 명확한 단방향 의존성

### 레이어 읽기 순서

**처음 배우는 경우**:
1. contracts.md → "15개 태그가 무엇인지" 이해
2. flows.md → "어떻게 사용하는지" 실전 예제
3. types.md → "데이터 구조" 파악
4. pipelines.md → "전체 분석 워크플로우" 이해

**구현하는 경우**:
1. contracts.md → 인터페이스 확인
2. types.md → 타입 확인
3. functions.md → 순수 로직 구현
4. effects.md → I/O 구현
5. pipelines.md → 조합

**확장하는 경우** (새 태그 추가):
1. contracts.md에 새 Contract 추가
2. types.md에 필드 추가
3. functions.md에 파싱 로직 추가
4. effects.md에 저장 로직 추가 (필요시)
5. pipelines.md에 통합 (필요시)
6. flows.md에 사용 예시 추가
