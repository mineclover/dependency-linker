# Rule Engine - Implementation Guide

**Phase**: Phase 2 Implementation
**Estimated**: 15-22 days

## Roadmap

### Phase 2.1: Core (5-7 days)
1. Types (`src/rules/types.ts`)
2. RuleLoader (`src/rules/RuleLoader.ts`)
3. RuleExecutor (`src/rules/RuleExecutor.ts`)
4. CLI integration

### Phase 2.2: Validators (7-10 days)
1. NoCircularValidator - DFS cycle detection
2. LayerDirectionValidator - Layer hierarchy
3. NamespaceIsolationValidator - Namespace boundaries

### Phase 2.3: Reporting (3-5 days)
1. Text/JSON/HTML formatters
2. CLI commands
3. CI/CD examples

## Key Implementations

### RuleLoader
```typescript
class RuleLoader {
  async loadRule(ruleFile: string): Promise<RuleDefinition> {
    // 1. Parse YAML frontmatter
    // 2. Extract sections (Description, Severity, etc.)
    // 3. Validate completeness
  }

  async loadAllRules(directory: string): Promise<RuleDefinition[]> {
    // glob *.rule.md files
  }
}
```

### RuleExecutor
```typescript
class RuleExecutor {
  async executeAll(rules, options): Promise<RuleExecutionResult> {
    // Execute each rule with validator
    // Collect violations
    // Track metrics
  }
}
```

### NoCircularValidator
```typescript
class NoCircularValidator implements RuleValidator {
  async validate(context): Promise<RuleViolation[]> {
    // DFS with cycle detection
    // visited + stack sets
    // Return cycle paths
  }
}
```

### LayerDirectionValidator
```typescript
class LayerDirectionValidator implements RuleValidator {
  async validate(context): Promise<RuleViolation[]> {
    // Extract layer from file path
    // Compare layer levels
    // Detect upward dependencies
  }
}
```

### NamespaceIsolationValidator
```typescript
class NamespaceIsolationValidator implements RuleValidator {
  async validate(context): Promise<RuleViolation[]> {
    // Query cross-namespace edges
    // Check against isolation rules
    // Report violations
  }
}
```

## GraphDB Queries

### Cycle Detection
```sql
WITH RECURSIVE path AS (
  SELECT source_id, target_id, source_id || ' → ' || target_id AS path
  FROM edges WHERE source_id = ?
  UNION ALL
  SELECT p.source_id, e.target_id, p.path || ' → ' || e.target_id
  FROM path p JOIN edges e ON p.target_id = e.source_id
  WHERE p.path NOT LIKE '%' || e.target_id || '%'
)
SELECT * FROM path WHERE target_id = source_id;
```

### Cross-Namespace Dependencies
```sql
SELECT e.*, n1.namespace AS src_ns, n2.namespace AS tgt_ns
FROM edges e
JOIN nodes n1 ON e.source_id = n1.id
JOIN nodes n2 ON e.target_id = n2.id
WHERE n1.namespace != n2.namespace;
```

## Testing

**Unit**: Each validator with mock DB (100% coverage)
**Integration**: All validators with real GraphDB
**Performance**: 1000 nodes, <10 seconds
**E2E**: CLI → Report generation

---

**참고**: [Design Doc](./README.md), [Phase 2 Tasks](../phase2-tasks.md)
