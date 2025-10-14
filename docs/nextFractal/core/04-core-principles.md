---
rdfId: dependency-linker/docs/nextFractal/core/core-principles.md
id: fractal-core-principles
type: guide
status: stable
version: 1.0.0
---

# 핵심 원칙 (Core Principles)

프랙탈 문서 시스템의 6가지 핵심 원칙을 설명합니다.

# Parent #Parent

* [Overview](../overview.md) @type:guide - 프랙탈 문서 구조 개요

# Dependencies #Dependencies

* [Symbol System](./02-symbol-system.md) @type:feature !required - 심볼 시스템
* [Hierarchy Management](./09-hierarchy-management.md) @type:feature !required - 계층 관리
* [Workflow](./05-workflow.md) @type:guide !required - 작업 흐름

# Siblings.Related #Siblings.Related

* [Template](./03-template.md) @type:template #relation:complementary - 문서 템플릿

# References #References

* [Fractal Geometry](https://en.wikipedia.org/wiki/Fractal) @external:reference - 프랙탈 기하학
* [Writing Principles](../../writing-principles.md) @type:guide !required - Doumont의 문서 작성 원칙

---

## 🔑 7가지 핵심 원칙

프랙탈 문서 시스템은 다음 7가지 원칙을 기반으로 합니다:

1. **자기 유사성** (Self-Similarity)
2. **계층적 구체화** (Hierarchical Refinement)
3. **심볼 중심** (Symbol-Centric)
4. **동적 계층 조정** (Dynamic Hierarchy)
5. **Lab-Symbol 흐름** (Lab-Symbol Flow)
6. **명시적 의존성** (Explicit Dependency)
7. **간결성과 명확성** (Conciseness & Clarity) - Doumont 원칙

---

## 1. 자기 유사성 (Self-Similarity)

### 원칙
모든 컨테이너는 동일한 구조를 가집니다.

### 구조

```
Container (Depth N):
├── 기본 레이어 (문서 타입별)
│   ├── contracts.md
│   ├── types.md
│   ├── functions.md
│   └── symbol.md (자동 생성)
└── 하위 컨테이너 (필요시)
    ├── sub-container-1/
    └── sub-container-2/
```

### 적용

**Root 레벨**:
```
project/
├── contracts.md
├── types.md
├── functions.md
├── symbol.md
└── auth/          # 하위 컨테이너
```

**Sub 레벨** (auth/):
```
auth/
├── contracts.md   # 동일한 구조
├── types.md
├── functions.md
├── symbol.md
└── advanced/      # 더 하위 컨테이너
```

### 가치

- **예측 가능성**: 어떤 깊이에서도 구조가 동일
- **학습 용이성**: 한 번 배우면 모든 레벨에 적용
- **도구 지원**: 자동화 도구가 구조를 예측 가능

---

## 2. 계층적 구체화 (Hierarchical Refinement)

### 원칙
하위로 갈수록 구체적, 상위로 갈수록 포괄적입니다.

### 계층

```
포괄적 (Why, What)
    ↓
구체적 (How, Detail)
    ↓
심볼 포인트 (Implementation)
```

### 예시

**Level 1: 포괄적** (system/)
```markdown
# 인증 시스템

사용자 신원을 확인하는 시스템입니다.

**목적**: 보안 강화
**범위**: 로그인, 토큰 관리, 세션
```

**Level 2: 구체적** (system/auth/)
```markdown
# 로그인 프로세스

사용자가 credentials를 제공하여 인증받는 과정입니다.

**단계**:
1. 입력 수집
2. 검증
3. 토큰 발급
```

**Level 3: 심볼 포인트** (system/auth/login/)
```markdown
## ValidateCredentials

credentials를 검증하는 함수입니다.

**파라미터**:
- `username`: 사용자명
- `password`: 비밀번호

**반환**: `ValidationResult`
```

### 가치

- **점진적 이해**: 상위부터 시작해 필요한 만큼만 깊이 탐색
- **맥락 유지**: 상위 문서가 맥락을 제공
- **효율적 탐색**: 불필요한 세부사항 회피

---

## 3. 심볼 중심 (Symbol-Centric)

### 원칙
이해하기 좋은 추상화 수준 = 심볼 포인트입니다.

### 개념

```
문서 → 심볼 노출 → 다른 문서에서 참조
```

### 심볼의 역할

| 역할 | 설명 | 예시 |
|------|------|------|
| **정의** | 개념이나 구현을 명시적으로 정의 | `## User` |
| **노출** | Heading을 통해 심볼로 노출 | `[User](./types.md#user)` |
| **참조** | 다른 문서에서 링크로 참조 | Dependencies 섹션 |
| **추적** | symbol.md에서 자동 인덱싱 | 전체 심볼 목록 |

### 예시

**정의** (types.md):
```markdown
## User

사용자 엔티티입니다.

### 필드
- `id`: 고유 식별자
- `name`: 사용자명
```

**참조** (functions.md):
```markdown
## createUser

**의존성**:
- [User](./types.md#user) - 생성할 타입
```

### 가치

- **명시적**: 모든 개념이 심볼로 명확히 정의
- **추적 가능**: 심볼 사용처를 쉽게 추적
- **재사용**: 심볼을 여러 곳에서 재사용

---

## 4. 동적 계층 조정 (Dynamic Hierarchy)

### 원칙
재사용성에 따라 계층을 조정합니다.

### 흐름

```
특정 컨테이너 내 심볼
    ↓ (재사용성 증가)
상위 컨테이너로 이동
    ↓ (더 넓은 재사용)
공유 영역으로 이동
```

### 재사용 패턴

| 사용 범위 | 위치 | 접근 경로 |
|----------|------|----------|
| 단일 파일 | 같은 파일 | 내부 참조 |
| 단일 Feature | feature/ | `./symbol` |
| 여러 Feature | features/shared/ | `../shared/symbol` |
| 전체 프로젝트 | shared/ | `../../shared/symbol` |

### 이동 예시

**Before**:
```
feature-a/
├── types.md
│   ## ValidationResult    # feature-a 전용
```

**After** (feature-b에서도 사용):
```
shared/
├── types.md
│   ## ValidationResult    # 공유

feature-a/
└── functions.md
    Uses: [ValidationResult](../shared/types.md#validationresult)
```

### 가치

- **적응적**: 사용 패턴에 따라 구조 진화
- **최적화**: 항상 적절한 계층에 위치
- **유지보수**: 변경 영향 범위 최소화

---

## 5. Lab-Symbol 흐름 (Lab-Symbol Flow)

### 원칙
탐색 → 안정화 → 인덱스화 흐름을 따릅니다.

### 프로세스

```
contracts.md
├── ## SymbolA #labs    # 1. 실험 및 탐색
├── ## SymbolB          # 2. 안정화된 구현
    ↓
symbol.md (자동 생성)   # 3. 전체 심볼 인덱스
    ↓ (기능 고도화 필요시)
sub-feature/            # 4. 새로운 심볼 포인트들
```

### 단계별 상태

| 단계 | 상태 | 표시 | 설명 |
|------|------|------|------|
| 1 | 탐색 | `#labs` | 여러 대안 검토 중 |
| 2 | 안정화 | 태그 없음 | 방식 확정, 구현 완료 |
| 3 | 인덱싱 | symbol.md | 전체 심볼 추적 |
| 4 | 확장 | 하위 폴더 | 기능 고도화 |

### 생명주기

```
생성 (#labs) → 탐색 → 안정화 → 사용 → (재사용 증가) → 계층 상승
```

### 가치

- **명확한 상태**: Labs/Stable로 상태 구분
- **체계적 진화**: 탐색부터 안정화까지 체계적
- **자동 추적**: symbol.md로 자동 인덱싱

---

## 6. 명시적 의존성 (Explicit Dependency)

### 원칙
모든 의존성은 명시적으로 문서화합니다.

### 형식

```markdown
# Dependencies #Dependencies

* [SymbolA](path#symbol) @type:interface !required - 역할 설명
* [SymbolB](path#symbol) @type:utility !optional - 역할 설명
```

### 메타데이터

| 패턴 | 의미 | 예시 |
|------|------|------|
| `@type:value` | 타입 지정 | `@type:interface` |
| `!strength` | 강도 표시 | `!required` |
| `@external:domain` | 외부 리소스 | `@external:api` |

### 강도 레벨

| 강도 | 의미 | 사용 시점 |
|------|------|----------|
| `!required` | 필수 | 없으면 동작 불가 |
| `!recommended` | 권장 | 없어도 동작하지만 권장 |
| `!optional` | 선택 | 추가 기능용 |

### 예시

```markdown
# Dependencies #Dependencies

* [User Type](./types.md#user) @type:interface !required - 사용자 엔티티
* [JWT Library](https://jwt.io) @external:library !required - 토큰 라이브러리
* [Logger](../core/logger.md) @type:utility !recommended - 로깅
* [Metrics](../observability/metrics.md) @type:service !optional - 메트릭
```

### 가치

- **투명성**: 모든 의존성이 명확
- **추적성**: 의존성 그래프 자동 생성
- **유지보수**: 변경 영향 분석 용이
- **문서화**: 역할과 강도 명시

---

## 7. 간결성과 명확성 (Conciseness & Clarity)

### 원칙
문서는 독자의 인지 부하를 최소화하도록 작성합니다.

### 출처
Jean-luc Doumont의 "Trees, maps, and theorems" 원칙을 따릅니다. 상세 내용은 [Writing Principles](../../writing-principles.md) 참조.

### 핵심 규칙

**1. Simplicity (간결성)**
```markdown
❌ "이 문서는 프랙탈 구조를 활용하여 문서화를 진행하는 방법을 설명합니다"
✅ "프랙탈 문서 작성법을 설명합니다"

❌ "in order to understand the system"
✅ "to understand the system"
```

**2. Clarity (명확성)**
```markdown
❌ "This can cause problems"
✅ "Missing parent links cause validation errors"

❌ "It handles both cases"
✅ "The parser handles inline and block tags"
```

**3. Structure (구조)**
- 계층적 조직 (Hierarchical organization)
- 헤딩으로 구조 표현
- 최대 3단계 깊이 권장

**4. Precision (정확성)**
```markdown
❌ "uses" → ✅ "parses", "validates", "extracts"
❌ "handles" → ✅ "processes", "analyzes", "transforms"
❌ "This is powerful" → ✅ "This reduces validation time by 40%"
```

**5. Examples (예제)**
- **계획 단계**: 예제로 요구사항 명확화
- **구현 단계**: 코드와 테스트가 예제 대체
- **유지보수 단계**: 예제 삭제, 코드/테스트 링크

### 적용 기준

#### ✅ 좋은 문서 (Good)
```markdown
## Document Analysis

프랙탈 문서를 분석하여 관계와 구조를 추출합니다.

### Usage

\`\`\`bash
npm run cli -- fractal --analyze docs/guide.md
\`\`\`

검증 결과 + 관계 그래프를 함께 출력합니다.
```

**특징**:
- 간결한 설명 (한 문장)
- 명확한 명령어 (실제 사용법)
- 최소한의 예제 (출력 설명)

#### ❌ 나쁜 문서 (Bad)
```markdown
## Document Analysis

Document Analysis 도구는 프랙탈 문서를 분석하여 다음 정보를 추출합니다:

- 📊 **관계 추출**: Parent, Children, Dependencies, Siblings, References 등 15개 관계
- 📋 **메타데이터**: @type, !strength, #relation, @external 어노테이션
- 🔍 **섹션 구조**: Fractal 태그 기반 섹션 추출
- 📈 **그래프 생성**: 문서 간 의존성 그래프

### 단일 파일 분석

\`\`\`bash
fractal-doc analyze <file-path>
\`\`\`

**출력 예시**:
\`\`\`
Document: user-guide
Type: guide
Status: stable

🔼 Parent:
  - Overview (../overview.md)

📦 Children:
  - Getting Started (./getting-started.md)
  - Advanced Topics (./advanced.md)
...
\`\`\`

### 디렉토리 분석
...
```

**문제점**:
- 장황한 설명 (불릿 4개)
- 가상의 명령어 (실제로 없음)
- 긴 출력 예제 (실행하면 확인 가능)
- 중복된 섹션 (디렉토리 분석도 같은 패턴 반복)

### 문서 간소화 프로세스

**Before (215 lines)**:
- Features 섹션 (4개, 각 10-20줄)
- API Usage 섹션 (TypeScript 예제)
- Output Format 섹션 (JSON 예제)
- 상세한 출력 예시

**After (92 lines, 57% 감소)**:
- Overview (핵심 3줄)
- Usage (실제 명령어만)
- Output Example (간략한 예시)

**삭제 기준**:
- API Usage → 구현 코드 참조로 대체
- 상세 출력 → 실제 실행으로 확인
- Features 설명 → Overview로 통합

### 가치

- **효율성**: 2분 내 독해 완료
- **정확성**: 불필요한 단어 제거
- **유지보수성**: 코드 변경 시 문서 수정 최소화
- **실용성**: 실제 작동하는 명령어만 문서화

---

## 🎯 원칙의 통합

### 상호 작용

6가지 원칙은 독립적이지 않고 서로 강화합니다:

```
자기 유사성 → 예측 가능한 구조
    ↓
계층적 구체화 → 적절한 추상화 수준
    ↓
심볼 중심 → 명확한 개념 정의
    ↓
동적 계층 조정 → 적응적 진화
    ↓
Lab-Symbol 흐름 → 체계적 관리
    ↓
명시적 의존성 → 투명한 관계
```

### 실천 방법

**일상적 적용**:
1. 문서 작성 시 템플릿 사용 (자기 유사성)
2. 상위부터 작성 (계층적 구체화)
3. Heading으로 심볼 정의 (심볼 중심)
4. 재사용 발견 시 계층 상승 (동적 조정)
5. `#labs` 태그 활용 (Lab-Symbol 흐름)
6. Dependencies 섹션 작성 (명시적 의존성)

---

## CoreValues #CoreValues

### 예측 가능성
원칙을 따르면 어떤 문서든 구조를 예측할 수 있습니다.

### 확장성
원칙이 모든 계층에 동일하게 적용되어 무한히 확장 가능합니다.

### 유지보수성
명시적 구조와 의존성으로 변경이 쉽습니다.

### 진화 가능성
동적 조정과 Labs 흐름으로 지속적으로 개선됩니다.

---

## 🌟 철학

**"원칙은 규칙이 아니라 가이드입니다"**

원칙은 **왜** 이렇게 해야 하는지 설명합니다.
규칙은 **어떻게** 해야 하는지 지시합니다.

프랙탈 문서 시스템의 원칙은:
- **강제가 아닌 가이드**
- **이해를 돕는 철학**
- **적응 가능한 방향성**

상황에 따라 원칙을 적절히 적용하되,
**왜 그런 원칙이 있는지 이해**하는 것이 중요합니다.

---

*Last Updated: 2025-10-13*
