---
id: fractal-workflow
type: guide
status: stable
version: 1.0.0
---

# 작업 흐름 (Workflow)

프랙탈 문서 작성 및 관리의 전체 작업 흐름을 설명합니다.

# Parent #Parent

* [Overview](../overview.md) @type:guide - 프랙탈 문서 구조 개요

# Dependencies #Dependencies

* [Symbol System](./symbol-system.md) @type:feature !required - 심볼 시스템
* [Hierarchy Management](./hierarchy-management.md) @type:feature !recommended - 계층 관리

# Siblings.Related #Siblings.Related

* [Template](./template.md) @type:template #relation:complementary - 문서 템플릿
* [Core Principles](./core-principles.md) @type:guide #relation:complementary - 핵심 원칙

---

## 🔄 전체 작업 흐름

### 5단계 프로세스

```
1. 주제 결정
    ↓
2. 실험적 심볼 생성 (#labs)
    ↓
3. 노드 안정화 (태그 제거)
    ↓
4. 심볼 인덱스 생성 (symbol.md)
    ↓
5. 기능 확장 (필요시)
```

---

## 1️⃣ 주제 결정

### 목적
작업, 연구, 계획 수립 등에 대한 특정 주제를 결정합니다.

### 질문

작업 시작 전 다음 질문에 답하세요:

- **무엇을** 문서화할 것인가?
- **왜** 이 문서가 필요한가?
- **누가** 이 문서를 읽을 것인가?
- **어떻게** 구조화할 것인가?

### 범위 설정

| 범위 | 설명 | 예시 |
|------|------|------|
| Feature | 특정 기능 | 사용자 인증 |
| Module | 기능 묶음 | 보안 시스템 |
| System | 전체 시스템 | 애플리케이션 아키텍처 |

---

## 2️⃣ 실험적 심볼 생성 (`#labs` 태그)

### 목적
아직 확정되지 않은 개념이나 구현을 탐색합니다.

### 작성 방법

Layer 파일 내에서 **`#labs` 태그**를 붙여 실험적 노드를 표시합니다.

```markdown
<!-- contracts.md -->
## CreateUserCommand #labs

실험적인 사용자 생성 커맨드입니다. (탐색 중)

**탐색 목적**: 최적의 사용자 온보딩 경험 설계

**대안 1**: 단일 단계
- 장점: 빠른 등록
- 단점: 초기 정보 부담

**대안 2**: 다중 단계
- 장점: 단계별 안내
- 단점: 등록 과정 길어짐

**결정 필요**: 사용자 테스트 결과 기반
```

### Labs 태그 사용 시점

- [ ] 여러 대안을 검토 중
- [ ] 구현 방식이 확정되지 않음
- [ ] 사용자 피드백 필요
- [ ] 기술적 검증 필요

---

## 3️⃣ 노드 안정화 → 태그 제거

### 목적
탐색을 마치고 최종 방식을 확정합니다.

### 안정화 조건

다음 조건을 모두 만족하면 안정화:

- [ ] 구현 방식 확정
- [ ] 테스트 완료
- [ ] 문서 리뷰 완료
- [ ] 프로덕션 배포 준비 완료

### 변경 사항

**Before (실험적)**:
```markdown
## CreateUserCommand #labs

실험적인 사용자 생성 커맨드입니다. (탐색 중)

**대안 1**: 단일 단계
**대안 2**: 다중 단계
```

**After (안정화)**:
```markdown
## CreateUserCommand

사용자 생성 커맨드입니다. (안정화됨)

**선정된 방식**: 다단계 (기본정보 → 프로필 → 검증)

**구현**: [CreateUserCommand.ts](../../src/commands/CreateUserCommand.ts)

### 필드
- `username`: 사용자명 (필수, 3-20자)
- `email`: 이메일 주소 (필수)
- `password`: 비밀번호 (필수, 8자 이상)
```

### 연쇄 작업

안정화 시 다음 작업 수행:

1. **태그 제거**: `#labs` 삭제
2. **참조 업데이트**: 의존하는 모든 문서에서 `(⚠️ 실험적)` 제거
3. **인덱스 이동**: `symbol.md`의 Labs → Stable 섹션으로 이동
4. **구현 링크**: 실제 코드 파일 링크 추가

---

## 4️⃣ 심볼 인덱스 자동 생성 (`symbol.md`)

### 목적
모든 심볼을 경로와 함께 자동으로 인덱싱합니다.

### 생성 방법

`symbol.md`는 **자동 생성**됩니다. 수동으로 작성하지 않습니다.

```markdown
<!-- symbol.md (자동 생성) -->
# Symbol Index

모든 심볼을 인덱싱합니다.

---

## Labs (실험적)

| 심볼 | 경로 | 의존성 |
|------|------|--------|
| [ExperimentalFeature](./features.md#experimentalfeature%20#labs) | `features.md` | [Base](./types.md#base) |

---

## Stable (안정화)

### Contracts
| 심볼 | 경로 | 의존성 |
|------|------|--------|
| [CreateUserCommand](./contracts.md#createusercommand) | `contracts.md` | [User](./types.md#user) |

### Types
| 심볼 | 경로 | 의존성 |
|------|------|--------|
| [User](./types.md#user) | `types.md` | [Profile](./types.md#profile) |

### Functions
| 심볼 | 경로 | 의존성 |
|------|------|--------|
| [createUser](./functions.md#createuser) | `functions.md` | [User](./types.md#user) |

---

**목적**:
- 중복 심볼 검지
- 전체 심볼 목록 한눈에 파악
- 실험적/안정 심볼 구분
```

### 인덱스 활용

- **탐색**: 프로젝트 전체 심볼 빠르게 파악
- **검증**: 중복 심볼 발견
- **추적**: 심볼 위치 추적
- **상태 관리**: Labs/Stable 구분

---

## 5️⃣ 기능 확장

### 목적
내부적으로 기능의 고도화가 필요해지면, 또 다른 **심볼 포인트**를 생성하며 확장합니다.

### 확장 구조

```
feature/
├── contracts.md         # 메인 계약
├── types.md             # 메인 타입
├── functions.md         # 메인 함수
├── symbol.md            # 자동 생성 인덱스
├── advanced/            # 새로운 심볼 포인트 (고급 기능)
│   ├── contracts.md
│   ├── types.md
│   ├── functions.md
│   └── symbol.md
└── experimental/        # 새로운 심볼 포인트 (실험적 기능)
    ├── contracts.md
    ├── types.md
    ├── functions.md
    └── symbol.md
```

### 확장 시점

다음과 같은 상황에서 하위 컨테이너를 생성:

- 메인 파일이 너무 커짐 (>500 줄)
- 개념적으로 구분되는 기능 그룹
- 독립적으로 진화하는 기능
- 선택적으로 사용되는 고급 기능

### 확장 원칙

**프랙탈 구조 유지**:
- 하위 컨테이너도 동일한 구조 (contracts, types, functions, symbol.md)
- 상위 컨테이너와 명확한 관계 정의
- 독립적으로 이해 가능한 단위

---

## 🔁 반복 사이클

### 지속적 개선

```
주제 결정 → Labs → 안정화 → 인덱싱 → 확장
    ↑                                       ↓
    └───────────────────────────────────────┘
           새로운 기능 발견 시 반복
```

### 버전 관리

문서도 버전을 관리합니다:

```yaml
---
version: 1.0.0  # 초기 안정화
---
```

```yaml
---
version: 1.1.0  # 기능 추가
---
```

```yaml
---
version: 2.0.0  # 대규모 재구조화
---
```

---

## 📋 작업 체크리스트

### 새 문서 작성 시

- [ ] 주제와 범위 명확히 정의
- [ ] 템플릿 사용하여 frontmatter 작성
- [ ] Parent/Children/Dependencies 관계 정의
- [ ] 실험적 개념은 `#labs` 태그 사용
- [ ] 코드 참조 링크 추가 (있는 경우)

### 문서 업데이트 시

- [ ] 변경 사항 파악
- [ ] 관련 의존성 확인
- [ ] 참조하는 다른 문서 업데이트 필요성 확인
- [ ] `symbol.md` 업데이트 (자동 또는 수동)
- [ ] Last Updated 날짜 갱신

### 안정화 시

- [ ] `#labs` 태그 제거
- [ ] 의존하는 모든 문서에서 경고 제거
- [ ] `symbol.md` 인덱스 업데이트
- [ ] 구현 코드 링크 추가
- [ ] 버전 업데이트 (1.0.0으로)

---

## BestPractices #BestPractices

### 점진적 작성

한 번에 완벽한 문서를 만들려 하지 말고:

1. 개요만 먼저 작성 (`#labs`)
2. 피드백 받으며 내용 추가
3. 충분히 안정되면 태그 제거
4. 지속적으로 개선

### 명확한 의존성

다른 문서를 참조할 때:

```markdown
# Dependencies #Dependencies

* [User Type](./types.md#user) @type:interface !required - 필수 타입
* [Validator](../shared/validators.md) @type:utility !recommended - 권장 유틸리티
```

### 예제 포함

개념 설명 시 구체적인 예제 포함:

```markdown
## 사용 예시

**입력**:
\`\`\`json
{"username": "john", "email": "john@example.com"}
\`\`\`

**출력**:
\`\`\`json
{"id": "user-123", "status": "created"}
\`\`\`
```

---

## 🌟 핵심 가치

### 체계적 진화
Labs → Stable 흐름으로 문서가 체계적으로 진화합니다.

### 추적 가능성
모든 변경이 추적 가능하고 이유가 명확합니다.

### 확장성
심볼 포인트 기반으로 무한히 확장 가능합니다.

### 일관성
모든 문서가 동일한 흐름을 따라 일관성을 유지합니다.

---

*Last Updated: 2025-10-13*
