---
rdfId: dependency-linker/docs/nextFractal/conventions/entrypoint-knowledge-separation.md
id: entrypoint-knowledge-separation
type: convention
status: stable
version: 1.0.0
---

# Entry Point-Knowledge Separation Convention

진입점(Entry Point)과 지식(Knowledge)을 분리하여 단일 진실 공급원(SSOT)을 유지하면서 다양한 맥락의 진입점을 자유롭게 생성할 수 있는 컨벤션입니다.

## Parent #Parent

* [Conventions Overview](./README.md) @type:convention !required - 컨벤션 개요

## Dependencies #Dependencies

* [Fractal Core Principles](../core/04-core-principles.md) @type:reference !required - 프랙탈 핵심 원칙
* [Tag System](../core/01-tags/README.md) @type:specification !required - 태그 시스템

## Siblings.Related #Siblings.Related

* [Heading Tag Convention](./01-heading-tag-convention.md) @type:convention #relation:complementary - 헤딩 태그 규칙
* [6-Layer Structure](./02-6-layer-structure.md) @type:convention #relation:complementary - Layer 구조

## Children #Children

* [Detailed Guide](./entrypoint-knowledge-separation/README.md) @type:guide !required - 상세 가이드
* [Core Principles](./entrypoint-knowledge-separation/principles.md) @type:reference !required - 핵심 원칙
* [Design Patterns](./entrypoint-knowledge-separation/patterns.md) @type:reference !required - 설계 패턴
* [Examples & Best Practices](./entrypoint-knowledge-separation/examples.md) @type:reference !required - 실전 예시
* [System Implementation](./entrypoint-knowledge-separation/implementation.md) @type:specification !required - 시스템 구현
* [Progressive Evolution Guide](./entrypoint-knowledge-separation/evolution-guide.md) @type:guide !required - 점진적 진화
* [Migration Guide & FAQ](./entrypoint-knowledge-separation/migration-guide.md) @type:guide !required - 마이그레이션

---

## 🎯 핵심 개념

### 문제
- **파편화된 지식**: 같은 내용이 여러 문서에 분산
- **중복된 설명**: 수정 시 여러 곳 변경 필요 (SSOT 위반)

### 해결책
**진입점-지식 분리**:
- **Knowledge**: 실제 지식 내용 (SSOT)
- **Entry Point**: 참조 + 맥락 제공

### 핵심 원칙

| 원칙 | 설명 |
|------|------|
| SSOT 유지 | 지식은 한 곳에만, 중복 없음 |
| 깊이 증가 | Knowledge에 상세 내용 지속 추가 |
| 맥락 다양화 | Entry Point로 다양한 관점 제공 |
| 점진적 분리 | 처음부터 분리 아닌, 성숙하면서 분리 |

---

## 📚 상세 가이드

### 1. Core Principles
→ [principles.md](./entrypoint-knowledge-separation/principles.md)

**핵심**: SSOT, Progressive Evolution, Knowledge vs Entry Point 정의

---

### 2. Design Patterns
→ [patterns.md](./entrypoint-knowledge-separation/patterns.md)

**핵심**: 통합 진입점, 역할별 진입점, 시나리오별 진입점

---

### 3. Examples & Best Practices
→ [examples.md](./entrypoint-knowledge-separation/examples.md)

**핵심**: Before/After 비교, Best Practices, 실전 사례

---

### 4. System Implementation
→ [implementation.md](./entrypoint-knowledge-separation/implementation.md)

**핵심**: Type 시스템, 검증 규칙, CLI 명령어

---

### 5. Progressive Evolution Guide
→ [evolution-guide.md](./entrypoint-knowledge-separation/evolution-guide.md)

**핵심**: Phase 1-6 점진적 진화 가이드

---

### 6. Migration Guide & FAQ
→ [migration-guide.md](./entrypoint-knowledge-separation/migration-guide.md)

**핵심**: 기존 문서 마이그레이션, FAQ, 메트릭

---

## 🚀 Quick Start

**처음 시작**:
1. [Core Principles](./entrypoint-knowledge-separation/principles.md) 읽기
2. [Examples](./entrypoint-knowledge-separation/examples.md)로 감 잡기
3. [Evolution Guide](./entrypoint-knowledge-separation/evolution-guide.md)로 실천

**기존 시스템 마이그레이션**:
1. [Migration Guide](./entrypoint-knowledge-separation/migration-guide.md) 참조
2. [Patterns](./entrypoint-knowledge-separation/patterns.md)로 전략 수립
3. [Implementation](./entrypoint-knowledge-separation/implementation.md)로 구축

---

*Last Updated: 2025-10-14*
