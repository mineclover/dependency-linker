---
id: "fractal/guides/cli-analyze"
type: "reference"
status: "active"
---

# analyze - 파일 및 디렉토리 분석

**명령어**: 파일 및 디렉토리의 의존성 구조 분석

## 개요

`analyze` 명령어는 소스 코드 파일과 디렉토리를 분석하여 의존성 그래프를 생성합니다.

# Parent #Parent

* [Analysis Commands](./README.md) - 분석 명령어 그룹

# Siblings.Related #Siblings.Related

* [dependencies](./dependencies.md) - 심볼 분석
* [typescript](./typescript.md) - TypeScript 전용 분석
* [Namespace Commands](../namespace/README.md) - 네임스페이스 분석

---

## 기본 사용법

```bash
npm run cli -- analyze [options]
```

## 옵션

| 옵션 | 설명 | 기본값 |
|------|------|--------|
| `-p, --pattern <pattern>` | 분석할 파일 패턴 | - |
| `-d, --directory <dir>` | 분석할 디렉토리 | - |
| `-r, --recursive` | 재귀적 분석 | false |
| `-o, --output <file>` | 출력 파일 경로 | - |
| `--format <format>` | 출력 형식 (json, csv, xml) | - |
| `--performance` | 성능 최적화 활성화 | false |
| `--verbose` | 상세 출력 | false |
| `--database <path>` | 데이터베이스 경로 | - |

## 사용 시나리오

### 1. 파일 패턴 분석

```bash
# TypeScript 파일 분석
npm run cli -- analyze --pattern "src/**/*.ts"

# JavaScript 파일 분석
npm run cli -- analyze --pattern "src/**/*.js"

# 여러 확장자 동시 분석
npm run cli -- analyze --pattern "src/**/*.{ts,tsx,js,jsx}"
```

### 2. 디렉토리 분석

```bash
# 특정 디렉토리 분석
npm run cli -- analyze --directory "src"

# 재귀적 분석 (하위 디렉토리 포함)
npm run cli -- analyze --directory "src" --recursive

# 여러 디렉토리 분석
npm run cli -- analyze --directory "src" --directory "lib" --recursive
```

### 3. 성능 최적화

```bash
# 성능 최적화와 함께 분석
npm run cli -- analyze --pattern "src/**/*.ts" --performance

# 대용량 코드베이스 분석
npm run cli -- analyze --directory "src" --recursive --performance
```

### 4. 출력 형식 지정

```bash
# JSON 형식으로 출력
npm run cli -- analyze --pattern "src/**/*.ts" --format json

# CSV 형식으로 출력
npm run cli -- analyze --pattern "src/**/*.ts" --format csv

# XML 형식으로 출력
npm run cli -- analyze --pattern "src/**/*.ts" --format xml

# 파일로 저장
npm run cli -- analyze --pattern "src/**/*.ts" --output "results.json"
```

### 5. 상세 출력

```bash
# 상세 정보 표시
npm run cli -- analyze --pattern "src/**/*.ts" --verbose

# 성능 정보 포함
npm run cli -- analyze --pattern "src/**/*.ts" --verbose --performance
```

## 출력 정보

### 기본 출력

```
Analyzing files matching: src/**/*.ts
Found 42 files to analyze

Processing: src/parser.ts ✅
Processing: src/analyzer.ts ✅
Processing: src/utils.ts ✅
...

Analysis complete!
Total files: 42
Total nodes: 156
Total edges: 234
```

### 상세 출력 (--verbose)

```
Analyzing files matching: src/**/*.ts
Found 42 files to analyze

File: src/parser.ts
  Nodes: 12
  Edges: 18
  Parse time: 45ms

File: src/analyzer.ts
  Nodes: 8
  Edges: 14
  Parse time: 32ms

...

Performance Statistics:
  Total time: 2.3s
  Average parse time: 54ms
  Memory usage: 45MB
```

## 활용 예시

### 프로젝트 초기 분석

```bash
# 전체 프로젝트 분석
npm run cli -- analyze --directory "." --recursive --performance

# 결과를 JSON으로 저장
npm run cli -- analyze --directory "src" --recursive --format json --output "analysis.json"
```

### CI/CD 통합

```bash
# 빌드 전 분석 실행
npm run cli -- analyze --pattern "src/**/*.ts" --format json --output "build-analysis.json"

# 변경된 파일만 분석
git diff --name-only HEAD^ HEAD | grep ".ts$" | xargs npm run cli -- analyze
```

### 대용량 코드베이스

```bash
# 성능 최적화 + 배치 처리
npm run cli -- analyze --directory "src" --recursive --performance --batch-size 50

# 메모리 제한 설정
npm run cli -- analyze --pattern "src/**/*.ts" --performance --memory-limit 2048
```

---

**Last Updated**: 2025-10-12
**Command Type**: Analysis
**Supported Languages**: TypeScript, JavaScript, Java, Python, Go
**Output Formats**: json, csv, xml
