---
rdfId: dependency-linker/docs/nextFractal/glossary/usage-guide.md
id: glossary-usage-guide
type: guide
status: stable
version: 2.1.0
---

# Usage Guide - 용어집 사용 가이드

프랙탈 용어집을 효과적으로 사용하고 새 용어를 추가하는 방법을 설명합니다.

## Parent #Parent

* [Fractal Glossary Index](./README.md) @type:reference !required - 용어집 진입점

---

## 용어 검색하기

### Alias로 검색 (한글)
```bash
"프랙탈 문서" → ./01-core/fractal-document.md
"양방향 일관성" → ./04-validation/bidirectional-consistency.md
```

### Alias로 검색 (영문)
```bash
"Fractal Doc" → ./01-core/fractal-document.md
"Two-way Consistency" → ./04-validation/bidirectional-consistency.md
```

### 약어로 검색
```bash
"FDA" → ./03-parser/document-analyzer.md
"VR" → ./04-validation/validation-rule.md
"DR" → ./03-parser/document-relationships.md
```

### Symbol로 검색
```bash
"@type" → ./05-metadata/type-annotation.md
"#relation" → ./05-metadata/relation-annotation.md
"!strength" → ./05-metadata/strength-annotation.md
"@external" → ./05-metadata/external-annotation.md
```

---

## Domain별 탐색

### 핵심 개념만 보기
```bash
ls ./01-core/
```

**결과**: Fractal Document, Frontmatter, Heading Tag, Root Document, Relationship Tag

### 관계 태그만 보기
```bash
ls ./02-tags/
```

**결과**: 15개 관계 태그 (Parent, Children, Dependencies, ...)

### 파서 시스템만 보기
```bash
ls ./03-parser/
```

**결과**: FractalDocumentAnalyzer, FractalHeadingTagParser, FractalRelationshipConfig, DocumentRelationships

### 검증 규칙만 보기
```bash
ls ./04-validation/
```

**결과**: Validation Rule, Parent Required, No Circular Dependencies, Cardinality, Bidirectional Consistency, Circular Dependency

### 메타데이터만 보기
```bash
ls ./05-metadata/
```

**결과**: Type Annotation, Relation Annotation, Strength Annotation, External Annotation, Relationship Metadata

---

## 새 용어 추가하기

### Step 1: 적절한 디렉토리 선택

**개념 용어**:
- 핵심 개념 → `01-core/`
- 관계 태그 → `02-tags/`

**코드 용어**:
- 파서 구현 → `03-parser/`
- 검증 구현 → `04-validation/`

**패턴 용어**:
- 메타데이터 → `05-metadata/`

### Step 2: 파일 생성

파일명: `term-name.md`

**예시**:
- `fractal-document.md`
- `parent-required.md`
- `type-annotation.md`

### Step 3: Frontmatter 작성

```yaml
---
id: term-[name]
type: glossary-term
glossary:
  nature: concept | code | rule
  domain: core | tag | parser | validation | metadata
  importance: essential | important | reference
  aliases:
    - 한글명
    - English Name
    - 약어
---
```

**예시 1 - 개념 용어**:
```yaml
---
id: term-fractal-document
type: glossary-term
glossary:
  nature: concept
  domain: core
  importance: essential
  aliases:
    - 프랙탈 문서
    - Fractal Doc
---
```

**예시 2 - 코드 용어**:
```yaml
---
id: term-document-analyzer
type: glossary-term
glossary:
  nature: code
  domain: parser
  importance: important
  aliases:
    - 프랙탈 문서 분석기
    - FDA
---
```

**예시 3 - 규칙 용어**:
```yaml
---
id: term-parent-required
type: glossary-term
glossary:
  nature: rule
  domain: validation
  importance: essential
  aliases:
    - 부모 필수 규칙
    - Parent Required Rule
---
```

### Step 4: 본문 작성

**필수 섹션**:
```markdown
## Definition

[용어의 정의]

## Related Terms

* [Related Term 1](./path/to/term.md) - 관계 설명
* [Related Term 2](./path/to/term.md) - 관계 설명
```

**선택 섹션 (코드인 경우)**:
```markdown
## Implementation

[구현 세부사항]

## Usage

[사용 예제]
```

**선택 섹션 (개념인 경우)**:
```markdown
## Examples

[개념 이해를 돕는 예제]
```

### Step 5: 색인 업데이트

**alias-index.md 업데이트**:
- 알파벳/한글 초성별 섹션에 별칭 추가
- 링크 정확성 확인

**category-index.md 업데이트**:
- 중요도(Essential/Important/Reference)에 따라 분류
- 적절한 서브카테고리에 추가

**domain-index.md 업데이트**:
- Domain별 섹션에 추가
- Nature별 섹션에 추가
- 통계 업데이트

**README.md 업데이트**:
- 통계 업데이트 (전체 용어 수)

---

## Best Practices

### 용어 정의 작성
- 명확하고 간결하게
- 다른 용어 참조 시 링크 포함
- 예제 제공 권장

### Alias 선택
- 영문, 한글, 약어 모두 포함
- 검색 가능성 고려
- 통용되는 표기 모두 포함

### 중요도 분류
- **Essential**: 시스템 이해의 필수 요소
- **Important**: 자주 사용되는 주요 개념
- **Reference**: 선택적으로 참고 가능한 용어

### Domain 분류
- **Core**: 시스템의 기본 개념
- **Tag**: 관계 태그 시스템
- **Parser**: 파싱 구현
- **Validation**: 검증 시스템
- **Metadata**: 메타데이터 시스템

### Nature 분류
- **Concept**: 개념적 정의와 원칙
- **Code**: 실제 구현 코드
- **Rule**: 검증 규칙

---

*Last Updated: 2025-10-14*
*Complete usage guide for Fractal Glossary*
