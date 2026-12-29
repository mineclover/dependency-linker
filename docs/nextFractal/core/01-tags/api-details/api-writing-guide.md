---
rdfId: dependency-linker/docs/nextFractal/core/01-tags/api-details/api-writing-guide.md
id: api-writing-guide
type: guide
status: stable
version: 1.0.0
---

# API Writing Guide

## Parent #Parent

* [API 태그](./README.md) @type:specification - 상위 API 태그 문서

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
