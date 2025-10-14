---
rdfId: dependency-linker/docs/nextFractal/core/tags/api.md
id: fractal-tag-api
type: specification
status: stable
version: 1.0.0
---

# API 태그

API 문서 및 인터페이스 명세와의 관계를 정의하는 태그입니다.

# Parent #Parent

* [Tag System](./README.md) @type:specification - 태그 시스템

# Dependencies #Dependencies

* [FractalRelationshipConfig.ts](../../../../src/parsers/markdown/FractalRelationshipConfig.ts) @type:implementation !required - 설정 파일에 등록 필요

# Siblings.Related #Siblings.Related

* [Specifications Tag](./specifications.md) @type:specification #relation:complementary - 명세와 함께 사용
* [Examples Tag](./examples.md) @type:specification #relation:complementary - 사용 예시와 함께 사용

---

## Overview #Overview

### 목적

**API 인터페이스 문서**와 **엔드포인트 명세**를 추적하고 연결합니다.

### API 문서 타입

| 타입 | 설명 | 예시 |
|------|------|------|
| REST API | HTTP 엔드포인트 | GET /api/users |
| GraphQL | GraphQL 스키마 및 쿼리 | query { users } |
| WebSocket | 실시간 통신 프로토콜 | ws://api/stream |
| RPC | 원격 프로시저 호출 | grpc.UserService |
| CLI | 명령줄 인터페이스 | cli command --flag |
| SDK | 프로그래밍 인터페이스 | class UserAPI |

---

## Specification #Specification

### 필드 정보

**필드명**: `api`
**태그**: `API`
**카디널리티**: `0..N` (선택적, 복수)
**필수 여부**: API 제공 시스템에서 필수

### 관계 방향

```
Specifications (시스템 명세)
       ↓
API (인터페이스 문서)
       ↓
Examples (사용 예시)
       ↓
Tests (API 테스트)
```

---

## Examples #Examples

### 1. 기본 사용 (REST API)

```markdown
# API #API

* [User API](./api/user-api.md) @type:api !required - 사용자 관리 API
  * GET /api/users
  * POST /api/users
  * PUT /api/users/:id
  * DELETE /api/users/:id
```

---

### 2. API 레이어별 문서

```markdown
# API #API

* [REST API Reference](./api/rest.md) @type:api !required - REST 엔드포인트
  * 인증 API
  * 사용자 API
  * 데이터 API
* [GraphQL Schema](./api/graphql.md) @type:api !recommended - GraphQL 스키마
  * 타입 정의
  * 쿼리
  * 뮤테이션
* [WebSocket Protocol](./api/websocket.md) @type:api - WebSocket 프로토콜
  * 이벤트 타입
  * 메시지 포맷
```

---

### 3. 도메인별 API

```markdown
# API #API

* [Authentication API](./api/auth.md) @type:api !required - 인증 API
  * POST /api/auth/login
  * POST /api/auth/logout
  * POST /api/auth/refresh
* [User Management API](./api/users.md) @type:api !required - 사용자 관리 API
  * CRUD 엔드포인트
* [Data API](./api/data.md) @type:api !required - 데이터 API
  * 조회/수정 엔드포인트
```

---

### 4. API + Examples + Tests 조합

```markdown
# API #API

* [User API Reference](./api/user-api.md) @type:api !required
  * 엔드포인트 명세

# Examples #Examples

* [API Usage Examples](./examples/api-usage.md) @type:example !recommended
  * cURL 예시
  * SDK 사용법
  * 인증 예시

# Tests #Tests

* [API Integration Tests](../../../../tests/api.test.ts) @type:test !required
  * 엔드포인트 검증
  * 에러 케이스 테스트
```

**목적**: API 명세 → 예시 → 검증

---

### 5. 버전별 API

```markdown
# API #API

* [API v2](./api/v2/README.md) @type:api !required - 현재 버전
  * 최신 엔드포인트
* [API v1](./api/v1/README.md) @type:api - 레거시 (2025-12-31 종료 예정)
  * 하위 호환성 유지
* [API v3 (Preview)](./api/v3/README.md) @type:api - 베타 버전
  * 실험적 기능
```

---

## ValidationRules #ValidationRules

### 1. API 제공 시스템은 API 문서 필수

```typescript
{
  name: "api-system-needs-docs",
  check: (relationships, metadata) => {
    if (metadata.tags?.includes("api-server")) {
      return relationships.api.length > 0;
    }
    return true;
  },
  message: "API systems should have API documentation",
  level: "error",
  enabled: true
}
```

---

### 2. API 문서 파일 존재 확인 (향후)

```typescript
{
  name: "api-file-exists",
  check: (relationships) => {
    return relationships.api.every(item => {
      if (!item.metadata.external) {
        return fs.existsSync(item.path);
      }
      return true;
    });
  },
  message: "API documentation file not found",
  level: "error",
  enabled: false
}
```

---

## GuideByDocType #GuideByDocType

### Backend System (백엔드 시스템)

```markdown
# API #API

* [REST API](./api/rest.md) @type:api !required
  * 모든 REST 엔드포인트
* [GraphQL API](./api/graphql.md) @type:api !recommended
  * GraphQL 스키마 및 리졸버
* [WebSocket API](./api/websocket.md) @type:api
  * 실시간 통신 프로토콜

# Examples #Examples

* [API Examples](./examples/api.md) @type:example !recommended
  * 실제 사용 예시

# Tests #Tests

* [API Tests](../../tests/api.test.ts) @type:test !required
  * 통합 테스트
```

---

### Library/SDK (라이브러리/SDK)

```markdown
# API #API

* [Public API](./api/public-api.md) @type:api !required
  * 공개 인터페이스
  * 클래스/메서드/함수
* [Type Definitions](./api/types.md) @type:api !required
  * TypeScript 타입 정의

# Examples #Examples

* [Usage Examples](./examples/usage.md) @type:example !recommended
  * 코드 사용 예시
```

---

### CLI Tool (CLI 도구)

```markdown
# API #API

* [CLI Commands](./api/cli.md) @type:api !required
  * 모든 명령어 및 플래그
  * 사용법 및 옵션

# Examples #Examples

* [CLI Examples](./examples/cli-usage.md) @type:example !recommended
  * 실전 명령어 예시
```

---

## RelatedTagCombinations #RelatedTagCombinations

### API + Specifications

```markdown
# Specifications #Specifications

* [System Architecture](./specs/architecture.md) @type:specification !required
  * 전체 시스템 설계

# API #API

* [API Specification](./api/spec.md) @type:api !required
  * 아키텍처 기반 API 설계
```

**목적**: 시스템 명세 → API 명세

---

### API + Examples + Tests

```markdown
# API #API

* [Endpoints](./api/endpoints.md) @type:api !required
  * API 명세

# Examples #Examples

* [Usage Guide](./examples/usage.md) @type:example !recommended
  * 실제 사용 예시

# Tests #Tests

* [Integration Tests](../../tests/api.test.ts) @type:test !required
  * API 검증
```

**목적**: API → 예시 → 검증

---

### API + Requirements

```markdown
# Requirements #Requirements

* [API Requirements](./requirements/api.md) @type:requirements !required
  * API 기능 요구사항

# API #API

* [API Documentation](./api/docs.md) @type:api !required
  * 요구사항을 만족하는 API 명세
```

**목적**: 요구사항 → API 구현

---

## CodeIntegration #CodeIntegration

### DocumentRelationships 인터페이스

```typescript
export interface DocumentRelationships {
  // ...기존 필드들
  api: RelationshipItem[];
}
```

---

### FractalRelationshipConfig 등록

```typescript
export const DEFAULT_RELATIONSHIP_TYPES: RelationshipTypeConfig[] = [
  // ...기존 타입들
  {
    field: "api",
    tag: "API",
    cardinality: "0..N",
    description: "API 문서 및 인터페이스 명세",
    required: false,
  },
];
```

---

### 분석 예시

```typescript
const analyzer = new FractalDocumentAnalyzer();
const result = await analyzer.analyze(markdown, filePath);

// API 문서 조회
if (result.relationships.api.length > 0) {
  console.log('API Documentation:');
  result.relationships.api.forEach(api => {
    const version = api.metadata.version || 'latest';
    console.log(`  [${version}] ${api.title}`);
  });
}

// 버전별 필터링
const currentVersion = result.relationships.api.filter(
  a => a.metadata.strength === 'required'
);
```

---

## WritingGuide #WritingGuide

### REST API 문서 구조

```markdown
# [API Name] REST API

## Overview #Overview
**Base URL**: `https://api.example.com/v1`
**인증**: Bearer Token (JWT)
**응답 형식**: JSON
**에러 처리**: HTTP 상태 코드 + 에러 객체

## 인증

### Bearer Token
```http
Authorization: Bearer {token}
```

## 엔드포인트

### GET /api/users
**설명**: 사용자 목록 조회
**인증**: Required
**권한**: `users:read`

**Query Parameters**:
| 파라미터 | 타입 | 필수 | 설명 |
|---------|------|------|------|
| page | integer | N | 페이지 번호 (기본: 1) |
| limit | integer | N | 페이지 크기 (기본: 20) |
| sort | string | N | 정렬 기준 (name, created_at) |

**Response (200 OK)**:
```json
{
  "data": [
    {
      "id": "user_123",
      "email": "user@example.com",
      "name": "John Doe",
      "created_at": "2025-01-01T00:00:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 100
  }
}
```

**Errors**:
- `401 Unauthorized`: 인증 실패
- `403 Forbidden`: 권한 없음
- `500 Internal Server Error`: 서버 오류

### POST /api/users
**설명**: 신규 사용자 생성
**인증**: Required
**권한**: `users:write`

**Request Body**:
```json
{
  "email": "newuser@example.com",
  "name": "Jane Doe",
  "password": "securePassword123!"
}
```

**Response (201 Created)**:
```json
{
  "id": "user_124",
  "email": "newuser@example.com",
  "name": "Jane Doe",
  "created_at": "2025-01-02T00:00:00Z"
}
```

**Errors**:
- `400 Bad Request`: 유효하지 않은 요청
- `409 Conflict`: 이메일 중복
- `422 Unprocessable Entity`: 검증 실패

## Rate Limiting
- **제한**: 100 requests per minute per user
- **헤더**: `X-RateLimit-Limit`, `X-RateLimit-Remaining`
- **초과 시**: `429 Too Many Requests`

## Versioning
- **현재 버전**: v1
- **URL**: `/v1/...`
- **헤더**: `Accept-Version: v1`
- **레거시 지원**: v0 (2025-12-31까지)

## 에러 응답 형식
```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid email format",
    "details": {
      "field": "email",
      "value": "invalid-email"
    }
  }
}
```

## SDK 지원
- **JavaScript/TypeScript**: `npm install @example/api-client`
- **Python**: `pip install example-api`
- **Go**: `go get github.com/example/api-go`
```

---

### GraphQL API 문서 구조

```markdown
# [API Name] GraphQL API

## Overview #Overview
**Endpoint**: `https://api.example.com/graphql`
**인증**: Bearer Token
**Introspection**: Enabled (development only)

## Schema

### Types

#### User
```graphql
type User {
  id: ID!
  email: String!
  name: String!
  createdAt: DateTime!
  posts: [Post!]!
}
```

#### Post
```graphql
type Post {
  id: ID!
  title: String!
  content: String!
  author: User!
  createdAt: DateTime!
}
```

### Queries

#### users
```graphql
query Users($page: Int, $limit: Int) {
  users(page: $page, limit: $limit) {
    data {
      id
      email
      name
    }
    pagination {
      total
      page
      limit
    }
  }
}
```

**Variables**:
```json
{
  "page": 1,
  "limit": 20
}
```

### Mutations

#### createUser
```graphql
mutation CreateUser($input: CreateUserInput!) {
  createUser(input: $input) {
    id
    email
    name
  }
}
```

**Variables**:
```json
{
  "input": {
    "email": "user@example.com",
    "name": "John Doe",
    "password": "securePassword123!"
  }
}
```

## Error Handling
```json
{
  "errors": [
    {
      "message": "Validation error",
      "extensions": {
        "code": "VALIDATION_ERROR",
        "field": "email"
      }
    }
  ]
}
```
```

---

## CoverageTracking #CoverageTracking

### OpenAPI/Swagger 통합

```yaml
# openapi.yaml
openapi: 3.0.0
info:
  title: Example API
  version: 1.0.0
  description: |
    API 문서는 다음 위치에서 관리됩니다:
    - [REST API](./api/rest.md)
    - [GraphQL API](./api/graphql.md)

paths:
  /api/users:
    get:
      summary: Get users
      description: 상세 문서는 [User API](./api/user-api.md#get-users) 참조
```

---

### 스크립트

```bash
#!/bin/bash
# check-api-coverage.sh

echo "=== API Documentation Coverage ==="

# OpenAPI 스펙에 정의된 엔드포인트 수
total_endpoints=$(yq '.paths | length' openapi.yaml)

# 문서화된 엔드포인트 수
documented=$(grep -r "### GET\|### POST\|### PUT\|### DELETE" docs/api | wc -l)

# 커버리지 계산
coverage=$(echo "scale=1; $documented * 100 / $total_endpoints" | bc)

echo "Total Endpoints: $total_endpoints"
echo "Documented: $documented"
echo "Coverage: ${coverage}%"
```

---

## Troubleshooting #Troubleshooting

### 1. API vs Specifications 선택

**질문**: "이것은 API 문서인가 Specification인가?"

**답변**:
- **외부 인터페이스 (HTTP, GraphQL 등)** → API
- **내부 시스템 동작 방식** → Specifications
- **둘 다 필요** → Specifications + API

```markdown
# Specifications #Specifications
* [System Design](./specs/system.md) @type:specification
  * 내부 아키텍처

# API #API
* [Public API](./api/public.md) @type:api
  * 외부 인터페이스
```

---

### 2. API 문서 세분화

```markdown
# ❌ 모든 것을 한 문서에
# API #API
* [All APIs](./api.md)

# ✅ 도메인/버전별 분리
# API #API
* [User API v2](./api/v2/users.md)
* [Data API v2](./api/v2/data.md)
* [Auth API v2](./api/v2/auth.md)
```

---

### 3. API 문서 위치

**원칙**: 시스템 루트에 `api/` 디렉토리

```
docs/
├── README.md
├── api/
│   ├── v1/
│   │   └── endpoints.md (legacy)
│   └── v2/
│       ├── auth.md
│       ├── users.md
│       └── data.md
├── specs/
│   └── system.md
└── examples/
    └── api-usage.md
```

---

## Automation #Automation

### API 문서 생성

```typescript
// scripts/generate-api-docs.ts
import { generateApiDocs } from './helpers';

async function main() {
  // OpenAPI 스펙에서 문서 생성
  const spec = readFileSync('openapi.yaml', 'utf-8');
  const docs = await generateApiDocs(spec);

  // Fractal 형식으로 출력
  writeFileSync('docs/api/generated.md', docs);
}

main();
```

---

### API 변경 감지

```typescript
// tests/api-changes.test.ts
import { detectApiChanges } from './helpers';

describe('API Breaking Changes', () => {
  it('should detect breaking changes', async () => {
    const oldSpec = readFileSync('openapi-v1.yaml', 'utf-8');
    const newSpec = readFileSync('openapi-v2.yaml', 'utf-8');

    const changes = await detectApiChanges(oldSpec, newSpec);

    expect(changes.breaking).toHaveLength(0); // 호환성 유지
  });
});
```

---

## FutureExpansion #FutureExpansion

### 계획 기능

1. **API Validation**: OpenAPI/GraphQL 스펙 검증
2. **API Testing**: 자동화된 API 테스트 생성
3. **SDK Generation**: API 문서에서 SDK 자동 생성
4. **API Versioning**: 버전별 변경사항 추적

```bash
# 향후 구현 예정
npm run cli -- fractal --validate-api docs/api/rest.md
npm run cli -- fractal --generate-tests docs/api/rest.md
npm run cli -- fractal --generate-sdk docs/api/rest.md --lang typescript
```

---

*Last Updated: 2025-10-13*
