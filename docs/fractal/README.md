---
rdfId: dependency-linker/docs/fractal/README.md
id: "fractal"
type: "hub"
status: "active"
version: "2.0.0"
---

# Documentation Hub (Fractal Structure)

**프랙탈 구조로 재구성된 문서 시스템**

이 디렉토리는 프랙탈 원칙에 따라 재구조화된 문서들을 포함합니다. 모든 문서는 명확한 계층 구조와 양방향 관계를 가집니다.

## 프랙탈 원칙

1. **자기 유사성**: 모든 레벨에서 동일한 메타구조 (YAML + Parent + Children + Content)
2. **계층적 반복**: 각 문서는 하위 문서들을 포함하며, 모두 같은 패턴
3. **명시적 관계**: Parent, Children, Dependencies, Siblings - 모든 관계 명시

## 문서 상태 표시

- ✅ **작업 완료**: 프랙탈 구조가 완벽히 적용된 문서
- 🚧 **작업 중**: 구조화 진행 중
- 📋 **계획됨**: 아직 이동되지 않음

---

## 📚 문서 구조

### ✅ [Meta - 프랙탈 시스템](./meta/README.md)
**프랙탈 문서 시스템 자체를 프랙탈로 설명**
- 프랙탈 핵심 개념
- 구조적 요소
- 구현 세부사항

### ✅ [Getting Started](./getting-started/README.md)
**시작하기 - 설치 및 초기 설정**
- Setup Guide
- Quick Start

### ✅ [Guides](./guides/README.md)
**사용자 가이드 - 기능별 사용 방법**
- Complete User Guide
- CLI Command Reference
- Symbol Dependency Analysis
- Best Practices

### ✅ [API](./api/README.md)
**API 문서 - 프로그래밍 인터페이스**
- Core API Reference
- Single File Analysis API
- Node Listing API

### ✅ [Systems](./systems/README.md)
**핵심 시스템 - 아키텍처 및 내부 구조**
- Pipeline Overview
- Type System
- Parser System

### ✅ [Reference](./reference/README.md)
**참조 자료 - 용어집 및 명세**
- Glossary
- Package Exports

---

## 프랙탈 메트릭스

**현재 상태** (Phase 2 완료):
- 총 문서 수: 23개 (+1)
- 프랙탈 차원: -0.278 (+67% 개선)
- 평균 자식 수: 0.82 (+46% 증가)
- 고립 문서: 75개 (-5개)
- Root 문서: 16개 (+4개)

**목표** (Phase 3-4):
- 프랙탈 차원: 1.5 - 2.0 (이상적 범위)
- 평균 자식 수: 3 - 5
- 고립 문서: 0개
- 연결 밀도: > 0.8

---

## 작업 진행 상황

### Phase 1: Foundation ✅ (완료)

**완료**:
- [x] 프랙탈 구조 Hub 생성
- [x] Meta 카테고리 완료 (프랙탈 시스템 설명 문서)
- [x] Getting Started 카테고리 완료 (설치 및 초기 설정)
- [x] Guides 카테고리 완료 (핵심 사용 가이드)
- [x] Systems 카테고리 완료 (핵심 시스템 아키텍처)
- [x] API 카테고리 완료 (프로그래밍 인터페이스)
- [x] Reference 카테고리 완료 (용어집 및 참조 자료)

### Phase 2: Enrichment ✅ (완료)

**완료**:
- [x] 18개 문서에 Dependencies 추가
- [x] 18개 문서에 Siblings.Related 추가
- [x] Parent/Children 섹션 태그 형식 수정
- [x] 크로스 레퍼런스 강화
- [x] 링크 경로 정규화 (old → fractal)

**성과**:
- Root 문서 +33% (12→16)
- 평균 자식 수 +46% (0.56→0.82)
- 프랙탈 차원 +67% (-0.845→-0.278)
- [결과 보고서](./meta/phase2-results.md) 참조

### Phase 3: Old Structure Migration (진행 예정)

- [ ] Old structure 문서들을 fractal로 마이그레이션 (60개)
- [ ] 중복 문서 병합
- [ ] 카테고리별 정리 및 통합

### Phase 4: Structure Deepening (목표)

- [ ] 각 카테고리에 서브 카테고리 추가
- [ ] 문서 분할로 계층 구조 심화
- [ ] 분석 스크립트 개선 (path-based relationship)
- [ ] 프랙탈 차원 목표 달성 (1.5-2.0)

---

# Children #Children

현재 완료된 카테고리:

* [Meta - Fractal System](./meta/README.md) - 프랙탈 문서 시스템 자체 설명
* [Getting Started](./getting-started/README.md) - 설치 및 초기 설정
* [User Guides](./guides/README.md) - 기능별 사용 가이드
* [Core Systems](./systems/README.md) - 핵심 시스템 아키텍처
* [API Reference](./api/README.md) - 프로그래밍 인터페이스
* [Reference](./reference/README.md) - 용어집 및 참조 자료

---

## 사용 방법

### 문서 탐색

1. **하향식 (Top-Down)**: 이 Hub → 카테고리 README → 개별 문서
2. **상향식 (Bottom-Up)**: 개별 문서 → Parent 링크 → 상위 카테고리
3. **수평적 (Lateral)**: Siblings.Related 링크로 관련 문서 탐색

### 새 문서 추가

1. 적절한 카테고리 선택
2. 템플릿 사용: `docs/templates/fractal-document-template.md`
3. YAML frontmatter 작성 (id, type, status)
4. Parent 섹션 추가
5. 부모의 Children 섹션에 추가

### 문서 검증

```bash
# 프랙탈 구조 분석
npx ts-node scripts/analyze-doc-fractal-structure.ts

# fractal/ 디렉토리만 분석
npx ts-node scripts/analyze-doc-fractal-structure.ts docs/fractal
```

---

## 원본 문서 위치

재구조화 전 원본 문서는 `docs/` 루트에 그대로 유지됩니다:
- `docs/01-getting-started/`
- `docs/02-user-guides/`
- `docs/03-api-reference/`
- 등등...

비교 및 참조용으로 유지하며, 재구조화 완료 후 아카이브 예정입니다.

---

**Last Updated**: 2025-10-12
**Fractal Level**: 0 (Root Hub)
**Status**: ✅ Phase 2 Complete (Enrichment)
**Next Phase**: Phase 3 (Old Structure Migration)
