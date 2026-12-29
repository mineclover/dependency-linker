---
rdfId: dependency-linker/docs/nextFractal/example/functions.md
id: example-functions
type: example
status: stable
version: 1.0.0
---

# Functions

핵심 비즈니스 로직을 구현합니다.

---

## validateUserInput

사용자 입력 데이터를 검증합니다. (안정화됨)

**의존성**:
- [User](./types.md#user) - 검증 대상 타입
- [UserCreationFlow](./contracts.md#usercreationflow%20#labs) - 생성 흐름 계약 (⚠️ 실험적)

**설명**:
현재 [UserCreationFlow](./contracts.md#usercreationflow%20#labs)가 실험적 단계이므로 검증 로직도 조정될 수 있습니다.

---

## updateUserProfile

사용자 프로필을 업데이트합니다. (안정화됨)

**의존성**:
- [User](./types.md#user) - 대상 엔티티
- [Profile](./types.md#profile) - 프로필 타입
- [UserUpdateContract](./contracts.md#userupdatecontract) - 업데이트 계약

---

*Last Updated: 2025-10-13*
