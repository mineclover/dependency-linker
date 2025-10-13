---
id: "fractal/guides/cli-dependencies"
type: "reference"
status: "active"
---

# dependencies - 심볼 중심 의존성 분석

**명령어**: 심볼의 의존성 관계 및 파일 내 심볼 목록 조회

## 개요

`dependencies` 명령어는 코드베이스 내 심볼의 의존성 관계를 분석하고, 파일 내 모든 심볼을 조회합니다.

# Parent #Parent

* [Analysis Commands](./README.md) - 분석 명령어 그룹

# Siblings.Related #Siblings.Related

* [analyze](./analyze.md) - 파일 분석
* [typescript](./typescript.md) - TypeScript 전용 분석
* [RDF Commands](../rdf/README.md) - RDF 주소 조회

---

## 기본 사용법

```bash
npm run cli -- dependencies [options]
```

## 옵션

| 옵션 | 설명 | 기본값 |
|------|------|--------|
| `-s, --symbol <name>` | 분석할 심볼 이름 | - |
| `-f, --file <path>` | 분석할 파일 경로 | - |
| `-t, --type <type>` | 의존성 타입 (imports, exports, both) | "both" |
| `-d, --depth <number>` | 분석 깊이 (1-5) | "2" |
| `-o, --output <format>` | 출력 형식 (json, table, list) | "table" |
| `--include-external` | 외부 의존성 포함 | false |
| `--include-internal` | 내부 의존성 포함 | false |
| `--database <path>` | 데이터베이스 경로 | - |

## 사용 시나리오

### 1. 심볼 중심 의존성 분석

```bash
# 특정 심볼의 의존성 분석
npm run cli -- dependencies --symbol "UserService"

# JSON 형식으로 API 연동용 데이터
npm run cli -- dependencies --symbol "AuthService" --output json

# 읽기 쉬운 리스트 형식
npm run cli -- dependencies --symbol "UserRepository" --output list
```

### 2. 파일 내 심볼 리스트 조회

```bash
# 파일 내 모든 심볼 목록 조회 (테이블 형식)
npm run cli -- dependencies --file "src/parser.ts" --output list

# 파일 내 모든 심볼 목록 조회 (JSON 형식)
npm run cli -- dependencies --file "src/utils.ts" --output json

# 파일의 첫 번째 심볼 의존성 분석
npm run cli -- dependencies --file "src/services/UserService.ts"
```

## 출력 형식

### Table 형식 (심볼 의존성)

```
🎯 Symbol Analysis Results:
============================================================

📊 Target Symbol: parse
📄 File: src/parser.ts
📍 Location: Line 0, Column 0
📝 Description: Symbol 'parse' (Method)
🏷️  Tags: Method
⚡ Complexity: medium
👤 Author: system
📅 Last Modified: 2025-10-05 14:41:50

🔗 Nearest Nodes:
Name                Type        Relationship   Distance  File
--------------------------------------------------------------------------------
helper              Function    calls          1         src/utils.ts

📈 Graph Statistics:
  Total Connected Nodes: 1
  Direct Connections: 1
  Indirect Connections: 0
  Average Distance: 1
  Complexity Score: 2.5/10
  Centrality Score: 1
```

### List 형식 (파일 심볼 리스트)

```
📄 File: src/parser.ts
📊 Total Symbols: 1

🔍 Symbols:
Name                Type           Line    Description
------------------------------------------------------------
parse               Method         0       Method parse
```

### JSON 형식

```json
{
  "filePath": "src/utils.ts",
  "symbols": [
    {
      "name": "helper",
      "type": "Function",
      "line": 0,
      "column": 0,
      "description": "Function helper"
    }
  ],
  "totalCount": 1
}
```

## 활용 예시

### 리팩토링 영향 분석

```bash
# 특정 클래스의 영향 범위 파악
npm run cli -- dependencies --symbol "DatabaseConnection" --depth 3

# 변경 시 영향받는 모듈 확인
npm run cli -- dependencies --symbol "AuthMiddleware" --output list
```

### API 문서화

```bash
# 모든 export 심볼 목록
npm run cli -- dependencies --file "src/api/index.ts" --output json

# 서비스 클래스 의존성 분석
npm run cli -- dependencies --symbol "ApiService" --output json
```

---

**Last Updated**: 2025-10-12
**Command Type**: Analysis
**Output Formats**: table, list, json
