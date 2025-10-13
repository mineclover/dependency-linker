---
id: "fractal/systems/graph-maintenance-conventions"
type: "guide"
status: "active"
---

# Graph Maintenance Conventions

**그래프 유지보수 규칙**: GraphDatabase 데이터 관리 및 일관성 유지 컨벤션

## 개요

GraphDatabase의 데이터 일관성, 성능, 확장성을 보장하기 위한 유지보수 규칙과 패턴을 정의합니다.

# Parent #Parent

* [Systems Documentation](./README.md) - 시스템 아키텍처
* [Pipeline Overview](./pipeline-overview.md) - 파이프라인 개요

# Siblings.Related #Siblings.Related

* [Graph Database Analysis](./DEPENDENCY_GRAPH_ANALYSIS.md) - 그래프 분석 시스템
* [Analyzer Ownership Pattern](./analyzer-ownership-pattern.md) - Analyzer 소유권 패턴

---

## 1. 데이터 일관성 규칙

### 1.1 Node Identifier 규칙

**RDF 형식 필수**: 모든 노드는 RDF 주소 형식을 따라야 함

```typescript
// ✅ Correct: RDF 형식
const identifier = `${projectName}/${filePath}#${NodeType}:${symbolName}`;
// Example: "dependency-linker/src/parser.ts#Class:TypeScriptParser"

// ❌ Wrong: Legacy 형식
const identifier = `class#src/parser.ts::TypeScriptParser@45:2`;
```

**고유성 보장**: 동일 identifier를 가진 노드는 시스템 내 단 하나만 존재

```typescript
// 노드 생성 전 중복 체크
const existing = await db.findNode({ identifier });
if (existing) {
  return existing.id; // 기존 노드 재사용
}
```

### 1.2 Edge Type 계층 규칙

**부모 타입 명시**: 모든 edge type은 parent 타입을 가져야 함

```typescript
// Edge type 등록 예시
await edgeTypeManager.registerEdgeType({
  name: 'imports_file',
  parent: 'depends_on',        // 필수: 부모 타입
  transitive: true,            // Optional: 전이성
  inheritable: false           // Optional: 상속성
});
```

**계층 깊이 제한**: Edge type 계층은 최대 3단계까지 권장

```
depends_on (Level 0)
  ├─ imports_file (Level 1)
  ├─ uses (Level 1)
  │   ├─ calls (Level 2)
  │   └─ instantiates (Level 2)
```

### 1.3 Foreign Key 무결성

**참조 무결성 보장**: 모든 relationship은 유효한 노드를 참조

```sql
-- 데이터베이스 스키마
CREATE TABLE relationships (
  fromNodeId INTEGER NOT NULL,
  toNodeId INTEGER NOT NULL,
  FOREIGN KEY (fromNodeId) REFERENCES nodes(id) ON DELETE CASCADE,
  FOREIGN KEY (toNodeId) REFERENCES nodes(id) ON DELETE CASCADE
);
```

**Cascade 전략**: 노드 삭제 시 연관 관계 자동 삭제

---

## 2. 성능 유지보수

### 2.1 인덱스 관리

**필수 인덱스**: 쿼리 성능을 위한 인덱스 유지

```sql
-- Node 인덱스
CREATE INDEX IF NOT EXISTS idx_nodes_identifier ON nodes(identifier);
CREATE INDEX IF NOT EXISTS idx_nodes_source_file ON nodes(sourceFile);
CREATE INDEX IF NOT EXISTS idx_nodes_project_name ON nodes(projectName);

-- Relationship 인덱스
CREATE INDEX IF NOT EXISTS idx_relationships_from ON relationships(fromNodeId);
CREATE INDEX IF NOT EXISTS idx_relationships_to ON relationships(toNodeId);
CREATE INDEX IF NOT EXISTS idx_relationships_type ON relationships(type);
```

**인덱스 재구축**: 대량 데이터 변경 후 인덱스 재구축 권장

```bash
# SQLite VACUUM (데이터베이스 최적화)
sqlite3 graph.db "VACUUM;"

# ANALYZE (통계 갱신)
sqlite3 graph.db "ANALYZE;"
```

### 2.2 배치 작업 최적화

**트랜잭션 사용**: 다량의 insert/update는 트랜잭션으로 묶기

```typescript
// ✅ Good: 트랜잭션으로 배치 처리
await db.transaction(async () => {
  for (const node of nodes) {
    await db.addNode(node);
  }
});

// ❌ Bad: 개별 트랜잭션
for (const node of nodes) {
  await db.addNode(node); // 각각 별도 트랜잭션
}
```

**Prepared Statement 재사용**: 반복 쿼리는 prepared statement 활용

```typescript
// Prepared statement 캐싱
const stmt = db.prepare('INSERT INTO nodes VALUES (?, ?, ?)');
for (const node of nodes) {
  stmt.run(node.id, node.identifier, node.type);
}
stmt.finalize();
```

### 2.3 쿼리 최적화

**SELECT 필드 명시**: `SELECT *` 대신 필요한 필드만 조회

```typescript
// ✅ Good: 필요한 필드만
const nodes = await db.query(
  'SELECT id, identifier, type FROM nodes WHERE projectName = ?',
  [projectName]
);

// ❌ Bad: 모든 필드 조회
const nodes = await db.query(
  'SELECT * FROM nodes WHERE projectName = ?',
  [projectName]
);
```

**LIMIT 사용**: 대량 결과는 페이지네이션

```typescript
// 페이지 단위 조회
const pageSize = 100;
const offset = pageNumber * pageSize;
const nodes = await db.query(
  'SELECT * FROM nodes LIMIT ? OFFSET ?',
  [pageSize, offset]
);
```

---

## 3. 데이터 정리 규칙

### 3.1 고아 노드 정리

**고아 노드 탐지**: 관계가 없는 노드 식별

```typescript
// 고아 노드 찾기
const orphanNodes = await db.query(`
  SELECT n.id, n.identifier
  FROM nodes n
  LEFT JOIN relationships r1 ON n.id = r1.fromNodeId
  LEFT JOIN relationships r2 ON n.id = r2.toNodeId
  WHERE r1.id IS NULL AND r2.id IS NULL
`);
```

**정리 정책**:
- **Project 노드**: 절대 삭제 금지
- **File 노드**: 파일 존재 여부 확인 후 삭제
- **Symbol 노드**: 부모 파일 없으면 삭제

### 3.2 중복 데이터 정리

**중복 노드 병합**: 동일 identifier 중복 시 병합

```typescript
// 중복 노드 탐지
const duplicates = await db.query(`
  SELECT identifier, COUNT(*) as count
  FROM nodes
  GROUP BY identifier
  HAVING count > 1
`);

// 병합 로직
for (const dup of duplicates) {
  const nodes = await db.findNodes({ identifier: dup.identifier });
  const primary = nodes[0];

  // 다른 노드의 관계를 primary로 이전
  for (const node of nodes.slice(1)) {
    await db.mergeNodes(node.id, primary.id);
  }
}
```

### 3.3 세션 데이터 정리

**세션 메타데이터 보존**: 분석 이력 추적

```typescript
// 오래된 세션 데이터 아카이브
const oldSessions = await db.query(`
  SELECT * FROM analysis_sessions
  WHERE timestamp < datetime('now', '-90 days')
`);

// 아카이브 후 삭제
await archiveSessions(oldSessions);
await db.query(`
  DELETE FROM analysis_sessions
  WHERE timestamp < datetime('now', '-90 days')
`);
```

---

## 4. 확장성 유지보수

### 4.1 프로젝트 분리

**프로젝트별 데이터베이스**: 대규모 프로젝트는 별도 DB 권장

```typescript
// 프로젝트별 DB 파일
const dbPath = `graphs/${projectName}.db`;
const db = new GraphDatabase(dbPath);
```

**크로스 프로젝트 쿼리**: 필요 시 ATTACH DATABASE 사용

```typescript
// 다른 프로젝트 DB 연결
await db.exec(`ATTACH DATABASE 'graphs/other-project.db' AS other`);

// 크로스 DB 쿼리
const results = await db.query(`
  SELECT * FROM main.nodes n1
  JOIN other.nodes n2 ON n1.identifier = n2.identifier
`);
```

### 4.2 파티셔닝

**시간 기반 파티셔닝**: 분석 이력 테이블

```typescript
// 월별 파티션 테이블
CREATE TABLE analysis_sessions_2025_01 AS
  SELECT * FROM analysis_sessions
  WHERE timestamp >= '2025-01-01' AND timestamp < '2025-02-01';
```

**네임스페이스 기반 파티셔닝**: 대형 monorepo

```typescript
// 네임스페이스별 뷰
CREATE VIEW frontend_nodes AS
  SELECT * FROM nodes
  WHERE namespace = 'frontend';
```

### 4.3 백업 전략

**정기 백업**: 데이터 손실 방지

```bash
#!/bin/bash
# 일일 백업 스크립트

DATE=$(date +%Y%m%d)
BACKUP_DIR="backups/$DATE"

mkdir -p $BACKUP_DIR

# 온라인 백업 (SQLite 3.27.0+)
sqlite3 graph.db ".backup $BACKUP_DIR/graph.db"

# 압축
gzip $BACKUP_DIR/graph.db
```

**증분 백업**: WAL 모드 활용

```typescript
// WAL 모드 활성화
await db.exec('PRAGMA journal_mode=WAL;');

// 체크포인트 (증분 백업)
await db.exec('PRAGMA wal_checkpoint(TRUNCATE);');
```

---

## 5. 모니터링 및 검증

### 5.1 Health Check

**데이터 무결성 검증**

```typescript
// 정기 health check
async function healthCheck(db: GraphDatabase): Promise<HealthReport> {
  return {
    // 고아 노드 수
    orphanNodes: await db.countOrphanNodes(),

    // 손상된 관계 수
    brokenRelationships: await db.countBrokenRelationships(),

    // 인덱스 사용률
    indexUsage: await db.getIndexUsage(),

    // 데이터베이스 크기
    dbSize: await db.getDatabaseSize()
  };
}
```

### 5.2 성능 메트릭

**쿼리 성능 추적**

```typescript
// 느린 쿼리 로깅
db.on('query', (sql, duration) => {
  if (duration > 1000) { // 1초 이상
    logger.warn(`Slow query (${duration}ms): ${sql}`);
  }
});
```

**메모리 사용량 모니터링**

```typescript
// 메모리 임계값 확인
const memUsage = process.memoryUsage();
if (memUsage.heapUsed > 500 * 1024 * 1024) { // 500MB
  logger.warn('High memory usage detected');
  await db.clearCache();
}
```

### 5.3 오류 처리

**복구 가능한 오류**: 재시도 로직

```typescript
async function resilientQuery(db: GraphDatabase, sql: string) {
  const maxRetries = 3;
  let attempt = 0;

  while (attempt < maxRetries) {
    try {
      return await db.query(sql);
    } catch (error) {
      if (error.code === 'SQLITE_BUSY') {
        await sleep(100 * Math.pow(2, attempt));
        attempt++;
      } else {
        throw error;
      }
    }
  }
}
```

**데이터베이스 손상 복구**

```typescript
// 손상 감지
if (await db.isCorrupted()) {
  logger.error('Database corruption detected');

  // 백업에서 복구
  await db.restoreFromBackup(latestBackup);

  // INTEGRITY CHECK 실행
  const result = await db.exec('PRAGMA integrity_check;');
  logger.info('Integrity check result:', result);
}
```

---

## 6. 마이그레이션 규칙

### 6.1 스키마 버전 관리

**버전 테이블 유지**

```sql
CREATE TABLE IF NOT EXISTS schema_versions (
  version INTEGER PRIMARY KEY,
  applied_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  description TEXT
);
```

### 6.2 마이그레이션 스크립트

**순차 실행 보장**

```typescript
// 마이그레이션 관리
class MigrationManager {
  async migrate(db: GraphDatabase) {
    const current = await this.getCurrentVersion(db);
    const migrations = this.getMigrations();

    for (const migration of migrations) {
      if (migration.version > current) {
        await migration.up(db);
        await this.recordMigration(db, migration);
      }
    }
  }
}
```

### 6.3 롤백 전략

**안전한 롤백**

```typescript
// 마이그레이션 트랜잭션
await db.transaction(async () => {
  try {
    await migration.up(db);
    await db.recordMigration(migration);
  } catch (error) {
    // 자동 롤백
    throw error;
  }
});
```

---

## 체크리스트

### 일일 체크
- [ ] Health check 실행
- [ ] 느린 쿼리 로그 확인
- [ ] 메모리 사용량 검토

### 주간 체크
- [ ] 고아 노드 정리
- [ ] 인덱스 통계 갱신 (ANALYZE)
- [ ] 백업 검증

### 월간 체크
- [ ] 데이터베이스 VACUUM
- [ ] 오래된 세션 데이터 아카이브
- [ ] 성능 메트릭 분석

---

## 관련 문서

- [Graph Database Analysis](./DEPENDENCY_GRAPH_ANALYSIS.md) - 그래프 분석 시스템
- [Storage Stage](./architecture/storage.md) - 스토리지 아키텍처
- [Edge Type Management](./edge-type-management.md) - Edge 타입 관리

---

**Last Updated**: 2025-10-12
**Maintenance Level**: Production
**Review Cycle**: Quarterly
