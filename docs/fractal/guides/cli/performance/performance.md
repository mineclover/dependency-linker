---
id: "fractal/guides/cli-performance"
type: "reference"
status: "active"
---

# performance - 성능 분석 및 최적화

**명령어**: 성능 분석, 캐시 관리, 모니터링, 최적화

## 개요

`performance` 명령어는 시스템 성능을 분석하고, 파서 캐시를 관리하며, 실시간 모니터링을 제공합니다.

# Parent #Parent

* [Performance Commands](./README.md) - 성능 명령어 그룹

# Siblings.Related #Siblings.Related

* [benchmark](./benchmark.md) - 성능 벤치마크
* [Analysis Commands](../analysis/README.md) - 파일 분석

---

## 기본 사용법

```bash
npm run cli -- performance [options]
```

## 옵션

| 옵션 | 설명 | 기본값 |
|------|------|--------|
| `-a, --analyze` | 성능 분석 | false |
| `-c, --cache` | 캐시 관리 | false |
| `-m, --monitor` | 성능 모니터링 | false |
| `-o, --optimize` | 최적화 실행 | false |
| `--database <path>` | 데이터베이스 경로 | - |

## 주요 기능

### 1. 성능 분석

```bash
# 프로젝트 성능 분석
npm run cli -- performance --analyze "."

# 특정 디렉토리 분석
npm run cli -- performance --analyze "src/"

# 상세 분석
npm run cli -- performance --analyze "." --verbose
```

**출력 예시**:
```
⚡ Performance Analysis: dependency-linker

Project Statistics:
  Total Files: 156
  Total Lines: 42,345
  Total Size: 1.2 MB

Parsing Performance:
  Total Parse Time: 2.3s
  Average Per File: 14.7ms
  Slowest File: src/database/GraphDatabase.ts (145ms)
  Fastest File: src/types.ts (3ms)

Memory Usage:
  Peak Memory: 68 MB
  Average Memory: 45 MB
  Memory Efficiency: Good ✅

Cache Performance:
  Hit Rate: 87%
  Miss Rate: 13%
  Cache Size: 24 MB
  Cached Parsers: 5 (TypeScript, JavaScript, Java, Python, Go)

Bottlenecks Detected:
  1. Large file parsing: 3 files > 100ms
     - src/database/GraphDatabase.ts (145ms)
     - src/query/QueryEngine.ts (128ms)
     - src/parsers/ParserManager.ts (112ms)
     Recommendation: Consider code splitting

  2. Repeated parsing: 12 files parsed multiple times
     Recommendation: Increase cache TTL

Performance Score: 85/100
```

### 2. 캐시 관리

```bash
# 캐시 통계
npm run cli -- performance --cache stats

# 캐시 클리어
npm run cli -- performance --cache clear

# 특정 파서 캐시 클리어
npm run cli -- performance --cache clear --parser typescript

# 캐시 최적화
npm run cli -- performance --cache optimize
```

**캐시 통계 출력**:
```
📊 Parser Cache Statistics

Global Cache:
  Total Size: 24 MB
  Active Parsers: 5
  Total Cache Hits: 1,234
  Total Cache Misses: 187
  Hit Rate: 87%

By Parser:
  TypeScript:
    Cached Instances: 2 (ts, tsx)
    Cache Size: 12 MB
    Hits: 567
    Misses: 45
    Hit Rate: 93%
    Last Used: 2 seconds ago
    Status: Active ✅

  JavaScript:
    Cached Instances: 2 (js, jsx)
    Cache Size: 8 MB
    Hits: 345
    Misses: 67
    Hit Rate: 84%
    Last Used: 5 seconds ago
    Status: Active ✅

  Java:
    Cache Size: 2 MB
    Hits: 156
    Misses: 34
    Hit Rate: 82%
    Last Used: 30 seconds ago
    Status: Active ✅

  Python:
    Cache Size: 1.5 MB
    Hits: 89
    Misses: 23
    Hit Rate: 79%
    Last Used: 45 seconds ago
    Status: Idle

  Go:
    Cache Size: 0.5 MB
    Hits: 77
    Misses: 18
    Hit Rate: 81%
    Last Used: 2 minutes ago
    Status: Idle

Cache Efficiency:
  Memory Usage: Good (< 50MB)
  Hit Rate: Excellent (> 85%)
  Response Time: Fast (avg 2ms)

Recommendations:
  ✅ Cache is performing well
  💡 Consider increasing cache size limit for TypeScript
  💡 Python and Go parsers can be evicted if memory needed
```

**캐시 클리어 출력**:
```
🧹 Clearing Parser Cache

Clearing TypeScript parser...
  ts parser: ✅ Cleared (6 MB freed)
  tsx parser: ✅ Cleared (6 MB freed)

Clearing JavaScript parser...
  js parser: ✅ Cleared (4 MB freed)
  jsx parser: ✅ Cleared (4 MB freed)

Clearing Java parser... ✅ Cleared (2 MB freed)
Clearing Python parser... ✅ Cleared (1.5 MB freed)
Clearing Go parser... ✅ Cleared (0.5 MB freed)

Total Memory Freed: 24 MB
Cache Cleared Successfully ✅
```

### 3. 배치 처리 관리

```bash
# 배치 처리 시작
npm run cli -- performance --batch start

# 배치 통계
npm run cli -- performance --batch stats

# 배치 정지
npm run cli -- performance --batch stop
```

**배치 통계 출력**:
```
📦 Batch Processing Statistics

Current Batch:
  Status: Running
  Started: 2025-10-12 14:25:30
  Duration: 5m 23s
  Files Processed: 1,234 / 1,500 (82%)

Processing Rate:
  Files/second: 3.8
  MB/second: 0.45
  Estimated Completion: 2m 15s

Resource Usage:
  CPU: 45%
  Memory: 68 MB
  Disk I/O: 12 MB/s

Queue Statistics:
  Pending: 266 files
  Processing: 8 files (concurrent)
  Completed: 1,234 files
  Failed: 0 files

Performance:
  Average Parse Time: 18ms
  Cache Hit Rate: 89%
  Error Rate: 0%
```

### 4. 실시간 모니터링

```bash
# 모니터링 시작
npm run cli -- performance --monitor

# 모니터링 with 업데이트 간격
npm run cli -- performance --monitor --interval 1000
```

**모니터링 출력** (실시간 업데이트):
```
⏱️  Performance Monitor (Press Ctrl+C to stop)

[14:30:15] Current Activity
  Operation: Analyzing src/services/
  Files Processed: 42 / 156 (27%)
  Current File: src/services/UserService.ts

[14:30:15] System Resources
  CPU Usage: 42% ▓▓▓▓▓▓▓▓▓▓▓▓▓░░░░░░░░░░░░
  Memory: 68 MB / 512 MB (13%) ▓▓░░░░░░░░░░░░░░░░░░░░░░
  Cache Hit Rate: 87% ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓░░

[14:30:15] Performance Metrics
  Parse Rate: 3.8 files/sec
  Avg Parse Time: 18ms
  Cache Hits: 1,234 (+12)
  Cache Misses: 187 (+2)

[14:30:15] Recent Operations
  ✅ src/services/UserService.ts (15ms)
  ✅ src/services/AuthService.ts (12ms)
  ✅ src/services/EmailService.ts (18ms)
  🔄 src/services/PaymentService.ts (processing...)

[14:30:16] Update...
```

### 5. 메모리 최적화

```bash
# 자동 메모리 최적화
npm run cli -- performance --optimize-memory

# 공격적 최적화 (idle parsers 제거)
npm run cli -- performance --optimize-memory --aggressive

# 메모리 프로파일링
npm run cli -- performance --optimize-memory --profile
```

**최적화 출력**:
```
🔧 Memory Optimization

Before Optimization:
  Total Memory: 156 MB
  Parser Cache: 45 MB
  Database Cache: 68 MB
  Query Cache: 23 MB
  Other: 20 MB

Optimization Steps:
  1. Clearing idle parsers (unused > 5min)
     ✅ Python parser cleared (1.5 MB freed)
     ✅ Go parser cleared (0.5 MB freed)

  2. Compacting database cache
     ✅ Removed stale entries (12 MB freed)

  3. Optimizing query cache
     ✅ Evicted LRU entries (8 MB freed)

  4. Garbage collection
     ✅ Freed unused objects (5 MB freed)

After Optimization:
  Total Memory: 129 MB (↓27 MB, 17%)
  Parser Cache: 43 MB
  Database Cache: 56 MB
  Query Cache: 15 MB
  Other: 15 MB

Performance Impact:
  Parse Speed: No change ✅
  Query Speed: +5% faster ✅
  Memory Footprint: -17% ✅

Optimization Successful ✅
```

### 6. 성능 통계

```bash
# 전체 통계
npm run cli -- performance --stats

# JSON 형식
npm run cli -- performance --stats --format json

# CSV 형식 (Excel 연동)
npm run cli -- performance --stats --format csv
```

**통계 출력**:
```
📈 Performance Statistics

Session Information:
  Start Time: 2025-10-12 14:00:00
  Duration: 1h 23m 45s
  Total Operations: 15,234

Parsing Statistics:
  Total Files Parsed: 1,234
  Total Lines Parsed: 156,789
  Total Size Parsed: 12.4 MB
  Average Parse Time: 18ms
  Total Parse Time: 22.2s

Cache Statistics:
  Total Hits: 12,345 (87%)
  Total Misses: 1,876 (13%)
  Cache Size: 45 MB
  Average Hit Time: 2ms
  Average Miss Time: 18ms
  Cache Speedup: 9x

Memory Statistics:
  Peak Memory: 156 MB
  Average Memory: 89 MB
  Current Memory: 72 MB
  Memory Efficiency: Good ✅

Query Performance:
  Total Queries: 5,678
  Average Query Time: 12ms
  Slowest Query: 234ms (complex graph traversal)
  Cache Hit Rate: 92%

Performance Trends (Last 7 days):
  Parse Time: -15% (improvement) ✅
  Memory Usage: -8% (improvement) ✅
  Cache Hit Rate: +5% (improvement) ✅
  Error Rate: -2% (improvement) ✅

Overall Health: Excellent ✅
```

## 성능 최적화 가이드

### 1. 파서 캐시 최적화

```bash
# 현재 캐시 상태 확인
npm run cli -- performance --cache stats

# 캐시 크기 증가 (환경 변수)
PARSER_CACHE_SIZE=100MB npm run cli -- analyze --directory src/

# 캐시 TTL 조정
PARSER_CACHE_TTL=3600 npm run cli -- analyze --directory src/
```

### 2. 배치 처리 최적화

```bash
# 동시 처리 수 증가
npm run cli -- analyze --directory src/ --concurrency 16

# 배치 크기 조정
npm run cli -- analyze --directory src/ --batch-size 100
```

### 3. 메모리 관리

```bash
# 정기적 메모리 최적화
while true; do
  npm run cli -- performance --optimize-memory
  sleep 3600  # 1시간마다
done

# 메모리 제한 설정
NODE_OPTIONS="--max-old-space-size=2048" npm run cli -- analyze --directory src/
```

## CI/CD 통합

### Pre-commit Hook

```bash
#!/bin/bash
# .git/hooks/pre-commit

# 성능 체크
STATS=$(npm run cli -- performance --stats --format json)
PARSE_TIME=$(echo "$STATS" | jq '.avgParseTime')

if [ $(echo "$PARSE_TIME > 50" | bc) -eq 1 ]; then
  echo "⚠️  Performance degradation detected (avg parse time: ${PARSE_TIME}ms)"
  exit 1
fi

echo "✅ Performance check passed"
```

### Performance Monitoring

```yaml
# .github/workflows/performance.yml
name: Performance Monitoring
on:
  push:
    branches: [main]

jobs:
  monitor:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - run: npm install
      - name: Run Performance Analysis
        run: |
          npm run cli -- performance --analyze "." --format json > perf.json
          node scripts/compare-performance.js perf.json baseline.json
```

---

**Last Updated**: 2025-10-12
**Command Type**: Performance Management
**Target**: 10-15x performance improvement through caching
**Monitoring**: Real-time resource tracking
