---
id: "fractal/guides/best-practices/troubleshooting"
type: "guide"
status: "active"
---

# Troubleshooting

**문제 해결**: 일반적인 오류 및 성능 문제 해결 가이드

# Parent #Parent

* [Best Practices](./README.md) - 모범 사례 카테고리

## 🛠️ 문제 해결

### 1. 일반적인 오류

#### `DependencyLinkerError` 처리

```typescript
import { ErrorHandler, ERROR_CODES } from '@context-action/dependency-linker';

try {
  const result = await analyzeFile(sourceCode, 'typescript', 'src/App.tsx');
} catch (error) {
  if (error instanceof DependencyLinkerError) {
    console.error(`에러 코드: ${error.code}`);
    console.error(`메시지: ${error.message}`);
    console.error(`컨텍스트: ${JSON.stringify(error.context)}`);
  } else {
    ErrorHandler.handle(error, 'analyzeFile', ERROR_CODES.OPERATION_FAILED);
  }
}
```

#### 안전한 실행

```typescript
// 안전한 비동기 실행
const result = await ErrorHandler.safeExecute(
  () => analyzeFile(sourceCode, 'typescript', 'src/App.tsx'),
  'analyzeFile',
  ERROR_CODES.OPERATION_FAILED
);

// 재시도 로직
const result = await ErrorHandler.retry(
  () => analyzeFile(sourceCode, 'typescript', 'src/App.tsx'),
  'analyzeFile',
  3,    // 최대 재시도 횟수
  1000  // 재시도 간격 (ms)
);
```

### 2. 성능 문제 해결

#### 메모리 사용량 모니터링

```typescript
// 메모리 사용량 확인
const memUsage = process.memoryUsage();
console.log(`메모리 사용량: ${(memUsage.heapUsed / 1024 / 1024).toFixed(2)} MB`);

// 캐시 크기 조정
const optimizedEngine = new OptimizedInferenceEngine(db, {
  cacheSize: 1000,  // 캐시 크기 줄이기
  enablePerformanceMonitoring: true
});
```

#### 배치 크기 조정

```typescript
// 작은 배치 크기로 조정
const processor = new BatchProcessor({
  batchSize: 50,     // 배치 크기 줄이기
  concurrency: 2,    // 동시 처리 수 줄이기
  timeout: 60000     // 타임아웃 늘리기
});
```

### 3. 데이터베이스 문제 해결

#### 연결 문제

```typescript
try {
  await db.initialize();
} catch (error) {
  console.error('데이터베이스 초기화 실패:', error.message);

  // 데이터베이스 파일 확인
  const fs = require('fs');
  if (fs.existsSync('my-project.db')) {
    console.log('데이터베이스 파일 존재');
  } else {
    console.log('데이터베이스 파일 없음');
  }
}
```

#### 쿼리 최적화

```typescript
// 인덱스 확인
const indexes = await db.query(`
  SELECT name FROM sqlite_master
  WHERE type='index' AND tbl_name='nodes'
`);

console.log('인덱스:', indexes);

// 쿼리 실행 계획 확인
const explain = await db.query(`EXPLAIN QUERY PLAN
  SELECT * FROM nodes WHERE type = 'Class'
`);

console.log('실행 계획:', explain);
```

---

## 빠른 진단

### 파싱 오류
**증상**: 파일 분석 실패
**해결**: 언어 타입 확인, 소스 코드 문법 검증

### 성능 저하
**증상**: 느린 분석 속도
**해결**: 배치 크기 조정, 캐시 활성화, 병렬 처리

### 메모리 부족
**증상**: 대규모 프로젝트 분석 실패
**해결**: 스트리밍 처리, 캐시 크기 축소, 증분 분석

### 데이터베이스 오류
**증상**: 쿼리 실패, 연결 오류
**해결**: 파일 권한 확인, 인덱스 재구축, 쿼리 최적화

# Dependencies #Dependencies

* [Core Guides](../core/README.md) - 기본 API 이해 필요

# Siblings.Related #Siblings.Related

* [Optimization](./optimization.md) - 성능 최적화
* [Overview](./overview.md) - 종합 가이드

---

**Last Updated**: 2025-10-12
**Difficulty**: ⭐⭐ Intermediate
**Estimated Time**: 20 minutes
