---
id: "fractal/guides/cli-namespace"
type: "guide"
status: "active"
---

# Namespace Commands

**네임스페이스 명령어**: 파일 그룹 기반 의존성 분석

## 개요

Namespace 명령어 그룹은 glob 패턴으로 정의된 파일 그룹(네임스페이스) 단위로 의존성을 분석하고, 네임스페이스 간 의존성을 추적합니다.

# Parent #Parent

* [CLI Guides](../README.md) - CLI 가이드 카테고리

# Children #Children

## 🗂️ 네임스페이스 명령어

* [namespace](./namespace.md) - 네임스페이스 분석, 최적화, 통계
* [cross-namespace](./cross-namespace.md) - 네임스페이스 간 의존성 분석

# Siblings.Related #Siblings.Related

* [Analysis Commands](../analysis/README.md) - 파일 분석
* [Performance Commands](../performance/README.md) - 성능 최적화

---

## 네임스페이스 개념

```typescript
// .dependency-linker.json
{
  "namespaces": {
    "frontend": {
      "filePatterns": ["src/frontend/**/*.tsx"],
      "semanticTags": ["ui", "react"]
    },
    "backend": {
      "filePatterns": ["src/backend/**/*.ts"],
      "semanticTags": ["api", "node"]
    }
  }
}
```

## 명령어 비교

| 명령어 | 분석 범위 | 주요 용도 | 출력 |
|--------|-----------|-----------|------|
| `namespace` | 단일 네임스페이스 | 네임스페이스 내부 분석 | 통계, 그래프 |
| `cross-namespace` | 네임스페이스 간 | 경계 넘는 의존성 추적 | 크로스 의존성 목록 |

## 사용 시나리오

### 1. 네임스페이스 분석
```bash
# 단일 네임스페이스 분석
npm run cli -- namespace --name frontend

# 통계 조회
npm run cli -- namespace --name backend --stats
```

### 2. 크로스 네임스페이스 분석
```bash
# 모든 크로스 의존성 분석
npm run cli -- cross-namespace

# 특정 네임스페이스 간 의존성
npm run cli -- cross-namespace --from frontend --to backend
```

### 3. 네임스페이스 최적화
```bash
# 의존성 최적화
npm run cli -- namespace --optimize

# 순환 의존성 감지
npm run cli -- namespace --check-cycles
```

---

## Quick Start

```bash
# 가장 많이 사용하는 명령어
npm run cli -- namespace --name frontend
npm run cli -- cross-namespace
npm run cli -- namespace --optimize
```

---

**Last Updated**: 2025-10-12
**Command Count**: 2
**Configuration**: `.dependency-linker.json`
