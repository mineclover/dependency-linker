---
rdfId: dependency-linker/docs/guide/documentation-management.md
id: documentation-management-guide
type: guide
status: stable
version: 1.0.0
---

# 문서 관리 및 작성 가이드

**프로젝트 전체 문서 관리 컨벤션 및 작성 가이드**

이 가이드는 dependency-linker 프로젝트의 모든 문서 작성 시 따라야 할 컨벤션과 베스트 프랙티스를 정의합니다.

# Parent #Parent

* [Documentation Hub](../README.md) @type:index !required - 문서 인덱스

# Siblings.Related #Siblings.Related

* [Fractal Document System](../nextFractal/overview.md) @type:specification #relation:complementary - Fractal 문서 시스템
* [CLAUDE.md](../../CLAUDE.md) @type:guide #relation:complementary - 개발 컨텍스트

# Dependencies #Dependencies

* [Fractal Core System](../nextFractal/core/README.md) @type:specification !required - Fractal 태그 시스템
* [Knowledge Management Philosophy](../../CLAUDE.md#knowledge-management-philosophy) @type:concept !required - 지식 관리 철학

---

## 지식 관리 철학

> **📚 출처**: [CLAUDE.md](/CLAUDE.md)

### Knowledge Definition

**지식**은 아이디어, 정의, 예시, 설명, 상황, 유저 시나리오의 조합입니다:
- 지식은 계층적이고 근본이 되는 원인과 파생이 인과관계를 가집니다
- 다양한 관계 정의를 통해 정보가 구조화됩니다
- **지식 자체에는 계층이 없고**, 진입점(Entry Point)에 의해 계층이 생성됩니다

### Entry Point Concept

프로젝트의 모든 구성 요소는 **엔트리 포인트**입니다:

**1. 기능 문서 (Feature Docs)**: 설계에 대한 저장 매체
- 의사결정 과정과 히스토리를 문서로 관리
- GitHub 커밋보다 상세하게 의도를 담음

**2. 산출물 (Artifacts)**: 기능을 구현한 코드
- docs와 1:1 매핑 관계 유지
- 코드의 히스토리와 의사결정 과정을 문서가 추적

**3. 지식 (Knowledge)**: 참조 가능한 엔트리 포인트
- 서로가 서로를 참조하며 복합적인 관계 표현
- 지식들을 결합한 엔트리 포인트가 또 다른 지식을 정의

### Knowledge Hierarchy & Relationships

**구조화된 섹션**을 통해 지식의 정의와 확장 방식을 일관되게 유지:
- **헤딩 섹션**: 기본적인 구조로 관계 유추 (예: Fractal Heading Tags)
- **명시적 관계**: Parent, Children, Dependencies, Siblings로 문서 간 연결
- **SSOT (Single Source of Truth)**: 점진적으로 깊이 있는 지식 구축

**예시 - CLI 구현**:
```
cli (최상위)
├── 문제: 어떤 문제를 해결하기 위해 구현?
├── 구성: a, b, c 컴포넌트
│   ├── a (역할 정의)
│   │   ├── aa, ab, ac (구현 상세)
│   │   │   └── aaa, aab, aac (하위 기능)
│   │   └── 의존성: ba, bb, bc 지식 활용
│   ├── b (역할 정의)
│   └── c (역할 정의)
└── 연관: test, spec, example
```

**관계 표현**:
- 하위 지식 → 상위 카테고리 지식을 위해 구체적 정보 제공
- 상위 지식 → 하위 지식에게 인터페이스 노출 및 인덱싱 정의
- **점진적 깊이**: aaa 에서 bb를 참조 가능 (계층 넘어 연결)

### Project Structure Philosophy

**최상위 5가지 구조** (spec, docs, code, test, script):

#### 1. `specs/` - Development Environment Specification
- **목적**: 개발 환경에 대한 정의
- **내용**: 어떻게 개발하고, CICD가 운용되고, 어떤 도구로 개발할 것인가
- **연계**: `scripts/`와 밀접하게 연계

#### 2. `docs/` - Knowledge & Feature Documentation
- **구조**: `feature/`, `plan/`으로 분할
- **feature**: `src/` (code)와 1:1 매핑 관계 유지
- **목적**: 의사결정 과정, 히스토리, 요구사항 상세 문서화
- **컨벤션**: Fractal Document Structure 적용

#### 3. `src/` - Implementation (Code)
- **아키텍처**: Context Boundary 준수
- **구조**: `shared/` (유틸리티) + Context-specific modules
- **연계**: `docs/feature/`와 매핑, `tests/`와 연계

#### 4. `tests/` - Test & Verification
- **흐름**: `feature (docs)` → `code (src)` → `test`
- **연계**: docs 요구사항과 code 구현을 검증

#### 5. `scripts/` - Development & Maintenance Scripts
- **목적**: 개발 환경 구성 및 관리
- **연계**: `specs/`와 밀접하게 연동
- **독립성**: 독립적인 객체로 존재

### Docs-Code Integration

**1:1 매핑 원칙**:
- `docs/feature/cli.md` ↔ `src/cli/`
- `docs/feature/parsers.md` ↔ `src/parsers/`

**문서 역할**:
- 코드의 히스토리와 의사결정 과정을 상세히 기록
- 요구사항 결정까지의 의사결정 추적
- 공유 리소스 파악 및 의존성 명시

### Context Engineering with Docs

**활용 목적**:
1. **요구사항 파악**: 관계 기반으로 코드 구현 요구사항 추적
2. **의사결정 과정**: 요구사항이 결정되기까지의 과정 문서화
3. **공유 리소스**: 코드가 사용하는 공유 리소스 및 의존성 파악
4. **컨텍스트 수집**: 분할된 구현에서도 원활하게 맥락 통합

**CLAUDE.md의 역할**:
- 개발 운영 시스템 가이드
- 폴더들의 역할 정의
- 코드와 문서 확장 방법 가이드

### Implemented Systems

이 프로젝트는 지식 관리 철학을 구현하기 위한 시스템들을 제공합니다:

#### 1. Graph DB
- **목적**: 관계 정보 저장 및 부분 업데이트
- **특징**: 부분 업데이트로도 전체 의존성 최신 상태 유지
- **활용**: 최소한의 업데이트로 항상 최신 데이터 분석

#### 2. Code Parser
- **목적**: 코드 문법이 담은 의도 파싱
- **방법**: tree-sitter 기반 AST 분석
- **결과**: Graph DB에 관계 정보 저장

#### 3. Docs Parser
- **목적**: 약속된 작성 방법 (Fractal Convention) 파싱
- **방법**: 정의된 작성법 기반 관계 추출
- **결과**: Graph DB에 문서 관계 정보 저장

#### 4. Analysis System
- **목적**: Graph DB 기반 목적별 정보 조회
- **특징**: 필요한 정보만 선택적 파싱 및 조회
- **활용**: 맥락 수집 및 통합 정보 제공

#### 5. Fractal Convention
- **목적**: 일관된 작성 방식으로 정보 분할과 추론 용이
- **특징**: 구조화된 섹션으로 지식 정의 및 확장
- **활용**: 자동 분석 가능한 자기 설명적 문서

### Knowledge Management Workflow

```
1. 요구사항 발생
   ↓
2. docs/feature/ 에 문서 작성 (Fractal)
   ↓ (Parent, Dependencies, Children 관계 정의)
3. src/ 에 코드 구현
   ↓ (docs와 1:1 매핑)
4. tests/ 에 테스트 작성
   ↓ (feature → code → test 연계)
5. Graph DB에 관계 저장
   ↓ (Code Parser + Docs Parser)
6. 분석 시스템으로 맥락 수집
   ↓ (필요한 정보만 조회)
7. 문서 업데이트 및 점진적 개선
   ↓ (SSOT 유지, 관계 추론)
```

이 시스템은 **분할된 구현에도 기능이 원활하게 합쳐지도록** 하며, **참조한 지식을 포함해서 한 눈에 보이도록** 하는 것이 목표입니다.

---

## 문서 구조 원칙

> **📚 출처**: [Documentation Hub](/docs/README.md)

### 지식 관리 원칙

이 프로젝트는 **docs-code 1:1 매핑** 원칙을 따릅니다:
- **docs/**: 의사결정 과정, 요구사항, 히스토리 문서화
- **src/**: 문서화된 설계의 구현
- **관계**: Fractal Document Structure로 명시적 관계 표현

### Docs-Code Mapping

| Documentation | Implementation | Relationship |
|---------------|----------------|--------------|
| [nextFractal/](./nextFractal/) | - | **Knowledge Base** - Fractal 문서 시스템 정의 |
| [04-core-systems/](./04-core-systems/) | [src/core/](../src/core/), [src/parsers/](../src/parsers/), [src/queries/](../src/queries/) | **1:1** - 핵심 시스템 설계 및 구현 |
| [05-advanced-features/](./05-advanced-features/) | [src/namespace/](../src/namespace/), [src/scenarios/](../src/scenarios/), [src/performance/](../src/performance/) | **1:1** - 고급 기능 설계 및 구현 |
| [03-api-reference/](./03-api-reference/) | [src/api/](../src/api/) | **1:1** - API 명세 및 구현 |
| [06-development/](./06-development/) | [tests/](../tests/), [scripts/](../scripts/) | **Supporting** - 개발 프로세스 및 도구 |
| [07-specifications/](./07-specifications/) | - | **Reference** - 기술 명세 및 규격 |
| [08-reference/](./08-reference/) | - | **Reference** - 용어 정의 및 참조 |

### 5-Layer Project Structure

이 프로젝트는 5가지 계층으로 구성됩니다:

1. **specs/**: 개발 환경 정의 (CICD, 도구 선택) → scripts/와 연계
2. **docs/**: 지식 베이스 + 기능 문서 (src/와 1:1 매핑)
3. **src/**: 구현 코드 (docs/와 1:1 매핑)
4. **tests/**: 검증 (feature → code → test 흐름)
5. **scripts/**: 개발 환경 관리 (specs/와 연계)

---

## Fractal 컨벤션

> **📚 출처**: [Fractal Document System](/docs/nextFractal/README.md)

### Fractal Document Structure란?

Self-similar document system with explicit dependency tracking.

Key concepts:
- Hierarchical detail: General above, specific below
- Symbol points: Abstraction levels for comprehension
- Dynamic evolution: Refactor documents like code

---

## 파일 넘버링 컨벤션

> **📚 출처**: [fractal-numbering-convention](/docs/nextFractal/conventions/04-numbering-convention.md)

### 파일 넘버링 컨벤션

프랙탈 문서 시스템에서 **파일명 넘버링**은 문서 간 계층 구조를 명확히 표현하고, 파일시스템 정렬 순서가 논리적 순서와 일치하도록 보장합니다.

**핵심 원칙**:
- 넘버링으로 parent-child 관계 표현
- 파일시스템 정렬 = README.md Children 섹션 순서
- 최대 3단계 깊이 (`XX-YY-ZZ`)
- 더 깊어지면 폴더 분리

### 넘버링 형식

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

### 깊이 제한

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

### 규칙 요약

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

---

## Frontmatter 작성

> **📚 출처**: `generated`

### 필수 필드

#### rdfId
```yaml
rdfId: dependency-linker/docs/path/to/document.md
```
- **형식**: `project-name/relative-path-from-root`
- **목적**: RDF 기반 노드 식별, Graph DB 통합

#### id
```yaml
id: documentation-management-guide
```
- **형식**: kebab-case
- **목적**: 문서 고유 식별자

#### type
```yaml
type: guide
```
- **가능 값**: `guide`, `specification`, `reference`, `example`, `index`, `catalog`, `architecture`

#### status
```yaml
status: stable
```
- **가능 값**: `stable`, `active`, `draft`, `deprecated`, `archived`

#### version
```yaml
version: 1.0.0
```
- **형식**: Semantic Versioning (MAJOR.MINOR.PATCH)
- **목적**: 변경 이력 추적, 호환성 관리

---

## 관계 태그 사용

> **📚 출처**: [프랙탈 Core 시스템](/docs/nextFractal/core/README.md)

**문서**: [tags/README.md](./01-tags/README.md)

**목적**: 문서 간 관계를 명시적으로 표현

**15개 등록 태그**:

#### Core Tags (핵심 구조)
- `Parent` (1) - 상위 문서
- `Children` (0..N) - 하위 문서
- `Dependencies` (0..N) - 의존 관계

#### Extended Tags (확장 관계)
- `Tests` (0..N) - 테스트 코드
- `Examples` (0..N) - 사용 예시
- `Implements` (0..N) - 구현체
- `Origin` (0..N) - 출처
- `References` (0..N) - 참조 자료

#### Feature Specification Tags
- `Specifications` (0..N) - 상세 명세
- `UseCases` (0..N) - 사용 사례
- `Requirements` (0..N) - 요구사항
- `API` (0..N) - API 문서

#### Sibling Tags (형제 관계)
- `Siblings.Before` (0..N) - 이전 단계
- `Siblings.After` (0..N) - 다음 단계
- `Siblings.Related` (0..N) - 관련 문서

**사용 예시**:
```markdown
# Parent #Parent
* [Overview](../overview.md) @type:guide

# Children #Children
* [Symbol System](./02-symbol-system.md) @type:feature

# Dependencies #Dependencies
* [Parser System](./parser/document-analyzer.md) @type:specification !required
```

---

## 베스트 프랙티스

> **📚 출처**: `generated`

### 1. 문서 이름 규칙

**파일명**:
- kebab-case 사용: `document-management.md`
- 명확하고 설명적
- 짧고 간결: 50자 이내

**제목**:
- Title Case 또는 한글
- 파일명과 일치하도록 권장

### 2. 링크 작성

**상대 경로 사용**:
```markdown
✅ [Document](./document.md)
✅ [Document](../parent/document.md)
❌ [Document](/absolute/path/document.md)
```

### 3. 명시적 관계 표현

```markdown
# ❌ 나쁜 예
"이 문서는 Parser 시스템에 의존합니다."

# ✅ 좋은 예
# Dependencies #Dependencies
* [Parser System](../core/parser-system.md) @type:specification !required
```

---

## 추출 정보

**추출 날짜**: 2025-10-14
**추출 소스**: CLAUDE.md, docs/README.md, docs/nextFractal/README.md, docs/nextFractal/conventions/04-numbering-convention.md, generated, docs/nextFractal/core/README.md
**총 섹션 수**: 7개

---

*Last Updated: 2025-10-14*
*Version: 1.0.0*
*Status: stable*
*Generated by: extract-documentation-conventions.ts*
