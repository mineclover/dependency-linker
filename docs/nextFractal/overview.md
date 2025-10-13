---
id: fractal-document-overview
type: guide
status: stable
version: 2.0.0
---

# 프랙탈 문서 구조 - 개요

프랙탈 문서 시스템의 핵심 개념과 철학을 설명합니다.

# Parent #Parent

* [Fractal Documentation System](../fractal/meta/parser-implementation.md) @type:specification - 프랙탈 문서 시스템 명세

# Children #Children

* [Template](./core/template.md) @type:template - 실제 작성용 템플릿
* [Template Guide](./core/template-guide.md) @type:guide - 템플릿 기능 상세 설명
* [Convention Overview](./conventions/README.md) @type:architecture - 컨벤션 개요
* [Example](./example/README.md) @type:example - 실제 적용 예시

# Dependencies #Dependencies

* [FractalDocumentAnalyzer](../fractal/meta/parser-implementation.md) @type:specification !required - 문서 분석 파서 명세

# Siblings.Related #Siblings.Related

* [6-Layer Structure](./conventions/6-layer-structure.md) @type:convention #relation:complementary - Software architecture용 컨벤션

# References #References

* [Markdown Specification](https://commonmark.org/) @external:specification - Markdown 명세
* [YAML Specification](https://yaml.org/spec/) @external:specification - YAML 명세

---

## 🎯 기본 컨셉

### 의존성 추적 가능한 문서 시스템
기본적인 의존성 추적이 가능한 템플릿으로 문서 간 의존성을 관리합니다.
문서 타입에 매칭되는 추가 섹션을 통해 목적에 맞는 정보를 추가로 관리합니다.

### 계층적 구체화
- **하위 문서**: 정보를 구체적으로 정의
- **상위 문서**: 더 포괄적으로 목적을 설명
- **상위 ↔ 하위**: 충분한 연관성과 탐색 가능성 보장

### 심볼 포인트 (Symbol Point)
프랙탈 구조에서 문서는 깊어질 수 있지만, 결국 **어떤 심볼을 구현하기 위한 세부 사항**을 작성하는 것입니다.

**이해하기 좋은 추상화 수준**이 바로 **심볼 포인트**입니다.

---

## 🔄 작업 흐름

### 1. 주제 결정
작업, 연구, 계획 수립 등에 대한 특정 주제가 결정됩니다.

### 2. 실험적 심볼 생성 (`#labs` 태그)
Layer 파일 내에서 **`#labs` 태그**를 붙여 실험적 노드를 표시합니다.

```markdown
<!-- contracts.md -->
## CreateUserCommand #labs

실험적인 사용자 생성 커맨드입니다. (탐색 중)

**대안 1**: 단일 필드 커맨드
**대안 2**: 다중 단계 커맨드
```

### 3. 노드 안정화 → 태그 제거
선정된 대상은 **노드 안정화**를 거친 후 **`#labs` 태그를 제거**합니다.

```markdown
<!-- contracts.md -->
## CreateUserCommand

사용자 생성 요청을 나타내는 커맨드입니다. (안정화됨)

**구현**: [코드 참조](../../src/commands/CreateUserCommand.ts)
```

### 4. 심볼 인덱스 자동 생성 (`symbol.md`)
`symbol.md`는 **자동 생성되는 인덱스 파일**로, 모든 심볼을 경로와 함께 모읍니다.

```markdown
<!-- symbol.md (자동 생성) -->
# Symbol Index

## Labs (실험적)
- [CreateUserCommand #labs](./contracts.md#createusercommand) - `contracts.md`
- [ExperimentalValidator #labs](./types.md#experimentalvalidator) - `types.md`

## Stable (안정화)
- [User](./types.md#user) - `types.md`
- [Address](./types.md#address) - `types.md`
- [createUser](./functions.md#createuser) - `functions.md`
- [saveUser](./effects.md#saveuser) - `effects.md`

**목적**:
- 중복 심볼 검지
- 전체 심볼 목록 한눈에 파악
- 실험적/안정 심볼 구분
```

### 5. 기능 확장
내부적으로 기능의 고도화가 필요해지면, 또 다른 **심볼 포인트**를 생성하며 확장합니다.

```
feature/
├── contracts.md
├── types.md
├── functions.md
├── symbol.md          # 자동 생성 인덱스
├── sub-feature-1/     # 새로운 심볼 포인트
└── sub-feature-2/     # 새로운 심볼 포인트
```

---

## 📊 심볼 계층 조정

### 재사용성과 계층
구현 중 **재사용성이 높은 심볼**이 나타날 경우, 심볼 자체의 **계층을 높여야** 합니다.

**이유**:
- 심볼은 기본적으로 아래로 뻗어나갑니다
- 여러 심볼에서 필요로 한다면 → 더 높은 계층에 위치해야 합니다

### 계층을 높인다는 의미

코드 작성 방식의 예시:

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

**접근 경로 변화**:
```
./type.ts          # 같은 폴더
../type.ts         # 한 단계 위
../../type.ts      # 두 단계 위
../../../type.ts   # 세 단계 위
```

### 문서에 적용

이러한 개념을 **문서에도 동일하게 적용**합니다.

```
feature-a/
├── helper.md              # feature-a 전용

↓ (재사용성 발견)

shared/
├── helper.md              # 여러 feature에서 사용
```

---

## 🔗 심볼 참조 시스템

### 심볼 노출 방식

코드에서 메서드를 노출하듯, 문서에서도 **심볼을 명시적으로 노출**합니다.

**형식**: 마크다운 heading을 심볼로 활용
```markdown
## User Type           ← 심볼 정의 (Heading)

[User Type](./types.md#user-type)   ← 심볼 참조 (Heading anchor)
```

### Layer 파일 내용 구성

각 Layer 파일(예: `contracts.md`, `types.md`)은 다음과 같이 구성됩니다:

**구조**:
- **Heading**: 심볼 정의 (`#labs` 태그로 실험적 노드 표시)
- **설명**: 심볼에 대한 상세 설명
- **참조 링크**: 문서 또는 코드 참조

**실험적 심볼 예시** (`#labs` 태그):
```markdown
<!-- contracts.md -->
## CreateUserCommand #labs

실험적인 사용자 생성 커맨드입니다. (탐색 중)

**대안 1**: 단일 필드 커맨드
**대안 2**: 다중 단계 커맨드

### 필드 (임시)
- `username`: 사용자명
- `email`: 이메일 주소
```

**안정화된 심볼 예시** (태그 없음):
```markdown
<!-- contracts.md -->
## UpdateUserCommand

사용자 정보 업데이트 커맨드입니다. (안정화됨)

**구현**: [코드 참조](../../src/commands/UpdateUserCommand.ts)
**타입 의존성**: [User](./types.md#user)

### 필드
- `userId`: 사용자 ID
- `updates`: 업데이트할 필드 맵
```

**자동 생성되는 심볼 인덱스** (`symbol.md`):
```markdown
<!-- symbol.md (자동 생성) -->
# Symbol Index

## Labs (실험적)
- [CreateUserCommand #labs](./contracts.md#createusercommand) - `contracts.md`
- [ExperimentalValidator #labs](./types.md#experimentalvalidator) - `types.md`

## Stable (안정화)
- [UpdateUserCommand](./contracts.md#updateusercommand) - `contracts.md`
- [User](./types.md#user) - `types.md`
- [Address](./types.md#address) - `types.md`
- [createUser](./functions.md#createuser) - `functions.md`
- [updateUser](./functions.md#updateuser) - `functions.md`

**목적**:
- 중복 심볼 검지
- 전체 심볼 목록 한눈에 파악
- 실험적/안정 심볼 구분
- 심볼별 경로 추적
```

### 계층적 심볼 접근

```
feature/
├── contracts.md
│   ## CreateUserCommand         # Heading = 심볼
│
├── types.md
│   ## User                       # Heading = 심볼
│
└── functions.md
    ## createUser                 # Heading = 심볼
    Uses:
    - [User](./types.md#user)                          # 같은 컨테이너
    - [Validator](../shared/validators.md#uservalidator)  # 상위 컨테이너
```

**Heading anchor 규칙**:
```markdown
## User Type      → #user-type
## createUser     → #createuser
## API Endpoint   → #api-endpoint
```

---

## 📋 기본 의존성 분석 호환 템플릿

프랙탈 문서는 **기본적인 의존성 추적**을 지원하는 템플릿을 기반으로 합니다.

### 템플릿 구성

템플릿은 다음 요소로 구성됩니다:

1. **YAML Frontmatter**: 문서 메타데이터 (id, type, status, version)
2. **Heading 태그**: 문서 간 관계 정의 (`#Parent`, `#Children`, `#Dependencies` 등)
3. **메타데이터**: 관계 항목에 추가 정보 (`@type:value`, `!strength`, `@external:domain`)
4. **심볼 정의**: `#labs` 태그로 실험적 심볼 표시

### 자동 분석 지원

이 템플릿은 [FractalDocumentAnalyzer](../fractal/meta/parser-implementation.md)와 호환되어 자동으로:
- 문서 간 의존성 그래프 생성
- 순환 의존성 검증
- 관계 타입별 분류
- 메타데이터 추출 및 검증

---

## 🔑 핵심 원칙

### 1. 자기 유사성 (Self-Similarity)
**원칙**: 모든 컨테이너는 동일한 구조를 가짐

```
Container (Depth N):
├── 기본 레이어 (문서 타입별)
└── 하위 컨테이너 (필요시)
```

### 2. 계층적 구체화 (Hierarchical Refinement)
**원칙**: 하위로 갈수록 구체적, 상위로 갈수록 포괄적

```
포괄적 (Why, What)
    ↓
구체적 (How, Detail)
    ↓
심볼 포인트 (Implementation)
```

### 3. 심볼 중심 (Symbol-Centric)
**원칙**: 이해하기 좋은 추상화 수준 = 심볼 포인트

```
문서 → 심볼 노출 → 다른 문서에서 참조
```

### 4. 동적 계층 조정 (Dynamic Hierarchy)
**원칙**: 재사용성에 따라 계층 조정

```
특정 컨테이너 내 심볼
    ↓ (재사용성 증가)
상위 컨테이너로 이동
    ↓ (더 넓은 재사용)
공유 영역으로 이동
```

### 5. Lab-Symbol 흐름 (Lab-Symbol Flow)
**원칙**: 탐색 → 안정화 → 인덱스화

```
contracts.md
├── ## SymbolA #labs    # 실험 및 탐색
├── ## SymbolB          # 안정화된 구현
    ↓
symbol.md (자동 생성)   # 전체 심볼 인덱스
    ↓ (기능 고도화 필요시)
sub-feature/            # 새로운 심볼 포인트들
```

### 6. 명시적 의존성 (Explicit Dependency)
**원칙**: 모든 의존성은 명시적으로 문서화

```markdown
# Dependencies #Dependencies

* [SymbolA](path#symbol) - 역할 설명
* [SymbolB](path#symbol) - 역할 설명
```

---

## 💡 해결하는 문제

### 1. 문서 간 관계 불명확
**문제**: 어떤 문서가 어떤 문서를 참조하는지 불명확
**해결**: 심볼 참조 시스템으로 명시적 의존성 추적

### 2. 재사용 가능한 지식의 매몰
**문제**: 특정 영역에 갇힌 지식이 다른 곳에서 재사용 안 됨
**해결**: 동적 계층 조정으로 재사용성 높은 심볼을 상위로 이동

### 3. 탐색과 구현의 혼재
**문제**: 실험적 내용과 안정화된 구현이 섞여 혼란
**해결**: `#labs` 태그로 실험적/안정 심볼 명확히 구분

### 4. 추상화 수준 불일치
**문제**: 너무 세세하거나 너무 추상적인 문서들이 뒤섞임
**해결**: 심볼 포인트를 기준으로 적절한 추상화 수준 유지

### 5. 확장성 한계
**문제**: 프로젝트 성장 시 문서 구조가 복잡해짐
**해결**: 프랙탈 구조로 깊이 제한 없이 확장 가능

---

## ✨ 가치 제안

### 개발자 관점
- **명확한 탐색**: 심볼 참조로 빠른 정보 접근
- **효율적 학습**: 상위 → 하위 계층적 이해
- **재사용 극대화**: 공유 심볼 쉽게 발견

### 아키텍트 관점
- **지식 구조화**: `#labs` 태그 → 안정화 흐름으로 체계적 정리
- **확장 용이성**: 심볼 포인트 기반 모듈화
- **리팩토링 가능**: 계층 조정으로 구조 개선
- **자동 인덱싱**: `symbol.md`로 중복 검지 및 전체 파악

### 조직 관점
- **지식 공유**: 공유 심볼로 중복 작업 방지
- **표준화**: 일관된 문서 구조와 참조 방식
- **진화 가능**: 동적 계층 조정으로 지속적 개선

---

## 🌟 프랙탈의 힘

### 부분에서 전체로
하나의 심볼을 이해하면, 의존성 추적으로 전체 시스템 파악 가능

### 전체에서 부분으로
시스템 전체 개요에서 시작해, 필요한 심볼까지 계층적 탐색 가능

### 동적 진화
- `#labs` 태그로 실험
- 안정화 후 태그 제거
- `symbol.md`로 자동 인덱싱
- 재사용성 발견 시 계층 상승
- 지속적 구조 개선

---

## 🎓 핵심 통찰

**"문서도 코드처럼 리팩토링된다"**

프랙탈 문서 구조는 단순히 정적인 문서 조직이 아닙니다.

**동적으로 진화하는 지식 시스템**입니다:
- 실험 → 안정화 (`#labs` 태그 → 태그 제거)
- 인덱스 자동 생성 (`symbol.md`)
- 지역 → 공유 (계층 상승)
- 추상 → 구체 (계층 하강)
- 의존성 추적 (심볼 참조)

이는 마치:
- 코드의 함수 추출과 공유 모듈 분리처럼
- 리팩토링을 통한 지속적 구조 개선처럼
- Import/Export를 통한 명시적 의존성 관리처럼

**지식도 코드처럼 관리될 수 있습니다.**

---

*Last Updated: 2025-10-13*
