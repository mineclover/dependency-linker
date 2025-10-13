---
id: "fractal/guides/cli-performance"
type: "guide"
status: "active"
---

# Performance Commands

**성능 명령어**: 성능 분석, 최적화, 벤치마크

## 개요

Performance 명령어 그룹은 파서 캐시 관리, 성능 분석, 벤치마크 실행을 통해 시스템 성능을 최적화합니다.

# Parent #Parent

* [CLI Guides](../README.md) - CLI 가이드 카테고리

# Children #Children

## ⚡ 성능 명령어

* [performance](./performance.md) - 성능 분석, 캐시 관리, 모니터링
* [benchmark](./benchmark.md) - 성능 벤치마크 실행

# Siblings.Related #Siblings.Related

* [Analysis Commands](../analysis/README.md) - 분석 명령어
* [Namespace Commands](../namespace/README.md) - 네임스페이스 명령어

---

## 성능 최적화 영역

### 1. 파서 캐시
- TypeScript, Java, Python, Go 파서 인스턴스 재사용
- 10-15배 성능 향상 (0.5ms → 0.05ms)

### 2. 쿼리 최적화
- 반복 쿼리 결과 캐싱
- 인덱스 기반 빠른 조회

### 3. 메모리 관리
- 장시간 실행 시 메모리 정리
- 미사용 파서 인스턴스 제거

## 명령어 비교

| 명령어 | 주요 기능 | 대상 | 출력 |
|--------|-----------|------|------|
| `performance` | 성능 분석 및 캐시 관리 | 전체 시스템 | 성능 메트릭 |
| `benchmark` | 벤치마크 실행 | 파서, 쿼리 | 벤치마크 결과 |

## 사용 시나리오

### 1. 성능 분석
```bash
# 전체 성능 분석
npm run cli -- performance --analyze

# 병목 지점 식별
npm run cli -- performance --bottlenecks

# 성능 리포트
npm run cli -- performance --report
```

### 2. 캐시 관리
```bash
# 캐시 통계 조회
npm run cli -- performance --cache-stats

# 캐시 클리어
npm run cli -- performance --clear-cache

# 특정 파서 캐시 클리어
npm run cli -- performance --clear-cache --parser typescript
```

### 3. 벤치마크 실행
```bash
# 파서 벤치마크
npm run cli -- benchmark --parser

# 쿼리 벤치마크
npm run cli -- benchmark --query

# 전체 벤치마크
npm run cli -- benchmark --all
```

---

## 성능 목표

| 작업 | 목표 시간 | 실제 성능 |
|------|-----------|-----------|
| 파일 파싱 | < 200ms | ~50ms ✅ |
| 심볼 조회 | < 100ms | ~20ms ✅ |
| 의존성 분석 | < 500ms | ~150ms ✅ |
| 그래프 쿼리 | < 50ms | ~10ms ✅ |

## Quick Start

```bash
# 가장 많이 사용하는 명령어
npm run cli -- performance --analyze
npm run cli -- performance --cache-stats
npm run cli -- benchmark --all
```

---

**Last Updated**: 2025-10-12
**Command Count**: 2
**Target**: 10-15x performance improvement
