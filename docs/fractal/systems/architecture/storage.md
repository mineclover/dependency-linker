---
id: "fractal/systems/architecture/storage"
type: "guide"
status: "active"
---

# Storage Stage

**저장 단계**: 추출된 데이터를 그래프 데이터베이스에 저장

## 개요

STORAGE는 dependency-linker 파이프라인의 두 번째 단계로, EXTRACTION 단계에서 추출한 SymbolInfo와 Dependency 데이터를 SQLite 기반 그래프 데이터베이스에 저장합니다.

# Parent #Parent

* [Architecture](./README.md) - 아키텍처 카테고리

# Siblings.Related #Siblings.Related

* [Extraction Stage](./extraction.md) - 1단계: 데이터 추출
* [Analysis Stage](./analysis.md) - 3단계: 의존성 분석
* [Inference Stage](./inference.md) - 4단계: 고급 추론

---

## 목적

추출된 데이터를 GraphDB에 저장

- **입력**: SymbolInfo[], Dependency[]
- **처리**: Node 저장 → Edge 저장 → Semantic Tag 생성
- **출력**: 그래프 데이터베이스 (nodes, edges)

---

## 2.1 Node Storage (노드 저장)

**입력**: SymbolInfo
**출력**: GraphDB Node

```typescript
// 노드 생성 및 저장
const nodeId = await db.upsertNode({
  identifier: `${filePath}::${type}::${name}`,
  type: symbolInfo.type,           // 대상 식별 (AST에서 자동 추출, 필수)
  name: symbolInfo.name,
  sourceFile: filePath,
  language: 'typescript',
  semanticTags: [],                // 복합적 의미 (선택적, 필요시 추출 룰 적용)
  metadata: { /* ... */ },
  startLine: symbolInfo.location.start.line,
  // ...
});
```

**데이터베이스 스키마**:
```sql
CREATE TABLE nodes (
  id INTEGER PRIMARY KEY,
  identifier TEXT UNIQUE NOT NULL,
  type TEXT NOT NULL,              -- 대상 식별 (필수)
  name TEXT NOT NULL,
  source_file TEXT NOT NULL,
  language TEXT NOT NULL,
  semantic_tags TEXT DEFAULT '[]', -- 복합적 의미 (선택적, JSON array)
  metadata TEXT DEFAULT '{}',
  -- ...
);
```

**관련 문서**: [schema.sql](../src/database/schema.sql)

## 2.2 Edge Storage (엣지 저장)

**입력**: Dependency
**출력**: GraphDB Edge

```typescript
// 엣지 생성 및 저장
await db.upsertEdge({
  startNodeId: fromNodeId,
  endNodeId: toNodeId,
  type: dependency.type,  // "imports", "calls" 등
  metadata: { /* ... */ },
  sourceFile: filePath
});
```

**데이터베이스 스키마**:
```sql
CREATE TABLE edges (
  id INTEGER PRIMARY KEY,
  start_node_id INTEGER NOT NULL,
  end_node_id INTEGER NOT NULL,
  type TEXT NOT NULL,
  metadata TEXT DEFAULT '{}',
  source_file TEXT,
  -- ...
  FOREIGN KEY (start_node_id) REFERENCES nodes(id),
  FOREIGN KEY (end_node_id) REFERENCES nodes(id)
);
```

## 2.3 Edge Type 관리 (✅ 완료)

**입력**: Dependency 관계
**출력**: Edge Type 계층 구조

```typescript
// Edge Type 등록 및 계층 구조 관리
const registry = new EdgeTypeRegistry();

registry.registerEdgeType({
  type: 'imports',
  parentType: 'depends_on',
  isTransitive: true,
  isInheritable: false
});

registry.registerEdgeType({
  type: 'calls',
  parentType: 'depends_on',
  isTransitive: true,
  isInheritable: true
});

// 계층 구조 조회
const hierarchy = registry.getTypeHierarchy('imports');
// { type: 'imports', parent: 'depends_on', children: [] }
```

**완성 기준**: Edge 추출 + Edge Type 관리 = 의존성 분석 완성

**관련 문서**: [edge-type-management.md](../edge-type-management.md)

## 2.4 Semantic Tag Generation (💡 선택적 기능)

**목적**: 복합적 의미를 가진 노드에 추가 메타데이터 제공

**입력**: Node 정보 (type, name, filePath 등)
**출력**: Semantic Tags (추출 룰 적용 결과)

```typescript
// 필요시 추출 룰 적용
const tags: string[] = [];

// 1. 파일 경로 기반 룰
if (node.sourceFile.includes('/services/')) {
  tags.push('service-layer');
}

// 2. 이름 패턴 기반 룰
if (node.name.endsWith('Service')) {
  tags.push('service-layer');
}

// 3. AST 구조 기반 룰
if (node.metadata?.isExported) {
  tags.push('public-api');
}

// 노드 업데이트
await db.updateNode(node.id, { semanticTags: tags });
```

**현재 상태**:
- ✅ 마크다운 헤딩: hashtag 기반 자동 생성
- 💡 일반 코드 심볼: 필요시 SemanticTagExtractor 구현

**관련 문서**: [semantic-tags.md](../types/semantic-tags.md)

---

# Dependencies #Dependencies

* [Type System](../types/README.md) - 노드 및 엣지 타입 정의

---

**Last Updated**: 2025-10-12
**Stage**: 2/4 (STORAGE)
**Previous Stage**: [Extraction](./extraction.md)
**Next Stage**: [Analysis](./analysis.md)
