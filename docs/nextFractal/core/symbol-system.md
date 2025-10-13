---
id: fractal-symbol-system
type: feature
status: stable
version: 1.0.0
---

# 심볼 시스템 (Symbol System)

프랙탈 문서에서 심볼을 정의하고 참조하는 시스템입니다.

# Parent #Parent

* [Overview](../overview.md) @type:guide - 프랙탈 문서 구조 개요

# Dependencies #Dependencies

* [Template](./template.md) @type:template !required - 템플릿 구조
* [FractalDocumentAnalyzer](../../fractal/meta/parser-implementation.md) @type:specification !required - 문서 분석 파서

# Siblings.Related #Siblings.Related

* [Hierarchy Management](./hierarchy-management.md) @type:feature #relation:complementary - 계층 관리 시스템
* [Workflow](./workflow.md) @type:guide #relation:complementary - 작업 흐름

# References #References

* [Markdown Anchors](https://commonmark.org/) @external:specification - Markdown 앵커 명세

---

## 🔗 심볼 참조 시스템

### 심볼 노출 방식

코드에서 메서드를 노출하듯, 문서에서도 **심볼을 명시적으로 노출**합니다.

**형식**: 마크다운 heading을 심볼로 활용
```markdown
## User Type           ← 심볼 정의 (Heading)

[User Type](./types.md#user-type)   ← 심볼 참조 (Heading anchor)
```

### Heading Anchor 규칙

마크다운 heading은 자동으로 앵커가 생성됩니다:

```markdown
## User Type      → #user-type
## createUser     → #createuser
## API Endpoint   → #api-endpoint
```

**규칙**:
- 소문자로 변환
- 공백은 하이픈(-)으로 변환
- 특수문자 제거

---

## 🏷️ Labs 태그 시스템

### 실험적 심볼 표시 (`#labs`)

탐색 중이거나 확정되지 않은 심볼에 `#labs` 태그를 붙여 표시합니다.

#### 사용 예시

```markdown
## CreateUserCommand #labs

실험적인 사용자 생성 커맨드입니다. (탐색 중)

**대안 1**: 단일 필드 커맨드
**대안 2**: 다중 단계 커맨드

### 필드 (임시)
- `username`: 사용자명
- `email`: 이메일 주소
```

#### 참조 방법

다른 문서에서 실험적 심볼을 참조할 때:

```markdown
**의존성**:
- [CreateUserCommand](./contracts.md#createusercommand%20#labs) - 사용자 생성 (⚠️ 실험적)
```

**중요**:
- URL 인코딩: 공백을 `%20`으로 표시
- 경고 표시: `(⚠️ 실험적)` 추가하여 명시

### 안정화 프로세스

**Before (실험적)**:
```markdown
## CreateUserCommand #labs
(탐색 중 - 여러 대안 검토)
```

**After (안정화)**:
```markdown
## CreateUserCommand
(안정화됨 - 다단계 방식 선정)

**구현**: [코드 참조](../../src/commands/CreateUserCommand.ts)
```

**영향**:
1. `#labs` 태그 제거
2. 의존하는 모든 문서에서 `(⚠️ 실험적)` 경고 제거
3. `symbol.md` 인덱스에서 Labs → Stable 섹션으로 이동

---

## 📑 심볼 인덱스 (`symbol.md`)

### 자동 생성 인덱스

`symbol.md`는 **자동 생성되는 인덱스 파일**로, 모든 심볼을 경로와 함께 모읍니다.

#### 구조

```markdown
# Symbol Index

## Labs (실험적)
| 심볼 | 경로 | 의존성 |
|------|------|--------|
| [CreateUserCommand](./contracts.md#createusercommand%20#labs) | `contracts.md` | [User](./types.md#user) |

## Stable (안정화)

### Contracts
| [UpdateUserCommand](./contracts.md#updateusercommand) | `contracts.md` | [User](./types.md#user) |

### Types
| [User](./types.md#user) | `types.md` | [Profile](./types.md#profile) |

### Functions
| [createUser](./functions.md#createuser) | `functions.md` | [User](./types.md#user) |
```

### 목적

- **중복 심볼 검지**: 같은 이름의 심볼이 여러 곳에 정의되었는지 확인
- **전체 심볼 파악**: 프로젝트의 모든 심볼을 한눈에 확인
- **실험적/안정 구분**: Labs와 Stable 섹션으로 상태 구분
- **심볼별 경로 추적**: 각 심볼이 어느 파일에 정의되어 있는지 추적

---

## 📄 Layer 파일 구성

### 기본 구조

각 Layer 파일(예: `contracts.md`, `types.md`)은 다음과 같이 구성됩니다:

**구조**:
- **Heading**: 심볼 정의 (`#labs` 태그로 실험적 노드 표시)
- **설명**: 심볼에 대한 상세 설명
- **참조 링크**: 문서 또는 코드 참조

### 실험적 심볼 예시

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

### 안정화된 심볼 예시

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

---

## 🔄 계층적 심볼 접근

### 심볼 경로 표현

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

### 상대 경로 규칙

```
./type.ts          # 같은 폴더
../type.ts         # 한 단계 위
../../type.ts      # 두 단계 위
../../../type.ts   # 세 단계 위
```

---

## 💡 핵심 가치

### 명시적 노출
코드의 export/import처럼 문서도 명시적으로 심볼을 노출하고 참조합니다.

### 실험과 안정화
`#labs` 태그로 탐색 단계와 안정화된 구현을 명확히 구분합니다.

### 자동 인덱싱
`symbol.md`로 모든 심볼을 자동으로 추적하고 관리합니다.

### 계층적 탐색
상대 경로를 통해 계층적으로 심볼을 탐색하고 참조합니다.

---

*Last Updated: 2025-10-13*
