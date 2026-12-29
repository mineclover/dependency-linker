---
rdfId: dependency-linker/docs/nextFractal/conventions/6-layer-structure/layer-effects-view.md
id: 6-layer-effects-view
type: specification
status: stable
version: 1.0.0
---

# Layer 4: Effects View

**관점**: "외부와 어떻게 상호작용하는가?"

- Function 조합하여 부수효과 처리
- 외부 의존성 (DB, API, File)
- 격리 가능한 부수효과

**컨테이너별 차이**:
- System: 시스템 레벨 인프라
- Domain: 도메인 외부 통신
- Module: 모듈별 I/O 처리
