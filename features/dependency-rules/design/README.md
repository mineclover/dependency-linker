# Rule Engine Design

**Phase**: Phase 2 - Analysis & Design
**Status**: 📝 Design Complete

## 아키텍처

```
CLI → RuleExecutor → Validators → GraphDB
```

### 핵심 컴포넌트

**RuleLoader**: Fractal 문서 파싱 → RuleDefinition
**RuleExecutor**: 룰 실행 조율 + 결과 집계
**RuleValidator**: 개별 룰 검증 로직 (Strategy Pattern)

## Validator 구현

### 1. NoCircularValidator
- DFS 순환 검출 (O(V+E))
- Recursive CTE로 GraphDB 쿼리

### 2. LayerDirectionValidator
- Layer hierarchy: presentation → application → domain → infrastructure
- 상위 레이어는 하위만 의존 가능

### 3. NamespaceIsolationValidator
- tests → [source], examples → [source], scripts → [source], docs → []
- Cross-namespace edge 검사

## CLI 인터페이스

```bash
dependency-linker rules --check [rule-id]
dependency-linker rules --report [--output file] [--format text|json]
dependency-linker rules --namespace <name>
```

## 타입 정의

```typescript
interface RuleDefinition {
  id: string;
  severity: "error" | "warning";
  // Fractal 문서에서 파싱
}

interface RuleViolation {
  ruleId: string;
  severity: string;
  message: string;
  source: { rdfAddress: string; ... };
  path?: string[];
}

interface ValidationContext {
  db: GraphDatabase;
  rule: RuleDefinition;
  options: ValidationOptions;
}
```

---

**참고**: [Implementation Guide](./implementation-guide.md), [Phase 1 Discovery](../discovery/README.md)
