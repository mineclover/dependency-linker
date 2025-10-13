---
id: "fractal/guides/usage"
type: "catalog"
status: "active"
---

# Usage Guide

**사용법**: Dependency Linker 기본 사용 패턴과 데이터베이스 활용

# Parent #Parent

* [User Guides](../README.md) - 사용자 가이드 카테고리

# Siblings.Related #Siblings.Related

* [Getting Started](../getting-started/README.md) - 설치 및 초기 설정
* [Core Guides](../core/README.md) - 기본 사용법
* [Feature Guides](../features/README.md) - 고급 기능

---

## 개요

일상적인 개발 작업에서 Dependency Linker를 효과적으로 사용하는 방법을 다룹니다.

## 주요 주제

### 1. Database Operations
- 노드와 엣지 저장
- 데이터 조회 및 필터링
- 배치 작업
- 트랜잭션 관리

### 2. Namespace Configuration
- 프로젝트 구조화
- 파일 그룹 관리
- 의존성 분석
- 크로스 네임스페이스 의존성

### 3. Query System
- 의존성 쿼리
- 타입 기반 검색
- 관계 탐색
- 성능 최적화

---

## 일반적인 사용 패턴

### Pattern 1: Single File Analysis

```typescript
import { analyzeFile, GraphDatabase } from '@context-action/dependency-linker';

const db = new GraphDatabase('project.db');
await db.initialize();

// Analyze and store
const result = await analyzeFile(code, 'typescript', 'src/app.ts');
// Store results in database...
```

### Pattern 2: Project-Wide Analysis

```typescript
import { NamespaceDependencyAnalyzer } from '@context-action/dependency-linker';

const analyzer = new NamespaceDependencyAnalyzer(db, config);
const results = await analyzer.analyze('src-namespace');
```

### Pattern 3: Dependency Queries

```typescript
// Query dependencies
const deps = await db.findDependencies('src/app.ts');
console.log(`Found ${deps.length} dependencies`);
```

---

**Estimated Time**: 1-2 hours to master
**Prerequisites**: [Getting Started](../getting-started/README.md) complete
