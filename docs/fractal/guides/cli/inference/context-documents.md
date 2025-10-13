---
id: "fractal/guides/cli-context-documents"
type: "reference"
status: "active"
---

# context-documents - AI 컨텍스트 문서 생성

**명령어**: 파일, 심볼, 프로젝트 컨텍스트 문서 생성

## 개요

`context-documents` 명령어는 AI 도구(Claude, Cursor, GitHub Copilot)가 이해하기 쉬운 형식으로 코드 컨텍스트 문서를 생성합니다.

# Parent #Parent

* [Inference Commands](./README.md) - 추론 명령어 그룹

# Siblings.Related #Siblings.Related

* [dependencies](../analysis/dependencies.md) - 심볼 의존성 분석
* [Markdown Commands](../format/README.md) - 문서 형식

---

## 기본 사용법

```bash
npm run cli -- context-documents [options]
```

## 옵션

| 옵션 | 설명 | 기본값 |
|------|------|--------|
| `-f, --file <file>` | 파일 컨텍스트 문서 생성 | - |
| `-s, --symbol <name>` | 심볼 컨텍스트 문서 생성 | - |
| `-p, --project <name>` | 프로젝트 컨텍스트 문서 생성 | - |
| `-o, --output <path>` | 출력 디렉토리 | - |
| `--database <path>` | 데이터베이스 경로 | - |

## 문서 타입

### 1. 파일 컨텍스트 문서

**용도**: 단일 파일의 전체 컨텍스트 이해

```bash
# 기본 파일 문서
npm run cli -- context-documents --file "src/UserService.ts"

# 의존성 포함
npm run cli -- context-documents --file "src/UserService.ts" --include-dependencies

# HTML 형식
npm run cli -- context-documents --file "src/UserService.ts" --format html
```

**출력 예시** (Markdown):
````markdown
# Context Document: UserService.ts

**Generated**: 2025-10-12 14:30:00
**File Path**: src/UserService.ts
**Lines**: 156
**Size**: 4.2 KB

## Overview

User management service providing CRUD operations and business logic for user entities.

## Exports

### Classes

#### UserService
**Line**: 15
**Type**: Export Default Class
**Description**: Main service class for user management

**Methods**:
- `getUser(id: number): Promise<User>`
- `createUser(data: CreateUserDto): Promise<User>`
- `updateUser(id: number, data: UpdateUserDto): Promise<User>`
- `deleteUser(id: number): Promise<void>`

**Dependencies**:
- UserRepository
- ValidationService
- EmailService

## Imports

```typescript
import { User } from './types/User';
import { UserRepository } from './repositories/UserRepository';
import { ValidationService } from '../validation/ValidationService';
import { EmailService } from '../email/EmailService';
```

### Dependencies Graph

```
UserService
├── UserRepository
│   └── DatabaseConnection
├── ValidationService
│   └── joi
└── EmailService
    └── nodemailer
```

## Usage Examples

```typescript
// Create instance
const userService = new UserService(
  new UserRepository(),
  new ValidationService(),
  new EmailService()
);

// Get user
const user = await userService.getUser(123);

// Create user
const newUser = await userService.createUser({
  email: 'user@example.com',
  name: 'John Doe'
});
```

## Referenced By

- `src/controllers/UserController.ts` (line 8)
- `src/api/routes/users.ts` (line 15)
- `tests/services/UserService.test.ts` (line 5)

## Related Files

- `src/types/User.ts` - Type definitions
- `src/repositories/UserRepository.ts` - Data access
- `tests/services/UserService.test.ts` - Test suite
````

### 2. 심볼 컨텍스트 문서

**용도**: 특정 클래스/함수의 상세 컨텍스트

```bash
# 심볼 문서
npm run cli -- context-documents \
  --symbol "src/UserService.ts" \
  --symbol-path "UserService"

# 메서드 문서
npm run cli -- context-documents \
  --symbol "src/UserService.ts" \
  --symbol-path "UserService.getUser"
```

**출력 예시** (Markdown):
````markdown
# Context Document: UserService Class

**File**: src/UserService.ts
**Line**: 15-145
**Type**: Class
**Export**: Default Export

## Signature

```typescript
export default class UserService {
  private repository: UserRepository;
  private validator: ValidationService;
  private emailService: EmailService;

  constructor(
    repository: UserRepository,
    validator: ValidationService,
    emailService: EmailService
  );

  getUser(id: number): Promise<User>;
  createUser(data: CreateUserDto): Promise<User>;
  updateUser(id: number, data: UpdateUserDto): Promise<User>;
  deleteUser(id: number): Promise<void>;
}
```

## Methods

### getUser(id: number): Promise<User>

**Line**: 25-30
**Complexity**: Low
**Dependencies**: UserRepository.findById

```typescript
async getUser(id: number): Promise<User> {
  const user = await this.repository.findById(id);
  if (!user) {
    throw new Error('User not found');
  }
  return user;
}
```

**Called By**:
- UserController.getUser (line 35)
- UserController.getUserProfile (line 52)

### createUser(data: CreateUserDto): Promise<User>

**Line**: 32-45
**Complexity**: Medium
**Dependencies**: ValidationService.validate, UserRepository.create, EmailService.sendWelcome

```typescript
async createUser(data: CreateUserDto): Promise<User> {
  // Validate input
  await this.validator.validate(data);

  // Check if email exists
  const existing = await this.repository.findByEmail(data.email);
  if (existing) {
    throw new Error('Email already exists');
  }

  // Create user
  const user = await this.repository.create(data);

  // Send welcome email
  await this.emailService.sendWelcome(user.email);

  return user;
}
```

**Error Handling**:
- Validation errors → ValidationError
- Duplicate email → DuplicateEmailError
- Email send failure → EmailError (non-blocking)

## Dependencies

### Direct
- `UserRepository`: Data access layer
- `ValidationService`: Input validation
- `EmailService`: Email notifications

### Transitive
- `DatabaseConnection` (via UserRepository)
- `joi` (via ValidationService)
- `nodemailer` (via EmailService)

## Type Definitions

```typescript
interface CreateUserDto {
  email: string;
  name: string;
  password: string;
}

interface UpdateUserDto {
  email?: string;
  name?: string;
}

interface User {
  id: number;
  email: string;
  name: string;
  createdAt: Date;
  updatedAt: Date;
}
```

## Testing

**Test File**: tests/services/UserService.test.ts
**Coverage**: 95%

**Test Cases**:
- ✅ getUser returns user when found
- ✅ getUser throws error when not found
- ✅ createUser creates new user successfully
- ✅ createUser validates input
- ✅ createUser prevents duplicate emails
- ✅ updateUser updates existing user
- ✅ deleteUser removes user
````

### 3. 프로젝트 컨텍스트 문서

**용도**: 전체 프로젝트 구조와 아키텍처 이해

```bash
# 프로젝트 문서
npm run cli -- context-documents --project

# 출력 디렉토리 지정
npm run cli -- context-documents --project --output ./docs/context

# HTML 형식 + 예제 포함
npm run cli -- context-documents --project --format html --include-examples
```

**출력 예시** (Markdown):
````markdown
# Project Context: dependency-linker

**Generated**: 2025-10-12 14:30:00
**Version**: 3.1.0
**Language**: TypeScript
**Framework**: Node.js 18+

## Project Overview

Multi-language AST analysis library with QueryResultMap-centric architecture supporting TypeScript, JavaScript, Java, Python, and Go.

## Architecture

### Core Modules

```
src/
├── core/           # Core type system and interfaces
├── parsers/        # Tree-sitter based parsers
├── query/          # Query engine and result mapping
├── database/       # SQLite graph database
├── namespace/      # Namespace management
├── inference/      # Inference engine
└── cli/            # Command-line interface
```

### Key Components

1. **Query Engine** (src/query/)
   - QueryResultMap: Central type system
   - TreeSitterQueryEngine: AST query execution
   - QueryBridge: Parser-query integration

2. **Parser System** (src/parsers/)
   - BaseParser: Abstract parser interface
   - TypeScriptParser, JavaParser, PythonParser, GoParser
   - ParserManager: Parser lifecycle management

3. **Database System** (src/database/)
   - GraphDatabase: SQLite-based storage
   - GraphAnalysisSystem: Query and analysis
   - InferenceEngine: Relationship inference

4. **Namespace System** (src/namespace/)
   - ConfigManager: Namespace configuration
   - NamespaceDependencyAnalyzer: Batch analysis
   - FilePatternMatcher: Glob matching

## Entry Points

### CLI
- `src/cli/main.ts`: Main CLI entry
- 14 commands across 6 groups

### API
- `src/api/analysis.ts`: Main analysis API
- `src/api/query.ts`: Query API
- `src/api/inference.ts`: Inference API

## Configuration

### Project Configuration
```json
{
  "projectName": "dependency-linker",
  "version": "3.1.0",
  "languages": ["typescript", "javascript", "java", "python", "go"],
  "parserCache": true,
  "database": "dependency-linker.db"
}
```

### Namespace Configuration
```json
{
  "namespaces": {
    "core": {
      "filePatterns": ["src/core/**/*.ts"],
      "semanticTags": ["foundation"]
    },
    "parsers": {
      "filePatterns": ["src/parsers/**/*.ts"],
      "semanticTags": ["parsing"]
    }
  }
}
```

## Dependencies

### Production
- tree-sitter: ^0.20.0
- tree-sitter-typescript: ^0.20.0
- better-sqlite3: ^9.0.0
- glob: ^10.0.0

### Development
- typescript: ^5.0.0
- jest: ^29.0.0
- biome: ^1.0.0

## Common Workflows

### 1. Analyze a file
```bash
npm run cli -- analyze --file src/parser.ts
```

### 2. Query dependencies
```bash
npm run cli -- dependencies --symbol "UserService"
```

### 3. Generate context for AI
```bash
npm run cli -- context-documents --file src/UserService.ts
```

## API Usage

```typescript
import { initializeAnalysisSystem, analyzeFile } from 'dependency-linker';

// Initialize
initializeAnalysisSystem();

// Analyze file
const result = await analyzeFile('src/UserService.ts', 'typescript');

// Query dependencies
const deps = result.dependencies;
```

## Testing

**Total Tests**: 344
**Pass Rate**: 100% (individual execution)
**Coverage**: ~85%

**Test Categories**:
- Parser tests: 63 tests
- Query tests: 45 tests
- Database tests: 38 tests
- Namespace tests: 52 tests
- Scenario tests: 94 tests

## Performance

**Targets**:
- Parse time: < 200ms per file
- Memory: < 100MB per session
- Cache hit rate: > 80%

**Actual Performance**:
- Average parse time: 50ms ✅
- Memory usage: 45MB ✅
- Cache hit rate: 85% ✅
````

## 템플릿 시스템

### 커스텀 템플릿

```bash
# 템플릿 지정
npm run cli -- context-documents --file src/api.ts --template api-docs
```

**templates/api-docs.md**:
````markdown
# API Documentation: {{file.name}}

## Endpoints

{{#each exports}}
### {{name}}
**HTTP Method**: {{method}}
**Path**: {{path}}
**Handler**: {{handler}}

**Request**:
```typescript
{{request.type}}
```

**Response**:
```typescript
{{response.type}}
```

**Example**:
```bash
curl -X {{method}} http://localhost:3000{{path}}
```
{{/each}}
````

## 활용 예시

### AI 도구 연동

```bash
# Claude Projects에 추가할 문서 생성
npm run cli -- context-documents --project --output ./claude-docs

# Cursor 워크스페이스 문서
npm run cli -- context-documents --file src/main.ts --format markdown --output ./.cursor/context

# GitHub Copilot 컨텍스트
npm run cli -- context-documents --symbol "src/api.ts" --symbol-path "ApiRouter" --include-examples
```

### 문서화 자동화

```bash
#!/bin/bash
# scripts/generate-docs.sh

# API 문서
npm run cli -- context-documents --file src/api/**/*.ts --template api-docs --output docs/api

# 서비스 문서
npm run cli -- context-documents --file src/services/**/*.ts --output docs/services

# 프로젝트 개요
npm run cli -- context-documents --project --output docs/overview
```

### 온보딩 자료

```bash
# 신규 개발자용 컨텍스트 생성
npm run cli -- context-documents --project --include-examples --output onboarding/

# 주요 모듈 문서
npm run cli -- context-documents --file src/core/*.ts --output onboarding/core

# 튜토리얼 예제
npm run cli -- context-documents --file examples/**/*.ts --include-examples --output onboarding/tutorials
```

---

**Last Updated**: 2025-10-12
**Command Type**: Documentation Generation
**Output Formats**: Markdown, HTML, JSON
**Target Tools**: Claude, Cursor, GitHub Copilot
