---
rdfId: dependency-linker/docs/nextFractal/conventions/numbering-convention.md
id: fractal-numbering-convention
type: convention
status: stable
version: 1.0.0
---

# Fractal Document Numbering Convention

> 파일시스템 순서와 문서 계층을 일치시키는 넘버링 규칙

## Parent #Parent

* [Conventions](./README.md) @type:convention !required - 프랙탈 컨벤션 시스템

## 📝 개요 #Overview

프랙탈 문서 시스템에서 **파일명 넘버링**은 문서 간 계층 구조를 명확히 표현하고, 파일시스템 정렬 순서가 논리적 순서와 일치하도록 보장합니다.

**핵심 원칙**:
- 넘버링으로 parent-child 관계 표현
- 파일시스템 정렬 = README.md Children 섹션 순서
- 최대 3단계 깊이 (`XX-YY-ZZ`)
- 더 깊어지면 폴더 분리

## 🎯 넘버링 형식 #Format

### 1단계: 최상위 문서 (XX)

**형식**: `XX-document-name.md`

**사용처**: 폴더의 최상위 문서

```
core/
├── 01-tags/
├── 02-symbol-system.md          <- 1단계
├── 03-template.md                <- 1단계
├── 04-core-principles.md         <- 1단계
└── README.md
```

**규칙**:
- 01부터 시작, 연속된 번호
- README.md의 Children 섹션 순서와 일치
- 폴더도 동일한 규칙 (`01-foldername/`)

---

### 2단계: 자식 문서 (XX-YY)

**형식**: `XX-YY-document-name.md`

**사용처**: 특정 문서(XX)의 직접적인 자식

```
core/
├── 08-metadata-annotations.md             <- 부모 (XX)
├── 08-01-validation-report.md             <- 자식 (XX-YY)
├── 08-02-usage-examples.md                <- 자식 (XX-YY)
└── 09-hierarchy-management.md
```

**규칙**:
- `XX`는 부모 문서 번호
- `YY`는 01부터 시작하는 자식 순번
- 부모 문서에 Children 섹션 필수
- 자식 문서에 Parent 섹션에서 부모 참조

---

### 3단계: 손자 문서 (XX-YY-ZZ)

**형식**: `XX-YY-ZZ-document-name.md`

**사용처**: 자식 문서(XX-YY)의 자식

```
core/
├── 08-metadata-annotations.md                    <- 부모 (XX)
├── 08-01-validation-report.md                    <- 자식 (XX-YY)
├── 08-01-01-test-scenarios.md                    <- 손자 (XX-YY-ZZ)
├── 08-01-02-performance-results.md               <- 손자 (XX-YY-ZZ)
└── 08-02-usage-examples.md
```

**규칙**:
- `XX-YY`는 부모 문서 번호
- `ZZ`는 01부터 시작하는 손자 순번
- **최대 깊이**: 3단계까지만 허용

---

## 🚫 4단계 이상 금지 #DepthLimit

### ❌ 잘못된 예시

```markdown
core/
└── 08-01-02-03-deeply-nested.md    <- 4단계는 불가!
```

**이유**:
- 파일명이 너무 길어짐
- 계층 구조 파악 어려움
- 폴더 구조로 분리하는 게 더 명확

---

## 📁 깊이 초과 시 폴더 생성 #FolderCreation

3단계를 초과하려면, **YY 단위부터 새 폴더**를 만들고 **README.md**로 시작합니다.

### ✅ 올바른 방법

**Before** (3단계 초과 직전):
```
core/
├── 08-metadata-annotations.md
├── 08-01-validation-report.md
├── 08-01-01-test-scenarios.md
├── 08-01-02-performance-results.md
├── 08-01-03-edge-cases.md              <- 3단계
└── 08-01-04-regression-tests.md        <- 자식이 많아짐
```

**After** (폴더로 분리):
```
core/
├── 08-metadata-annotations.md
├── 08-01-validation/                    <- 폴더 생성
│   ├── README.md                        <- 08-01 내용 이동
│   ├── 01-test-scenarios.md            <- 다시 1단계로
│   ├── 02-performance-results.md
│   ├── 03-edge-cases.md
│   └── 04-regression-tests.md
└── 08-02-usage-examples.md
```

**폴더 생성 규칙**:
1. `XX-YY/` 형식으로 폴더 생성
2. 폴더명은 원래 파일명에서 `.md` 제거
3. 폴더 내부에 `README.md` 필수
4. `README.md`는 원래 `XX-YY.md`의 내용을 포함하거나 요약
5. 자식 문서들은 01부터 다시 넘버링

---

## 📋 폴더 전환 절차 #FolderTransition

### Step 1: 폴더 생성
```bash
mkdir docs/nextFractal/core/08-01-validation
```

### Step 2: README.md 생성
```bash
# 원래 파일 내용을 README.md로 복사
cp docs/nextFractal/core/08-01-validation-report.md \
   docs/nextFractal/core/08-01-validation/README.md
```

### Step 3: 자식 문서 이동 및 넘버링 변경
```bash
# 08-01-01-test-scenarios.md → 08-01-validation/01-test-scenarios.md
npm run migrate:fractal -- \
  docs/nextFractal/core/08-01-01-test-scenarios.md \
  docs/nextFractal/core/08-01-validation/01-test-scenarios.md
```

### Step 4: 원본 파일 삭제
```bash
rm docs/nextFractal/core/08-01-validation-report.md
```

### Step 5: 부모 문서 Children 섹션 업데이트
```markdown
# 08-metadata-annotations.md

## Children #Children

* [Validation](./08-01-validation/README.md) @type:validation !optional - 검증 시스템
* [Usage Examples](./08-02-usage-examples.md) @type:guide !recommended - 사용 예제
```

---

## 🎨 실전 예제 #Examples

### 예제 1: 단순한 계층 (1-2단계)

```
features/
├── README.md
├── 01-document-health-check.md          <- 1단계
├── 02-section-body-extraction.md        <- 1단계
└── 03-cli-reference.md                  <- 1단계
```

**특징**: 자식이 없는 단순 구조

---

### 예제 2: 부모-자식 관계 (2단계)

```
core/
├── README.md
├── 08-metadata-annotations.md                <- 부모
├── 08-01-validation-report.md                <- 자식
├── 08-02-usage-examples.md                   <- 자식
└── 09-hierarchy-management.md
```

**특징**: 08이 2개의 자식 보유

---

### 예제 3: 3단계 계층

```
guides/
├── README.md
├── 05-testing.md                              <- 부모
├── 05-01-unit-tests.md                       <- 자식
├── 05-01-01-parser-tests.md                  <- 손자
├── 05-01-02-analyzer-tests.md                <- 손자
└── 05-02-integration-tests.md                <- 자식
```

**특징**: 05-01이 2개의 손자 보유 (최대 깊이)

---

### 예제 4: 폴더 분리 (3단계 초과)

```
guides/
├── README.md
├── 05-testing.md                              <- 부모
├── 05-01-unit-tests/                         <- 폴더로 전환
│   ├── README.md                              <- 05-01 내용
│   ├── 01-parser-tests.md                    <- 1단계로 재시작
│   ├── 02-analyzer-tests.md
│   ├── 03-validator-tests.md
│   └── 04-migrator-tests.md
└── 05-02-integration-tests.md
```

**특징**: 05-01의 자식이 많아져서 폴더로 분리

---

## 📏 넘버링 규칙 요약 #Rules

| 깊이 | 형식 | 예시 | 최대 허용 |
|------|------|------|----------|
| 1단계 | `XX-name.md` | `08-metadata.md` | 무제한 |
| 2단계 | `XX-YY-name.md` | `08-01-validation.md` | 권장 5개 이하 |
| 3단계 | `XX-YY-ZZ-name.md` | `08-01-02-performance.md` | 권장 3개 이하 |
| 4단계+ | **금지** | ❌ `08-01-02-03-nested.md` | **폴더로 분리** |

**자식 수 권장사항**:
- **< 5개**: 파일로 유지 가능
- **5-10개**: 폴더 분리 고려
- **> 10개**: 폴더 분리 강력 권장

---

## 🔗 관련 문서 #References

**Core Conventions**:
* [Heading Tag Convention](./01-heading-tag-convention.md) @type:convention !required - 태그 사용 규칙
* [6-Layer Structure](./02-6-layer-structure.md) @type:convention !recommended - 6계층 구조

**Tools**:
* [Migration CLI](../cli/01-migration.md) @type:guide !required - 문서 이동 도구
* [Analysis CLI](../cli/02-analysis.md) @type:guide !recommended - 구조 분석

**Examples**:
* [Core System](../core/README.md) @type:example - 실제 적용 예시
* [Glossary](../glossary/README.md) @type:example - 폴더 분리 예시

---

*Last Updated: 2025-10-14*
*Version: 1.0.0*
