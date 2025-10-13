---
id: "fractal/systems/architecture/analysis"
type: "guide"
status: "active"
---

# Analysis Stage

**분석 단계**: 저장된 데이터를 쿼리하고 패턴 분석

## 개요

ANALYSIS는 dependency-linker 파이프라인의 세 번째 단계로, 그래프 데이터베이스에 저장된 데이터를 다양한 방법으로 쿼리하고 분석하여 의존성 패턴과 구조적 특징을 파악합니다.

# Parent #Parent

* [Architecture](./README.md) - 아키텍처 카테고리

# Siblings.Related #Siblings.Related

* [Extraction Stage](./extraction.md) - 1단계: 데이터 추출
* [Storage Stage](./storage.md) - 2단계: 데이터 저장
* [Inference Stage](./inference.md) - 4단계: 고급 추론

---

## 목적

저장된 그래프 데이터 분석

- **입력**: 그래프 데이터베이스
- **처리**: Direct Query → Pattern Analysis → Domain Analysis
- **출력**: 필터링된 노드 및 엣지

---

## 3.1 Direct Analysis (직접 분석)

**쿼리**: 직접 관계 조회

```typescript
// 특정 파일이 import하는 모든 파일
const imports = await db.findEdges({
  startNodeId: fileNodeId,
  edgeType: 'imports'
});

// Semantic Tag 기반 필터링
const serviceLayerNodes = await db.findNodes({
  semanticTags: ['service-layer']
});
```

## 3.2 Pattern Analysis (패턴 분석)

**쿼리**: 구조적 패턴 검색

```typescript
// 아키텍처 레이어별 분석
const services = await db.findNodes({
  semanticTags: ['service-layer']
});
const controllers = await db.findNodes({
  semanticTags: ['controller-layer']
});

// 레이어 간 의존성 분석
for (const service of services) {
  const deps = await db.findEdges({
    startNodeId: service.id,
    edgeType: 'depends_on'
  });
  // 레이어 위반 검사 등
}
```

## 3.3 Domain Analysis (도메인 분석)

**쿼리**: 도메인별 영향도 분석

```typescript
// auth 도메인의 모든 노드
const authNodes = await db.findNodes({
  semanticTags: ['auth-domain']
});

// auth 도메인이 의존하는 다른 도메인
const crossDomainDeps = await db.findEdges({
  startNodeIds: authNodes.map(n => n.id),
  edgeType: 'depends_on'
});
```

**관련 문서**: [DEPENDENCY_GRAPH_ANALYSIS.md](../DEPENDENCY_GRAPH_ANALYSIS.md)

## 3.4 Scenario-Based Analysis (시나리오 기반 분석)

**목적**: 네임스페이스별 최적화된 시나리오 조합으로 수평적 확장 실현

**개념**:
```
새 분석 = Namespace 추가 + Scenario 조합 선택
```

**시나리오 시스템**:
```typescript
// Built-in Scenarios
- basic-structure: 파일/디렉토리 노드 (모든 언어 지원)
- file-dependency: Import/require 추적 (TypeScript/JavaScript)
- symbol-dependency: 심볼 수준 의존성 (calls, instantiation, type refs)
- markdown-linking: 마크다운 링크 분석 (8가지 의존성 타입)
```

**Namespace 설정**:
```json
{
  "namespaces": {
    "frontend": {
      "filePatterns": ["src/frontend/**/*.tsx"],
      "scenarios": ["basic-structure", "file-dependency", "symbol-dependency"],
      "scenarioConfig": {
        "symbol-dependency": {
          "trackCalls": true,
          "trackInstantiations": true
        }
      }
    },
    "docs": {
      "filePatterns": ["docs/**/*.md"],
      "scenarios": ["markdown-linking"],
      "scenarioConfig": {
        "markdown-linking": {
          "extractHashtags": true
        }
      }
    }
  }
}
```

**시나리오 실행 순서**:
- Topological Sort (Kahn's Algorithm)로 의존성 기반 실행 순서 자동 계산
- `extends`: 타입 상속 (자식이 부모의 모든 타입 상속)
- `requires`: 실행 순서 (선행 시나리오 필요)

**분석 실행**:
```typescript
// 네임스페이스별 분석
const analyzer = new NamespaceDependencyAnalyzer();
const result = await analyzer.analyzeNamespace("frontend", configPath);

// 실행된 시나리오 확인
console.log(result.scenariosExecuted);
// ["basic-structure", "file-dependency", "symbol-dependency"]

// 전체 프로젝트 분석
const allResults = await analyzer.analyzeAll(configPath);
```

**핵심 가치**:
1. **비용 최적화**: 문서 분석 시 `markdown-linking`만, UI 분석 시 `symbol-dependency` 실행
2. **맥락 기반 분석**: 같은 `.ts` 파일도 네임스페이스에 따라 다르게 분석
3. **수평적 확장**: 코드 변경 없이 설정만으로 새 분석 추가

**관련 문서**: [namespace-scenario-guide.md](../../../05-advanced-features/namespace-scenario-guide.md)

---

# Dependencies #Dependencies

* [Query System](../query-system/README.md) - 쿼리 시스템

---

**Last Updated**: 2025-10-12
**Stage**: 3/4 (ANALYSIS)
**Previous Stage**: [Storage](./storage.md)
**Next Stage**: [Inference](./inference.md)
