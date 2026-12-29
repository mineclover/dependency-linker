---
rdfId: dependency-linker/docs/nextFractal/conventions/6-layer-structure/hierarchical-view.md
id: 6-layer-hierarchical-view
type: specification
status: stable
version: 1.0.0
---

# 1. 계층적 시야 (Hierarchical View) #HierarchicalView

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
│   ├── order-management/      # 하위 컨테이너 (각각도 6개 .md 레이어)
│   └── inventory/             # 하위 컨테이너 (각각도 6개 .md 레이어)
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
