# Phase 2 Tasks

**Duration**: 15-22 days
**Status**: 📋 Ready

## Timeline

| Phase | Days | Tasks | Status |
|-------|------|-------|--------|
| 2.1: Core Infrastructure | 5-7 | 12 | 📋 Ready |
| 2.2: Validators | 7-10 | 15 | 📋 Ready |
| 2.3: Reporting | 3-5 | 11 | 📋 Ready |

## Phase 2.1: Core Infrastructure (12 tasks)

### Task 2.1.1: Type Definitions (0.5d)
**File**: `src/rules/types.ts`
- [ ] RuleDefinition, RuleViolation, ValidationContext interfaces
- [ ] ViolationDetails discriminated unions
- [ ] RuleExecutionResult with metrics

### Task 2.1.2-5: RuleLoader (2.5d)
**File**: `src/rules/RuleLoader.ts`
- [ ] YAML frontmatter parsing (js-yaml)
- [ ] Section parsing (H2 headings regex)
- [ ] Rule validation
- [ ] Directory loading (glob)
- [ ] Tests (5+ scenarios)

### Task 2.1.6-10: RuleExecutor (2.5d)
**File**: `src/rules/RuleExecutor.ts`
- [ ] Basic framework with validator registry
- [ ] executeAll() with metrics
- [ ] Namespace filtering
- [ ] Fail-fast mode
- [ ] Tests (5+ scenarios)

### Task 2.1.11-12: CLI Integration (1.5d)
**Files**: `src/cli/handlers/rules-handler.ts`, `src/cli/main.ts`
- [ ] `dependency-linker rules --check` command
- [ ] Support --rule, --format, --namespace flags
- [ ] Integration test

## Phase 2.2: Validators (15 tasks)

### Task 2.2.1: RuleValidator Interface (0.25d)
**File**: `src/rules/validators/RuleValidator.ts`
- [ ] Base interface with validate() method

### Task 2.2.2-5: NoCircularValidator (4d)
**File**: `src/rules/validators/NoCircularValidator.ts`
- [ ] DFS cycle detection algorithm
- [ ] GraphDB queries (recursive CTE)
- [ ] CircularDependencyDetails generation
- [ ] Tests (10+ scenarios: simple cycle, self-loop, multiple cycles)

### Task 2.2.6-8: LayerDirectionValidator (3d)
**File**: `src/rules/validators/LayerDirectionValidator.ts`
- [ ] Layer hierarchy definition
- [ ] Direction validation logic
- [ ] Tests (8+ scenarios: valid/invalid directions)

### Task 2.2.9-11: NamespaceIsolationValidator (3d)
**File**: `src/rules/validators/NamespaceIsolationValidator.ts`
- [ ] Isolation rules definition
- [ ] Cross-namespace detection
- [ ] Tests (6+ scenarios)

### Task 2.2.12-15: Integration & Documentation (2.5d)
- [ ] Performance tests (1000 nodes, <10s)
- [ ] Integration test with all validators
- [ ] Validator documentation
- [ ] Phase 2.2 review

## Phase 2.3: Reporting (11 tasks)

### Task 2.3.1-3: Formatters (3.5d)
**Files**: `src/rules/formatters/{text,json,html}.ts`
- [ ] Text formatter with emoji severity
- [ ] JSON formatter with schema
- [ ] HTML report with charts

### Task 2.3.4-6: CLI Enhancement (2d)
**File**: `src/cli/handlers/rules-handler.ts`
- [ ] --report flag
- [ ] --namespace flag
- [ ] CLI command tests

### Task 2.3.7-11: Documentation & Completion (2.5d)
- [ ] E2E integration test
- [ ] CI/CD examples (GitHub Actions, pre-commit)
- [ ] User documentation
- [ ] Performance benchmarks
- [ ] Phase 2 completion

## Acceptance Criteria

**Phase 2.1**: RuleLoader + RuleExecutor working, CLI `--check` command
**Phase 2.2**: 3 validators implemented, all tests passing
**Phase 2.3**: Text/JSON/HTML output, complete documentation

## Dependencies

- [Design Doc](./design/README.md) - Architecture
- [Implementation Guide](./design/implementation-guide.md) - Code examples
- [Phase 1 Discovery](./discovery/README.md) - Rule definitions

---

**참고**: Detailed task descriptions available in previous version if needed
