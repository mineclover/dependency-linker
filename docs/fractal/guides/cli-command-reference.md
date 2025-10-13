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

---

**Last Updated**: 2025-10-13
