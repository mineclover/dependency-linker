# Unimplemented CLI Features Analysis

**Date**: 2025-10-12
**Source**: CLI Implementation vs Documentation Validation Report
**Total Unimplemented Features**: ~55 options across 9 commands

## Executive Summary

During CLI documentation validation, we discovered that **~55 options documented did not exist in the actual implementation**. These represent potential features that could be implemented to enhance CLI functionality.

This analysis categorizes unimplemented features by priority based on:
- User value and usability impact
- Implementation complexity
- Alignment with system architecture
- Frequency of potential use

## High-Priority Features (Implement First)

### 1. RDF Command Extensions

**Current Implementation**: 8 options (basic RDF operations)
**Documented but Unimplemented**: 5 options

| Feature | Description | Value | Complexity |
|---------|-------------|-------|------------|
| `-n, --namespace <namespace>` | Namespace filtering for RDF queries | High | Low |
| `--by-type` | Type-based RDF statistics | High | Low |
| `--all` | Show all RDF statistics | Medium | Low |
| `--uniqueness` | Check RDF uniqueness constraints | Medium | Medium |
| Split `--validate` logic | Separate `-a, --address` option | Low | Low |

**Recommendation**: Implement namespace filtering and type-based statistics first.

**Estimated Effort**: 2-3 days for all 5 features

### 2. Performance Command Extensions

**Current Implementation**: 5 options (basic performance management)
**Documented but Unimplemented**: 4 options

| Feature | Description | Value | Complexity |
|---------|-------------|-------|------------|
| `-b, --batch <operation>` | Batch processing management | High | Medium |
| `-s, --stats` | Performance statistics | High | Low |
| `--optimize-memory` | Memory optimization | Medium | High |
| `--benchmark` | Performance benchmarking (note: separate command exists) | Low | N/A |

**Recommendation**: Implement stats and batch operation management first.

**Note**: `--benchmark` exists as a separate `benchmark` command, so this is actually correct.

**Estimated Effort**: 3-4 days for batch operations and stats

### 3. Markdown Command Extensions

**Current Implementation**: 4 options (basic markdown analysis)
**Documented but Unimplemented**: 7 options

| Feature | Description | Value | Complexity |
|---------|-------------|-------|------------|
| `--collect-tags` | Collect and organize hashtags | High | Medium |
| `--map-tags` | Map tags to semantic types | High | Medium |
| `--directory <dir>` | Batch markdown directory analysis | High | Low |
| `--output <file>` | Export analysis results | Medium | Low |
| `--format <format>` | Output format (json, graph, html) | Medium | Low |
| `--validate-types` | Type validation for markdown symbols | Low | Medium |
| `--generate-docs` | Generate documentation from markdown | Low | High |

**Recommendation**: Implement directory batch analysis, tag collection, and output options first.

**Estimated Effort**: 4-5 days for high-priority features

## Medium-Priority Features

### 4. Cross-Namespace Command Extensions

**Current Implementation**: 4 options
**Documented but Unimplemented**: 6 options

| Feature | Description | Value | Complexity |
|---------|-------------|-------|------------|
| `--circular` | Circular dependency detection | Medium | Medium |
| `--stats` | Cross-namespace statistics | Medium | Low |
| `--graph` | Dependency graph generation | Medium | High |
| `--format <format>` | Graph format options (svg, html, json, dot) | Low | Medium |
| Separate `--from`/`--to` | Split from `--source`/`--target` | Low | Low |

**Recommendation**: Implement circular dependency detection and statistics first.

**Estimated Effort**: 3-4 days

### 5. Inference Command Extensions

**Current Implementation**: 5 options
**Documented but Unimplemented**: 4 options

| Feature | Description | Value | Complexity |
|---------|-------------|-------|------------|
| `--analyze` | Inference analysis mode | Medium | Medium |
| `--stats` | Inference statistics | Medium | Low |
| `--validate` | Inference rule validation | Low | Medium |
| Additional inference types | Extended inference rules | Low | High |

**Recommendation**: Implement stats and analysis mode.

**Estimated Effort**: 2-3 days

### 6. Context Documents Command Extensions

**Current Implementation**: 5 options
**Documented but Unimplemented**: 5 options

| Feature | Description | Value | Complexity |
|---------|-------------|-------|------------|
| `--template <name>` | Use predefined templates | Medium | Medium |
| `--depth <level>` | Context depth control | Medium | Low |
| `--include-tests` | Include test files in context | Low | Low |
| `--format <format>` | Output format options | Low | Low |
| Additional context scopes | Extended context generation | Low | Medium |

**Recommendation**: Implement template system and depth control.

**Estimated Effort**: 3-4 days

## Low-Priority Features

### 7. Benchmark Command Extensions

**Current Implementation**: 4 options
**Documented but Unimplemented**: 5 options

| Feature | Description | Value | Complexity |
|---------|-------------|-------|------------|
| `--compare` | Compare benchmark results | Low | Medium |
| `--baseline <file>` | Set performance baseline | Low | Low |
| `--report <format>` | Generate detailed reports | Low | Medium |
| `--profile` | Profiling mode | Low | High |
| `--warmup <count>` | Warmup iterations | Low | Low |

**Recommendation**: Consider if detailed benchmarking is needed.

**Estimated Effort**: 2-3 days

### 8. Namespace Command Extensions

**Current Implementation**: 4 options
**Documented but Unimplemented**: 1 option

| Feature | Description | Value | Complexity |
|---------|-------------|-------|------------|
| `--validate` | Validate namespace configuration | Low | Low |

**Recommendation**: Low priority as namespace validation can be done via analysis commands.

**Estimated Effort**: 1 day

### 9. RDF-File Command Extensions

**Current Implementation**: 8 options
**Documented but Unimplemented**: 7 options

| Feature | Description | Value | Complexity |
|---------|-------------|-------|------------|
| `--batch` | Batch file processing | Medium | Medium |
| `--recursive` | Recursive directory scanning | Medium | Low |
| `--stats` | File-level RDF statistics | Low | Low |
| `--validate` | Validate RDF file structure | Low | Low |
| Additional filters | Extended filtering options | Low | Low |

**Recommendation**: Implement batch and recursive processing if file-level RDF operations become common.

**Estimated Effort**: 2-3 days

### 10. Unknown Symbol Command Extensions

**Current Implementation**: 5 options
**Documented but Unimplemented**: 4 options

| Feature | Description | Value | Complexity |
|---------|-------------|-------|------------|
| `--report` | Generate unknown symbol reports | Low | Low |
| `--suggest` | Suggest resolutions | Low | High |
| `--auto-resolve` | Automatic resolution attempts | Low | Very High |
| Additional resolution strategies | Extended resolution logic | Low | High |

**Recommendation**: Very low priority as unknown symbol handling is edge case.

**Estimated Effort**: 4-5 days for suggestion system

## Implementation Roadmap

### Phase 1: High-Value Quick Wins (1-2 weeks)

**Target**: Features with high value and low-medium complexity

1. **Namespace Filtering in RDF** (2 days)
   - Implement `-n, --namespace <namespace>` for RDF query
   - Add `--by-type` statistics

2. **Performance Stats** (2 days)
   - Implement `-s, --stats` for performance command
   - Add detailed performance metrics output

3. **Markdown Directory Analysis** (3 days)
   - Implement `--directory <dir>` batch processing
   - Add `--output <file>` and `--format <format>`

**Total**: 7 days

### Phase 2: Workflow Enhancements (2-3 weeks)

**Target**: Features that improve workflows and usability

1. **Markdown Tag Collection** (4 days)
   - Implement `--collect-tags` and `--map-tags`
   - Semantic tag integration

2. **Performance Batch Operations** (4 days)
   - Implement `-b, --batch <operation>`
   - Batch analysis and optimization

3. **Cross-Namespace Analysis** (4 days)
   - Implement `--circular` circular dependency detection
   - Add `--stats` cross-namespace statistics

**Total**: 12 days

### Phase 3: Advanced Features (3-4 weeks)

**Target**: Complex features requiring significant development

1. **Graph Generation** (5 days)
   - Implement `--graph` for cross-namespace command
   - Support multiple formats (svg, html, json, dot)

2. **Context Template System** (4 days)
   - Implement `--template <name>` for context-documents
   - Add predefined template library

3. **Memory Optimization** (5 days)
   - Implement `--optimize-memory` for performance command
   - Memory profiling and optimization tools

**Total**: 14 days

## Priority Matrix

```
High Value, Low Complexity (Do First):
- Namespace filtering in RDF
- Performance stats
- Markdown directory analysis
- Cross-namespace stats

High Value, High Complexity (Strategic):
- Tag collection and mapping
- Batch operations
- Circular dependency detection

Low Value, Low Complexity (Quick Wins if Time):
- Type-based statistics
- Output format options
- Warmup iterations

Low Value, High Complexity (Defer):
- Auto-resolution suggestions
- Advanced profiling
- Documentation generation
```

## Next Steps

1. ✅ **Completed**: Comprehensive unimplemented feature analysis
2. 🔄 **In Progress**: Prioritize features for implementation
3. ⏳ **Pending**: Design and implement Phase 1 features (1-2 weeks)
4. ⏳ **Pending**: Design and implement Phase 2 features (2-3 weeks)
5. ⏳ **Pending**: Evaluate need for Phase 3 features

## Technical Considerations

### Implementation Guidelines

1. **Maintain CLI Consistency**:
   - Follow existing option naming patterns
   - Use Commander.js patterns consistently
   - Maintain short form conventions

2. **Integration Points**:
   - Most features integrate with existing `src/cli/namespace-analyzer.ts`
   - RDF features integrate with `src/database/rdf/` modules
   - Performance features integrate with `src/cli/performance-test.ts`

3. **Testing Requirements**:
   - Add CLI integration tests for each new option
   - Update documentation immediately after implementation
   - Validate option parsing and error handling

4. **Documentation Updates**:
   - Keep `docs/fractal/guides/cli/` synchronized
   - Update CLI_VALIDATION_REPORT.md as features are implemented
   - Maintain examples for new features

## Appendix: Full Unimplemented Feature List

### By Command (Detailed)

**Total Count**: 55 unimplemented options

1. **rdf**: 5 options
2. **performance**: 4 options (excluding benchmark which is a separate command)
3. **markdown**: 7 options
4. **cross-namespace**: 6 options
5. **inference**: 4 options
6. **context-documents**: 5 options
7. **benchmark**: 5 options
8. **namespace**: 1 option
9. **rdf-file**: 7 options
10. **unknown**: 4 options

---

**Analysis Generated**: 2025-10-12
**Next Review**: After Phase 1 implementation completion
