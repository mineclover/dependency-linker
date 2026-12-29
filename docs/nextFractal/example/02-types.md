---
rdfId: dependency-linker/docs/nextFractal/example/types.md
id: example-types
type: example
status: stable
version: 1.0.0
---

# Types

도메인 엔티티와 값 객체를 정의합니다.

---

## User

사용자 엔티티입니다. (안정화됨)

**의존성**:
- [Profile](#profile) - 사용자 프로필 정보

**참조됨**:
- [UserCreationFlow](./contracts.md#usercreationflow%20#labs) - 생성 흐름 (⚠️ 실험적)
- [UserUpdateContract](./contracts.md#userupdatecontract) - 업데이트 계약
- [validateUserInput](./functions.md#validateuserinput) - 검증 로직
- [updateUserProfile](./functions.md#updateuserprofile) - 업데이트 함수

---

## Profile

사용자 프로필 정보입니다. (안정화됨)

**참조됨**:
- [User](#user) - 부모 엔티티
- [updateUserProfile](./functions.md#updateuserprofile) - 프로필 업데이트

---

*Last Updated: 2025-10-13*
