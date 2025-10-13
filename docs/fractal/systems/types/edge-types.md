---
id: "fractal/systems/types/edge-types"
type: "reference"
status: "active"
---

# Edge Types

**엣지 타입**: 노드 간 관계 유형 식별

## 개요

Edge Type은 그래프 데이터베이스에서 노드 간의 관계가 어떤 유형인지 명확히 식별합니다. 모든 엣지는 반드시 하나의 type을 가지며, 이는 import, call, extends 등 코드베이스의 구체적인 관계를 나타냅니다.

# Parent #Parent

* [Type System](./README.md) - 타입 시스템 카테고리

# Siblings.Related #Siblings.Related

* [Node Types](./node-types.md) - 노드 타입 분류
* [Semantic Tags](./semantic-tags.md) - 시맨틱 태그 매핑

---

## Edge Type 분류

### 1. Structural Relationships (구조적 관계)
코드 구조를 나타내는 기본 관계

| Type | 방향 | 설명 | 예시 |
|------|------|------|------|
| `contains` | A → B | A가 B를 포함 | File contains Class |
| `declares` | A → B | A가 B를 선언 | File declares Function |
| `belongs_to` | A → B | A가 B에 속함 | Method belongs_to Class |

**특성**:
- `contains`: Transitive (전이적), Inheritable (상속 가능)
- `declares`: Inheritable (상속 가능)
- `belongs_to`: Transitive (전이적)

### 2. Dependency Relationships (의존성 관계)
코드 간 의존성을 나타냄

| Type | 방향 | 설명 | 예시 |
|------|------|------|------|
| `depends_on` | A → B | A가 B에 의존 | ServiceA depends_on ServiceB |
| `imports` | A → B | A가 B를 import | File imports Module |
| `imports_library` | A → B | A가 라이브러리 B를 import | File imports_library React |
| `imports_file` | A → B | A가 파일 B를 import | File imports_file Utils |
| `exports_to` | A → B | A가 B로 export | Module exports_to Public |

**특성**:
- `depends_on`: Transitive (전이적)
- `imports`: Parent는 `depends_on`

### 3. Code Execution Relationships (실행 관계)
런타임 실행 관계

| Type | 방향 | 설명 | 예시 |
|------|------|------|------|
| `calls` | A → B | A가 B를 호출 | functionA calls functionB |
| `instantiates` | A → B | A가 B의 인스턴스 생성 | Service instantiates Model |
| `uses` | A → B | A가 B를 사용 | Component uses Hook |
| `accesses` | A → B | A가 B에 접근 | Method accesses Property |

**특성**:
- `calls`: Parent는 `depends_on`
- `instantiates`: Parent는 `depends_on`
- `uses`: Parent는 `depends_on`

### 4. Type System Relationships (타입 관계)
타입 시스템 관련 관계

| Type | 방향 | 설명 | 예시 |
|------|------|------|------|
| `extends` | A → B | A가 B를 상속 | SubClass extends BaseClass |
| `implements` | A → B | A가 B를 구현 | Class implements Interface |
| `has_type` | A → B | A가 타입 B를 가짐 | Variable has_type String |
| `returns` | A → B | A가 타입 B를 반환 | Function returns User |
| `throws` | A → B | A가 예외 B를 던짐 | Function throws Error |

**특성**:
- `extends`: Parent는 `depends_on`, Inheritable (상속 가능)
- `implements`: Parent는 `depends_on`, Inheritable (상속 가능)

### 5. Modification Relationships (변경 관계)
코드 변경 및 재정의

| Type | 방향 | 설명 | 예시 |
|------|------|------|------|
| `overrides` | A → B | A가 B를 오버라이드 | ChildMethod overrides ParentMethod |
| `shadows` | A → B | A가 B를 가림 | LocalVar shadows OuterVar |
| `assigns_to` | A → B | A가 B에 할당 | Expression assigns_to Variable |

### 6. Documentation Relationships (문서 관계)
마크다운 및 문서 관련

| Type | 방향 | 설명 | 예시 |
|------|------|------|------|
| `md-link` | A → B | 마크다운 링크 | Doc links to Doc |
| `md-image` | A → B | 마크다운 이미지 | Doc includes Image |
| `md-wikilink` | A → B | 위키 스타일 링크 | Doc wikilinks Doc |
| `md-symbol-ref` | A → B | 심볼 참조 | Doc references Class |
| `md-include` | A → B | 파일 포함 | Doc includes Snippet |
| `md-code-ref` | A → B | 코드 블록 참조 | Doc references CodeFile |
| `md-anchor` | A → B | 내부 앵커 | Section links Anchor |
| `md-hashtag` | A → B | 해시태그 참조 | Doc tags Topic |
| `md-contains-heading` | A → B | 헤딩 포함 | Doc contains Heading |

**특성**:
- `md-link`, `md-wikilink`, `md-symbol-ref`, `md-include`: Transitive (전이적)
- `md-contains-heading`: Hierarchical (계층적)

### 7. Meta Relationships (메타 관계)
추가적인 관계

| Type | 방향 | 설명 | 예시 |
|------|------|------|------|
| `annotated_with` | A → B | A가 B로 데코레이트됨 | Class annotated_with @Injectable |
| `references` | A → B | A가 B를 참조 | Code references Symbol |

---

# Dependencies #Dependencies

* [Architecture/Storage](../architecture/storage.md) - 엣지 저장 및 계층 구조
* [Architecture/Inference](../architecture/inference.md) - 계층적 추론

---

**Last Updated**: 2025-10-12
**Total Types**: 32
**Hierarchy Support**: Yes (parent-child relationships)
