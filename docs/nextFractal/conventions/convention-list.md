---
rdfId: dependency-linker/docs/nextFractal/conventions/convention-list.md
id: convention-list
type: guide
status: stable
version: 1.0.0
---

# 컨벤션 목록

## Parent #Parent

* [프랙탈 문서 구조 - 컨벤션 개요](./README.md) @type:convention - 상위 컨벤션 문서

### 1. [Heading Tag 컨벤션](./01-heading-tag-convention.md) ⭐ **필수**
**핵심**: 모든 레벨 2 헤딩은 Fractal 태그 형식 사용

**다루는 내용**:
- Fractal 태그 형식 규칙 (`## Heading #Tag`)
- 표준 섹션 태그 목록
- 태그 명명 규칙 (PascalCase)
- 코드 블록 컨벤션
- 검증 및 자동화 방법

**적용 대상**: **모든 Fractal 문서** (필수 컨벤션)

---

### 2. [Entry Point-Knowledge Separation](./03-entrypoint-knowledge-separation.md) ⭐ **필수**
**핵심**: 지식(Knowledge)과 진입점(Entry Point)을 분리하여 SSOT 유지

**다루는 내용**:
- 문서 타입 정의 (Knowledge vs Entry Point)
- Type 시스템 (`@type:reference`, `@type:entrypoint`, `@type:guide`)
- 관계 표현 및 검증 규칙
- CLI 명령어 (referenced-by, find-orphans)
- 설계 패턴 (통합, 역할별, 시나리오별)

**적용 대상**:
- **Knowledge**: 원칙, 명세, 구현 문서 (단일 진실 공급원)
- **Entry Point**: 가이드, 온보딩, 역할별 문서 (참조 + 맥락)

**가치**:
- 지식 중복 제거 (50%+ 감소)
- 단일 진실 공급원(SSOT) 유지
- 진입점 자유 생성 (역할별, 시나리오별)
- 맥락 기반 탐색 지원

---

### 3. [6-Layer 구조 컨벤션](./02-6-layer-structure.md)
**핵심**: Layer는 `.md` 파일, 확장은 폴더

**다루는 내용**:
- 계층적 시야 (System → Domain → Module)
- 6개 레이어 관점 (Contract → Type → Function → Effect → Pipeline → Flow)
- 리소스 참조 관점 (단방향 참조 원칙)
- 파일 레벨 프랙탈 구조
- 네비게이션 시스템
- 검증 체크리스트

**적용 대상**: 모든 컨테이너 (Depth 0부터 N까지)
