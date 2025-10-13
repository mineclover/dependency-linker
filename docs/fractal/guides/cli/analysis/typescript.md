---
id: "fractal/guides/cli-typescript"
type: "reference"
status: "active"
---

# typescript - TypeScript 전용 분석

**명령어**: TypeScript 파일 및 프로젝트 특화 분석

## 개요

`typescript` 명령어는 TypeScript 파일의 타입 정보를 포함한 심층 분석과 성능 벤치마크를 제공합니다.

# Parent #Parent

* [Analysis Commands](./README.md) - 분석 명령어 그룹

# Siblings.Related #Siblings.Related

* [analyze](./analyze.md) - 일반 파일 분석
* [dependencies](./dependencies.md) - 심볼 의존성 분석
* [Performance Commands](../performance/README.md) - 성능 최적화

---

## 기본 사용법

```bash
npm run cli -- typescript [options]
```

## 옵션

| 옵션 | 설명 | 기본값 |
|------|------|--------|
| `--analyze <file>` | TypeScript 파일 분석 | - |
| `--project <project>` | TypeScript 프로젝트 분석 | - |
| `--benchmark` | 성능 벤치마크 실행 | false |

## 사용 시나리오

### 1. 파일 분석

```bash
# 단일 TypeScript 파일 분석
npm run cli -- typescript --analyze "src/UserService.ts"

# 타입 정보 포함 분석
npm run cli -- typescript --analyze "src/api/types.ts"

# 인터페이스 분석
npm run cli -- typescript --analyze "src/interfaces/IUser.ts"
```

### 2. 프로젝트 분석

```bash
# TypeScript 프로젝트 전체 분석
npm run cli -- typescript --project "src/"

# 특정 모듈 분석
npm run cli -- typescript --project "src/services/"

# 타입 정의 파일 분석
npm run cli -- typescript --project "types/"
```

### 3. 성능 벤치마크

```bash
# 파싱 성능 측정
npm run cli -- typescript --benchmark

# 특정 파일 벤치마크
npm run cli -- typescript --analyze "src/large-file.ts" --benchmark

# 프로젝트 전체 벤치마크
npm run cli -- typescript --project "src/" --benchmark
```

## TypeScript 특화 기능

### 타입 정보 분석

```typescript
// src/UserService.ts
interface User {
  id: number;
  name: string;
}

class UserService {
  getUser(id: number): Promise<User> {
    // ...
  }
}
```

**분석 결과**:
```
TypeScript Analysis: src/UserService.ts

Types:
  - Interface: User
    - id: number
    - name: string

Classes:
  - UserService
    - getUser(id: number): Promise<User>

Type References:
  - User (used in getUser return type)
  - Promise<User> (return type)
```

### 제네릭 타입 분석

```typescript
// src/Repository.ts
class Repository<T> {
  findAll(): Promise<T[]> {
    // ...
  }
}
```

**분석 결과**:
```
TypeScript Analysis: src/Repository.ts

Generic Classes:
  - Repository<T>
    - Type Parameters: T
    - findAll(): Promise<T[]>

Generic Type Usage:
  - T[] (array of generic type)
  - Promise<T[]> (promise of generic array)
```

### 데코레이터 분석

```typescript
// src/Controller.ts
@Controller('/api')
class UserController {
  @Get('/users')
  getUsers() {
    // ...
  }
}
```

**분석 결과**:
```
TypeScript Analysis: src/Controller.ts

Decorators:
  - @Controller('/api') on UserController
  - @Get('/users') on getUsers method

Decorator Dependencies:
  - Controller (from decorators)
  - Get (from decorators)
```

## 벤치마크 출력

### 파싱 성능

```
TypeScript Parsing Benchmark
=============================

File: src/UserService.ts
Size: 2.4 KB
Lines: 85

Results (100 iterations):
  Min: 12ms
  Max: 28ms
  Average: 18ms
  Median: 17ms
  Std Dev: 3.2ms

Parser Cache Performance:
  Cold start: 45ms
  Warm start: 18ms
  Cache speedup: 2.5x
```

### 프로젝트 벤치마크

```
TypeScript Project Benchmark
============================

Project: src/
Files: 42
Total size: 156 KB
Total lines: 5,234

Parsing Performance:
  Total time: 1.8s
  Average per file: 43ms
  Throughput: 86 KB/s

Type Analysis Performance:
  Type inference time: 0.5s
  Generic resolution: 0.2s
  Decorator processing: 0.1s
```

## 활용 예시

### 타입 안전성 검증

```bash
# 프로젝트 타입 분석
npm run cli -- typescript --project "src/"

# 타입 에러 검출
npm run cli -- typescript --analyze "src/api/types.ts"
```

### 성능 최적화

```bash
# 파싱 성능 벤치마크
npm run cli -- typescript --benchmark

# 특정 파일 최적화 대상 식별
npm run cli -- typescript --analyze "src/slow-parser.ts" --benchmark
```

### CI/CD 통합

```bash
# 빌드 전 TypeScript 검증
npm run cli -- typescript --project "src/"

# 성능 회귀 테스트
npm run cli -- typescript --benchmark > benchmark-results.txt
```

---

**Last Updated**: 2025-10-12
**Command Type**: Analysis
**Supported Features**: Type inference, Generic analysis, Decorator analysis
**Performance**: Parser caching enabled
