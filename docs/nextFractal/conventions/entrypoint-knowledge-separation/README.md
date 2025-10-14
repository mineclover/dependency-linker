---
rdfId: dependency-linker/docs/nextFractal/conventions/entrypoint-knowledge-separation/README.md
id: entrypoint-knowledge-separation-guide
type: guide
status: stable
version: 1.0.0
---

# Entry Point-Knowledge Separation - Detailed Guide

이 디렉토리는 **Entry Point-Knowledge Separation Convention**의 상세 가이드를 제공합니다.

## Parent #Parent

* [Entry Point-Knowledge Separation Convention](../03-entrypoint-knowledge-separation.md) @type:convention !required - 컨벤션 개요

## Children #Children

* [Core Principles](./principles.md) @type:reference !required - 핵심 원칙 및 개념
* [Design Patterns](./patterns.md) @type:reference !required - 설계 패턴
* [Examples & Best Practices](./examples.md) @type:reference !required - 실전 예시
* [System Implementation](./implementation.md) @type:specification !required - 시스템 구현
* [Progressive Evolution Guide](./evolution-guide.md) @type:guide !required - 점진적 진화 가이드
* [Migration Guide & FAQ](./migration-guide.md) @type:guide !required - 마이그레이션 가이드

---

## 📖 Guide Structure

### 1. Core Principles
→ [principles.md](./principles.md)

**포함 내용**:
- SSOT 유지 원칙
- Progressive Evolution 개념
- Knowledge vs Entry Point 정의
- Type 시스템 개요

**대상**: 컨벤션의 핵심 개념을 이해하고자 하는 모든 사용자

---

### 2. Design Patterns
→ [patterns.md](./patterns.md)

**포함 내용**:
- Pattern 1: 통합 진입점
- Pattern 2: 역할별 진입점
- Pattern 3: 시나리오별 진입점

**대상**: 실제 프로젝트에 패턴을 적용하려는 개발자

---

### 3. Examples & Best Practices
→ [examples.md](./examples.md)

**포함 내용**:
- Before/After 비교
- Best Practices
- 실전 적용 사례

**대상**: 구체적인 예시를 통해 학습하고자 하는 개발자

---

### 4. System Implementation
→ [implementation.md](./implementation.md)

**포함 내용**:
- Type 시스템 상세
- 관계 표현
- 검증 규칙
- CLI 명령어

**대상**: 시스템을 구현하거나 확장하려는 개발자

---

### 5. Progressive Evolution Guide
→ [evolution-guide.md](./evolution-guide.md)

**포함 내용**:
- Phase 1-6 상세 가이드
- 각 단계별 신호 및 행동

**대상**: 기존 문서를 점진적으로 개선하려는 팀

---

### 6. Migration Guide & FAQ
→ [migration-guide.md](./migration-guide.md)

**포함 내용**:
- 기존 문서 마이그레이션 절차
- FAQ
- 성공 메트릭

**대상**: 기존 문서 시스템을 마이그레이션하는 팀

---

## 🚀 Quick Start

**처음 시작하는 경우**:
1. [Core Principles](./principles.md) 읽기
2. [Examples](./examples.md)로 감 잡기
3. [Progressive Evolution Guide](./evolution-guide.md)로 실천

**기존 시스템 마이그레이션**:
1. [Migration Guide](./migration-guide.md) 참조
2. [Patterns](./patterns.md)로 전략 수립
3. [Implementation](./implementation.md)로 시스템 구축

---

*Last Updated: 2025-10-14*
