---
rdfId: dependency-linker/docs/nextFractal/example/contracts.md
id: example-contracts
type: example
status: stable
version: 1.0.0
---

# Contracts

명령과 이벤트의 인터페이스를 정의합니다.

---

## UserCreationFlow #labs

사용자 생성 프로세스의 전체 흐름입니다. (탐색 중)

**탐색 목적**: 최적의 사용자 온보딩 경험 설계

**의존성**:
- [User](./types.md#user) - 생성할 대상 타입
- [validateUserInput](./functions.md#validateuserinput) - 입력 검증 로직

**대안**:
- 단일 단계: 한 번에 모든 정보 입력
- 다단계: 기본정보 → 프로필 → 검증

---

## UserUpdateContract

사용자 정보 업데이트 계약입니다. (안정화됨)

**의존성**:
- [User](./types.md#user) - 업데이트 대상

**참조됨**:
- [updateUserProfile](./functions.md#updateuserprofile) - 구현 함수

---

*Last Updated: 2025-10-13*
