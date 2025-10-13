---
id: "fractal/guides/cli-rdf-file"
type: "reference"
status: "active"
---

# rdf-file - RDF 기반 파일 조회

**명령어**: RDF 주소로 파일 위치 반환 및 에디터 연동

## 개요

`rdf-file` 명령어는 RDF 주소를 기반으로 파일 위치를 조회하고, 에디터에서 직접 열 수 있습니다.

# Parent #Parent

* [RDF Commands](./README.md) - RDF 명령어 그룹

# Siblings.Related #Siblings.Related

* [rdf](./rdf.md) - RDF 주소 관리
* [Analysis Commands](../analysis/README.md) - 파일 분석

---

## 기본 사용법

```bash
npm run cli -- rdf-file [options]
```

## 옵션

| 옵션 | 설명 | 기본값 |
|------|------|--------|
| `-l, --location <address>` | 파일 위치 정보 반환 | - |
| `-o, --open <address>` | 파일 열기 | - |
| `-p, --path <address>` | 파일 경로 반환 | - |
| `-r, --relative <address>` | 상대 경로 반환 | - |
| `-c, --content <address>` | 파일 내용 반환 | - |
| `-s, --symbol <address>` | 심볼 정보 반환 | - |
| `-e, --exists <address>` | 파일 존재 여부 확인 | - |
| `-v, --validate <address>` | RDF 주소 유효성 검증 | - |

## 사용 시나리오

### 1. 파일 위치 정보 조회

```bash
# 기본 위치 정보
npm run cli -- rdf-file --location "my-project/src/UserService.ts#Class:UserService"

# 파일 경로만 반환
npm run cli -- rdf-file --path "my-project/src/UserService.ts#Class:UserService"

# 상대 경로 반환
npm run cli -- rdf-file --relative "my-project/src/UserService.ts#Class:UserService"
```

**출력 예시 (--location)**:
```
📍 File Location Information

RDF Address: my-project/src/UserService.ts#Class:UserService

File Path:
  Absolute: /Users/dev/projects/my-project/src/UserService.ts
  Relative: src/UserService.ts

Symbol Location:
  Line: 15
  Column: 7
  End Line: 45
  End Column: 1

File Information:
  Size: 2.4 KB
  Last Modified: 2025-10-05 14:30:22
  Encoding: UTF-8

Exists: ✅ Yes
```

### 2. 파일 열기

```bash
# 기본 에디터로 열기
npm run cli -- rdf-file --open "my-project/src/UserService.ts#Class:UserService"

# VS Code로 열기
npm run cli -- rdf-file --open "my-project/src/UserService.ts#Class:UserService" \
  --editor code

# Vim으로 열기
npm run cli -- rdf-file --open "my-project/src/UserService.ts#Class:UserService" \
  --editor vim

# 특정 라인으로 이동하여 열기
npm run cli -- rdf-file --open "my-project/src/UserService.ts#Class:UserService" \
  --editor code \
  --line 15 \
  --column 7

# 에디터 종료까지 대기
npm run cli -- rdf-file --open "my-project/src/UserService.ts#Class:UserService" \
  --editor code \
  --wait
```

**출력 예시**:
```
🚀 Opening file in editor...

Editor: Visual Studio Code
File: /Users/dev/projects/my-project/src/UserService.ts
Line: 15
Column: 7

✅ File opened successfully
```

### 3. 파일 내용 조회

```bash
# 전체 파일 내용
npm run cli -- rdf-file --content "my-project/src/UserService.ts#Class:UserService"

# 특정 라인 범위
npm run cli -- rdf-file --content "my-project/src/UserService.ts#Class:UserService" \
  --start-line 10 \
  --end-line 30

# 심볼 주변 코드만 (자동 범위 계산)
npm run cli -- rdf-file --content "my-project/src/UserService.ts#Class:UserService"
```

**출력 예시 (라인 범위 지정)**:
```
📄 File Content: src/UserService.ts (lines 10-30)

10  import { User } from './types';
11  import { Database } from './database';
12
13  /**
14   * User service for managing user data
15   */
16  export class UserService {
17    private db: Database;
18
19    constructor(db: Database) {
20      this.db = db;
21    }
22
23    async getUser(id: number): Promise<User> {
24      return this.db.findOne('users', { id });
25    }
26
27    async createUser(data: Partial<User>): Promise<User> {
28      return this.db.create('users', data);
29    }
30  }
```

### 4. 심볼 정보 조회

```bash
# 심볼 메타데이터
npm run cli -- rdf-file --symbol "my-project/src/UserService.ts#Class:UserService"
```

**출력 예시**:
```
🏷️  Symbol Information

RDF Address: my-project/src/UserService.ts#Class:UserService

Symbol Details:
  Name: UserService
  Type: Class
  Kind: Export

Location:
  File: src/UserService.ts
  Start: Line 16, Column 14
  End: Line 45, Column 1

Metadata:
  Complexity: Medium
  Dependencies: 3 (User, Database, Promise)
  References: 7 locations
  Tags: service, user-management

Documentation:
  Comment: "User service for managing user data"
  JSDoc: Yes
```

### 5. 존재 여부 확인

```bash
# 파일 존재 확인
npm run cli -- rdf-file --exists "my-project/src/UserService.ts#Class:UserService"

# 유효성 검증
npm run cli -- rdf-file --validate "my-project/src/UserService.ts#Class:UserService"
```

**출력 예시 (--exists)**:
```
✅ File exists: Yes
📄 Path: /Users/dev/projects/my-project/src/UserService.ts
🏷️  Symbol: UserService (Class)
📍 Location: Line 16
```

## 에디터 통합

### VS Code

```bash
# 기본 열기
npm run cli -- rdf-file --open "app/src/auth.ts#Class:AuthService" --editor code

# 특정 위치로 이동
npm run cli -- rdf-file --open "app/src/auth.ts#Class:AuthService" \
  --editor code \
  --line 25 \
  --column 5

# Split view로 열기 (VS Code 옵션)
VSCODE_ARGS="--reuse-window --split" \
npm run cli -- rdf-file --open "app/src/auth.ts#Class:AuthService" --editor code
```

### JetBrains IDEs

```bash
# IntelliJ IDEA
npm run cli -- rdf-file --open "app/src/auth.ts#Class:AuthService" --editor idea

# WebStorm
npm run cli -- rdf-file --open "app/src/auth.ts#Class:AuthService" --editor webstorm
```

### Terminal 에디터

```bash
# Vim
npm run cli -- rdf-file --open "app/src/auth.ts#Class:AuthService" --editor vim

# Nano
npm run cli -- rdf-file --open "app/src/auth.ts#Class:AuthService" --editor nano

# Emacs
npm run cli -- rdf-file --open "app/src/auth.ts#Class:AuthService" --editor emacs
```

## 활용 예시

### IDE 플러그인 연동

```bash
# 심볼 정의로 이동 (Go to Definition)
npm run cli -- rdf-file --open "$(get-current-symbol-rdf)" --editor code

# 심볼 참조 조회 (Find References)
npm run cli -- dependencies --symbol "$(get-current-symbol)" | \
  xargs -I {} npm run cli -- rdf-file --location {}
```

### 코드 리뷰 자동화

```bash
# 변경된 심볼의 RDF 주소 추출
git diff --name-only | while read file; do
  npm run cli -- dependencies --file "$file" --output json
done | jq -r '.symbols[].rdf' | \
  xargs -I {} npm run cli -- rdf-file --location {}
```

### 문서 생성

```bash
# API 문서에 포함할 소스 코드 추출
npm run cli -- rdf-file --content "api/src/routes.ts#Function:setupRoutes" \
  --start-line 1 \
  --end-line 50 > docs/api-setup.md
```

---

**Last Updated**: 2025-10-12
**Command Type**: RDF File Operations
**Supported Editors**: VS Code, Vim, Emacs, IntelliJ IDEA, WebStorm
**Output Formats**: text, json
