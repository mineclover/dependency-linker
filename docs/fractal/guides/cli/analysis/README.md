---
id: "fractal/guides/cli-analysis"
type: "guide"
status: "active"
---

# Analysis Commands

**분석 명령어**: 소스 코드 의존성 및 구조 분석

## 개요

Analysis 명령어 그룹은 소스 코드 파일과 심볼의 의존성 관계를 분석합니다. TypeScript, JavaScript를 포함한 다중 언어를 지원하며, 심볼 단위의 세밀한 분석을 제공합니다.

# Parent #Parent

* [CLI Guides](../README.md) - CLI 가이드 카테고리

# Children #Children

## 📊 분석 명령어

* [analyze](./analyze.md) - 파일 및 디렉토리 분석
* [dependencies](./dependencies.md) - 심볼 중심 의존성 분석
* [typescript](./typescript.md) - TypeScript 전용 분석 및 벤치마크

# Siblings.Related #Siblings.Related

* [RDF Commands](../rdf/README.md) - RDF 주소 기반 조회
* [Performance Commands](../performance/README.md) - 성능 분석 및 최적화

---

## 명령어 비교

| 명령어 | 대상 | 주요 용도 | 출력 |
|--------|------|-----------|------|
| `analyze` | 파일/디렉토리 | 일반 의존성 분석 | 파일 관계 그래프 |
| `dependencies` | 심볼 | 심볼 단위 분석 | 심볼 의존성 트리 |
| `typescript` | TS 프로젝트 | TypeScript 특화 분석 | 타입 정보 포함 |

## 사용 시나리오

### 1. 프로젝트 전체 분석
```bash
# 디렉토리 전체 분석
npm run cli -- analyze --directory src --recursive

# TypeScript 프로젝트 분석
npm run cli -- typescript --project
```

### 2. 특정 심볼 추적
```bash
# 심볼 의존성 분석
npm run cli -- dependencies --symbol "UserService"

# 깊이 제한 의존성 추적
npm run cli -- dependencies --symbol "AuthService" --depth 3
```

### 3. 파일 구조 파악
```bash
# 파일 내 모든 심볼 조회
npm run cli -- dependencies --file "src/services/UserService.ts" --output list

# 파일 분석 (JSON 출력)
npm run cli -- analyze --pattern "src/**/*.ts" --output json
```

---

## Quick Start

```bash
# 가장 많이 사용하는 명령어
npm run cli -- dependencies --symbol "ClassName"
npm run cli -- analyze --directory src --recursive
npm run cli -- typescript --file src/index.ts
```

---

**Last Updated**: 2025-10-12
**Command Count**: 3
**Languages**: TypeScript, JavaScript, Java, Python, Go
