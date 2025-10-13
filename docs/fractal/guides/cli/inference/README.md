---
id: "fractal/guides/cli-inference"
type: "guide"
status: "active"
---

# Inference Commands

**추론 명령어**: 암시적 관계 추론 및 컨텍스트 생성

## 개요

Inference 명령어 그룹은 명시적 의존성에서 암시적 관계를 추론하고, Unknown Symbol을 관리하며, AI를 위한 컨텍스트 문서를 생성합니다.

# Parent #Parent

* [CLI Guides](../README.md) - CLI 가이드 카테고리

# Children #Children

## 🧠 추론 명령어

* [inference](./inference.md) - 계층적, 전이적, 상속 가능 추론
* [unknown](./unknown.md) - Unknown Symbol 등록, 검색, 추론
* [context-documents](./context-documents.md) - AI 컨텍스트 문서 생성

# Siblings.Related #Siblings.Related

* [Analysis Commands](../analysis/README.md) - 명시적 분석
* [RDF Commands](../rdf/README.md) - RDF 주소 체계

---

## 추론 타입

### 1. 계층적 추론 (Hierarchical)
```
File contains Class
Class contains Method
∴ File contains Method (간접 포함)
```

### 2. 전이적 추론 (Transitive)
```
A depends_on B
B depends_on C
∴ A depends_on C (전이적 의존성)
```

### 3. 상속 가능 추론 (Inheritable)
```
ChildClass extends BaseClass
BaseClass implements Interface
∴ ChildClass implements Interface (상속된 관계)
```

## 명령어 비교

| 명령어 | 주요 기능 | 입력 | 출력 |
|--------|-----------|------|------|
| `inference` | 관계 추론 | 노드 타입, 최대 깊이 | 추론된 엣지 |
| `unknown` | Unknown Symbol 관리 | 심볼 정보 | Unknown 상태 |
| `context-documents` | 컨텍스트 생성 | 파일/심볼/프로젝트 | Markdown 문서 |

## 사용 시나리오

### 1. 추론 실행
```bash
# 계층적 추론
npm run cli -- inference --type hierarchical --max-depth 3

# 전이적 추론
npm run cli -- inference --type transitive --edge-type depends_on

# 모든 추론 실행
npm run cli -- inference --all
```

### 2. Unknown Symbol 관리
```bash
# Unknown Symbol 등록
npm run cli -- unknown --register --symbol UnknownClass --file src/utils.ts

# Unknown Symbol 검색
npm run cli -- unknown --search --pattern "Unknown*"

# 추론 실행
npm run cli -- unknown --infer
```

### 3. 컨텍스트 문서 생성
```bash
# 파일 컨텍스트
npm run cli -- context-documents --file src/user.ts

# 심볼 컨텍스트
npm run cli -- context-documents --symbol UserService

# 프로젝트 전체 컨텍스트
npm run cli -- context-documents --project
```

---

## Quick Start

```bash
# 가장 많이 사용하는 명령어
npm run cli -- inference --all
npm run cli -- unknown --search --pattern "*"
npm run cli -- context-documents --project
```

---

**Last Updated**: 2025-10-12
**Command Count**: 3
**Inference Types**: Hierarchical, Transitive, Inheritable
