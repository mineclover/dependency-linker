---
id: "fractal/systems/dependency-graph-analysis"
type: "guide"
status: "active"
---

# Dependency Graph Analysis System

**의존성 그래프 분석 시스템**: SQLite 기반 그래프 데이터베이스를 활용한 종합 의존성 분석 및 패턴 검증

## 개요

DEPENDENCY_GRAPH_ANALYSIS는 dependency-linker의 핵심 분석 시스템으로, 코드베이스의 의존성 관계를 그래프 구조로 모델링하고 다양한 분석 알고리즘을 통해 구조적 인사이트를 제공합니다.

# Parent #Parent

* [Systems](../README.md) - 시스템 카테고리

# Siblings.Related #Siblings.Related

* [Architecture Overview](./architecture/README.md) - 아키텍처 개요
* [Analysis Stage](./architecture/analysis.md) - 분석 단계
* [Storage Stage](./architecture/storage.md) - 저장 단계

---

## 시스템 아키텍처

### 핵심 구성 요소

```
┌─────────────────────────────────────────────────────────────┐
│                  ANALYSIS LAYER                             │
├─────────────────────────────────────────────────────────────┤
│  GraphAnalyzer          │  DependencyGraphBuilder          │
│  - Circular Detection   │  - Graph Construction            │
│  - Depth Analysis       │  - Path Resolution               │
│  - Hub Analysis         │  - Entry Point Processing        │
│  - Impact Analysis      │  - Parallel/Sequential Build     │
└─────────────────────────┴──────────────────────────────────┘
                           ▼
┌─────────────────────────────────────────────────────────────┐
│                  DATABASE LAYER                             │
├─────────────────────────────────────────────────────────────┤
│  GraphDatabase (SQLite)                                     │
│  - Nodes: 파일, 심볼, 라이브러리                              │
│  - Relationships: imports, uses, extends, implements        │
│  - Projects & Sessions: 프로젝트 및 분석 세션 관리           │
│  - Query Engine: 고급 필터링 및 조회                         │
└─────────────────────────────────────────────────────────────┘
                           ▼
┌─────────────────────────────────────────────────────────────┐
│                  OPTIMIZATION LAYER                         │
├─────────────────────────────────────────────────────────────┤
│  OptimizedGraphAnalysis                                     │
│  - Advanced Caching (LRU, TTL)                             │
│  - Batch Processing                                         │
│  - Memory Management                                        │
│  - Performance Monitoring                                   │
│  - Visualization Integration                                │
└─────────────────────────────────────────────────────────────┘
```

---

## 1. GraphAnalyzer: 핵심 분석 엔진

### 1.1 기본 분석 (Basic Analysis)

**기능**: 그래프 전체의 구조적 특성 분석

```typescript
import { GraphAnalyzer } from '@context-action/dependency-linker/graph';

const analyzer = new GraphAnalyzer(dependencyGraph);
const analysis = analyzer.analyze();

// 결과 구조
interface GraphAnalysisResult {
  circularDependencies: {
    cycles: string[][];         // 순환 의존성 경로들
    totalCycles: number;        // 전체 순환 개수
    maxDepth: number;           // 최대 순환 깊이
  };
  dependencyDepth: {
    maxDepth: number;           // 최대 의존성 깊이
    averageDepth: number;       // 평균 의존성 깊이
    depthDistribution: Record<number, number>;  // 깊이별 분포
  };
  hubFiles: Array<{
    filePath: string;
    incomingDependencies: number;   // 이 파일을 의존하는 파일 수
    outgoingDependencies: number;   // 이 파일이 의존하는 파일 수
    hubScore: number;                // 허브 점수 (incoming*2 + outgoing)
  }>;
  isolatedFiles: string[];      // 의존성이 없는 고립된 파일들
  unresolvedDependencies: Array<{
    from: string;
    to: string;
    originalImport: string;
  }>;
}
```

### 1.2 순환 의존성 검사 (Circular Dependency Detection)

**알고리즘**: DFS (Depth-First Search) 기반 사이클 검출

```typescript
// 순환 의존성 검사
const circular = analysis.circularDependencies;

if (circular.totalCycles > 0) {
  console.log(`⚠️  Found ${circular.totalCycles} circular dependencies`);

  circular.cycles.forEach((cycle, index) => {
    console.log(`\nCycle ${index + 1}:`);
    console.log(cycle.join(' → '));
    console.log(`Depth: ${cycle.length}`);
  });
}
```

**사용 사례**:
- 아키텍처 레이어 간 순환 참조 방지
- 빌드 시스템 최적화 (topological sort)
- 코드 리팩토링 우선순위 결정

### 1.3 의존성 깊이 분석 (Dependency Depth Analysis)

**기능**: 각 파일의 의존성 트리 깊이 계산

```typescript
const depth = analysis.dependencyDepth;

console.log(`Max Depth: ${depth.maxDepth}`);
console.log(`Average Depth: ${depth.averageDepth.toFixed(2)}`);

// 깊이별 분포 시각화
Object.entries(depth.depthDistribution).forEach(([level, count]) => {
  console.log(`Depth ${level}: ${'█'.repeat(count)} (${count} files)`);
});
```

**해석**:
- **높은 maxDepth (>10)**: 복잡한 의존성 체인, 리팩토링 필요
- **높은 averageDepth (>5)**: 전반적으로 강한 결합도
- **깊이 분포**: 특정 깊이에 파일이 집중되면 계층적 아키텍처 의심

### 1.4 허브 파일 분석 (Hub File Analysis)

**기능**: 많이 의존되는 핵심 파일 식별

```typescript
const hubs = analysis.hubFiles;

console.log('Top 10 Hub Files:');
hubs.forEach((hub, index) => {
  console.log(`${index + 1}. ${hub.filePath}`);
  console.log(`   ↓ Incoming: ${hub.incomingDependencies}`);
  console.log(`   ↑ Outgoing: ${hub.outgoingDependencies}`);
  console.log(`   Hub Score: ${hub.hubScore}`);
});
```

**허브 점수 계산**:
```
hubScore = (incoming * 2) + outgoing
```
- **incoming 의존성**: 다른 파일들이 이 파일을 의존 (더 중요하므로 가중치 2)
- **outgoing 의존성**: 이 파일이 다른 파일들을 의존

**사용 사례**:
- **Critical Files 식별**: 변경 시 영향도가 큰 파일
- **리팩토링 우선순위**: 높은 hubScore는 리팩토링 시 주의 필요
- **테스트 전략**: 허브 파일은 높은 테스트 커버리지 필요

### 1.5 고립된 파일 검출 (Isolated Files Detection)

```typescript
const isolated = analysis.isolatedFiles;

if (isolated.length > 0) {
  console.log(`Found ${isolated.length} isolated files:`);
  isolated.forEach(file => console.log(`  - ${file}`));
}
```

**용도**:
- 사용되지 않는 Dead Code 검출
- 고아 파일 정리 (Orphan Files)
- 코드베이스 정리 작업

### 1.6 미해결 의존성 추적 (Unresolved Dependencies)

```typescript
const unresolved = analysis.unresolvedDependencies;

if (unresolved.length > 0) {
  console.error(`❌ ${unresolved.length} unresolved dependencies:`);

  unresolved.forEach(dep => {
    console.error(`  From: ${dep.from}`);
    console.error(`  Import: ${dep.originalImport}`);
    console.error(`  Resolved to: ${dep.to} (missing)`);
  });
}
```

### 1.7 의존성 경로 탐색 (Dependency Path Finding)

**기능**: BFS 기반 두 파일 간 의존성 경로 찾기

```typescript
// 두 파일 간의 의존성 경로 찾기
const path = analyzer.findDependencyPath(
  'src/components/Button.tsx',
  'src/core/theme.ts'
);

if (path) {
  console.log('Dependency path found:');
  console.log(path.join(' → '));
} else {
  console.log('No dependency path exists');
}
```

**사용 사례**:
- 의존성 체인 시각화
- 불필요한 간접 의존성 식별
- 리팩토링 영향도 분석

### 1.8 의존성 트리 조회 (Dependency Tree)

```typescript
// 특정 파일의 의존성 트리 (최대 깊이 5)
const tree = analyzer.getDependencyTree('src/index.ts', 5);

// 트리 구조
interface DependencyTreeNode {
  filePath: string;
  type: 'internal' | 'external';
  exists: boolean;
  dependencies?: DependencyTreeNode[];
  truncated?: boolean;  // maxDepth 도달 시
}
```

### 1.9 통계 요약 (Statistics Summary)

```typescript
const stats = analyzer.getStatistics();

console.log('Project Statistics:');
console.log(`  Total Files: ${stats.totalFiles}`);
console.log(`  Internal: ${stats.internalFiles}`);
console.log(`  External Packages: ${stats.externalPackages}`);
console.log(`  Total Dependencies: ${stats.totalDependencies}`);
console.log(`  Circular Dependencies: ${stats.circularDependencies}`);
console.log(`  Analysis Time: ${stats.analysisTime.toFixed(2)}ms`);

// 언어별 분포
console.log('\nLanguage Distribution:');
Object.entries(stats.languageDistribution).forEach(([lang, count]) => {
  console.log(`  ${lang}: ${count} files`);
});
```

---

## 2. DependencyGraphBuilder: 그래프 구성

### 2.1 그래프 빌드 옵션

```typescript
interface GraphBuildOptions {
  projectRoot: string;              // 프로젝트 루트 경로
  projectName?: string;             // 프로젝트 이름
  entryPoints: string[];            // 진입점 파일들
  includePatterns?: string[];       // 포함할 파일 패턴
  excludePatterns?: string[];       // 제외할 파일 패턴
  maxDepth?: number;                // 최대 의존성 깊이 (기본: 10)
  includeExternalDependencies?: boolean;  // 외부 라이브러리 포함 여부
  parallel?: boolean;               // 병렬 처리 (기본: true)
  pathResolution?: {                // 경로 해석 설정
    baseUrl?: string;
    paths?: Record<string, string[]>;
  };
  onProgress?: (processed: number, total: number, file: string) => void;
}
```

### 2.2 그래프 빌드 프로세스

```typescript
import { DependencyGraphBuilder } from '@context-action/dependency-linker/graph';

const builder = new DependencyGraphBuilder({
  projectRoot: '/path/to/project',
  projectName: 'my-app',
  entryPoints: ['src/index.ts', 'src/server.ts'],
  excludePatterns: [
    '**/node_modules/**',
    '**/dist/**',
    '**/*.test.*',
    '**/*.spec.*'
  ],
  maxDepth: 10,
  parallel: true,
  onProgress: (processed, total, file) => {
    console.log(`Progress: ${processed}/${total} - ${file}`);
  }
});

const result = await builder.build();

// 결과 구조
interface GraphBuildResult {
  graph: DependencyGraph;           // 생성된 그래프
  analysis: GraphAnalysisResult;    // 분석 결과
  processedFiles: number;           // 처리된 파일 수
  processingTime: number;           // 처리 시간 (ms)
  errors: Array<{                   // 오류 목록
    filePath: string;
    error: string;
    type: 'analysis' | 'resolution' | 'circular';
  }>;
}
```

### 2.3 진입점 기반 탐색

**알고리즘**: DFS (Depth-First Search) 또는 병렬 탐색

```typescript
// 순차 처리 (parallel: false)
for (const entryPoint of entryPoints) {
  await analyzeFile(entryPoint, depth: 0);
  // 해당 파일의 모든 의존성을 재귀적으로 분석
}

// 병렬 처리 (parallel: true)
await Promise.allSettled(
  entryPoints.map(entry => analyzeFile(entry, depth: 0))
);
```

### 2.4 경로 해석 (Path Resolution)

**기능**: TypeScript `tsconfig.json` 스타일 경로 매핑 지원

```typescript
// tsconfig.json 설정
{
  "compilerOptions": {
    "baseUrl": "src",
    "paths": {
      "@components/*": ["components/*"],
      "@utils/*": ["utils/*"],
      "@api/*": ["api/*"]
    }
  }
}

// 그래프 빌더 설정
const builder = new DependencyGraphBuilder({
  pathResolution: {
    baseUrl: 'src',
    paths: {
      '@components/*': ['components/*'],
      '@utils/*': ['utils/*'],
      '@api/*': ['api/*']
    }
  }
});

// import 문 해석
import { Button } from '@components/Button';  // → src/components/Button.ts
import { format } from '@utils/format';       // → src/utils/format.ts
```

---

## 3. GraphDatabase: SQLite 기반 저장소

### 3.1 데이터베이스 스키마

#### Nodes (노드)

```sql
CREATE TABLE nodes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  identifier TEXT NOT NULL UNIQUE,    -- RDF 주소 또는 파일 경로
  type TEXT NOT NULL,                  -- file, class, function, symbol, library
  name TEXT NOT NULL,
  source_file TEXT NOT NULL,
  language TEXT NOT NULL,
  semantic_tags TEXT,                  -- JSON 배열 형태의 태그
  metadata TEXT,                       -- JSON 형태의 메타데이터
  start_line INTEGER,
  start_column INTEGER,
  end_line INTEGER,
  end_column INTEGER,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_nodes_type ON nodes(type);
CREATE INDEX idx_nodes_source_file ON nodes(source_file);
CREATE INDEX idx_nodes_language ON nodes(language);
```

#### Relationships (관계)

```sql
CREATE TABLE relationships (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  from_node_id INTEGER NOT NULL,
  to_node_id INTEGER NOT NULL,
  type TEXT NOT NULL,                  -- imports, uses, extends, implements, calls
  label TEXT,
  metadata TEXT,
  weight REAL DEFAULT 1.0,
  source_file TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (from_node_id) REFERENCES nodes(id) ON DELETE CASCADE,
  FOREIGN KEY (to_node_id) REFERENCES nodes(id) ON DELETE CASCADE
);

CREATE INDEX idx_relationships_from ON relationships(from_node_id);
CREATE INDEX idx_relationships_to ON relationships(to_node_id);
CREATE INDEX idx_relationships_type ON relationships(type);
```

#### Projects & Sessions

```sql
CREATE TABLE projects (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  root_path TEXT NOT NULL UNIQUE,
  description TEXT,
  metadata TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE analysis_sessions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  project_id INTEGER NOT NULL,
  name TEXT,
  config TEXT,                         -- JSON 형태의 설정
  stats TEXT,                          -- JSON 형태의 통계
  started_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  completed_at TIMESTAMP,
  FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE
);
```

### 3.2 데이터베이스 API

#### 기본 연결 및 초기화

```typescript
import { GraphDatabase } from '@context-action/dependency-linker/database';

const db = new GraphDatabase('.dependency-linker/graph.db');
await db.initialize();
```

#### 노드 생성 및 조회

```typescript
// 노드 생성
const node: GraphNode = {
  identifier: 'project-name/src/utils.ts#Function:formatDate',
  type: 'function',
  name: 'formatDate',
  sourceFile: 'src/utils.ts',
  language: 'typescript',
  semanticTags: ['utility', 'public'],
  startLine: 45,
  startColumn: 0,
  endLine: 52,
  endColumn: 1
};

const nodeId = await db.createNode(node);

// 노드 조회
const nodes = await db.findNodes({
  nodeTypes: ['function', 'class'],
  sourceFiles: ['src/utils.ts'],
  languages: ['typescript']
});
```

#### 관계 생성 및 조회

```typescript
// 관계 생성
const relationship: GraphRelationship = {
  fromNodeId: 123,
  toNodeId: 456,
  type: 'imports_file',
  label: 'uses formatDate',
  weight: 1.0,
  sourceFile: 'src/components/DatePicker.tsx'
};

const relId = await db.createRelationship(relationship);

// 관계 조회
const dependencies = await db.findNodeDependencies(
  nodeId,
  ['imports_file', 'uses', 'calls']
);
```

#### 통계 조회

```typescript
const stats = await db.getStatistics();

console.log(`Total Nodes: ${stats.totalNodes}`);
console.log(`Total Relationships: ${stats.totalRelationships}`);

// 노드 타입별 분포
Object.entries(stats.nodesByType).forEach(([type, count]) => {
  console.log(`  ${type}: ${count}`);
});

// 관계 타입별 분포
Object.entries(stats.relationshipsByType).forEach(([type, count]) => {
  console.log(`  ${type}: ${count}`);
});
```

---

## 4. OptimizedGraphAnalysis: 성능 최적화

### 4.1 최적화 기능

```typescript
import { OptimizedGraphAnalysis } from '@context-action/dependency-linker/performance';

const analyzer = new OptimizedGraphAnalysis({
  enableCaching: true,              // Advanced Cache (LRU, TTL)
  enableBatchProcessing: true,      // 배치 처리
  enableVisualization: true,        // 시각화 생성
  enableMonitoring: true,           // 성능 모니터링
  maxConcurrency: 4,                // 최대 동시 처리 수
  batchSize: 10,                    // 배치 크기
  cacheSizeLimit: 100 * 1024 * 1024,  // 100MB 캐시 제한
  memoryLimit: 1024 * 1024 * 1024     // 1GB 메모리 제한
});

const result = await analyzer.analyzeProject(
  '/path/to/project',
  'my-app',
  ['**/*.ts', '**/*.tsx', '**/*.js', '**/*.jsx']
);
```

### 4.2 성능 메트릭

```typescript
interface OptimizedAnalysisResult {
  analysis: {
    totalFiles: number;
    processedFiles: number;
    failedFiles: number;
    totalDependencies: number;
    directDependencies: number;
    transitiveDependencies: number;
    circularDependencies: number;
  };
  performance: {
    totalTime: number;              // 전체 처리 시간 (ms)
    averageTimePerFile: number;     // 파일당 평균 시간 (ms)
    throughput: number;             // 처리량 (files/sec)
    memoryUsage: number;            // 메모리 사용량 (MB)
    cacheHitRate: number;           // 캐시 적중률 (0-1)
    cpuUsage: number;               // CPU 사용률
  };
  cache: {
    totalHits: number;
    totalMisses: number;
    hitRate: number;
    totalSize: number;              // 캐시 크기 (bytes)
    entryCount: number;             // 캐시 엔트리 수
  };
  visualization?: {
    format: string;
    outputPath: string;
    fileSize: number;
    nodeCount: number;
    edgeCount: number;
  };
}
```

### 4.3 캐시 관리

```typescript
// 캐시 통계 조회
const stats = analyzer.getPerformanceStats();
console.log(`Cache Hit Rate: ${(stats.cache.hitRate * 100).toFixed(1)}%`);

// 캐시 저장 (세션 간 재사용)
await analyzer.saveCache();

// 캐시 로드 (이전 세션 복원)
await analyzer.loadCache();

// 캐시 정리
await analyzer.clearCache();
```

### 4.4 배치 처리

```typescript
// 진행률 모니터링
analyzer.on('progress', (progress) => {
  console.log(`Progress: ${progress.percentage.toFixed(1)}%`);
  console.log(`Completed: ${progress.completed}/${progress.total}`);
  console.log(`Current File: ${progress.currentFile}`);
});

// 에러 모니터링
analyzer.on('error', (error) => {
  console.error(`Error processing ${error.file}: ${error.message}`);
});
```

---

## 5. 고급 분석 API

### 5.1 기본 그래프 분석

```typescript
import { analyzeGraph } from '@context-action/dependency-linker/api/graph-analysis';

const result = await analyzeGraph(
  'src/components/Button.tsx',
  '/path/to/project',
  'my-app'
);

// 결과 구조
interface GraphAnalysisResult {
  file: {
    path: string;
    name: string;
    extension: string;
    language: SupportedLanguage;
    size: number;
    lastModified: Date;
  };
  dependencies: {
    direct: Array<{
      identifier: string;
      type: string;
      name: string;
      relationshipType: string;
    }>;
    graphStats: {
      totalNodes: number;
      fileNodes: number;
      libraryNodes: number;
    };
  };
  metadata: {
    analyzedAt: Date;
    analysisTime: number;
    fileHash: string;
    statistics: {
      totalDependencies: number;
      directDependencies: number;
    };
  };
}
```

### 5.2 고급 그래프 분석

```typescript
import { analyzeAdvancedGraph } from '@context-action/dependency-linker/api/graph-analysis';

const result = await analyzeAdvancedGraph(
  'src/index.ts',
  '/path/to/project',
  'my-app',
  {
    detectCircularDependencies: true,
    performImpactAnalysis: true,
    maxDepth: 10
  }
);

// 고급 분석 결과
interface AdvancedGraphAnalysisResult extends GraphAnalysisResult {
  advanced: {
    circularDependencies: Array<{
      cycle: string[];
      length: number;
      severity: 'low' | 'medium' | 'high';
    }>;
    dependencyDepth: {
      maxDepth: number;
      averageDepth: number;
      distribution: Record<number, number>;
    };
    impactAnalysis: {
      affectedFiles: string[];      // 이 파일 변경 시 영향받는 파일들
      impactScore: number;           // 영향도 점수 (0-100)
      riskLevel: 'low' | 'medium' | 'high';
    };
  };
}
```

### 5.3 Graph DB 전체 분석

```typescript
import { analyzeGraphDatabase } from '@context-action/dependency-linker/api/graph-analysis';

const result = await analyzeGraphDatabase({
  projectRoot: '/path/to/project',
  filePattern: '**/*.ts',
  maxFiles: 1000
});

// 프로젝트 전체 분석 결과
interface GraphDBAnalysisResult {
  database: {
    totalNodes: number;
    totalEdges: number;
    nodeTypes: Record<string, number>;
    edgeTypes: Record<string, number>;
  };
  files: Array<{
    path: string;
    dependencies: number;
    dependents: number;
    complexity: number;
  }>;
  project: {
    totalFiles: number;
    averageComplexity: number;
    mostComplexFile: string;
    leastComplexFile: string;
  };
}
```

---

## 6. 실전 사용 예제

### 6.1 순환 의존성 검사 및 리팩토링

```typescript
import { DependencyGraphBuilder } from '@context-action/dependency-linker/graph';

// 1. 그래프 빌드
const builder = new DependencyGraphBuilder({
  projectRoot: process.cwd(),
  entryPoints: ['src/index.ts']
});

const { graph, analysis } = await builder.build();

// 2. 순환 의존성 검출
if (analysis.circularDependencies.totalCycles > 0) {
  console.error(`❌ Found ${analysis.circularDependencies.totalCycles} circular dependencies!`);

  // 3. 각 순환 의존성 리포트
  analysis.circularDependencies.cycles.forEach((cycle, index) => {
    console.log(`\n🔄 Cycle ${index + 1} (length: ${cycle.length}):`);
    console.log(cycle.map((file, i) => {
      return `  ${i + 1}. ${file}`;
    }).join('\n'));
    console.log(`  ${cycle.length + 1}. ${cycle[0]} ← back to start`);
  });

  // 4. 리팩토링 제안
  console.log('\n💡 Refactoring Suggestions:');
  console.log('  1. Extract common dependencies into separate modules');
  console.log('  2. Use dependency injection to break circular references');
  console.log('  3. Apply interface segregation principle');

  process.exit(1);
}

console.log('✅ No circular dependencies found!');
```

### 6.2 핵심 파일 식별 및 테스트 전략

```typescript
import { GraphAnalyzer } from '@context-action/dependency-linker/graph';

const analyzer = new GraphAnalyzer(graph);
const analysis = analyzer.analyze();

// 1. 허브 파일 식별 (상위 10%)
const topHubs = analysis.hubFiles.slice(0, Math.ceil(analysis.hubFiles.length * 0.1));

console.log('🎯 Critical Files (Top 10% by Hub Score):');
topHubs.forEach((hub, index) => {
  const criticalityLevel =
    hub.hubScore > 100 ? '🔴 CRITICAL' :
    hub.hubScore > 50 ? '🟡 HIGH' : '🟢 MEDIUM';

  console.log(`\n${index + 1}. ${hub.filePath}`);
  console.log(`   ${criticalityLevel}`);
  console.log(`   Hub Score: ${hub.hubScore}`);
  console.log(`   Impact: ${hub.incomingDependencies} files depend on this`);
  console.log(`   Complexity: depends on ${hub.outgoingDependencies} files`);
});

// 2. 테스트 전략 제안
console.log('\n📋 Recommended Testing Strategy:');
console.log('  🔴 CRITICAL: 90%+ test coverage, mutation testing');
console.log('  🟡 HIGH: 80%+ test coverage, integration tests');
console.log('  🟢 MEDIUM: 70%+ test coverage, unit tests');

// 3. 테스트 커버리지 리포트 생성
const testStrategy = topHubs.map(hub => ({
  file: hub.filePath,
  priority: hub.hubScore > 100 ? 'CRITICAL' : hub.hubScore > 50 ? 'HIGH' : 'MEDIUM',
  recommendedCoverage: hub.hubScore > 100 ? 0.9 : hub.hubScore > 50 ? 0.8 : 0.7,
  testTypes: hub.hubScore > 100
    ? ['unit', 'integration', 'mutation']
    : hub.hubScore > 50
      ? ['unit', 'integration']
      : ['unit']
}));

// 4. JSON 리포트 출력
await fs.writeFile(
  'test-strategy.json',
  JSON.stringify(testStrategy, null, 2)
);
```

### 6.3 아키텍처 레이어 검증

```typescript
import { GraphDatabase } from '@context-action/dependency-linker/database';

const db = new GraphDatabase('.dependency-linker/graph.db');
await db.initialize();

// 1. 레이어별 노드 조회
const layers = {
  presentation: await db.findNodes({ sourceFiles: ['src/components/**'] }),
  business: await db.findNodes({ sourceFiles: ['src/services/**'] }),
  data: await db.findNodes({ sourceFiles: ['src/repositories/**'] }),
  infrastructure: await db.findNodes({ sourceFiles: ['src/infrastructure/**'] })
};

// 2. 레이어 간 의존성 규칙 검증
const violations: string[] = [];

// 규칙: Presentation → Business (OK)
//      Presentation → Data (VIOLATION!)
for (const presentationNode of layers.presentation) {
  const deps = await db.findNodeDependencies(presentationNode.id!, []);

  for (const dep of deps) {
    if (dep.sourceFile?.startsWith('src/repositories/')) {
      violations.push(
        `❌ ${presentationNode.sourceFile} → ${dep.sourceFile}\n` +
        `   Presentation layer should not directly access Data layer!`
      );
    }
  }
}

// 규칙: Business → Infrastructure (OK)
//      Business → Presentation (VIOLATION!)
for (const businessNode of layers.business) {
  const deps = await db.findNodeDependencies(businessNode.id!, []);

  for (const dep of deps) {
    if (dep.sourceFile?.startsWith('src/components/')) {
      violations.push(
        `❌ ${businessNode.sourceFile} → ${dep.sourceFile}\n` +
        `   Business layer should not depend on Presentation layer!`
      );
    }
  }
}

// 3. 검증 결과 출력
if (violations.length > 0) {
  console.error(`\n🚨 Found ${violations.length} architecture violations:\n`);
  violations.forEach(v => console.error(v));
  process.exit(1);
} else {
  console.log('✅ Architecture layers are properly separated!');
}
```

### 6.4 의존성 영향도 분석

```typescript
import { GraphAnalyzer } from '@context-action/dependency-linker/graph';

const analyzer = new GraphAnalyzer(graph);

// 1. 변경 예정 파일
const targetFile = 'src/core/authentication.ts';

// 2. 역방향 의존성 조회 (이 파일을 의존하는 모든 파일)
const dependents = analyzer.getDependents(targetFile);

console.log(`\n📊 Impact Analysis: ${targetFile}`);
console.log(`\n⚠️  ${dependents.length} files will be affected by changes:\n`);

// 3. 영향받는 파일들을 레이어별로 그룹화
const byLayer = dependents.reduce((acc, file) => {
  const layer = file.split('/')[1]; // e.g., 'components', 'services'
  if (!acc[layer]) acc[layer] = [];
  acc[layer].push(file);
  return acc;
}, {} as Record<string, string[]>);

Object.entries(byLayer).forEach(([layer, files]) => {
  console.log(`\n📁 ${layer}/ (${files.length} files):`);
  files.slice(0, 5).forEach(file => console.log(`   - ${file}`));
  if (files.length > 5) {
    console.log(`   ... and ${files.length - 5} more files`);
  }
});

// 4. 영향도 점수 계산
const impactScore = Math.min(100, (dependents.length / analyzer.getStatistics().internalFiles) * 100);
const riskLevel = impactScore > 20 ? 'HIGH' : impactScore > 10 ? 'MEDIUM' : 'LOW';

console.log(`\n🎯 Impact Score: ${impactScore.toFixed(1)}%`);
console.log(`🔥 Risk Level: ${riskLevel}`);

// 5. 추천 테스트 전략
if (riskLevel === 'HIGH') {
  console.log('\n⚠️  Recommended Actions:');
  console.log('  1. Run full test suite before committing');
  console.log('  2. Review all affected files');
  console.log('  3. Consider feature flag for gradual rollout');
  console.log('  4. Notify team members of the change');
}
```

---

## 7. 통합 예제: CI/CD 파이프라인

### 7.1 GitHub Actions 통합

```yaml
# .github/workflows/dependency-analysis.yml
name: Dependency Analysis

on:
  pull_request:
    branches: [main, develop]
  push:
    branches: [main]

jobs:
  analyze:
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v3

      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'

      - name: Install dependencies
        run: npm ci

      - name: Run Dependency Analysis
        run: node scripts/analyze-dependencies.js

      - name: Check for circular dependencies
        run: |
          if [ -f "circular-deps.json" ]; then
            echo "❌ Circular dependencies detected!"
            cat circular-deps.json
            exit 1
          fi

      - name: Upload analysis results
        uses: actions/upload-artifact@v3
        with:
          name: dependency-analysis
          path: |
            dependency-graph.json
            analysis-report.md
            test-strategy.json
```

### 7.2 분석 스크립트

```typescript
// scripts/analyze-dependencies.ts
import { DependencyGraphBuilder, GraphAnalyzer } from '@context-action/dependency-linker/graph';
import { writeFile } from 'node:fs/promises';

async function main() {
  console.log('🔍 Starting dependency analysis...\n');

  // 1. 그래프 빌드
  const builder = new DependencyGraphBuilder({
    projectRoot: process.cwd(),
    projectName: 'my-app',
    entryPoints: ['src/index.ts'],
    excludePatterns: [
      '**/node_modules/**',
      '**/dist/**',
      '**/*.test.*',
      '**/*.spec.*'
    ]
  });

  const { graph, analysis, processedFiles, processingTime } = await builder.build();

  console.log(`✅ Analyzed ${processedFiles} files in ${processingTime.toFixed(2)}ms\n`);

  // 2. 순환 의존성 검사
  if (analysis.circularDependencies.totalCycles > 0) {
    await writeFile(
      'circular-deps.json',
      JSON.stringify(analysis.circularDependencies, null, 2)
    );

    console.error(`❌ Found ${analysis.circularDependencies.totalCycles} circular dependencies!`);
    process.exit(1);
  }

  // 3. 허브 파일 리포트
  const analyzer = new GraphAnalyzer(graph);
  const stats = analyzer.getStatistics();

  const report = `
# Dependency Analysis Report

**Generated**: ${new Date().toISOString()}
**Project**: my-app
**Files Analyzed**: ${stats.totalFiles}

## Statistics

- **Total Dependencies**: ${stats.totalDependencies}
- **Circular Dependencies**: ${stats.circularDependencies}
- **Max Dependency Depth**: ${analysis.dependencyDepth.maxDepth}
- **Average Depth**: ${analysis.dependencyDepth.averageDepth.toFixed(2)}

## Top Hub Files

${analysis.hubFiles.slice(0, 10).map((hub, i) => `
${i + 1}. **${hub.filePath}**
   - Hub Score: ${hub.hubScore}
   - Incoming: ${hub.incomingDependencies}
   - Outgoing: ${hub.outgoingDependencies}
`).join('\n')}

## Language Distribution

${Object.entries(stats.languageDistribution).map(([lang, count]) =>
  `- **${lang}**: ${count} files`
).join('\n')}
`;

  await writeFile('analysis-report.md', report);

  console.log('✅ Analysis complete! Reports generated:');
  console.log('   - dependency-graph.json');
  console.log('   - analysis-report.md');
}

main().catch(console.error);
```

---

## 8. 모범 사례 및 패턴

### 8.1 분석 주기

- **매 Pull Request**: 순환 의존성 및 아키텍처 규칙 검증
- **Nightly Build**: 전체 프로젝트 분석 및 트렌드 모니터링
- **Release 전**: 고급 영향도 분석 및 리스크 평가

### 8.2 성능 최적화

```typescript
// 1. 캐싱 활용
const analyzer = new OptimizedGraphAnalysis({
  enableCaching: true,
  cacheSizeLimit: 100 * 1024 * 1024  // 100MB
});

// 캐시 저장 (세션 종료 시)
await analyzer.saveCache();

// 다음 실행 시 캐시 로드
await analyzer.loadCache();

// 2. 배치 크기 조정
const analyzer = new OptimizedGraphAnalysis({
  batchSize: 20,           // CPU-bound: 작은 배치
  maxConcurrency: 8        // I/O-bound: 높은 동시성
});

// 3. 메모리 제한
const analyzer = new OptimizedGraphAnalysis({
  memoryLimit: 512 * 1024 * 1024  // 512MB
});
```

### 8.3 에러 처리

```typescript
try {
  const result = await builder.build();

  // 부분 실패 처리
  if (result.errors.length > 0) {
    console.warn(`⚠️  ${result.errors.length} files failed to analyze:`);
    result.errors.forEach(error => {
      console.warn(`  - ${error.filePath}: ${error.error}`);
    });
  }

  // 결과 사용
  const analysis = result.analysis;

} catch (error) {
  console.error('❌ Critical error during analysis:', error);
  process.exit(1);
}
```

### 8.4 점진적 분석

```typescript
// 변경된 파일만 분석
import { execSync } from 'node:child_process';

const changedFiles = execSync('git diff --name-only HEAD~1')
  .toString()
  .split('\n')
  .filter(file => file.endsWith('.ts') || file.endsWith('.tsx'));

console.log(`Analyzing ${changedFiles.length} changed files...`);

for (const file of changedFiles) {
  const result = await analyzeGraph(file, process.cwd(), 'my-app');
  // 영향도 분석
  console.log(`${file}: ${result.dependencies.direct.length} dependencies`);
}
```

---

## 9. API 레퍼런스

### GraphAnalyzer

| 메서드 | 설명 | 반환 타입 |
|--------|------|-----------|
| `analyze()` | 전체 그래프 분석 | `GraphAnalysisResult` |
| `getDependencyTree(filePath, maxDepth)` | 의존성 트리 조회 | `DependencyTreeNode` |
| `getDependents(filePath)` | 역방향 의존성 조회 | `string[]` |
| `getDependencies(filePath)` | 직접 의존성 조회 | `string[]` |
| `findDependencyPath(from, to)` | 경로 탐색 | `string[] \| null` |
| `getStatistics()` | 통계 요약 | `GraphStatistics` |

### DependencyGraphBuilder

| 메서드 | 설명 | 반환 타입 |
|--------|------|-----------|
| `build()` | 그래프 빌드 | `Promise<GraphBuildResult>` |

**옵션**:
- `projectRoot`: 프로젝트 루트 (필수)
- `entryPoints`: 진입점 파일들 (필수)
- `maxDepth`: 최대 깊이 (기본: 10)
- `parallel`: 병렬 처리 (기본: true)

### GraphDatabase

| 메서드 | 설명 | 반환 타입 |
|--------|------|-----------|
| `initialize()` | 데이터베이스 초기화 | `Promise<void>` |
| `createNode(node)` | 노드 생성 | `Promise<number>` |
| `createRelationship(rel)` | 관계 생성 | `Promise<number>` |
| `findNodes(query)` | 노드 조회 | `Promise<GraphNode[]>` |
| `findNodeDependencies(nodeId, types)` | 의존성 조회 | `Promise<GraphNode[]>` |
| `getStatistics()` | 통계 조회 | `Promise<DatabaseStatistics>` |
| `close()` | 연결 종료 | `Promise<void>` |

### OptimizedGraphAnalysis

| 메서드 | 설명 | 반환 타입 |
|--------|------|-----------|
| `analyzeProject(root, name, patterns)` | 프로젝트 분석 | `Promise<OptimizedAnalysisResult>` |
| `getPerformanceStats()` | 성능 통계 | `PerformanceStats` |
| `clearCache()` | 캐시 정리 | `Promise<void>` |
| `saveCache()` | 캐시 저장 | `Promise<boolean>` |
| `loadCache()` | 캐시 로드 | `Promise<boolean>` |

---

## 10. 문제 해결 (Troubleshooting)

### 10.1 성능 이슈

**문제**: 분석이 너무 오래 걸림

**해결**:
```typescript
// 1. 캐싱 활성화
enableCaching: true

// 2. 배치 크기 증가
batchSize: 20

// 3. 동시성 증가 (CPU 코어 수에 맞춤)
maxConcurrency: os.cpus().length

// 4. 불필요한 파일 제외
excludePatterns: [
  '**/node_modules/**',
  '**/dist/**',
  '**/*.test.*'
]

// 5. 최대 깊이 제한
maxDepth: 5
```

### 10.2 메모리 부족

**문제**: 대규모 프로젝트 분석 시 메모리 부족

**해결**:
```typescript
// 1. 메모리 제한 설정
memoryLimit: 512 * 1024 * 1024  // 512MB

// 2. 배치 크기 감소
batchSize: 5

// 3. 순차 처리로 전환
parallel: false

// 4. Node.js 힙 메모리 증가
node --max-old-space-size=4096 analyze.js
```

### 10.3 순환 의존성 해결

**문제**: 순환 의존성이 계속 발생

**해결 패턴**:

1. **추상화 계층 도입**
```typescript
// Before (circular)
// A.ts → B.ts → A.ts

// After (no circular)
// A.ts → Interface.ts ← B.ts
```

2. **의존성 역전**
```typescript
// Before
// ServiceA → ServiceB → ServiceA

// After (Dependency Injection)
// ServiceA → IServiceB
// ServiceB implements IServiceB
```

3. **공통 모듈 추출**
```typescript
// Before
// ModuleA → ModuleB → ModuleA

// After
// ModuleA → Common ← ModuleB
```

---

**Last Updated**: 2025-10-12
**Version**: 3.1.0
**Related Documentation**:
- [Parser System](./PARSER_SYSTEM.md)
- [Inference System](./inference-system.md)
- [Storage Architecture](./architecture/storage.md)
