---
id: "fractal/guides/cli-rdf"
type: "guide"
status: "active"
---

# RDF Commands

**RDF 명령어**: RDF 주소 기반 노드 식별 및 조회

## 개요

RDF 명령어 그룹은 Resource Description Framework (RDF) 기반의 고유 주소 체계를 통해 코드베이스의 심볼과 파일을 식별하고 조회합니다.

# Parent #Parent

* [CLI Guides](../README.md) - CLI 가이드 카테고리

# Children #Children

## 🔍 RDF 명령어

* [rdf](./rdf.md) - RDF 주소 생성, 검색, 검증, 통계
* [rdf-file](./rdf-file.md) - RDF 기반 파일 위치 조회 및 파일 열기

# Siblings.Related #Siblings.Related

* [Analysis Commands](../analysis/README.md) - 코드 분석
* [Inference Commands](../inference/README.md) - 추론 시스템

---

## RDF 주소 형식

```
dependency-linker/src/parser.ts#Class:TypeScriptParser
└─── 프로젝트 ───┘└──── 파일 경로 ────┘└─ 타입:심볼명 ─┘
```

## 명령어 비교

| 명령어 | 주요 기능 | 입력 | 출력 |
|--------|-----------|------|------|
| `rdf` | 주소 생성/검증 | 프로젝트, 파일, 심볼 | RDF 주소 |
| `rdf-file` | 파일 조회 | RDF 주소 | 파일 경로 |

## 사용 시나리오

### 1. RDF 주소 생성
```bash
# 심볼 RDF 주소 생성
npm run cli -- rdf --create --project myapp --file src/user.ts --type class --symbol User

# 파일 RDF 주소 생성
npm run cli -- rdf --create --project myapp --file src/utils.ts
```

### 2. RDF 주소 검색
```bash
# 패턴 기반 검색
npm run cli -- rdf --query "myapp/src/*.ts#Class:*"

# 심볼 이름으로 검색
npm run cli -- rdf --query "*#*:UserService"
```

### 3. 파일 위치 조회
```bash
# 절대 경로 조회
npm run cli -- rdf-file --location "myapp/src/user.ts#Class:User"

# 파일 열기
npm run cli -- rdf-file --open "myapp/src/config.ts#Constant:API_URL"
```

---

## Quick Start

```bash
# 가장 많이 사용하는 명령어
npm run cli -- rdf --create --project myapp --file src/index.ts
npm run cli -- rdf --query "myapp/src/**/*.ts"
npm run cli -- rdf-file --location "myapp/src/user.ts#Class:User"
```

---

**Last Updated**: 2025-10-12
**Command Count**: 2
**RDF Standard**: W3C RDF 1.1
