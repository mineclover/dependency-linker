---
rdfId: dependency-linker/docs/nextFractal/core/01-tags/tag-system-details/overview.md
id: tag-system-overview
type: specification
status: stable
version: 1.0.0
---

# 태그 시스템 개요

## Parent #Parent

* [프랙탈 태그 시스템](./README.md) @type:specification - 상위 태그 시스템 문서

### 목적

프랙탈 문서 시스템의 **15개 관계 태그**를 **6-Layer 구조**로 체계화하여 관리합니다.

**6-Layer 구조**는:
- ✅ **일정한 복잡도**: 태그 개수 무관하게 항상 6개 파일 (O(1) 복잡도)
- ✅ **명확한 의존성**: Layer 1 → 2 → 3/4 → 5 → 6 단방향 흐름
- ✅ **관심사 분리**: 각 레이어가 명확한 책임 (Contract/Type/Logic/Effect/Pipeline/Doc)
- ✅ **자동화 가능**: contracts.md → types.md 코드 생성 가능

### 설계 원칙

1. **Layer 기반 구조**: 파일 증가 대신 레이어 내부 확장 (O(1) 복잡도)
2. **단방향 의존성**: 상위 레이어만 하위 레이어 참조 (순환 없음)
3. **타입 안정성**: contracts.md ↔ types.md ↔ 구현 코드 100% 동기화
4. **확장성**: 새 태그 = 6개 레이어 각각에 섹션 추가
