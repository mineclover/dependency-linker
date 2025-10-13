# Feature-Implementation Traceability Validation Design

**Date**: 2025-10-13
**Status**: 🚧 Design Phase
**Goal**: CLI tool to validate feature definitions are properly linked to implementations and tests

## Executive Summary

### Problem
- Feature specification documents exist but may not reference actual implementation files
- Implementation files may exist without corresponding feature documentation
- Tests may be missing for implemented features
- No automated way to verify traceability between specs → code → tests

### Solution
Create CLI command: `fractal --trace-features <directory>`

**Validates**:
1. ✅ Feature docs have `#Implements` tags pointing to real source files
2. ✅ Implementation files have corresponding test files
3. ✅ No orphaned implementations (code without specs)
4. ✅ Traceability matrix generation

## Architecture

### Command Structure
```bash
# Single feature validation
node dist/cli/main-simple.js fractal --trace-feature docs/features/document-health-check.md

# Batch validation
node dist/cli/main-simple.js fractal --trace-features docs/features

# Full project traceability
node dist/cli/main-simple.js fractal --trace-features docs/features --source src --tests tests

# Generate traceability matrix
node dist/cli/main-simple.js fractal --trace-features docs/features --matrix
```

### Data Flow
```
1. Scan Feature Documents
   ↓
2. Extract #Implements relationships
   ↓
3. Verify implementation files exist
   ↓
4. For each implementation, check test files
   ↓
5. Scan source directory for orphaned code
   ↓
6. Generate validation report + traceability matrix
```

## Feature Document Structure

### Expected Fractal Structure
```markdown
---
id: document-health-check
type: feature-guide
status: active
---

# Document Health Check Guide

## Implements #Implements

* [Health Check Handler](../../src/cli/handlers/fractal-handler.ts#runDocumentHealthCheck) @type:implementation !required
  * Lines 440-580
  * Main health check logic

* [Batch Health Check](../../src/cli/handlers/fractal-handler.ts#runBatchHealthCheck) @type:implementation !required
  * Lines 600-750
  * Batch processing logic

* [Health Check Types](../../src/parsers/markdown/types.ts#HealthCheckReport) @type:interface !required

## Tests #Tests

* [Health Check Tests](../../tests/fractal-health-check.test.ts) @type:test !required
  * Unit tests for health check logic

* [Integration Tests](../../tests/integration/fractal-health-integration.test.ts) @type:test !recommended
```

### Link Format Support
```typescript
// Supported formats:
"../../src/file.ts"                    // File reference
"../../src/file.ts#functionName"      // Function reference
"../../src/file.ts#ClassName"         // Class reference
"../../src/file.ts:100-200"           // Line range reference
"../../tests/file.test.ts"            // Test file
```

## Validation Rules

### Rule 1: Feature Has Implementation (Error)
**Severity**: ❌ Error (-20 points)

**Check**: Feature document has `#Implements` section with valid links

**Pass Criteria**:
- `#Implements` section exists
- At least 1 implementation link present
- All linked files exist in filesystem

**Fail Example**:
```markdown
# Feature Document

## Overview #Overview
Great feature!

<!-- ❌ No #Implements section -->
```

### Rule 2: Implementation File Exists (Error)
**Severity**: ❌ Error (-20 points per missing file)

**Check**: All files in `#Implements` section exist

**Pass Example**:
```markdown
## Implements #Implements
* [Handler](../../src/handler.ts) @type:implementation
  ✅ File exists: src/handler.ts
```

**Fail Example**:
```markdown
## Implements #Implements
* [Handler](../../src/missing.ts) @type:implementation
  ❌ File NOT found: src/missing.ts
```

### Rule 3: Implementation Has Tests (Warning)
**Severity**: ⚠️ Warning (-10 points per untested file)

**Check**: Each implementation file has corresponding test file

**Test File Patterns**:
```typescript
// For src/parser/analyzer.ts, check:
tests/parser/analyzer.test.ts
tests/parser-analyzer.test.ts
tests/unit/parser/analyzer.test.ts
tests/integration/parser-analyzer.test.ts
__tests__/parser/analyzer.test.ts
```

**Pass Example**:
```
src/parser/analyzer.ts
tests/parser/analyzer.test.ts  ✅ Found
```

**Fail Example**:
```
src/parser/new-feature.ts
tests/parser/new-feature.test.ts  ❌ Not found
```

### Rule 4: Symbol Reference Valid (Warning)
**Severity**: ⚠️ Warning (-5 points per broken reference)

**Check**: Symbol references (e.g., `file.ts#functionName`) are valid

**Validation**:
- File exists
- Symbol name appears in file (basic grep check)

**Pass Example**:
```markdown
* [Function](../../src/utils.ts#parseMarkdown) @type:function
  ✅ File exists: src/utils.ts
  ✅ Symbol found: export function parseMarkdown
```

**Fail Example**:
```markdown
* [Function](../../src/utils.ts#missingFunc) @type:function
  ✅ File exists: src/utils.ts
  ❌ Symbol NOT found: missingFunc
```

### Rule 5: No Orphaned Implementations (Info)
**Severity**: ℹ️ Info (no point penalty)

**Check**: Source files without feature documentation

**Detection**:
1. List all `.ts` files in `src/`
2. Build map: implementation file → feature docs (from #Implements)
3. Report files with no incoming references

**Example**:
```
ℹ️ Orphaned implementations (no feature docs):
  - src/experimental/prototype.ts
  - src/legacy/old-parser.ts
```

### Rule 6: Feature Has Tests Section (Warning)
**Severity**: ⚠️ Warning (-10 points)

**Check**: Feature document has `#Tests` section

**Pass Example**:
```markdown
## Tests #Tests
* [Unit Tests](../../tests/feature.test.ts)
```

**Fail Example**:
```markdown
<!-- No #Tests section -->
```

## Scoring System

### Score Calculation
```typescript
baseScore = 100;

// Errors (-20 each)
score -= missingImplementsSection ? 20 : 0;
score -= brokenImplementationLinks.length * 20;

// Warnings (-10 each)
score -= untestedImplementations.length * 10;
score -= missingTestsSection ? 10 : 0;

// Symbol warnings (-5 each)
score -= brokenSymbolReferences.length * 5;

finalScore = Math.max(0, score);
```

### Grade System
| Score | Grade | Status |
|-------|-------|--------|
| 90-100 | A | Full traceability |
| 80-89 | B | Minor gaps |
| 70-79 | C | Significant gaps |
| 60-69 | D | Poor traceability |
| 0-59 | F | Critical issues |

## Output Formats

### Single Feature Report
```
🔍 Feature Traceability Report

📄 Feature: Document Health Check
   File: docs/features/document-health-check.md
   Type: feature-guide
   Status: active

📊 Traceability Score: 85/100 (B - Good)

✅ Implementation Links:
   1. ✅ src/cli/handlers/fractal-handler.ts#runDocumentHealthCheck
      - File exists: ✅
      - Symbol found: ✅
      - Test coverage: ✅ tests/fractal-handler.test.ts

   2. ⚠️ src/parsers/markdown/health-checker.ts
      - File exists: ✅
      - Test coverage: ❌ No test file found

🧪 Test Coverage:
   - Has #Tests section: ✅
   - Test files linked: 2
   - All tests exist: ✅

🔍 Issues (2):
   ❌ [implementation] src/parsers/markdown/health-checker.ts has no test file
   ⚠️ [tests] Consider adding integration tests

💡 Recommendations:
   - Add test file: tests/health-checker.test.ts
   - Verify all public functions are tested
```

### Batch Validation Report
```
🔍 Batch Feature Traceability Report

Found 8 feature documents

📊 Traceability Results:

────────────────────────────────────────────────────────────────────
Score  Grade  Errors  Warnings  Feature
────────────────────────────────────────────────────────────────────
✅  95   A         0         1    document-health-check.md
✅  90   A         0         2    section-body-extraction.md
⚠️   75   C         1         2    cli-reference.md
❌  55   F         2         3    experimental-feature.md
────────────────────────────────────────────────────────────────────

📈 Summary:
   Total Features: 8
   Average Score: 78.8/100

   Implementation Coverage: 85% (34/40 files referenced)
   Test Coverage: 70% (28/40 implementations tested)

   Distribution:
     A (90-100): 5 features
     B (80-89):  1 feature
     C (70-79):  1 feature
     D (60-69):  0 features
     F (0-59):   1 feature

🔍 Orphaned Implementations (7):
   - src/experimental/parser-v2.ts
   - src/legacy/old-utils.ts
   - src/prototypes/ml-classifier.ts

💡 Priority Actions:
   1. Fix F-grade feature: experimental-feature.md
   2. Add tests for 12 untested implementations
   3. Document 7 orphaned implementations
```

### Traceability Matrix (--matrix)
```
📊 Feature-Implementation-Test Traceability Matrix

┌────────────────────────┬───────────────────────────────┬──────────────────────────┐
│ Feature                │ Implementation                │ Tests                    │
├────────────────────────┼───────────────────────────────┼──────────────────────────┤
│ document-health-check  │ ✅ fractal-handler.ts         │ ✅ fractal-handler.test  │
│                        │ ✅ health-checker.ts          │ ❌ (no test)             │
│                        │ ✅ types.ts                   │ N/A (types only)         │
├────────────────────────┼───────────────────────────────┼──────────────────────────┤
│ section-extraction     │ ✅ extractor.ts               │ ✅ extractor.test        │
│                        │ ✅ parser-utils.ts            │ ✅ parser-utils.test     │
├────────────────────────┼───────────────────────────────┼──────────────────────────┤
│ (no feature doc)       │ ⚠️ prototype.ts               │ ❌ (no test)             │
└────────────────────────┴───────────────────────────────┴──────────────────────────┘

Coverage Statistics:
- Features with implementations: 7/8 (87.5%)
- Implementations with tests: 28/40 (70%)
- Implementations without feature docs: 7/40 (17.5%)
```

### JSON Output (--format json)
```json
{
  "features": [
    {
      "file": "docs/features/document-health-check.md",
      "id": "document-health-check",
      "type": "feature-guide",
      "status": "active",
      "score": 85,
      "grade": "B",
      "hasImplementsSection": true,
      "hasTestsSection": true,
      "implementations": [
        {
          "path": "src/cli/handlers/fractal-handler.ts",
          "symbol": "runDocumentHealthCheck",
          "exists": true,
          "symbolFound": true,
          "hasTest": true,
          "testFile": "tests/fractal-handler.test.ts"
        },
        {
          "path": "src/parsers/markdown/health-checker.ts",
          "exists": true,
          "hasTest": false,
          "testFile": null
        }
      ],
      "tests": [
        {
          "path": "tests/fractal-handler.test.ts",
          "exists": true
        }
      ],
      "issues": [
        {
          "severity": "warning",
          "category": "test-coverage",
          "message": "Implementation has no test: src/parsers/markdown/health-checker.ts"
        }
      ]
    }
  ],
  "orphanedImplementations": [
    {
      "file": "src/experimental/prototype.ts",
      "reason": "No feature document references this file"
    }
  ],
  "summary": {
    "totalFeatures": 8,
    "averageScore": 78.8,
    "implementationCoverage": 0.85,
    "testCoverage": 0.70
  }
}
```

## Implementation Plan

### Phase 1: Core Validation Logic
**File**: `src/cli/validators/FeatureTraceabilityValidator.ts`

```typescript
interface FeatureTraceability {
  featureDoc: string;
  implementations: ImplementationRef[];
  tests: TestRef[];
  score: number;
  issues: ValidationIssue[];
}

class FeatureTraceabilityValidator {
  async validateFeature(featurePath: string): Promise<FeatureTraceability>;
  async validateBatch(featureDir: string): Promise<FeatureTraceability[]>;
  async findOrphanedImplementations(sourceDir: string, features: FeatureTraceability[]): Promise<OrphanedFile[]>;
  async generateTraceabilityMatrix(features: FeatureTraceability[]): Promise<TraceabilityMatrix>;
}
```

### Phase 2: CLI Integration
**File**: `src/cli/handlers/fractal-handler.ts`

Add commands:
- `--trace-feature <file>` - Single feature validation
- `--trace-features <dir>` - Batch validation
- `--matrix` - Generate traceability matrix
- `--source <dir>` - Source directory (default: src)
- `--tests <dir>` - Tests directory (default: tests)

### Phase 3: File System Operations
**Dependencies**:
- Parse fractal documents (existing: `FractalDocumentAnalyzer`)
- File existence checks (Node.js `fs`)
- Pattern matching for test files
- Symbol grep (basic text search or AST if needed)

### Phase 4: Test Coverage
**Test Files**:
- `tests/feature-traceability-validator.test.ts` - Unit tests
- `tests/integration/feature-traceability.test.ts` - Integration tests

## Usage Examples

### Example 1: Validate Single Feature
```bash
$ node dist/cli/main-simple.js fractal --trace-feature docs/features/document-health-check.md

🔍 Feature Traceability Report

📄 Feature: Document Health Check
   Score: 85/100 (B - Good)

✅ Implementations (3):
   1. ✅ src/cli/handlers/fractal-handler.ts#runDocumentHealthCheck
   2. ⚠️ src/parsers/markdown/health-checker.ts (no test)
   3. ✅ src/parsers/markdown/types.ts

🧪 Tests: 2 files, all exist

🔍 Issues (1):
   ⚠️ [test-coverage] health-checker.ts has no test file
```

### Example 2: Batch Validation
```bash
$ node dist/cli/main-simple.js fractal --trace-features docs/features

🔍 Batch Feature Traceability Report

Found 8 feature documents
Average Score: 78.8/100

Distribution:
  A-grade: 5 features (62.5%)
  B-grade: 1 feature (12.5%)
  C-grade: 1 feature (12.5%)
  F-grade: 1 feature (12.5%)

Coverage:
  Implementation: 85% (34/40 files)
  Test: 70% (28/40 implementations)

🔍 Orphaned Implementations (7 files):
  - src/experimental/parser-v2.ts
  - src/legacy/old-utils.ts
```

### Example 3: Generate Traceability Matrix
```bash
$ node dist/cli/main-simple.js fractal --trace-features docs/features --matrix

📊 Feature-Implementation-Test Traceability Matrix

[ASCII table showing feature → implementation → test mapping]

Export: traceability-matrix-2025-10-13.csv
```

### Example 4: CI/CD Integration
```bash
#!/bin/bash
# ci-traceability-check.sh

# Run validation
node dist/cli/main-simple.js fractal --trace-features docs/features --format json > traceability.json

# Check average score
AVG_SCORE=$(jq '.summary.averageScore' traceability.json)
echo "Average Traceability Score: $AVG_SCORE"

# Check coverage thresholds
IMPL_COV=$(jq '.summary.implementationCoverage' traceability.json)
TEST_COV=$(jq '.summary.testCoverage' traceability.json)

echo "Implementation Coverage: $(echo "$IMPL_COV * 100" | bc)%"
echo "Test Coverage: $(echo "$TEST_COV * 100" | bc)%"

# Fail if thresholds not met
if (( $(echo "$AVG_SCORE < 80" | bc -l) )); then
  echo "❌ Traceability score below 80"
  exit 1
fi

if (( $(echo "$IMPL_COV < 0.9" | bc -l) )); then
  echo "❌ Implementation coverage below 90%"
  exit 1
fi

if (( $(echo "$TEST_COV < 0.8" | bc -l) )); then
  echo "❌ Test coverage below 80%"
  exit 1
fi

echo "✅ Traceability checks passed"
```

## Benefits

### For Development
- **Ensures documentation accuracy**: Docs always reference real code
- **Catches broken links early**: Refactoring doesn't break spec links
- **Enforces test discipline**: Every implementation needs tests
- **Tracks technical debt**: Orphaned code easily identified

### For Project Management
- **Traceability matrix**: Requirements → Code → Tests mapping
- **Coverage metrics**: Quantify documentation and test coverage
- **Quality gates**: Enforce traceability standards in CI/CD
- **Audit trail**: Prove feature implementation completeness

### For Code Reviews
- **Automated checks**: PR validates feature-code-test links
- **Consistency enforcement**: Standard structure for feature docs
- **Gap identification**: Missing tests or docs flagged automatically

## Future Enhancements

### Phase 2 Features
1. **AST-based symbol validation**: Parse TypeScript to validate symbols exist
2. **Line range validation**: Verify `file.ts:100-200` line ranges are accurate
3. **Auto-generate feature docs**: Scaffold feature docs from source code
4. **Bidirectional linking**: Add comments in code referencing feature docs

### Phase 3 Features
1. **Change impact analysis**: "If I change this file, which features are affected?"
2. **Coverage visualization**: Generate HTML reports with graphs
3. **Git integration**: Track feature-code drift over time
4. **IDE integration**: VSCode extension for inline traceability

## Success Metrics

### Target Goals
- **Implementation coverage**: 95%+ features have valid #Implements links
- **Test coverage**: 85%+ implementations have test files
- **Orphaned code**: <5% source files without feature docs
- **Average score**: 80+ (B grade or better)

### Monitoring
```bash
# Weekly automated report
node dist/cli/main-simple.js fractal --trace-features docs/features --format json | \
  jq '{
    avg_score: .summary.averageScore,
    impl_coverage: (.summary.implementationCoverage * 100),
    test_coverage: (.summary.testCoverage * 100),
    orphaned_count: (.orphanedImplementations | length)
  }'
```

## Next Steps

1. **Design Review**: ✅ Complete (this document)
2. **Implementation**: Create `FeatureTraceabilityValidator` class
3. **CLI Integration**: Add commands to `fractal-handler.ts`
4. **Testing**: Unit + integration tests
5. **Documentation**: Update CLI reference guide
6. **Deployment**: Merge to main, add to CI/CD

---

*Design Date: 2025-10-13*
*Status: Ready for Implementation*
