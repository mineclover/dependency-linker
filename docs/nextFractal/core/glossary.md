---
rdfId: dependency-linker/docs/nextFractal/core/glossary.md
id: fractal-core-glossary
type: reference
status: stable
version: 1.0.0
---

# 프랙탈 문서 시스템 핵심 용어집 (Legacy)

**⚠️ 주의**: 이 문서는 레거시 용어집입니다. 새로운 **문서 단위 용어집**이 운영 중입니다.

**새 용어집**: [📖 Glossary](../glossary/README.md) - 각 용어가 독립 문서, Alias 시스템 지원

---

프랙탈 문서 시스템에서 사용되는 핵심 개념과 용어의 정의입니다. (참고용)

# Parent #Parent

* [Core README](./README.md) @type:architecture - 코어 시스템 개요

# Siblings.Related #Siblings.Related

* [New Glossary](../glossary/README.md) @type:reference !required - 새 용어집 (문서 단위, Alias 지원)
* [Glossary System](./glossary-system.md) @type:specification - 용어집 시스템 명세
* [Tag System](./tags/README.md) @type:specification - 태그 시스템 명세
* [Validation Rules](./tags/validation-rules.md) @type:specification - 검증 규칙 명세

---

## 📚 목차

- [문서 구조](#문서-구조)
- [관계 태그](#관계-태그)
- [메타데이터](#메타데이터)
- [검증 시스템](#검증-시스템)
- [파서 시스템](#파서-시스템)

---

## 문서 구조

### Fractal Document (프랙탈 문서)
**정의**: 명시적 관계 태그를 사용하여 다른 문서와의 연결을 자체적으로 표현하는 마크다운 문서

**특징**:
- Frontmatter로 메타데이터 정의
- Heading 태그로 관계 표현
- 자기 설명적 (Self-describing)

**예시**:
```markdown
---
id: example-doc
type: specification
---

# Example Document

# Parent #Parent
* [Core System](../core.md)

# Children #Children
* [Detail 1](./detail1.md)
```

---

### Frontmatter (프론트매터)
**정의**: 문서 상단의 YAML 형식 메타데이터 블록

**필수 필드**:
- `id`: 문서 고유 식별자
- `type`: 문서 타입 (specification, implementation, guide, etc.)

**선택 필드**:
- `status`: 문서 상태 (draft, stable, deprecated)
- `version`: 문서 버전 (semver)
- `root`: Root 문서 여부 (true/false)
- `tags`: 문서 태그 배열

**예시**:
```yaml
---
id: parser-spec
type: specification
status: stable
version: 1.0.0
tags: ["parser", "core"]
---
```

---

### Root Document (루트 문서)
**정의**: Parent가 없는 최상위 문서

**특징**:
- Frontmatter에 `root: true` 표시
- `parent-required` 검증 규칙 예외
- 보통 시스템/카테고리의 최상위 README

**예시**:
```yaml
---
id: documentation-root
root: true
---
```

---

### Leaf Document (말단 문서)
**정의**: Children이 없는 최하위 문서

**특징**:
- 계층 구조의 끝
- 더 이상 분해되지 않는 단위
- 구체적인 구현이나 상세 명세

---

## 관계 태그

### Relationship Tag (관계 태그)
**정의**: 문서 간의 연결 관계를 명시적으로 표현하는 태그 시스템

**총 15개 태그**: Parent, Children, Dependencies, Tests, Examples, Implements, Siblings.Before, Siblings.After, Siblings.Related, Origin, References, Specifications, UseCases, Requirements, API

**표현 방식**: 마크다운 헤딩 + 해시태그 형식 (Heading Tag)

**목적**: 문서 간 관계를 자기 설명적(Self-describing)으로 표현

**카테고리**:
1. **Hierarchical (계층)**: Parent, Children
2. **Dependency (의존)**: Dependencies, Implements
3. **Validation (검증)**: Tests, Examples
4. **Siblings (형제)**: Siblings.Before, Siblings.After, Siblings.Related
5. **Feature Specification (기능 명세)**: Specifications, UseCases, Requirements, API
6. **Source Tracking (출처 추적)**: Origin, References

---

### Heading Tag (헤딩 태그)
**정의**: 관계 타입을 나타내는 마크다운 헤딩 + 해시태그 형식 (Relationship Tag의 구문 표현)

**형식**: `# [Title] #[TagName]`

**예시**:
```markdown
# Parent #Parent
# Children #Children
# Dependencies #Dependencies
```

---

### Relationship Type (관계 타입)
**정의**: 문서 간 연결의 종류를 나타내는 분류

**카테고리**:
1. **Hierarchical (계층)**: Parent, Children
2. **Dependency (의존)**: Dependencies, Implements
3. **Validation (검증)**: Tests, Examples
4. **Siblings (형제)**: Siblings.Before, Siblings.After, Siblings.Related
5. **Feature Specification (기능 명세)**: Specifications, UseCases, Requirements, API

---

### Parent (부모)
**정의**: 현재 문서의 상위 문서 (계층 구조)

**카디널리티**: 1 (정확히 1개, Root 제외)

**규칙**:
- 단일 부모 원칙
- 순환 참조 금지
- Root 문서는 Parent 없음

**vs Dependencies**: Parent는 계층(part-of), Dependencies는 의존성(depends-on)

---

### Children (자식)
**정의**: 현재 문서의 하위 문서 (계층 구조)

**카디널리티**: 0..N (무제한)

**규칙**:
- 깊이 제한 없음
- 순환 참조 금지
- 양방향 일관성 (자식이 부모를 Parent로 참조)

**목적**: 문서 분해, 상세화, 하위 주제 구성

---

### Dependencies (의존성)
**정의**: 현재 문서를 이해/구현하기 위해 필요한 선행 지식 문서

**카디널리티**: 0..N

**규칙**:
- 순환 의존 금지
- 강도 표시 가능 (!required, !recommended, !optional)
- 외부 의존성 지원 (@external:domain)

**vs Parent**: Dependencies는 기능적 의존성, Parent는 구조적 계층

---

### Tests (테스트)
**정의**: 현재 문서가 명세하는 기능의 테스트 코드/문서

**카디널리티**: 0..N

**대상**: 주로 specification, implementation 타입 문서

**목적**: 명세 검증, 동작 확인, 회귀 방지

---

### Examples (예시)
**정의**: 현재 문서 내용의 사용 예시 및 데모

**카디널리티**: 0..N

**대상**: 모든 문서 타입

**목적**: 이해 촉진, 실전 적용 가이드

---

### Implements (구현)
**정의**: 현재 명세를 실제로 구현한 코드/시스템

**카디널리티**: 0..N

**대상**: 주로 specification 타입 문서

**흐름**: Specification → Implements → Tests

---

### Siblings.Before / After (형제 - 순서)
**정의**: 같은 Parent 하에서 순서 관계를 가진 형제 문서

**카디널리티**: 0..N

**목적**: 학습 경로, 단계별 가이드, 순차적 진행

**관계**: Before ← Current → After

---

### Siblings.Related (형제 - 관련)
**정의**: 같은 Parent 하에서 관련된 형제 문서

**카디널리티**: 0..N

**목적**: 같은 도메인, 대안 접근, 비교 대상

**메타데이터**: `#relation:complementary`, `#relation:alternative`

---

### Origin (출처)
**정의**: 문서의 지적 출처, 근거, 또는 영감을 제공한 원천

**카디널리티**: 0..N

**대상**: 학술 문서, 표준 기반 문서, 연구 문서

**목적**: 추적 가능성, 신뢰성 보장, 인용 관계 명시

**메타데이터**: `@external:paper`, `@external:rfc`, `@external:book`, `@external:blog`, etc.

**vs References**: Origin은 직접적 출처 (1차 자료), References는 참고 자료 (2차 자료)

---

### References (참고 자료)
**정의**: 추가 읽을거리, 보완 문서, 관련 자료

**카디널리티**: 0..N

**대상**: 모든 문서 타입

**목적**: 추가 학습, 상세 정보, 관련 맥락 제공

**메타데이터**: `@external:documentation`, `@external:tutorial`, `@external:api`, `@external:video`, etc.

**vs Origin**: References는 참고 자료 (2차 자료), Origin은 직접적 출처 (1차 자료)

---

### Specifications (명세)
**정의**: 기능의 상세한 명세 문서

**카디널리티**: 0..N

**대상**: 주로 feature, architecture 타입 문서

**vs Requirements**: Requirements는 "무엇을", Specifications는 "어떻게"

---

### UseCases (유스케이스)
**정의**: 사용 사례 및 시나리오 문서

**카디널리티**: 0..N

**대상**: 주로 feature, guide 타입 문서

**vs Examples**: UseCases는 시나리오 중심, Examples는 코드 중심

**추적성**: UseCases가 있으면 Requirements도 있어야 함

---

### Requirements (요구사항)
**정의**: 기능 요구사항 문서

**카디널리티**: 0..N

**대상**: feature 타입 문서는 필수

**분류**: Business Requirements, User Requirements, Functional Requirements, Non-Functional Requirements

---

### API (API 문서)
**정의**: API 인터페이스 명세 문서

**카디널리티**: 0..N

**대상**: api-server, api-system 태그가 있는 문서는 필수

**vs Specifications**: API는 외부 인터페이스, Specifications는 내부 동작

---

## 메타데이터

### Relationship Metadata (관계 메타데이터)
**정의**: 관계 항목에 추가되는 속성 정보

**종류**:
1. `@type:value` - 문서 타입
2. `#relation:value` - 관계 특성
3. `!strength` - 의존성 강도
4. `@external:domain` - 외부 도메인
5. `- description` - 설명

**예시**:
```markdown
* [Parser](./parser.md) @type:specification !required #relation:core - 파서 명세
```

---

### @type (타입 어노테이션)
**정의**: 링크 대상의 문서 타입을 명시

**값**: specification, implementation, guide, test, example, architecture, etc.

**목적**: 링크 대상의 성격 파악, 필터링, 분류

---

### #relation (관계 어노테이션)
**정의**: 관계의 특성을 명시

**값**: core, complementary, alternative, inverse, etc.

**목적**: 관계의 의미적 특성 표현

---

### !strength (강도 어노테이션)
**정의**: Dependencies의 중요도 표시

**값**:
- `!required`: 필수 의존성 (없으면 이해/구현 불가)
- `!recommended`: 권장 의존성 (있으면 더 좋음)
- `!optional`: 선택 의존성 (참고 자료)

**기본값**: optional (명시 안 하면)

---

### @external (외부 어노테이션)
**정의**: 외부 도메인/시스템의 리소스임을 표시

**형식**: `@external:domain`

**예시**:
- `@external:specification` - 외부 명세
- `@external:library` - 외부 라이브러리
- `@external:api` - 외부 API

---

## 검증 시스템

### Validation Rule (검증 규칙)
**정의**: 문서 구조/관계의 품질을 자동으로 확인하는 규칙

**구성**:
- `name`: 규칙 이름
- `check`: 검증 함수
- `message`: 에러/경고 메시지
- `level`: 심각도 (error, warning)
- `enabled`: 활성화 여부

**총 10개 규칙** (100% 구현 완료)

---

### Cardinality (카디널리티)
**정의**: 관계의 허용 개수

**값**:
- `1`: 정확히 1개 (예: Parent)
- `0..1`: 0개 또는 1개
- `N`: 1개 이상
- `0..N`: 0개 이상

**검증**: parent-single 규칙으로 단일 Parent 강제

---

### Bidirectional Consistency (양방향 일관성)
**정의**: Parent-Children 관계의 양쪽 일치 여부

**검증 내용**:
1. Children이 Parent를 참조하는지
2. Parent가 Children을 포함하는지

**규칙**: children-parent-consistency (고급 검증)

---

### Circular Dependency (순환 의존성)
**정의**: 의존성 그래프에서 사이클이 발생하는 상태

**예시**: A → B → C → A

**검출 알고리즘**: DFS (Depth-First Search)

**규칙**: no-circular-dependencies (고급 검증)

---

### Validation Context (검증 컨텍스트)
**정의**: 고급 검증 규칙 실행에 필요한 추가 정보

**구성**:
- `currentFilePath`: 현재 문서 경로
- `currentRelationships`: 현재 문서 관계
- `currentMetadata`: 현재 문서 메타데이터
- `documentLoader`: 문서 로더 함수
- `documentGraph`: 전체 문서 그래프

**용도**: 파일 시스템 접근, 그래프 분석

---

### Document Loader (문서 로더)
**정의**: 파일 경로로 문서를 비동기 로드하는 함수

**시그니처**: `(filePath: string) => Promise<{relationships, metadata} | null>`

**용도**: 양방향 일관성 검증 시 다른 문서 로드

---

### Document Graph (문서 그래프)
**정의**: 모든 문서와 관계를 노드-엣지로 표현한 그래프

**구조**: `Map<filePath, DocumentNode>`

**용도**: 순환 의존성 검출, 전체 구조 분석

---

## 파서 시스템

### FractalDocumentAnalyzer (문서 분석기)
**정의**: 프랙탈 문서를 파싱하고 관계를 추출하는 핵심 클래스

**기능**:
- Frontmatter 추출
- 관계 태그 파싱
- 검증 규칙 실행
- 결과 구조화

**출력**: `FractalAnalysisResult`

---

### FractalHeadingTagParser (헤딩 태그 파서)
**정의**: 마크다운에서 Heading 태그를 추출하는 파서

**기능**:
- 헤딩 + 해시태그 패턴 인식
- 코드 펜스 내부 무시
- 섹션 추출

**패턴**: `^(#{1,6})\s+(.+?)\s+#(\S+)\s*$`

---

### FractalRelationshipConfig (관계 설정)
**정의**: 관계 타입과 검증 규칙을 관리하는 설정 시스템

**관리 항목**:
- RelationshipTypeConfig (관계 타입 설정)
- MetadataParser (메타데이터 파서)
- ValidationRule (검증 규칙)

**특징**: 플러그인 방식으로 확장 가능

---

### RelationshipTypeConfig (관계 타입 설정)
**정의**: 관계 타입의 명세

**필드**:
- `field`: DocumentRelationships 필드명
- `tag`: Heading 태그명
- `cardinality`: 카디널리티
- `description`: 설명
- `required`: 필수 여부

---

### DocumentRelationships (문서 관계)
**정의**: 문서의 모든 관계를 담는 인터페이스

**필드** (15개):
```typescript
{
  parent: RelationshipItem[];
  children: RelationshipItem[];
  dependencies: RelationshipItem[];
  siblingsBefore: RelationshipItem[];
  siblingsAfter: RelationshipItem[];
  siblingsRelated: RelationshipItem[];
  origin: RelationshipItem[];
  implements: RelationshipItem[];
  references: RelationshipItem[];
  tests: RelationshipItem[];
  examples: RelationshipItem[];
  specifications: RelationshipItem[];
  useCases: RelationshipItem[];
  requirements: RelationshipItem[];
  api: RelationshipItem[];
}
```

---

### RelationshipItem (관계 항목)
**정의**: 개별 관계 링크의 정보

**필드**:
- `title`: 링크 텍스트
- `path`: 대상 경로
- `metadata`: 메타데이터 (type, relation, strength, etc.)
- `sourceLine`: 소스 라인 번호 (디버깅용)

---

### Section (섹션)
**정의**: Heading 태그로 구분된 문서의 한 구역

**필드**:
- `heading`: 헤딩 텍스트
- `tag`: 태그명
- `level`: 헤딩 레벨 (1-6)
- `content`: 섹션 내용
- `startLine`: 시작 라인
- `endLine`: 종료 라인

---

## 배치 분석

### Batch Analysis (배치 분석)
**정의**: 여러 문서를 한 번에 분석하여 그래프를 구축하는 과정

**스크립트**: `batch-fractal-validation.ts`

**기능**:
- 전체 문서 로드
- 문서 그래프 구축
- 순환 의존성 검출
- 통계 리포팅

---

### DocumentGraphBuilder (그래프 빌더)
**정의**: 문서 그래프를 구축하는 유틸리티 클래스

**메서드**:
- `addDocument()`: 문서 추가
- `getGraph()`: 그래프 가져오기
- `getStats()`: 통계 정보

---

## 문서 타입

### type: specification
**정의**: 기능/시스템의 명세 문서

**권장 태그**: Parent, Dependencies, Children, Tests, Examples, Implements

**검증**: specification-needs-tests (선택)

---

### type: implementation
**정의**: 실제 구현 코드/시스템 문서

**권장 태그**: Parent, Dependencies (Specifications 필수), Tests

**검증**: implementation-needs-specification (필수)

---

### type: feature
**정의**: 기능 문서

**권장 태그**: Parent, Requirements (필수), UseCases, Specifications

**검증**: feature-needs-requirements (필수)

---

### type: guide
**정의**: 사용 가이드 문서

**권장 태그**: Parent, Siblings.Before/After, Dependencies, Examples

---

### type: test
**정의**: 테스트 문서

**권장 태그**: Parent, Dependencies (테스트 대상 명세)

---

### type: architecture
**정의**: 아키텍처 문서

**권장 태그**: Parent, Children (시스템 구성 요소), Dependencies

---

## 검증 규칙 목록

### parent-required (⚠️ Warning)
Root 문서를 제외한 모든 문서는 Parent 필요

### parent-single (⚠️ Warning)
모든 문서는 정확히 1개의 Parent만 허용

### children-parent-consistency (⚠️ Warning)
Children이 Parent를 참조하고, Parent가 Children을 포함하는지 확인 (고급)

### no-circular-dependencies (❌ Error)
Dependencies와 Parent-Children에서 순환 참조 검출 (고급)

### feature-needs-requirements (⚠️ Warning)
type: feature 문서는 Requirements 필요

### api-system-needs-docs (❌ Error)
tags에 api-server/api-system 있으면 API 문서 필수

### specification-needs-tests (⚠️ Warning)
type: specification 문서는 Tests 권장 (선택)

### implementation-needs-specification (⚠️ Warning)
type: implementation 문서는 Specifications 필요

### usecase-needs-requirements (⚠️ Warning)
UseCases가 있으면 Requirements도 필요 (추적성)

### no-empty-relationships (⚠️ Warning)
관계가 전혀 없는 문서 방지 (선택)

---

## 약어 및 줄임말

| 약어 | 전체 이름 | 의미 |
|------|----------|------|
| FM | Frontmatter | 프론트매터 |
| RT | RelationshipType | 관계 타입 |
| RI | RelationshipItem | 관계 항목 |
| VC | ValidationContext | 검증 컨텍스트 |
| DG | DocumentGraph | 문서 그래프 |
| DL | DocumentLoader | 문서 로더 |
| FDA | FractalDocumentAnalyzer | 프랙탈 문서 분석기 |
| FRC | FractalRelationshipConfig | 프랙탈 관계 설정 |
| DFS | Depth-First Search | 깊이 우선 탐색 |

---

## 참고 자료

### 핵심 문서
- [Tag System README](./tags/README.md) - 전체 태그 시스템
- [Validation Rules](./tags/validation-rules.md) - 검증 규칙 상세
- [Parent Tag](./tags/parent.md) - Parent 태그 명세
- [Children Tag](./tags/children.md) - Children 태그 명세
- [Dependencies Tag](./tags/dependencies.md) - Dependencies 태그 명세

### 구현 파일
- `FractalDocumentAnalyzer.ts` - 문서 분석기
- `FractalRelationshipConfig.ts` - 관계 설정
- `FractalValidationContext.ts` - 검증 컨텍스트
- `FractalHeadingTagParser.ts` - 헤딩 태그 파서

---

*Last Updated: 2025-10-13*
