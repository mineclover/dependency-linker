---
id: "fractal/guides/cli-command-reference"
type: "reference"
status: "active"
---

# CLI Command Reference

CLI 명령어 레퍼런스

# Parent #Parent

* [Guides](./README.md) - 가이드 카테고리

# Children #Children

None

# Siblings.Related #Siblings.Related

* [User Guide](./user-guide-complete.md) - 사용자 가이드
* [Best Practices](./best-practices.md) - 모범 사례

---

## analyze-file

단일 파일 또는 프로젝트 분석

```bash
# Single file
analyze-file /path/to/file.ts

# Recursive
analyze-file /path/to/project --recursive

# With options
analyze-file /path/to/file.ts --db graph.db --project my-project
```

### Options
- `--db <path>`: Database path
- `--recursive, -r`: Recursive analysis
- `--project <name>`: Project name

## namespace-analyzer

네임스페이스 기반 분석 도구

### list-namespaces

```bash
namespace-analyzer list-namespaces [configPath]
```

### create-namespace

```bash
namespace-analyzer create-namespace <name> -p "pattern" [options]
```

Options:
- `-p, --patterns <patterns>`: File patterns
- `-e, --exclude <patterns>`: Exclude patterns
- `--desc <description>`: Description
- `--tags <tags>`: Semantic tags
- `--scenarios <scenarios>`: Analysis scenarios

### analyze

```bash
namespace-analyzer analyze <namespace> [options]
```

Options:
- `--config <path>`: Config file path
- `--db <path>`: Database path
- `--scenarios <list>`: Override scenarios

### analyze-all

```bash
namespace-analyzer analyze-all [options]
```

### scenarios

```bash
namespace-analyzer scenarios [namespace]
```

### cross-namespace

```bash
namespace-analyzer cross-namespace [options]
```

Options:
- `--detailed`: Show detailed information

## fractal

Fractal document operations - parsing, validation, analysis, and traceability checking for fractal-structured markdown documents.

### validate

Validate fractal document structure and relationships.

```bash
# Validate single document
fractal --validate docs/feature.md

# Batch validate directory
fractal --batch docs/features
```

Options:
- `-v, --validate <file>`: Validate fractal document
- `-b, --batch <directory>`: Batch validate directory
- `-r, --recursive`: Recursive directory scan

### graph

Show relationship graph for fractal document.

```bash
fractal --graph docs/feature.md
```

Options:
- `-g, --graph <file>`: Show relationship graph
- `-t, --tag <tag>`: Filter by specific section tag
- `-c, --content-only`: Show only content sections

### health-check

Check document quality: free text ratio, definition presence, broken links.

```bash
# Single document health check
fractal --health-check docs/feature.md

# Batch health check
fractal --batch-health docs/features --recursive
```

Options:
- `--health-check <file>`: Check document quality
- `--batch-health <directory>`: Batch health check
- `--free-text-threshold <ratio>`: Free text ratio threshold (default: 0.3)
- `--min-definition-length <length>`: Minimum definition length (default: 10)

### trace-feature (Feature Traceability)

**New in v3.1.0**: Validate feature-implementation traceability for single feature document.

```bash
# Basic feature traceability check
fractal --trace-feature docs/features/my-feature.md

# With custom source and test directories
fractal --trace-feature docs/features/my-feature.md \
  --source-dir src \
  --tests-dir tests

# JSON output format
fractal --trace-feature docs/features/my-feature.md --format json
```

Options:
- `--trace-feature <file>`: Validate feature-implementation traceability
- `--source-dir <directory>`: Source code directory (default: src)
- `--tests-dir <directory>`: Tests directory (default: tests)
- `--format <format>`: Output format (text, json)
- `--verbose`: Verbose output

**What it validates:**
- ✅ Presence of `#Implements` section with implementation file references
- ✅ Presence of `#Tests` section with test file references
- ✅ All referenced files exist
- ✅ Symbol references are valid (e.g., `file.ts#ClassName`)
- ✅ Line range references are valid (e.g., `file.ts:100-200`)
- ✅ Test coverage for each implementation
- ✅ Auto-detection of test files based on common conventions

**Scoring System:**
- Base score: 100 points
- Missing #Implements section: -20 (error)
- Missing #Tests section: -10 (warning)
- Broken implementation link: -20 (error)
- Missing symbol: -5 (warning)
- No test coverage: -10 (warning)

**Grade Scale:**
- A (90-100): Full traceability
- B (80-89): Good traceability
- C (70-79): Acceptable traceability
- D (60-69): Poor traceability
- F (0-59): Critical issues

### trace-features (Batch Traceability)

**New in v3.1.0**: Batch validate feature-implementation traceability for multiple feature documents.

```bash
# Batch traceability validation
fractal --trace-features docs/features --recursive

# With traceability matrix output
fractal --trace-features docs/features \
  --matrix \
  --format text

# Find orphaned implementations
fractal --trace-features docs/features \
  --source-dir src \
  --verbose
```

Options:
- `--trace-features <directory>`: Batch validate feature-implementation traceability
- `--matrix`: Generate traceability matrix (feature → impl → test mapping)
- `--source-dir <directory>`: Source code directory for orphaned implementation detection
- `--tests-dir <directory>`: Tests directory
- `-r, --recursive`: Recursive directory scan
- `--format <format>`: Output format (text, json)
- `--verbose`: Verbose output with detailed statistics

**Output includes:**
- 📊 Summary statistics (average score, grade distribution)
- 📈 Implementation coverage (% of features with implementations)
- 🧪 Test coverage (% of implementations with tests)
- 🔍 Orphaned implementations (code without feature docs)
- 📋 Traceability matrix (feature → implementation → test mapping)
- 💡 Priority actions and recommendations

### sections

Extract section bodies from fractal document.

```bash
fractal --sections docs/feature.md
```

Options:
- `-s, --sections <file>`: Extract section bodies
- `-t, --tag <tag>`: Filter by specific section tag

### free-text

Extract free text (content not in defined sections).

```bash
fractal --free-text docs/feature.md
```

Options:
- `-f, --free-text <file>`: Extract free text

### summary

Extract core summary (definition + hierarchy).

```bash
fractal --summary docs/feature.md
```

Options:
- `--summary <file>`: Extract core summary

### traverse

Traverse document tree from root.

```bash
fractal --traverse docs/README.md --max-depth 5
```

Options:
- `--traverse <file>`: Traverse document tree
- `--max-depth <depth>`: Maximum traversal depth (default: 10)

---

## Feature Document Format

Feature documents using `#Implements` and `#Tests` sections:

```markdown
---
id: features/my-feature
type: feature
status: active
---

# My Feature

**정의**: Feature description here.

## Implementation #Implements

* [FeatureClass](../src/features/MyFeature.ts)
  * @type:class
  * !required
  * Main feature implementation

* [Feature method](../src/features/MyFeature.ts#runFeature)
  * @type:method
  * !required
  * Core feature logic

* [Helper functions](../src/features/helpers.ts:50-100)
  * @type:code-section
  * !recommended
  * Supporting utilities

## Tests #Tests

* [Feature Tests](../tests/features/my-feature.test.ts)
  * @type:test-suite
  * !required
  * Comprehensive test coverage
```

**Supported reference formats:**
- File reference: `[Link](./path/to/file.ts)`
- Symbol reference: `[Class](./file.ts#ClassName)`
- Line range: `[Section](./file.ts:100-200)`

**Metadata attributes:**
- `@type`: Type of reference (class, method, function, test-suite, etc.)
- `!strength`: Required, recommended, or optional
- Description: Free text explaining the reference

---

**Last Updated**: 2025-10-13
