---
id: "fractal/guides/cli-benchmark"
type: "reference"
status: "active"
---

# benchmark - 성능 벤치마크

**명령어**: 파서 및 쿼리 성능 벤치마크 실행

## 개요

`benchmark` 명령어는 파서 성능, 쿼리 성능, 전체 시스템 성능을 측정하여 최적화 지표를 제공합니다.

# Parent #Parent

* [Performance Commands](./README.md) - 성능 명령어 그룹

# Siblings.Related #Siblings.Related

* [performance](./performance.md) - 성능 분석 및 최적화
* [Analysis Commands](../analysis/README.md) - 파일 분석

---

## 기본 사용법

```bash
npm run cli -- benchmark [options]
```

## 옵션

| 옵션 | 설명 | 기본값 |
|------|------|--------|
| `-f, --file <file>` | 벤치마크할 파일 | - |
| `-i, --iterations <number>` | 반복 횟수 | 10 |
| `-o, --output <file>` | 출력 파일 | - |
| `--database <path>` | 데이터베이스 경로 | - |

## 벤치마크 타입

### 1. 파서 벤치마크

**목적**: 파서 성능 측정 및 캐시 효율성 검증

```bash
# 단일 파일 파서 벤치마크
npm run cli -- benchmark --file "src/UserService.ts" --iterations 100

# 여러 파일 파서 벤치마크
npm run cli -- benchmark --parser --pattern "src/**/*.ts"

# 파서별 비교
npm run cli -- benchmark --parser --all
```

**출력 예시**:
```
⚡ Parser Benchmark: TypeScript

File: src/UserService.ts
Size: 4.2 KB (156 lines)
Iterations: 100
Warmup: 10

Cold Start (First Parse):
  Time: 45ms
  Memory: 12 MB allocated

Warm Runs (Cached Parser):
  Min: 12ms
  Max: 28ms
  Average: 18ms
  Median: 17ms
  P95: 24ms
  P99: 27ms
  Std Dev: 3.2ms

Cache Performance:
  Hit Rate: 99% (99/100)
  Miss Rate: 1% (1/100)
  Speedup: 2.5x (45ms → 18ms)

Memory Usage:
  Average: 3.2 MB per parse
  Peak: 4.5 MB
  Total: 320 MB (all iterations)

Performance Rating: Excellent ✅
  Target: < 200ms
  Actual: 18ms (9x faster)
```

### 2. 쿼리 벤치마크

**목적**: 데이터베이스 쿼리 성능 측정

```bash
# 기본 쿼리 벤치마크
npm run cli -- benchmark --query

# 특정 쿼리 타입
npm run cli -- benchmark --query --type "graph-traversal"

# 복잡도별 비교
npm run cli -- benchmark --query --complexity all
```

**출력 예시**:
```
🔍 Query Benchmark

Database: dependency-linker.db
Size: 12.4 MB
Nodes: 1,234
Edges: 5,678

Simple Queries (Direct lookup):
  Query: SELECT * FROM nodes WHERE id = ?
  Iterations: 1000
  Average: 2ms
  Min: 1ms
  Max: 5ms
  Performance: Excellent ✅

Medium Queries (Join 2 tables):
  Query: SELECT * FROM nodes JOIN edges ON ...
  Iterations: 500
  Average: 8ms
  Min: 5ms
  Max: 15ms
  Performance: Good ✅

Complex Queries (Graph traversal):
  Query: Recursive dependency tree (depth 5)
  Iterations: 100
  Average: 45ms
  Min: 32ms
  Max: 78ms
  Performance: Acceptable ⚠️

Very Complex Queries (Full graph analysis):
  Query: Find all circular dependencies
  Iterations: 10
  Average: 234ms
  Min: 198ms
  Max: 289ms
  Performance: Needs Optimization ⚠️

Query Cache Performance:
  Hit Rate: 92%
  Average Hit Time: 1ms
  Average Miss Time: 45ms
  Cache Speedup: 45x

Recommendations:
  ✅ Simple queries: No action needed
  ✅ Medium queries: No action needed
  💡 Complex queries: Consider adding index
  ⚠️  Very complex queries: Optimize algorithm
```

### 3. 전체 시스템 벤치마크

**목적**: 엔드투엔드 성능 측정

```bash
# 전체 벤치마크
npm run cli -- benchmark --all

# 출력 파일 지정
npm run cli -- benchmark --all --output benchmark-results.json

# JSON 형식
npm run cli -- benchmark --all --format json
```

**출력 예시**:
```
🚀 Full System Benchmark

Test Suite: dependency-linker v3.1.0
Date: 2025-10-12 14:30:00
Iterations: 100

1. File Analysis Pipeline
   ├─ Parse: 18ms (avg)
   ├─ Extract Symbols: 5ms (avg)
   ├─ Build Graph: 12ms (avg)
   ├─ Store Database: 8ms (avg)
   └─ Total: 43ms (avg)
   Target: < 100ms ✅

2. Dependency Analysis
   ├─ Load Graph: 3ms (avg)
   ├─ Query Dependencies: 8ms (avg)
   ├─ Compute Transitive: 15ms (avg)
   └─ Total: 26ms (avg)
   Target: < 50ms ✅

3. Namespace Analysis
   ├─ Match Files: 12ms (avg)
   ├─ Batch Parse: 234ms (avg)
   ├─ Cross-namespace: 45ms (avg)
   └─ Total: 291ms (avg)
   Target: < 500ms ✅

4. Inference Engine
   ├─ Hierarchical: 23ms (avg)
   ├─ Transitive: 34ms (avg)
   ├─ Inheritable: 18ms (avg)
   └─ Total: 75ms (avg)
   Target: < 100ms ✅

Overall Performance:
  Files Processed: 156
  Total Time: 2.3s
  Throughput: 67.8 files/sec
  Memory Peak: 156 MB
  Performance Score: 92/100 ✅

All performance targets met! ✅
```

## 베이스라인 비교

### 회귀 테스트

```bash
# 베이스라인 생성
npm run cli -- benchmark --all --output baseline.json

# 변경 후 비교
npm run cli -- benchmark --all --compare baseline.json
```

**비교 출력**:
```
📊 Performance Comparison

Baseline: 2025-10-05 (v3.0.0)
Current: 2025-10-12 (v3.1.0)

Parser Performance:
  Baseline: 25ms avg
  Current: 18ms avg
  Change: -28% (faster) ✅

Query Performance:
  Baseline: 12ms avg
  Current: 8ms avg
  Change: -33% (faster) ✅

Memory Usage:
  Baseline: 189 MB peak
  Current: 156 MB peak
  Change: -17% (lower) ✅

Cache Hit Rate:
  Baseline: 82%
  Current: 87%
  Change: +5% (better) ✅

Overall Assessment:
  Improvements: 4
  Regressions: 0
  No Change: 0

Performance Grade: A+ ✅
No regressions detected!
```

## 벤치마크 시나리오

### 소규모 프로젝트 (~50 files)

```bash
npm run cli -- benchmark \
  --parser \
  --iterations 100 \
  --pattern "src/**/*.ts" \
  --output small-project-benchmark.json
```

**예상 결과**:
```
Small Project Benchmark
Files: 50
Total Size: 500 KB
Parse Time: 0.9s
Throughput: 55.5 files/sec ✅
```

### 중규모 프로젝트 (~500 files)

```bash
npm run cli -- benchmark \
  --all \
  --iterations 50 \
  --output medium-project-benchmark.json
```

**예상 결과**:
```
Medium Project Benchmark
Files: 500
Total Size: 5 MB
Parse Time: 9.2s
Throughput: 54.3 files/sec ✅
Memory Peak: 234 MB ✅
```

### 대규모 프로젝트 (~5000 files)

```bash
npm run cli -- benchmark \
  --all \
  --iterations 10 \
  --output large-project-benchmark.json
```

**예상 결과**:
```
Large Project Benchmark
Files: 5000
Total Size: 50 MB
Parse Time: 92s (1m 32s)
Throughput: 54.3 files/sec ✅
Memory Peak: 512 MB ⚠️

Recommendations:
  💡 Enable batch processing
  💡 Increase parser cache size
  💡 Use incremental analysis
```

## CI/CD 통합

### Performance Regression Test

```yaml
# .github/workflows/benchmark.yml
name: Performance Benchmark
on:
  pull_request:
    branches: [main]

jobs:
  benchmark:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Setup Node
        uses: actions/setup-node@v2
      - run: npm install

      - name: Run Benchmark
        run: |
          npm run cli -- benchmark --all --output current.json

      - name: Download Baseline
        uses: actions/download-artifact@v2
        with:
          name: baseline-benchmark

      - name: Compare Performance
        run: |
          npm run cli -- benchmark --compare baseline.json --current current.json

      - name: Fail on Regression
        run: |
          REGRESSION=$(node scripts/check-regression.js current.json baseline.json)
          if [ "$REGRESSION" == "true" ]; then
            echo "❌ Performance regression detected!"
            exit 1
          fi
```

### Nightly Benchmark

```bash
#!/bin/bash
# scripts/nightly-benchmark.sh

DATE=$(date +%Y-%m-%d)
OUTPUT_DIR="benchmarks/$DATE"
mkdir -p "$OUTPUT_DIR"

# 전체 벤치마크
npm run cli -- benchmark --all --output "$OUTPUT_DIR/full.json"

# 파서별 벤치마크
npm run cli -- benchmark --parser --output "$OUTPUT_DIR/parser.json"

# 쿼리 벤치마크
npm run cli -- benchmark --query --output "$OUTPUT_DIR/query.json"

# 베이스라인과 비교
if [ -f "benchmarks/baseline.json" ]; then
  npm run cli -- benchmark --compare benchmarks/baseline.json --current "$OUTPUT_DIR/full.json" > "$OUTPUT_DIR/comparison.txt"
fi

echo "Benchmark results saved to $OUTPUT_DIR"
```

## 커스텀 벤치마크

### 벤치마크 스크립트

```typescript
// scripts/custom-benchmark.ts
import { benchmark } from 'dependency-linker/benchmark';

const results = await benchmark({
  name: 'Custom Benchmark',
  iterations: 100,
  warmup: 10,
  tests: [
    {
      name: 'Parse Large File',
      fn: async () => {
        await parser.parse(largeFileContent);
      }
    },
    {
      name: 'Complex Query',
      fn: async () => {
        await db.query('SELECT * FROM ...');
      }
    }
  ]
});

console.log(results);
```

**실행**:
```bash
npx ts-node scripts/custom-benchmark.ts
```

---

**Last Updated**: 2025-10-12
**Command Type**: Performance Benchmark
**Default Iterations**: 100
**Output Formats**: text, json, csv
**Target Metrics**: Parse time < 200ms, Query time < 50ms
