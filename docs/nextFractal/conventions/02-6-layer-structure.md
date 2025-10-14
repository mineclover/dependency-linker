---
rdfId: dependency-linker/docs/nextFractal/conventions/6-layer-structure.md
id: 6-layer-structure-convention
type: convention
status: stable
version: 1.0.0
---

# 6-Layer 구조 컨벤션

**Parent**: [컨벤션 개요](./README.md)

프랙탈 구조를 6개 레이어로 구성하는 컨벤션입니다. Software architecture 문서화에 최적화되어 있습니다.

---

## 1. 계층적 시야 (Hierarchical View)

### 1.1 컨테이너 개념

프랙탈 구조는 **컨테이너(Container)**의 중첩으로 이루어집니다.

```
Container (Depth N)
├── 6개 레이어
└── 하위 컨테이너들 (각각도 6개 레이어)
    └── 더 하위 컨테이너들 (각각도 6개 레이어)
        └── ... (무한 재귀 가능)
```

**컨테이너 정의**:
- 독립적인 책임 범위를 가진 문서 단위
- 항상 6개 레이어 구조를 유지
- 다른 컨테이너를 포함하거나 리프 노드

### 1.2 시스템 컨테이너 (Depth 0)

**관점**: 전체 시스템을 6개 레이어로 바라봄

```
project-root/
├── 📋 contracts.md            # Layer 1: Interface
├── 🏗️ types.md                # Layer 2: Model
├── ⚙️ functions.md            # Layer 3: Logic
├── 🔌 effects.md              # Layer 4: Side Effects
├── 🔗 pipelines.md            # Layer 5: Orchestration
├── 📚 flows.md                # Layer 6: Documentation
├── 🏢 domains/                # 하위 컨테이너 폴더 (프랙탈 반복)
│   ├── order-management/      # 하위 컨테이너 (각각 6개 .md 레이어)
│   └── inventory/             # 하위 컨테이너 (각각 6개 .md 레이어)
└── 🔧 infrastructure/         # 공통 인프라 폴더
```

**핵심 구분**:
- **Layer = `.md` 파일**: 6개 레이어는 항상 마크다운 파일
- **하위 컨테이너 = 폴더**: 확장이 필요한 경우 폴더 생성

**시야 특징**:
- 최상위 경계: 전체 시스템의 인터페이스
- 하위 컨테이너: Bounded Contexts (도메인)
- 관심사: 시스템 전체 아키텍처와 도메인 간 관계

### 1.3 도메인 컨테이너 (Depth 1)

**관점**: 하나의 도메인을 6개 레이어로 바라봄

```
domains/order-management/      # 시스템과 동일한 구조!
├── 📋 contracts.md            # Layer 1
├── 🏗️ types.md                # Layer 2
├── ⚙️ functions.md            # Layer 3
├── 🔌 effects.md              # Layer 4
├── 🔗 pipelines.md            # Layer 5
├── 📚 flows.md                # Layer 6
├── order/                     # 하위 컨테이너 (각각 6개 .md 레이어)
├── order-item/                # 하위 컨테이너 (각각 6개 .md 레이어)
├── 🧪 __tests__/              # 테스팅 폴더
└── 📖 README.md               # 도메인 개요
```

**핵심 구분**:
- **Layer = `.md` 파일**: 도메인 레벨의 6개 레이어
- **하위 컨테이너 = 폴더명**: 더 세밀한 단위로 확장 (직접 배치)

**시야 특징**:
- 경계: Bounded Context 내부
- 하위 컨테이너: Aggregates, Modules
- 관심사: 도메인 로직과 비즈니스 규칙

### 1.4 모듈 컨테이너 (Depth 2+)

**관점**: 하나의 모듈/Aggregate를 6개 레이어로 바라봄

```
order/                         # 모듈도 동일한 구조!
├── 📋 contracts.md            # Layer 1: Type Contract
├── 🏗️ types.md                # Layer 2: State Model
├── ⚙️ functions.md            # Layer 3: Pure Functions
├── 🔌 effects.md              # Layer 4: Side Effects
├── 🔗 pipelines.md            # Layer 5: State Machine
├── 📚 flows.md                # Layer 6: Documentation
├── draft-order/               # 하위 컨테이너 (필요시)
├── confirmed-order/           # 하위 컨테이너 (필요시)
└── 🧪 __tests__/
```

**핵심 구분**:
- **Layer = `.md` 파일**: 모듈 레벨의 6개 레이어
- **하위 컨테이너 = 폴더명**: 더 세밀한 단위로 확장 (직접 배치, 필요시)

**시야 특징**:
- 경계: 단일 Aggregate 또는 모듈
- 하위 컨테이너: 필요시 SubModules/Components
- 관심사: 구체적 구현과 상태 관리

### 1.5 깊이 결정 원칙

**얕은 구조 (Depth 0-2)**: 작은 프로젝트, MVP
```
project-root/
├── contracts.md, types.md, ... (6개 .md)
└── domains/
    └── order-management/
        ├── contracts.md, types.md, ... (6개 .md)
        ├── order/ (하위 컨테이너)
        └── payment/ (하위 컨테이너)
```

**중간 구조 (Depth 0-4)**: 중규모 프로젝트
```
project-root/
├── 6개 .md 레이어
└── domains/
    └── order-management/
        ├── 6개 .md 레이어
        └── order/
            ├── 6개 .md 레이어
            ├── draft-order/ (하위 컨테이너, 필요시)
            └── confirmed-order/ (하위 컨테이너, 필요시)
```

**깊은 구조 (Depth 0-6+)**: 대규모 시스템
```
각 레벨마다:
- 6개 .md 레이어 (항상)
- 하위 컨테이너 폴더 (필요시)
```

**결정 기준**:
- 복잡도에 따라 깊이 증가
- 각 깊이는 명확한 책임 경계
- **Layer = `.md`, 확장 = 폴더** 구분 명확
- 과도한 깊이는 지양 (보통 5-6 이상은 재고)

---

## 2. 6-Layer 관점 (Layer View)

### 2.1 Layer 의존성 흐름

```
📋 Contract (What: 인터페이스 정의)
    ↓ (참조)
🏗️ Type (What: 데이터 모델)
    ↓ (사용)
⚙️ Function (How: 순수 로직)
    ↓ (조합)
🔌 Effect (How: 부수효과)
    ↓ (통합)
🔗 Pipeline (How: 조합/실행)
    ↓ (설명)
📚 Flow (Why: 문서화)
```

**흐름 원칙**:
- 단방향: 역방향 참조 금지
- 명확한 경계: 각 레이어는 독립적 책임
- 추상도 증가: Contract (추상) → Effect (구체)
- 모든 컨테이너 동일: Depth와 무관하게 같은 흐름

### 2.2 각 Layer의 시야

#### 📋 Layer 1: Contracts
**관점**: "무엇을 제공하는가?"

- 인터페이스 정의
- 시스템 경계 명시
- 의존성 없음 (최상위)

**컨테이너별 차이**:
- System: 전체 시스템 API
- Domain: 도메인 경계 인터페이스
- Module: 모듈 타입 계약

#### 🏗️ Layer 2: Types
**관점**: "어떤 데이터 구조인가?"

- Contract 참조하여 데이터 모델 정의
- 상태 구조, 제약 조건
- 타입 안전성 보장

**컨테이너별 차이**:
- System: 시스템 전체 타입
- Domain: 도메인 모델 (Aggregates, VOs)
- Module: 구체적 상태 타입

#### ⚙️ Layer 3: Functions
**관점**: "어떻게 변환하는가?"

- Type 사용하여 순수 로직 구현
- 부수효과 없음
- 테스트 가능한 변환

**컨테이너별 차이**:
- System: 시스템 레벨 유틸리티
- Domain: 비즈니스 로직
- Module: 구체적 계산/검증

#### 🔌 Layer 4: Effects
**관점**: "외부와 어떻게 상호작용하는가?"

- Function 조합하여 부수효과 처리
- 외부 의존성 (DB, API, File)
- 격리 가능한 부수효과

**컨테이너별 차이**:
- System: 시스템 레벨 인프라
- Domain: 도메인 외부 통신
- Module: 모듈별 I/O 처리

#### 🔗 Layer 5: Pipelines
**관점**: "어떻게 조합하는가?"

- Function + Effect 조합
- 실행 순서 정의
- 에러 처리 통합

**컨테이너별 차이**:
- System: 시스템 전체 오케스트레이션
- Domain: 유스케이스 파이프라인
- Module: 상태 머신

#### 📚 Layer 6: Flows
**관점**: "왜 필요하고 어떻게 사용하는가?"

- Pipeline 설명
- 다이어그램과 예제
- 의사결정 배경

**컨테이너별 차이**:
- System: 시스템 아키텍처 문서
- Domain: 도메인 플로우 다이어그램
- Module: 모듈 사용 가이드

### 2.3 Layer 간 경계 검증

**규칙**:
1. Contract는 어떤 Layer도 참조 불가
2. Type은 Contract만 참조
3. Function은 Type까지 참조
4. Effect는 Function까지 참조
5. Pipeline은 Effect까지 참조
6. Flow는 모든 Layer 참조 가능 (문서화 목적)

**검증 방법**:
- Import 분석: 역방향 import 검출
- 타입 체크: 순환 참조 방지
- 린터 규칙: Layer 경계 강제

---

## 3. 리소스 참조 관점 (Resource Reference View)

### 3.1 리소스 정의

**리소스란?**
- 불변(Immutable) 또는 상수(Constant)로 취급되는 참조 가능한 자산
- 템플릿, 설정 스키마, 상수 집합, API 스펙 등

**코드 vs 리소스**:
```
코드 (Mutable):
- 비즈니스 로직 구현
- 상태 변경 가능
- 프로젝트마다 다름
- 양방향 참조 가능

리소스 (Immutable/Constant):
- 재사용 가능한 템플릿/정의
- 변경 시 전체 영향
- 프로젝트 간 공유 가능
- **단방향 참조만 허용**
```

### 3.2 단방향 참조 원칙

**핵심 원칙**: 코드 → 리소스 (단방향), 리소스 ↛ 코드 (참조 금지)

```
[Source Code Layer]
Component.tsx ──→ template.tsx (참조 가능)
Service.ts ──→ schema.json (참조 가능)
Config.ts ──→ constants.ts (참조 가능)

[Resource Layer]
template.tsx ╳──→ Component.tsx (참조 금지)
schema.json ╳──→ Service.ts (참조 금지)
constants.ts ╳──→ Config.ts (참조 금지)
```

**이유**:
- 리소스 독립성 유지
- 재사용성 극대화
- 변경 영향 범위 명확화
- 순환 참조 방지

### 3.3 리소스 참조 표기

**형식**: 일반 링크와 동일하되, 불릿 코멘트로 명시

```markdown
[[ComponentTemplate]](templates/component.template.tsx)
- 리소스: 템플릿 (불변)
- 참조 방향: 단방향 (코드 → 리소스)

[[APISchema]](schemas/api.schema.json)
- 리소스: 스키마 (불변)
- 참조 방향: 단방향 (코드 → 리소스)
```

**특징**:
- 상대 경로 사용 권장
- 불릿 코멘트로 리소스 속성 명시
- 단방향 참조 원칙 문서화

### 3.4 리소스 검증

**검증 항목**:
- ✅ 모든 리소스 참조가 유효한가?
- ✅ 역방향 참조가 없는가?
- ✅ 리소스가 실제로 존재하는가?
- ✅ 리소스 버전이 호환되는가?

---

## 4. 파일 레벨 관점 (File Level View)

### 4.1 파일 내부 프랙탈 구조

**관점**: 각 `.md` 파일도 6개 레이어 패턴을 따름

```markdown
# {EntityName}

## 📍 Navigation (Meta)
- 현재 위치, 상위/하위 링크

## 📝 Overview (Contract)
- 무엇인가? 왜 필요한가?

## 🎯 Specification (Type)
- 타입 정의, 제약 조건

## ⚙️ Behavior (Function)
- 동작 정의, 순수 로직

## 🔌 Integration (Effect)
- 외부 의존성, 부수효과

## 🔗 Composition (Pipeline)
- 조합 방법, 사용 예시

## 📚 Documentation (Flow)
- 상세 설명, 다이어그램

## 🔗 Relationships
- Upstream, Downstream, Dependencies

## 🔍 Metadata
- 버전, 상태, 태그
```

**흐름**:
- Navigation: 위치 파악
- Overview → Specification: 추상 개념
- Behavior → Integration: 구체 구현
- Composition: 실전 사용
- Documentation: 깊은 이해
- Relationships: 연결
- Metadata: 관리 정보

### 4.2 섹션 간 관계

**수직 관계** (추상 → 구체):
```
Overview (What)
    ↓
Specification (Data)
    ↓
Behavior (Logic)
    ↓
Integration (I/O)
    ↓
Composition (Usage)
    ↓
Documentation (Why)
```

**수평 관계** (같은 레벨):
- Relationships: 다른 파일과의 연결
- Metadata: 문서 자체 정보

---

## 5. 검증 관점 (Validation View)

### 5.1 구조 검증

**모든 컨테이너 공통 검증** (재귀적 적용):

```markdown
- [ ] 6개 레이어 디렉토리/파일 존재
  - [ ] contracts/ (또는 {name}.adt.md)
  - [ ] types/ (또는 {name}-state.type.md)
  - [ ] functions/ (또는 {name}.functions.md)
  - [ ] effects/ (또는 {name}.effects.md)
  - [ ] pipelines/ (또는 {name}.pipeline.md)
  - [ ] flows/ (또는 {name}.flow.md)

- [ ] 각 레이어에 적절한 문서 존재

- [ ] 하위 컨테이너 디렉토리 존재 (필요한 경우)

- [ ] 컨테이너 README에 프랙탈 구조 설명

- [ ] 상위 컨테이너와 일관된 구조 유지
```

### 5.2 의존성 검증

**Layer 간 의존성**:
```markdown
- [ ] Contract는 어떤 Layer도 참조하지 않음
- [ ] Type은 Contract만 참조
- [ ] Function은 Type까지만 참조
- [ ] Effect는 Function까지만 참조
- [ ] Pipeline은 Effect까지만 참조
- [ ] Flow는 모든 Layer 참조 가능 (문서화)
```

**리소스 참조**:
```markdown
- [ ] 코드 → 리소스 참조만 존재
- [ ] 리소스 → 코드 참조 없음
- [ ] 모든 리소스 참조가 유효
- [ ] 리소스 버전 호환성 확인
```

### 5.3 일관성 검증

**파일 레벨**:
```markdown
- [ ] 📍 Navigation 섹션 존재
- [ ] 📝 Overview 섹션 존재
- [ ] 🎯 Specification 섹션 존재
- [ ] 🔗 Relationships 섹션 존재
- [ ] 🔍 Metadata 섹션 존재
```

**컨테이너 레벨**:
```markdown
- [ ] README에 6개 레이어 설명
- [ ] 각 레이어 README 또는 인덱스 존재
- [ ] 하위 컨테이너 목록 명시
- [ ] 상위 컨테이너로의 링크
```

### 5.4 완전성 검증

**문서 커버리지**:
```markdown
- [ ] 모든 Contract에 대응하는 Type 존재
- [ ] 모든 Type에 대응하는 Function 존재
- [ ] 주요 Pipeline에 대응하는 Flow 존재
- [ ] Effect가 필요한 경우 명시적 정의
```

**네비게이션 커버리지**:
```markdown
- [ ] 모든 문서에서 상위 컨테이너 접근 가능
- [ ] Layer 간 이동 링크 존재
- [ ] 형제 문서 링크 존재 (필요시)
- [ ] Cross-level 참조 명시 (필요시)
```

---

## 6. 메타 관점 (Meta View)

### 6.1 프랙탈 깊이 관리

**깊이 결정 시점**:
- 프로젝트 시작: 초기 깊이 설정 (보통 0-3)
- 복잡도 증가: 필요시 깊이 확장
- 리팩토링: 과도한 깊이 정리

**깊이 최적화**:
- Too Shallow: 파일이 너무 많고 관리 어려움 → 깊이 증가
- Too Deep: 탐색 비용 증가 → 병합 고려
- Just Right: 각 레벨이 명확한 책임

### 6.2 진화 전략

**점진적 적용**:
1. Phase 1: 시스템 레벨만 (Depth 0)
2. Phase 2: 주요 도메인 (Depth 1)
3. Phase 3: 복잡한 모듈 (Depth 2+)

**레거시 전환**:
1. 현재 구조 분석
2. 프랙탈 매핑 계획
3. 단계별 마이그레이션
4. 검증 및 정제

### 6.3 도구 지원

**자동화 영역**:
- 구조 검증: 6개 레이어 존재 확인
- 의존성 검사: Layer 간 순환 참조 검출
- 링크 검증: 깨진 링크 탐지
- 문서 생성: 템플릿 기반 스캐폴딩

**수동 영역**:
- 개념 설계: 컨테이너 경계 결정
- 내용 작성: 각 Layer 문서 내용
- 관계 정의: 컨테이너 간 관계
- 품질 리뷰: 일관성 및 완전성

---

## 7. 핵심 통찰

### 프랙탈은 제약이 아닌 자유

**제약처럼 보이지만**:
- 6개 레이어 반복
- 엄격한 의존성 방향
- 일관된 구조

**실제로는 자유**:
- 깊이 제한 없음
- 필요에 따라 확장/축소
- 컨테이너별 독립적 진화

### 패턴 인식의 힘

**한 번 배우면**:
- 모든 레벨에서 적용
- 새 프로젝트에서도 동일
- 학습 비용 제로

**반복이 만드는 직관**:
- "이 정보는 어디 있을까?" → 즉시 알 수 있음
- "다음 단계는?" → 흐름이 보임
- "관련 정보는?" → 네비게이션 명확

### 확장성의 비밀

**복잡도 증가 ≠ 혼란 증가**:
- 프로젝트가 커져도 패턴 동일
- 새 도메인 추가 = 패턴 복사
- 깊이 증가 = 패턴 반복

**선형적 복잡도**:
- 컨테이너 추가 = O(1) 복잡도
- 패턴 일관성 = 예측 가능
- 검증 자동화 = 품질 보장

---

## RelatedDocuments #RelatedDocuments

- **상위**: [컨벤션 개요](./README.md)
- **참조**: [Overview](../overview.md) - 프랙탈 핵심 원칙

---

*Last Updated: 2025-10-13*
