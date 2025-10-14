---
rdfId: dependency-linker/docs/nextFractal/cli/rules.md
id: cli-rules
type: reference
category: CLI
status: stable
version: 3.1.0
created: 2025-10-13
---

# CLI: rules - Dependency Rules Validation #Reference

> Architecture rule validation for dependency graphs with Fractal document-based rules

## 📝 개요 #Overview

`rules` 커맨드는 의존성 그래프에 대한 아키텍처 규칙 검증을 수행합니다. Fractal 문서 형식으로 정의된 규칙을 로드하고, 그래프 데이터베이스를 분석하여 위반 사항을 검출합니다.

**핵심 기능**:
- Fractal 문서 기반 규칙 정의 시스템
- 그래프 데이터베이스 기반 검증
- Namespace 단위 필터링 지원
- 다중 출력 포맷 (text, JSON)
- CI/CD 통합을 위한 fail-fast 모드

## 🎯 사용법 #Usage

### 기본 검증

```bash
# 모든 규칙 검증
dependency-linker rules --check

# 특정 규칙만 검증
dependency-linker rules --check no-circular

# 특정 네임스페이스만 검증
dependency-linker rules --check --namespace core
```

### 출력 포맷

```bash
# 텍스트 출력 (기본값)
dependency-linker rules --check --format text

# JSON 출력 (프로그래밍 처리용)
dependency-linker rules --check --format json
```

### CI/CD 통합

```bash
# 에러 발생 시 exit code 1
dependency-linker rules --check --fail-on-error

# 최대 위반 개수 제한
dependency-linker rules --check --max-violations 10

# 상세 출력
dependency-linker rules --check --verbose
```

## 📋 옵션 #Options

### --check [rule]

모든 규칙 또는 특정 규칙을 검증합니다.

**Type**: `string | boolean`
**Required**: No
**Default**: All rules

**Examples**:
```bash
# 모든 규칙
dependency-linker rules --check

# 순환 의존성 규칙만
dependency-linker rules --check no-circular

# 레이어 방향 규칙만
dependency-linker rules --check layer-direction
```

### --namespace \<name\>

특정 네임스페이스만 검증합니다.

**Type**: `string`
**Required**: No
**Filter**: Rule의 applicability.namespaces와 매칭

**Examples**:
```bash
# core 네임스페이스만
dependency-linker rules --check --namespace core

# api 네임스페이스만
dependency-linker rules --check --namespace api
```

### --format \<format\>

출력 포맷을 지정합니다.

**Type**: `"text" | "json"`
**Required**: No
**Default**: `"text"`

**Text Format** (사람이 읽기 좋은 형식):
```
🔍 Rule Validation Report

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Total Rules: 3
Errors: 0
Warnings: 0
Execution Time: 45ms
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

✅ no-circular: passed (0 violations)
⚠️ layer-direction: failed (2 violations)
✅ namespace-isolation: passed (0 violations)
```

**JSON Format** (프로그래밍 처리용):
```json
{
  "summary": {
    "totalRules": 3,
    "errors": 0,
    "warnings": 2,
    "executionTime": 45
  },
  "violations": [
    {
      "ruleId": "layer-direction",
      "violations": [
        {
          "ruleId": "layer-direction",
          "severity": "warning",
          "message": "Layer violation: data layer -> presentation layer",
          "sourceNode": "dependency-linker/src/data/user.ts#Class:User",
          "targetNode": "dependency-linker/src/ui/UserView.ts#Class:UserView"
        }
      ]
    }
  ]
}
```

### --fail-on-error

에러 레벨 위반 발생 시 exit code 1로 종료합니다.

**Type**: `boolean`
**Required**: No
**Default**: `false`
**Use Case**: CI/CD 파이프라인에서 빌드 실패 트리거

**Examples**:
```bash
# CI/CD에서 사용
dependency-linker rules --check --fail-on-error

# 종료 코드 확인
echo $?  # 에러 있으면 1, 없으면 0
```

### --max-violations \<n\>

보고할 최대 위반 개수를 제한합니다.

**Type**: `number`
**Required**: No
**Use Case**: 대규모 위반 발생 시 출력 제한

**Examples**:
```bash
# 최대 10개만 보고
dependency-linker rules --check --max-violations 10

# 최대 100개만 보고
dependency-linker rules --check --max-violations 100
```

### -v, --verbose

상세 출력을 활성화합니다.

**Type**: `boolean`
**Required**: No
**Default**: `false`
**Output**: 규칙 실행 시간, 검증 과정 등 추가 정보

## 🔍 규칙 정의 시스템 #RuleDefinition

### Fractal 문서 형식

규칙은 `*.rule.md` 파일로 정의되며, YAML frontmatter와 Markdown 섹션으로 구성됩니다.

**파일 구조**:
```markdown
---
id: no-circular
---

# No Circular Dependencies

> 순환 의존성을 금지하여 코드베이스의 결합도를 낮춥니다

## ⚠️ 심각도 #Severity

🔴 Critical - 즉시 수정 필요

## 💡 근거 #Rationale

순환 의존성은 코드 이해를 어렵게 하고...

## 🔍 검출 전략 #Detection

DFS 기반 사이클 검출

## Configuration

\```json
{
  "maxCycleLength": 10
}
\```

## Applicability

namespaces: [core, api, data]

## Related Rules

- [layer-direction](./layer-direction.rule.md)
```

### 규칙 위치

**Default**: `features/dependency-rules/discovery/rules/`

**구조**:
```
features/dependency-rules/discovery/rules/
├── no-circular.rule.md          # 순환 의존성 금지
├── layer-direction.rule.md      # 레이어 방향 규칙
└── namespace-isolation.rule.md  # 네임스페이스 격리
```

## 📊 검증 프로세스 #ValidationProcess

### 실행 흐름

```
1. Rule Loading
   ↓
2. Database Connection (getDatabasePath())
   ↓
3. Rule Filtering (--rule, --namespace)
   ↓
4. Validator Execution
   ↓
5. Violation Collection
   ↓
6. Result Formatting
   ↓
7. Exit Code Decision (--fail-on-error)
```

### 데이터베이스 경로 해석

**우선순위**: custom path > 환경변수 > 기본값

```bash
# 1. 환경변수 (최우선)
export DEPENDENCY_LINKER_DB_PATH=/custom/path/graph.db
dependency-linker rules --check

# 2. 기본값
dependency-linker rules --check  # ./dependency-graph.db 사용
```

## 🎯 사용 시나리오 #UseCases

### 개발 중 검증

```bash
# 개발 중 빠른 검증
dependency-linker rules --check

# 특정 규칙만 빠르게 체크
dependency-linker rules --check no-circular
```

### Pre-commit Hook

```bash
#!/bin/bash
# .git/hooks/pre-commit

dependency-linker rules --check --fail-on-error
if [ $? -ne 0 ]; then
  echo "❌ Rule violations detected. Commit blocked."
  exit 1
fi
```

### CI/CD 파이프라인

```yaml
# GitHub Actions
- name: Validate Architecture Rules
  run: |
    npm run build
    node dist/cli/main.js rules --check --fail-on-error --format json > rules-report.json

- name: Upload Report
  uses: actions/upload-artifact@v2
  with:
    name: rules-report
    path: rules-report.json
```

### 네임스페이스별 검증

```bash
# 각 네임스페이스 개별 검증
for ns in core api data ui; do
  echo "Checking namespace: $ns"
  dependency-linker rules --check --namespace $ns --fail-on-error
done
```

## RelatedDocuments #RelatedDocuments #References

**Phase 1 Discovery**:
- [features/dependency-rules/discovery/README.md](/features/dependency-rules/discovery/README.md)
- [features/dependency-rules/discovery/current-state-analysis.md](/features/dependency-rules/discovery/current-state-analysis.md)

**Phase 2 Implementation**:
- [features/dependency-rules/phase2-design/2.1-rule-definition-system.md](/features/dependency-rules/phase2-design/2.1-rule-definition-system.md)
- [features/dependency-rules/phase2-design/2.2-rule-validators.md](/features/dependency-rules/phase2-design/2.2-rule-validators.md)

**Core Rules**:
- [features/dependency-rules/discovery/rules/no-circular.rule.md](/features/dependency-rules/discovery/rules/no-circular.rule.md)
- [features/dependency-rules/discovery/rules/layer-direction.rule.md](/features/dependency-rules/discovery/rules/layer-direction.rule.md)
- [features/dependency-rules/discovery/rules/namespace-isolation.rule.md](/features/dependency-rules/discovery/rules/namespace-isolation.rule.md)

**Implementation**:
- [/src/rules/types.ts](/src/rules/types.ts) @type:implementation - Type definitions
- [/src/rules/RuleLoader.ts](/src/rules/RuleLoader.ts) @type:implementation - Rule loading
- [/src/rules/RuleExecutor.ts](/src/rules/RuleExecutor.ts) @type:implementation - Execution engine
- [/src/cli/handlers/rules-handler.ts](/src/cli/handlers/rules-handler.ts) @type:implementation - CLI handler
- [/src/cli/main.ts](/src/cli/main.ts) @type:implementation !required - CLI entry point

## CurrentStatus #CurrentStatus #Status

**Version**: 3.1.0
**Phase**: 2.1 Complete (Core Infrastructure)
**Production Ready**: ✅ Rule loading and execution framework

**구현 완료**:
- ✅ Fractal 문서 기반 규칙 로딩
- ✅ 규칙 실행 엔진 (RuleExecutor)
- ✅ CLI 통합 및 출력 포맷
- ✅ 데이터베이스 경로 중앙화

**검증 완료** (2025-10-13):
```bash
# CLI 노출 확인
✅ dependency-linker rules --help

# 전체 규칙 검증 (text format)
✅ dependency-linker rules --check --format text
   Result: 3 rules loaded, 0 violations

# JSON 출력 검증
✅ dependency-linker rules --check --format json
   Result: Valid JSON with summary and violations

# 특정 규칙 필터링
✅ dependency-linker rules --check "dependency-rules/discovery/rules/no-circular"
   Result: Single rule executed successfully

# Verbose 모드
✅ dependency-linker rules --check --verbose
   Result: Additional execution details shown
```

**다음 단계** (Phase 2.2):
- ⏳ NoCircularValidator (DFS 기반)
- ⏳ LayerDirectionValidator
- ⏳ NamespaceIsolationValidator

---

*Last Updated: 2025-10-13*
*Status: Stable*
*Version: 3.1.0*
