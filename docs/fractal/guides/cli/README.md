---
id: "fractal/guides/cli"
type: "catalog"
status: "active"
---

# CLI Guides

**CLI 가이드**: 명령줄 인터페이스 사용법

## 개요

이 카테고리는 dependency-linker의 CLI 도구들에 대한 완전한 레퍼런스를 제공합니다. 단일 파일 분석부터 네임스페이스 배치 작업까지 모든 명령어를 다룹니다.

# Parent #Parent

* [User Guides](../README.md) - 사용자 가이드 카테고리

# Children #Children

## 📊 명령어 그룹

* [Analysis Commands](./analysis/README.md) - 소스 코드 의존성 및 구조 분석
* [RDF Commands](./rdf/README.md) - RDF 주소 기반 노드 식별 및 조회
* [Namespace Commands](./namespace/README.md) - 파일 그룹 기반 의존성 분석
* [Inference Commands](./inference/README.md) - 암시적 관계 추론 및 컨텍스트 생성
* [Performance Commands](./performance/README.md) - 성능 분석, 최적화, 벤치마크
* [Format Commands](./format/README.md) - 특수 파일 형식 분석

## 📚 레퍼런스

* [Commands Reference](./commands.md) - 전체 CLI 명령어 상세 가이드 (레거시)

# Siblings.Related #Siblings.Related

* [Core Guides](../core/README.md) - 기본 사용법
* [Features](../features/README.md) - 기능별 가이드
* [API Reference](../../api/README.md) - 프로그래밍 인터페이스

# Dependencies #Dependencies

* [Setup Guide](../../getting-started/setup.md) - CLI 설치 필요

---

## 명령어 구조

dependency-linker는 14개의 CLI 명령어를 6개의 논리적 그룹으로 제공합니다:

### 📊 Analysis (분석)
**목적**: 소스 코드 의존성 및 구조 분석
- `analyze` - 파일/디렉토리 분석
- `dependencies` - 심볼 중심 의존성 분석
- `typescript` - TypeScript 전용 분석

### 🔍 RDF (주소 체계)
**목적**: RDF 기반 노드 식별
- `rdf` - RDF 주소 생성/검색/검증
- `rdf-file` - RDF 기반 파일 조회

### 🗂️ Namespace (네임스페이스)
**목적**: 파일 그룹 기반 분석
- `namespace` - 네임스페이스 관리
- `cross-namespace` - 네임스페이스 간 의존성

### 🧠 Inference (추론)
**목적**: 암시적 관계 추론
- `inference` - 계층적/전이적 추론
- `unknown` - Unknown Symbol 관리
- `context-documents` - 컨텍스트 문서 생성

### ⚡ Performance (성능)
**목적**: 성능 최적화
- `performance` - 성능 분석/캐시 관리
- `benchmark` - 성능 벤치마크

### 📄 Format (특수 형식)
**목적**: Markdown, Fractal 문서 분석
- `markdown` - Markdown 파일 분석
- `fractal` - Fractal 문서 검증

---

## 빠른 참조

### Analysis (분석)
```bash
# 파일 분석
npm run cli -- analyze --directory src --recursive

# 심볼 의존성 분석
npm run cli -- dependencies --symbol "UserService"

# TypeScript 프로젝트 분석
npm run cli -- typescript --project
```

### RDF (주소 체계)
```bash
# RDF 주소 생성
npm run cli -- rdf --create --project myapp --file src/user.ts

# 파일 위치 조회
npm run cli -- rdf-file --location "myapp/src/user.ts#Class:User"
```

### Namespace (네임스페이스)
```bash
# 네임스페이스 분석
npm run cli -- namespace --name frontend

# 크로스 네임스페이스 의존성
npm run cli -- cross-namespace
```

### Inference (추론)
```bash
# 전체 추론 실행
npm run cli -- inference --all

# 컨텍스트 문서 생성
npm run cli -- context-documents --project
```

### Performance (성능)
```bash
# 성능 분석
npm run cli -- performance --analyze

# 벤치마크 실행
npm run cli -- benchmark --all
```

### Format (특수 형식)
```bash
# Markdown 링크 추적
npm run cli -- markdown --track-links --directory docs

# Fractal 문서 검증
npm run cli -- fractal --validate-batch --directory docs/fractal
```

---

**Last Updated**: 2025-10-12
**Command Groups**: 6
**Total Commands**: 14
**Target Audience**: 모든 사용자
