---
rdfId: dependency-linker/docs/fractal/api/README.md
id: "fractal/api"
type: "catalog"
status: "active"
version: "1.0.0"
---

# API Reference

**API 문서**: dependency-linker의 프로그래밍 인터페이스

## 개요

이 카테고리는 dependency-linker의 프로그래밍 인터페이스를 설명합니다. 라이브러리로 사용하려는 개발자를 위한 API 레퍼런스입니다.

# Parent #Parent

* [Documentation Hub](../README.md) - Fractal structure documentation hub

# Children #Children

## 📚 Core API

* [API Documentation](./api.md) - 완전한 API 레퍼런스
* [Single File Analysis API](./single-file-analysis-api.md) - 단일 파일 분석 API
* [Node Listing API](./node-listing-api.md) - 노드 목록 조회 API
* [Module Organization](./module-organization.md) - 모듈 구조 및 조직

# Siblings.Related

* [User Guides](../guides/README.md) - 기능별 사용 가이드
* [Core Systems](../systems/README.md) - 시스템 아키텍처
* [Getting Started](../getting-started/README.md) - 설치 및 초기 설정

---

## API 카테고리

### 🚀 Analysis APIs
고성능 코드 분석 인터페이스
- `analyzeFile()` - 파일 분석
- `analyzeFilesRobust()` - 강건한 파일 분석
- `analyzeFileTypeSafe()` - 타입 안전 분석

### 🔍 Query System APIs
쿼리 시스템 관리 및 실행
- `getQueriesForCategories()` - 쿼리 카테고리 조회
- `getActiveQueriesForNamespace()` - 네임스페이스 활성 쿼리
- `getQueryCategories()` - 쿼리 카테고리 정보

### 📁 Namespace APIs
네임스페이스 기반 파일 조직화
- `AnalysisNamespaceManager` - 네임스페이스 관리
- `createNamespaceConfig()` - 네임스페이스 설정 생성
- `runNamespaceAnalysis()` - 네임스페이스 분석 실행

### 📊 Performance APIs
성능 최적화 및 모니터링
- Performance metrics collection
- Analysis optimization settings
- Resource usage tracking

### ✅ Compliance Checking APIs
코드 규칙 준수 검증
- Compliance rule validation
- Quality gate enforcement
- Policy checking

---

## API 선택 가이드

### 단일 파일 분석
→ **[Single File Analysis API](./single-file-analysis-api.md)**

### 프로젝트 전체 분석
→ **[API Documentation](./api.md)** - Analysis APIs 섹션

### 네임스페이스 설정
→ **[API Documentation](./api.md)** - Namespace APIs 섹션

### 쿼리 시스템 확장
→ **[API Documentation](./api.md)** - Query System APIs 섹션

### 노드 데이터 조회
→ **[Node Listing API](./node-listing-api.md)**

---

## 사용 예제

### Quick Start
```typescript
import { analyzeFile } from '@context-action/dependency-linker';

const result = await analyzeFile(sourceCode, 'typescript', 'app.ts');
console.log(result.symbols); // 추출된 심볼
console.log(result.dependencies); // 의존성 관계
```

### Namespace Analysis
```typescript
import { AnalysisNamespaceManager } from '@context-action/dependency-linker';

const manager = new AnalysisNamespaceManager('./namespaces.json');
await manager.analyzeNamespace('frontend');
```

### Query System
```typescript
import { getQueriesForCategories } from '@context-action/dependency-linker';

const queries = getQueriesForCategories(['imports', 'classes']);
// 특정 카테고리의 쿼리 조회
```

---

**Last Updated**: 2025-10-12
**Total API Docs**: 3
**Target Audience**: Library Users, Integration Developers
