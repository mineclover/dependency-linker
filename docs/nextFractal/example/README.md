---
id: fractal-examples
type: example
status: stable
version: 1.0.0
---

# 프랙탈 문서 구조 - 예제

`#labs` 태그와 심볼 참조 시스템을 보여주는 최소 예제입니다.

## Parent #Parent

* [Fractal Document Overview](../overview.md) @type:guide !required - 프랙탈 문서 시스템 개요

## Children #Children

* [Contracts](./contracts.md) @type:example !required - UserCreationFlow 계약 예제
* [Types](./types.md) @type:example !required - User, Profile 타입 예제
* [Functions](./functions.md) @type:example !required - 검증 함수 예제
* [Symbol Index](./symbol.md) @type:index !optional - 자동 생성 심볼 인덱스

## Dependencies #Dependencies

* [Symbol System](../core/symbol-system.md) @type:feature !required - 심볼 참조 시스템
* [6-Layer Structure](../conventions/6-layer-structure.md) @type:convention !required - 6-layer 구조 컨벤션

## Siblings.Related #Siblings.Related

* [Core System](../core/README.md) @type:architecture #relation:complementary - 핵심 시스템
* [Conventions](../conventions/README.md) @type:convention #relation:complementary - 컨벤션 시스템

---

## 📁 구조

```
example/
├── contracts.md        # UserCreationFlow #labs (실험적)
├── types.md            # User, Profile (안정화)
├── functions.md        # validateUserInput, updateUserProfile (안정화)
└── symbol.md           # 자동 생성 인덱스
```

---

## 🔬 핵심 개념

### 1. 실험적 심볼 정의

**위치**: [contracts.md](./contracts.md#usercreationflow)

```markdown
## UserCreationFlow #labs

사용자 생성 프로세스의 전체 흐름입니다. (탐색 중)

**대안**:
- 단일 단계: 한 번에 모든 정보 입력
- 다단계: 기본정보 → 프로필 → 검증
```

### 2. 실험적 심볼 참조

**위치**: [functions.md](./functions.md#validateuserinput)

```markdown
## validateUserInput

**의존성**:
- [UserCreationFlow](./contracts.md#usercreationflow%20#labs) - 생성 흐름 계약 (⚠️ 실험적)

**설명**:
현재 UserCreationFlow가 실험적 단계이므로 검증 로직도 조정될 수 있습니다.
```

**중요**:
- Heading: `## UserCreationFlow #labs` ← 실제 정의에 `#labs` 태그
- 링크: `[UserCreationFlow](./contracts.md#usercreationflow%20#labs)` ← URL 인코딩 (`%20`)으로 완전한 앵커 매칭
- 호환성: `#usercreationflow`만으로도 이동 가능하지만, `#usercreationflow%20#labs`가 더 정확하고 명시적

### 3. 양방향 참조

**types.md → contracts.md**:
```markdown
## User

**참조됨**:
- [UserCreationFlow](./contracts.md#usercreationflow%20#labs) - 생성 흐름 (⚠️ 실험적)
```

**contracts.md → types.md**:
```markdown
## UserCreationFlow #labs

**관련**:
- [User](./types.md#user) - 생성할 대상 타입
```

---

## 🔗 심볼 네트워크

```
contracts.md                types.md              functions.md
    |                          |                        |
UserCreationFlow (#labs)  →  User  ←  validateUserInput
                             ↓
                          Profile  ←  updateUserProfile
                                           ↑
                                           |
                                   UserUpdateContract
```

---

## 🔄 안정화 프로세스

### Before (현재)
```markdown
## UserCreationFlow #labs
(탐색 중 - 2가지 대안)
```

### After (안정화 시)
```markdown
## UserCreationFlow
(안정화 - 다단계 방식 선정)
```

**연쇄 변경**:
- `functions.md`: `#labs` 태그 및 경고 제거
- `symbol.md`: Labs → Stable 섹션 이동

---

## RelatedDocuments #RelatedDocuments

- **상위**: [프랙탈 개요](../overview.md)
- **컨벤션**: [6-Layer 구조](../conventions/6-layer-structure.md)

---

*Last Updated: 2025-10-13*
