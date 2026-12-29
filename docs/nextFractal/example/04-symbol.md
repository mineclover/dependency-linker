---
rdfId: dependency-linker/docs/nextFractal/example/symbol.md
id: example-symbol
type: example
status: stable
version: 1.0.0
---

# Symbol Index

모든 심볼을 인덱싱합니다.

---

## Labs (실험적)

| 심볼 | 경로 | 의존성 |
|------|------|--------|
| [UserCreationFlow](./contracts.md#usercreationflow%20#labs) | `contracts.md` | [User](./types.md#user), [validateUserInput](./functions.md#validateuserinput) |

---

## Stable (안정화)

### Contracts
| 심볼 | 경로 | 의존성 |
|------|------|--------|
| [UserUpdateContract](./contracts.md#userupdatecontract) | `contracts.md` | [User](./types.md#user) |

### Types
| 심볼 | 경로 | 의존성 |
|------|------|--------|
| [User](./types.md#user) | `types.md` | [Profile](./types.md#profile) |
| [Profile](./types.md#profile) | `types.md` | - |

### Functions
| 심볼 | 경로 | 의존성 |
|------|------|--------|
| [validateUserInput](./functions.md#validateuserinput) | `functions.md` | [User](./types.md#user), [UserCreationFlow](./contracts.md#usercreationflow%20#labs) ⚠️ |
| [updateUserProfile](./functions.md#updateuserprofile) | `functions.md` | [User](./types.md#user), [Profile](./types.md#profile), [UserUpdateContract](./contracts.md#userupdatecontract) |

---

## 의존성 그래프

```
[UserCreationFlow] ← 실험적 (#labs)
         ↓
    [validateUserInput] ← 안정화 (실험적 의존성 있음)
         ↓
      [User] ← 안정화
         ↓
    [Profile] ← 안정화

[UserUpdateContract] ← 안정화
         ↓
    [updateUserProfile] ← 안정화
         ↓
      [User] ← 안정화
```

---

*자동 생성 예정*
*Last Updated: 2025-10-13*
