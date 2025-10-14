---
rdfId: dependency-linker/docs/nextFractal/conventions/implementation-reference.md
id: implementation-reference-convention
type: convention
status: stable
version: 1.0.0
---

# Implementation Reference Convention

**핵심 원칙**: 실제 구현이 있다면 구현된 코드를 참조하고, 문서에는 내용을 최소화한다.

## Parent #Parent

* [Conventions Overview](./README.md) @type:convention !required - 컨벤션 개요

## Dependencies #Dependencies

* [Entry Point-Knowledge Separation](./03-entrypoint-knowledge-separation.md) @type:convention !required - SSOT 원칙

---

## Overview #Overview

문서와 코드 사이의 중복을 제거하고 단일 진실 공급원(SSOT)을 유지하기 위한 컨벤션입니다.

**문제**: 구현 세부사항을 문서에 복제하면:
- 코드 변경 시 문서 업데이트 누락
- 문서와 코드 간 불일치
- 유지보수 비용 증가

**해결책**: 코드가 SSOT, 문서는 참조 + 맥락

---

## Core Principles #CorePrinciples

### 1. Code as SSOT

**구현이 존재하는 경우**:
- ✅ 코드가 단일 진실 공급원(Single Source of Truth)
- ✅ 문서는 참조(reference) + 맥락(context) + 의도(intent)
- ❌ 문서에 구현 세부사항 복제 금지

### 2. Documentation Focus

**문서의 역할**:
- **What**: 무엇을 하는가? (개요)
- **Why**: 왜 필요한가? (목적, 배경)
- **When**: 언제 사용하는가? (사용 시나리오)
- **Where**: 어디에 있는가? (구현 참조)

**코드의 역할**:
- **How**: 어떻게 구현되었는가? (상세 구현)

### 3. Minimal Duplication

**최소 중복 원칙**:
```markdown
# ❌ 나쁜 예: 구현 세부사항 복제
## parseHeadingTag Function

파라미터:
- line: string - 파싱할 라인
- lineNumber: number - 라인 번호

반환값:
- HeadingTag | null

구현 세부사항:
1. 라인에서 헤딩 레벨 추출 (# 개수)
2. 태그 패턴 매칭 (#Tag 형식)
3. 제목 텍스트 추출
...
(20줄 이상의 세부 구현 설명)

# ✅ 좋은 예: 참조 + 맥락
## parseHeadingTag Function

**목적**: 마크다운 라인에서 프랙탈 헤딩 태그를 추출

**Implementation**: [FractalHeadingTagParser.ts:127](../../../src/parsers/markdown/FractalHeadingTagParser.ts) @type:implementation

**Usage**:
```typescript
const tag = parser.parseHeadingTag("## Overview #Overview", 1);
// Returns: { level: 2, tag: "Overview", title: "Overview", ... }
```

**When to use**: 프랙탈 문서 파싱 시 자동 호출
```

---

## Reference Syntax #ReferenceSyntax

### Basic Reference

**패턴**:
```markdown
**Implementation**: [파일명:라인](상대경로) @type:implementation
```

**예제**:
```markdown
**Implementation**: [FractalDocumentAnalyzer.ts:45](../../../src/parsers/markdown/FractalDocumentAnalyzer.ts) @type:implementation
```

### Multiple Implementations

**여러 구현이 있는 경우**:
```markdown
**Implementations**:
- [TypeScriptParser.ts:89](../../../src/parsers/typescript/TypeScriptParser.ts) @type:implementation - TypeScript 구현
- [JavaParser.ts:67](../../../src/parsers/java/JavaParser.ts) @type:implementation - Java 구현
- [PythonParser.ts:123](../../../src/parsers/python/PythonParser.ts) @type:implementation - Python 구현
```

### Symbol-Level Reference

**특정 클래스/함수 참조**:
```markdown
**Implementation**: [FractalHeadingTagParser.ts:127::parseHeadingTag](../../../src/parsers/markdown/FractalHeadingTagParser.ts) @type:implementation

**Implementation**: [FractalDocumentAnalyzer::analyze](../../../src/parsers/markdown/FractalDocumentAnalyzer.ts) @type:implementation
```

---

## Documentation Patterns #DocumentationPatterns

### Pattern 1: Overview + Reference

**구조**:
```markdown
## [Component Name]

**Purpose**: [한 줄 목적]

**Implementation**: [파일 참조] @type:implementation

**Key Concepts**:
- Concept 1
- Concept 2

**Usage Example**:
```typescript
// 간단한 사용 예제
```
```

**적용 예**:
```markdown
## FractalDocumentAnalyzer

**Purpose**: 프랙탈 문서를 분석하여 관계 및 메타데이터 추출

**Implementation**: [FractalDocumentAnalyzer.ts](../../../src/parsers/markdown/FractalDocumentAnalyzer.ts) @type:implementation

**Key Concepts**:
- Heading tag 기반 섹션 파싱
- 관계 아이템 추출 및 분류
- 순환 참조 및 에러 검증

**Usage**:
```typescript
const analyzer = new FractalDocumentAnalyzer();
const result = await analyzer.analyze(markdown, filePath);
```
```

### Pattern 2: Specification + Implementation

**명세 문서**:
```markdown
## [Feature Specification]

**Requirements**:
- Requirement 1
- Requirement 2

**Design**:
- Design decision 1
- Design decision 2

**Implements**: [구현 파일] @type:implementation

**Tests**: [테스트 파일] @type:test
```

### Pattern 3: API + Implementation

**API 문서**:
```markdown
## [API Name]

**Endpoint**: /api/analyze
**Method**: POST

**Implementation**: [handler.ts:45](../src/api/handler.ts) @type:implementation

**Request**: (간단한 예제만)
**Response**: (간단한 예제만)

**Full API Spec**: [OpenAPI Schema](../api/openapi.yaml) @type:specification
```

---

## When to Document Details #WhenToDocument

### ✅ Document in Detail

다음 경우 문서에 상세히 작성:

1. **아직 구현되지 않은 명세**
   - 설계 문서
   - 요구사항 문서
   - 아키텍처 결정 문서 (ADR)

2. **코드로 표현하기 어려운 내용**
   - 비즈니스 로직의 배경 및 근거
   - 설계 결정의 트레이드오프
   - 아키텍처 패턴의 의도

3. **High-level 개념**
   - 시스템 개요
   - 모듈 간 관계
   - 데이터 흐름

### ❌ Avoid Detailed Documentation

다음 경우 구현 참조로 대체:

1. **구현 세부사항**
   - 알고리즘 단계
   - 데이터 구조 세부사항
   - 함수 시그니처

2. **자명한 내용**
   - 코드만으로 이해 가능한 로직
   - 표준 라이브러리 사용법
   - 일반적인 패턴

3. **변경이 잦은 내용**
   - API 파라미터 세부사항
   - 에러 코드 목록
   - 설정 옵션 목록

---

## Validation Rules #ValidationRules

### Rule 1: Implementation Must Exist

**구현 참조 시 검증**:
```markdown
**Implementation**: [file.ts:123](../path/file.ts) @type:implementation
                      ↑
                      파일 존재 확인
```

**CLI 검증**:
```bash
# 깨진 구현 링크 검출
npm run cli -- fractal --health-check docs/api/README.md

# 결과 예시:
❌ Errors (1):
   [links] Broken implementation reference: ../src/missing.ts
```

### Rule 2: Avoid Implementation Duplication

**금지 패턴**:
```markdown
# ❌ 코드와 문서에 동일한 내용
## function parseTag(line: string): Tag | null

구현:
1. line에서 ## 또는 ### 추출
2. 정규식으로 #Tag 패턴 매칭
3. ...
(코드와 동일한 로직 설명)

**Implementation**: [parser.ts:45] (← 이미 코드에 있는데 또 설명)
```

**권장 패턴**:
```markdown
# ✅ 맥락 + 참조
## parseTag Function

**Purpose**: 마크다운 헤딩에서 프랙탈 태그 추출

**Implementation**: [parser.ts:45](../src/parser.ts) @type:implementation

**Usage Scenario**: 문서 파싱 파이프라인에서 자동 호출
```

### Rule 3: Keep Examples Minimal

**간단한 예제만**:
```markdown
# ✅ 적절한 예제
**Usage**:
```typescript
const result = await parser.parse(markdown);
console.log(result.tags);
```

# ❌ 과도한 예제
**Usage**:
```typescript
// 예제 1: 기본 사용
const parser = new Parser();
const result = await parser.parse(markdown);

// 예제 2: 옵션 사용
const result = await parser.parse(markdown, {
  strict: true,
  validate: true
});

// 예제 3: 에러 핸들링
try {
  const result = await parser.parse(markdown);
} catch (error) {
  // ...
}
// ... (20줄 이상의 예제)
```

→ 대신: **Examples**: [examples/parsing.ts](../examples/parsing.ts) @type:example
```

---

## Benefits #Benefits

### 1. Reduced Maintenance

**단일 진실 공급원**:
- 코드 변경 → 문서 자동 동기화 (링크만 유효하면 됨)
- 문서 업데이트 부담 감소

### 2. Improved Consistency

**불일치 방지**:
- 구현과 문서가 같은 곳을 참조
- 코드가 변경되면 링크 검증으로 발견

### 3. Faster Development

**개발 속도 향상**:
- 문서 작성 시간 감소
- 코드 탐색이 더 직접적
- 구현 세부사항은 IDE에서 확인

---

## Migration Guide #MigrationGuide

### Step 1: Identify Duplication

**중복 찾기**:
```bash
# 구현 세부사항이 문서에 있는지 확인
grep -r "알고리즘" docs/
grep -r "구현 단계" docs/
grep -r "function.*{" docs/  # 코드 블록이 너무 많은지
```

### Step 2: Extract to Implementation Reference

**변환 예시**:
```markdown
# Before
## parseTag 함수

파라미터:
- line: string
- lineNumber: number

알고리즘:
1. 헤딩 레벨 추출
2. 태그 패턴 매칭
3. ...
(20줄)

# After
## parseTag Function

**Purpose**: 마크다운 헤딩에서 프랙탈 태그 추출

**Implementation**: [FractalHeadingTagParser.ts:127](../src/parsers/markdown/FractalHeadingTagParser.ts) @type:implementation

**Usage**: 문서 파싱 시 자동 호출
```

### Step 3: Validate Links

**검증**:
```bash
npm run cli -- fractal --health-check docs/
```

---

## Related Conventions #RelatedConventions

- [Entry Point-Knowledge Separation](./03-entrypoint-knowledge-separation.md) - SSOT 원칙의 기반
- [Heading Tag Convention](./01-heading-tag-convention.md) - @type:implementation 태그 사용

---

## Examples #Examples

### Example 1: Parser Documentation

```markdown
# FractalHeadingTagParser

**Purpose**: 프랙탈 헤딩 태그 파싱 및 섹션 추출

**Implementation**: [FractalHeadingTagParser.ts](../../../src/parsers/markdown/FractalHeadingTagParser.ts) @type:implementation

**Key Methods**:
- `parseHeadingTag()` - 단일 헤딩 파싱
- `extractAllSections()` - 전체 섹션 추출
- `extractFreeText()` - 태그 없는 텍스트 추출

**Tests**: [FractalHeadingTagParser.test.ts](../../../tests/parsers/FractalHeadingTagParser.test.ts) @type:test

**Usage**:
```typescript
const parser = new FractalHeadingTagParser();
const sections = await parser.extractAllSections(markdown);
```
```

### Example 2: CLI Tool Documentation

```markdown
# Section Complexity Check

**Purpose**: 섹션별 복잡도 분석 및 리팩토링 권장사항 제공

**Implementation**: [fractal-handler-section-complexity.ts](../../../src/cli/handlers/fractal-handler-section-complexity.ts) @type:implementation

**Usage**:
```bash
npm run check:section-complexity docs/guide.md
npm run check:section-complexity:batch docs/guides --recursive
```

**Thresholds**: (간단한 요약만)
- Lines: 100 (warning), 150 (error)
- Characters: 3000 (warning), 4500 (error)
- List items: 20 (warning), 30 (error)

**See Implementation for Details**: 정확한 알고리즘은 구현 파일 참조
```

---

*Last Updated: 2025-10-14*
