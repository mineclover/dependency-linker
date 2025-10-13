---
id: "fractal/systems/types/semantic-tags"
type: "guide"
status: "active"
---

# Type-to-SemanticTag Mapping

**타입-태그 매핑**: 노드 타입별 적합한 시맨틱 태그 조합

## 개요

이 문서는 각 Node Type과 Edge Type별로 적합한 Semantic Tags 조합을 제시합니다. Type은 대상을 식별하는 필수 속성이며, Semantic Tags는 복합적인 의미와 컨텍스트를 표현하는 선택적 속성입니다.

# Parent #Parent

* [Type System](./README.md) - 타입 시스템 카테고리

# Siblings.Related #Siblings.Related

* [Node Types](./node-types.md) - 노드 타입 분류
* [Edge Types](./edge-types.md) - 엣지 타입 분류

---

## Node Type별 추천 Semantic Tags

### File Types

```typescript
// 일반 소스 파일
type: "file"
semanticTags: ["arch/backend", "domain/auth"]

// 라이브러리
type: "library"
semanticTags: ["access/external", "domain/database"]
```

### Code Symbol Types

```typescript
// 추상 클래스
type: "class"
semanticTags: ["code/abstract", "arch/service", "pattern/template-method"]

// 구현 클래스
type: "class"
semanticTags: ["code/implementation", "arch/repository", "domain/database"]

// 인터페이스
type: "interface"
semanticTags: ["code/interface", "spec/contract", "access/public"]

// 공개 함수
type: "function"
semanticTags: ["code/utility", "access/public", "quality/pure"]

// 비공개 메서드
type: "method"
semanticTags: ["access/private", "quality/async"]

// 상수
type: "constant"
semanticTags: ["code/constant", "access/public"]
```

### Documentation Types

```typescript
// 아키텍처 문서 헤딩
type: "heading-symbol"
semanticTags: ["doc/architecture", "arch/backend", "spec/design"]

// API 문서 헤딩
type: "heading-symbol"
semanticTags: ["doc/api", "spec/api", "access/public"]
```

---

## Edge Type별 의미

### Import 관계
```typescript
type: "imports"
// 의미: 파일 A가 파일/모듈 B를 import함
// 추론: depends_on 관계로 전파
```

### Extends 관계
```typescript
type: "extends"
// 의미: 클래스 A가 클래스 B를 상속
// 추론: depends_on 관계로 전파, 상속 가능
```

### Calls 관계
```typescript
type: "calls"
// 의미: 함수 A가 함수 B를 호출
// 추론: depends_on 관계로 전파
```

---

## Semantic Tag 카테고리

### 1. Architecture (`arch/`)
아키텍처 레이어 및 패턴
- `arch/frontend`, `arch/backend`
- `arch/service`, `arch/repository`, `arch/controller`

### 2. Domain (`domain/`)
비즈니스 도메인
- `domain/auth`, `domain/database`, `domain/payment`

### 3. Access (`access/`)
접근 제어
- `access/public`, `access/private`, `access/external`

### 4. Code (`code/`)
코드 구현 유형
- `code/abstract`, `code/implementation`, `code/interface`, `code/utility`

### 5. Quality (`quality/`)
코드 품질 특성
- `quality/pure`, `quality/async`, `quality/tested`

### 6. Pattern (`pattern/`)
디자인 패턴
- `pattern/singleton`, `pattern/template-method`, `pattern/factory`

### 7. Spec (`spec/`)
명세 및 계약
- `spec/contract`, `spec/api`, `spec/design`

### 8. Doc (`doc/`)
문서 유형
- `doc/architecture`, `doc/api`, `doc/guide`

---

# Dependencies #Dependencies

* [Architecture/Storage](../architecture/storage.md) - Semantic Tag 생성 규칙

---

**Last Updated**: 2025-10-12
**Tag Categories**: 8
**Usage**: Optional (complementary to Type)
