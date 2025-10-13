---
id: "fractal/guides/cli-rdf"
type: "reference"
status: "active"
---

# rdf - RDF 주소 관리

**명령어**: RDF 주소 생성, 검색, 검증, 통계

## 개요

`rdf` 명령어는 Resource Description Framework 기반의 고유한 노드 식별 주소를 관리합니다.

# Parent #Parent

* [RDF Commands](./README.md) - RDF 명령어 그룹

# Siblings.Related #Siblings.Related

* [rdf-file](./rdf-file.md) - RDF 기반 파일 조회
* [Analysis Commands](../analysis/README.md) - 파일 분석

---

## 기본 사용법

```bash
npm run cli -- rdf [options]
```

## 옵션

| 옵션 | 설명 | 기본값 |
|------|------|--------|
| `-c, --create` | RDF 주소 생성 | false |
| `-p, --project <project>` | 프로젝트명 | - |
| `-f, --file <file>` | 파일 경로 | - |
| `-t, --type <type>` | 노드 타입 | - |
| `-s, --symbol <symbol>` | 심볼명 | - |
| `-q, --query <query>` | 검색 쿼리 | - |
| `-v, --validate <address>` | RDF 주소 검증 | - |
| `--stats` | RDF 통계 표시 | false |

## RDF 주소 형식

```
dependency-linker/src/parser.ts#Class:TypeScriptParser
└─── 프로젝트 ───┘└──── 파일 경로 ────┘└─ 타입:심볼명 ─┘
```

### 구성 요소

1. **프로젝트명**: 프로젝트 식별자
2. **파일 경로**: 프로젝트 루트 기준 상대 경로
3. **노드 타입**: Class, Function, Interface, etc.
4. **심볼명**: 심볼 이름

## 사용 시나리오

### 1. RDF 주소 생성

```bash
# 클래스 RDF 주소 생성
npm run cli -- rdf --create \
  --project "my-project" \
  --file "src/UserService.ts" \
  --type "class" \
  --symbol "UserService"

# 함수 RDF 주소 생성
npm run cli -- rdf --create \
  --project "api-server" \
  --file "src/utils/helper.ts" \
  --type "function" \
  --symbol "formatDate"

# 인터페이스 RDF 주소 생성
npm run cli -- rdf --create \
  --project "types-lib" \
  --file "src/types.ts" \
  --type "interface" \
  --symbol "IUser"
```

**출력 예시**:
```
✅ RDF Address Created:
my-project/src/UserService.ts#Class:UserService

🔗 Validation:
  - Project: my-project ✅
  - File exists: ✅
  - Symbol found: ✅
  - Unique: ✅
```

### 2. RDF 주소 검색

```bash
# 심볼명으로 검색
npm run cli -- rdf --query "UserService"

# 파일 경로로 검색
npm run cli -- rdf --query "src/services/"

# 프로젝트 전체 검색
npm run cli -- rdf --query "my-project"

# 네임스페이스로 검색
npm run cli -- rdf --namespace "backend"
```

**출력 예시**:
```
🔍 Search Results: 3 addresses found

1. my-project/src/UserService.ts#Class:UserService
   Type: Class
   Namespace: backend
   Created: 2025-10-05

2. my-project/src/services/UserRepository.ts#Class:UserRepository
   Type: Class
   Namespace: backend
   Created: 2025-10-06

3. api-server/src/UserController.ts#Class:UserController
   Type: Class
   Namespace: api
   Created: 2025-10-07
```

### 3. RDF 주소 검증

```bash
# 주소 유효성 검증
npm run cli -- rdf --validate \
  --address "my-project/src/UserService.ts#Class:UserService"

# 고유성 검증
npm run cli -- rdf --validate \
  --address "my-project/src/UserService.ts#Class:UserService" \
  --uniqueness

# 배치 검증
npm run cli -- rdf --validate --all
```

**출력 예시**:
```
✅ RDF Address Validation

Address: my-project/src/UserService.ts#Class:UserService

Format: ✅ Valid
  - Project part: ✅
  - File part: ✅
  - Type part: ✅
  - Symbol part: ✅

Integrity: ✅ Exists
  - File exists: ✅
  - Symbol found: ✅
  - Database entry: ✅

Uniqueness: ✅ Unique
  - No duplicates found
```

### 4. RDF 통계

```bash
# 전체 통계
npm run cli -- rdf --stats

# 타입별 통계
npm run cli -- rdf --stats --by-type

# 모든 상세 통계
npm run cli -- rdf --stats --all
```

**출력 예시**:
```
📊 RDF Address Statistics

Total Addresses: 1,234

By Type:
  Class: 456 (37%)
  Function: 389 (31%)
  Interface: 234 (19%)
  Type: 155 (13%)

By Project:
  my-project: 567 (46%)
  api-server: 345 (28%)
  types-lib: 322 (26%)

By Namespace:
  backend: 489 (40%)
  frontend: 412 (33%)
  shared: 333 (27%)

Validation Status:
  Valid: 1,198 (97%)
  Invalid: 36 (3%)
```

## 활용 예시

### 심볼 추적 시스템

```bash
# 1. 심볼 등록 시 RDF 주소 생성
npm run cli -- rdf --create \
  --project "app" \
  --file "src/auth.ts" \
  --type "class" \
  --symbol "AuthService"

# 2. 다른 도구에서 RDF 주소로 참조
npm run cli -- rdf-file --location "app/src/auth.ts#Class:AuthService"

# 3. 검증 자동화
npm run cli -- rdf --validate --all
```

### 문서화 시스템

```bash
# API 문서에 사용할 RDF 주소 목록
npm run cli -- rdf --query "api" --format json > api-addresses.json

# 타입 정의 RDF 주소
npm run cli -- rdf --query "interface" --format json > type-addresses.json
```

### CI/CD 통합

```bash
# 빌드 전 RDF 주소 검증
npm run cli -- rdf --validate --all

# 중복 검사
npm run cli -- rdf --validate --uniqueness

# 통계 리포트
npm run cli -- rdf --stats --all > rdf-report.txt
```

---

**Last Updated**: 2025-10-12
**Command Type**: RDF Management
**Address Format**: `project/path/to/file.ext#Type:SymbolName`
**Database Integration**: SQLite
