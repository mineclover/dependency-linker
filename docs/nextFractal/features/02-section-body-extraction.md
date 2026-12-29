---
rdfId: dependency-linker/docs/nextFractal/features/section-body-extraction.md
id: section-body-extraction
type: feature-guide
status: stable
version: 1.0.0
---

# Section Body Extraction Feature

**버전**: 1.0.0
**작성일**: 2025-10-13

## 개요 #Overview

프랙탈 문서에서 섹션의 본문(body) 내용만 추출하여 보는 CLI 기능입니다. 관계 메타데이터 섹션을 제외하고 순수한 설명 내용만 확인할 수 있습니다.

## 목적 #Purpose

프랙탈 문서는 두 가지 종류의 섹션을 포함합니다:

1. **관계 메타데이터 섹션**: 다른 문서와의 관계를 표현 (#Parent, #Dependencies, #RelatedTerms 등)
2. **내용 섹션**: 실제 설명, 예제, 구현 정보 등을 담고 있는 섹션

이 기능은 **내용 섹션만 선별하여 추출**함으로써 문서의 핵심 설명을 빠르게 파악할 수 있게 합니다.

## 사용 방법 #Usage

### 기본 명령어

```bash
node dist/cli/main-simple.js fractal --sections <파일경로> [옵션]
```

### 옵션

| 옵션 | 설명 | 예제 |
|------|------|------|
| `--sections <file>` | 섹션 추출할 파일 경로 (필수) | `--sections docs/term.md` |
| `--content-only` | 관계 태그 제외, 순수 내용만 표시 | `--content-only` |
| `--tag <tag>` | 특정 태그의 섹션만 필터링 | `--tag Examples` |
| `--format <format>` | 출력 형식 (text \| json) | `--format json` |

## content-only 플래그 #ContentOnlyFlag
### 제외되는 관계 섹션 (총 15개)

`--content-only` 플래그를 사용하면 다음 관계 메타데이터 섹션들이 출력에서 제외됩니다:

```
Parent              - 부모 문서 관계
Children            - 자식 문서 관계
Dependencies        - 의존성 관계
Siblings.Before     - 이전 형제 문서
Siblings.After      - 다음 형제 문서
Siblings.Related    - 관련 형제 문서
Origin              - 원본/출처 문서
Implements          - 구현 관계
References          - 참조 관계
Tests               - 테스트 관계
Examples            - 예제 관계 (링크)
Specifications      - 명세 관계
UseCases            - 사용 사례 관계
Requirements        - 요구사항 관계
API                 - API 문서 관계
RelatedTerms        - 관련 용어 (용어집 전용)
```

### 포함되는 내용 섹션

`--content-only`를 사용하면 다음과 같은 **실제 내용을 담은 섹션**만 표시됩니다:

```
제목 없는 섹션      - 문서 정의, 개요 등
Overview           - 개요
Description        - 설명
Examples           - 예제 코드/내용 (관계가 아닌 실제 예제)
Implementation     - 구현 설명
Usage              - 사용법
Notes              - 참고사항
Warnings           - 경고사항
기타 커스텀 섹션    - 위 관계 태그에 해당하지 않는 모든 섹션
```

## 실전 예제 #Examples

### 예제 1: 용어집 문서에서 순수 설명만 보기

**시나리오**: Validation Rule 용어 문서에서 정의와 구현 설명만 보고 싶음

```bash
node dist/cli/main-simple.js fractal --sections \
  docs/nextFractal/glossary/validation/validation-rule.md \
  --content-only
```

**출력**:
```
📦 Found 2 section(s)

────────────────────────────────────────────────────────────
📍 Section 1: #undefined (Line 13-17)
────────────────────────────────────────────────────────────
**정의**: 프랙탈 문서의 구조와 관계를 검증하는 규칙 (10개 표준 규칙)

────────────────────────────────────────────────────────────
📍 Section 2: #Implementation (Line 22-42)
────────────────────────────────────────────────────────────
* [FractalDocumentAnalyzer.ts](../../../../src/parsers/markdown/FractalDocumentAnalyzer.ts)

**10개 표준 규칙**:
1. parent-required (Root 제외 Parent 필수)
2. no-circular-dependencies (순환 금지)
...
```

**제외된 섹션**: `#RelatedTerms` (관계 메타데이터이므로 제외)

### 예제 2: 모든 섹션 보기 (관계 포함)

**시나리오**: 문서의 모든 섹션을 관계까지 포함해서 보고 싶음

```bash
node dist/cli/main-simple.js fractal --sections \
  docs/nextFractal/glossary/validation/bidirectional-consistency.md
```

**출력**:
```
📦 Found 3 section(s)

────────────────────────────────────────────────────────────
📍 Section 1: #undefined (Line 13-17)
────────────────────────────────────────────────────────────
**정의**: 양방향 관계(Parent↔Children)에서 양쪽 문서가 서로를 참조해야 하는 규칙

────────────────────────────────────────────────────────────
📍 Section 2: #RelatedTerms (Line 17-22)
────────────────────────────────────────────────────────────
* [Parent](../tags/parent.md) @type:concept - Children과 양방향
* [Children](../tags/children.md) @type:concept - Parent와 양방향

────────────────────────────────────────────────────────────
📍 Section 3: #Examples (Line 22-49)
────────────────────────────────────────────────────────────
```markdown
<!-- ✅ Valid: Both sides reference each other -->
...
```

**포함된 섹션**: 모든 섹션 (정의, RelatedTerms, Examples)

### 예제 3: 특정 태그만 추출

**시나리오**: Examples 섹션의 코드 예제만 보고 싶음

```bash
node dist/cli/main-simple.js fractal --sections \
  docs/nextFractal/glossary/validation/circular-dependency.md \
  --tag Examples
```

**출력**:
```
📦 Found 1 section(s)

────────────────────────────────────────────────────────────
📍 Section 1: #Examples (Line 23-47)
────────────────────────────────────────────────────────────
```markdown
<!-- ❌ Invalid: Simple cycle (2 nodes) -->
A #Dependencies → B
B #Dependencies → A
...
```

### 예제 4: JSON 형식으로 추출

**시나리오**: 프로그래밍 방식으로 처리하기 위해 JSON 형식이 필요함

```bash
node dist/cli/main-simple.js fractal --sections \
  docs/nextFractal/glossary/metadata/type-annotation.md \
  --content-only --format json
```

**출력**:
```json
[
  {
    "tag": "undefined",
    "level": 1,
    "title": "Type Annotation",
    "content": "**정의**: 관계 항목의 타입을 명시하는 `@type:value` 형식 메타데이터",
    "startLine": 13,
    "endLine": 17
  }
]
```

## 사용 사례별 가이드 #UsageGuide

### 사례 1: 용어집 학습

**목적**: 용어의 정의와 설명만 빠르게 읽고 싶을 때

```bash
# 관계 메타데이터 없이 순수 설명만
node dist/cli/main-simple.js fractal --sections \
  docs/nextFractal/glossary/core/fractal-document.md \
  --content-only
```

**보이는 정보**:
- ✅ 용어 정의
- ✅ 개요 설명
- ✅ 구현 정보
- ✅ 사용 예제
- ❌ RelatedTerms 링크 (제외)
- ❌ Parent/Children 관계 (제외)

### 사례 2: 코드 예제 추출

**목적**: Examples 섹션의 코드만 확인하고 싶을 때

```bash
# Examples 태그만 필터링
node dist/cli/main-simple.js fractal --sections \
  docs/nextFractal/glossary/validation/cardinality.md \
  --tag Examples
```

**보이는 정보**:
- ✅ Examples 섹션의 전체 내용
- ✅ 코드 블록, 표, 설명
- ❌ 다른 모든 섹션

### 사례 3: 문서 구조 분석

**목적**: 전체 문서 구조와 섹션 메타데이터 확인

```bash
# JSON 형식으로 모든 섹션 추출
node dist/cli/main-simple.js fractal --sections \
  docs/nextFractal/glossary/tags/parent.md \
  --format json
```

**보이는 정보** (JSON 객체):
- ✅ tag: 섹션 태그명
- ✅ level: 헤딩 레벨 (1-6)
- ✅ title: 섹션 제목
- ✅ content: 섹션 본문
- ✅ startLine/endLine: 라인 번호

### 사례 4: 관계 그래프 제외한 문서 내용만

**목적**: 문서의 실제 지식 내용만 추출 (링크 제외)

```bash
# 관계 제외 + 텍스트 형식
node dist/cli/main-simple.js fractal --sections \
  docs/nextFractal/glossary/parser/document-analyzer.md \
  --content-only
```

**보이는 정보**:
- ✅ 정의 섹션
- ✅ 설명 섹션
- ✅ 구현 세부사항
- ✅ 사용법
- ❌ RelatedTerms (관계 링크)
- ❌ Dependencies (의존성 링크)

## content-only 플래그 상세 동작 #ContentOnlyFlagDetails

### 동작 원리

1. **FractalHeadingTagParser**가 모든 섹션 추출
2. 각 섹션의 `heading.tag` 확인
3. `relationshipTags` 배열에 포함된 태그인지 검사
4. 관계 태그인 경우 출력에서 제외

### 판단 로직

```typescript
// 관계 태그 목록
const relationshipTags = [
  "Parent", "Children", "Dependencies",
  "Siblings.Before", "Siblings.After", "Siblings.Related",
  "Origin", "Implements", "References",
  "Tests", "Examples", "Specifications",
  "UseCases", "Requirements", "API",
  "RelatedTerms"
];

// 필터링
if (options.contentOnly) {
  sections = sections.filter(
    (section) => !relationshipTags.includes(section.heading.tag)
  );
}
```

### 예외 케이스

#### Examples 태그의 이중성

`#Examples` 태그는 두 가지 용도로 사용될 수 있습니다:

1. **관계 섹션**: 예제 문서들로의 링크 목록
   ```markdown
   # Examples #Examples
   * [example1.md](./example1.md)
   * [example2.md](./example2.md)
   ```

2. **내용 섹션**: 실제 예제 코드와 설명
   ```markdown
   # Examples #Examples
   ```typescript
   // 실제 코드 예제
   const result = analyzer.analyze(document);
   ```
   ```

현재 구현에서는 `#Examples`를 **관계 섹션으로 분류**하여 `--content-only` 사용 시 제외됩니다.

**대안**: 순수 예제 내용을 보려면 `--tag Examples` 옵션을 사용하세요.

```bash
# Examples 섹션만 보기 (내용이든 링크든 상관없이)
node dist/cli/main-simple.js fractal --sections doc.md --tag Examples
```

## 출력 형식 #OutputFormat

### 텍스트 형식 (기본)

```
📖 Extracting section bodies from: <파일경로>

📦 Found N section(s)

────────────────────────────────────────────────────────────
📍 Section 1: #태그명 (Line 시작-끝)
────────────────────────────────────────────────────────────
섹션 본문 내용
(헤딩 제외, 순수 body만)

────────────────────────────────────────────────────────────
📍 Section 2: #태그명 (Line 시작-끝)
────────────────────────────────────────────────────────────
섹션 본문 내용
```

### JSON 형식

```json
[
  {
    "tag": "태그명",
    "level": 헤딩레벨,
    "title": "섹션 제목",
    "content": "섹션 본문",
    "startLine": 시작라인,
    "endLine": 끝라인
  }
]
```

## 구현 세부사항 #ImplementationDetails

### 파일 위치

- **핸들러**: `src/cli/handlers/fractal-handler.ts:202-298`
- **CLI 등록**: `src/cli/main-simple.ts:454-498`
- **파서**: `src/parsers/markdown/FractalHeadingTagParser.ts` (기존)

### 핵심 함수

```typescript
export async function runSectionBodyExtraction(
  filePath: string,
  options: {
    tag?: string;           // 특정 태그 필터
    contentOnly?: boolean;  // 관계 제외
    format?: "text" | "json";
  } = {},
): Promise<void>
```

### 의존성

- `FractalHeadingTagParser`: 섹션 추출 기능 제공
- `fs`: 파일 읽기
- `path`: 경로 처리

## 제한사항 #Limitations

1. **Examples 태그 이중성**: 예제 링크와 예제 내용을 구분하지 못함
2. **커스텀 관계 태그**: 사용자 정의 관계 태그는 인식 불가
3. **중첩 섹션**: 중첩된 하위 섹션은 별도 섹션으로 처리
4. **코드 펜스 내 헤딩**: 코드 블록 내의 가짜 헤딩은 제외됨 (정상)

## 향후 개선 방향 #FutureImprovements

1. **스마트 태그 분류**: Examples 태그의 용도 자동 판단
2. **커스텀 필터**: 사용자 정의 관계 태그 목록 지원
3. **계층적 출력**: 부모-자식 섹션 관계 시각화
4. **마크다운 렌더링**: 터미널에서 포맷팅된 출력

## FAQ #FAQ

### Q1. content-only를 쓰면 정확히 무엇이 보이나요?

**A**: 문서의 **설명, 정의, 구현, 사용법 등 실제 내용**이 보입니다. 다른 문서로의 링크 목록(Parent, Dependencies, RelatedTerms 등)은 제외됩니다.

### Q2. Examples 섹션도 안 보이는 이유는?

**A**: 현재 Examples는 관계 태그로 분류되어 있습니다. Examples 섹션을 보려면 `--tag Examples` 옵션을 사용하세요.

### Q3. 제목 없는 섹션 (#undefined)은 무엇인가요?

**A**: 프론트매터 다음에 나오는 첫 내용 섹션입니다. 보통 문서의 정의나 개요가 여기에 들어갑니다.

### Q4. JSON 형식은 언제 사용하나요?

**A**: 프로그래밍으로 처리하거나, 다른 도구로 파이프하거나, 구조화된 데이터가 필요할 때 사용합니다.

### Q5. 여러 파일을 한 번에 처리할 수 있나요?

**A**: 현재는 단일 파일만 지원합니다. 배치 처리가 필요하면 쉘 스크립트를 사용하세요:

```bash
for file in docs/nextFractal/glossary/**/*.md; do
  echo "=== $file ==="
  node dist/cli/main-simple.js fractal --sections "$file" --content-only
done
```

## 자유 텍스트 추출 (Free Text Extraction) #FreeTextExtraction

### 개요

`--free-text` 플래그는 **헤딩으로 감싸지지 않은 임의의 텍스트**를 추출합니다. 즉, 정의된 섹션 구조 밖에 작성된 자유로운 내용을 찾아냅니다.

### 사용 방법

```bash
node dist/cli/main-simple.js fractal --free-text <파일경로> [--format json]
```

### 추출 대상

자유 텍스트는 다음 영역에서 추출됩니다:

1. **프론트매터 이후 첫 헤딩 전**: 문서 시작 부분의 자유 텍스트
2. **헤딩과 헤딩 사이**: 섹션 헤딩 바로 다음 줄의 내용
3. **마지막 헤딩 이후**: 문서 끝 부분의 자유 텍스트

### 예제

**문서 구조**:
```markdown
---
id: example
---

프론트매터 이후의 자유 텍스트  ← 📍 Block 1

# Section 1 #Section1

Section1의 내용입니다.  ← 📍 Block 2

# Section 2 #Section2

Section2의 내용입니다.  ← 📍 Block 3

마지막 추가 설명입니다.  ← 📍 Block 4
```

**명령어**:
```bash
node dist/cli/main-simple.js fractal --free-text example.md
```

**출력**:
```
📦 Found 4 free text block(s)

────────────────────────────────────────────────────────────
📍 Block 1: (Line 5-5)
────────────────────────────────────────────────────────────
프론트매터 이후의 자유 텍스트

────────────────────────────────────────────────────────────
📍 Block 2: (Line 9-9)
────────────────────────────────────────────────────────────
Section1의 내용입니다.

[... 나머지 블록들 ...]
```

### 차이점: --sections vs --free-text

| 옵션 | 추출 대상 | 설명 |
|------|---------|------|
| `--sections` | 섹션 단위 (헤딩 포함) | 헤딩으로 정의된 구조화된 섹션 |
| `--sections --content-only` | 섹션 단위 (관계 제외) | 관계 메타데이터 섹션 제외 |
| `--free-text` | 헤딩 사이의 텍스트 | 헤딩으로 감싸지지 않은 자유 텍스트 |

### 실전 사용 사례

#### 사례 1: 섹션 내 실제 내용만 추출

프랙탈 문서의 각 섹션 헤딩 바로 아래의 내용(정의, 링크 목록 등)만 보고 싶을 때:

```bash
node dist/cli/main-simple.js fractal --free-text \
  docs/nextFractal/glossary/core/fractal-document.md
```

**결과**: 각 섹션의 본문 내용이 블록별로 구분되어 표시됩니다.

#### 사례 2: 구조화되지 않은 메모 찾기

문서에 추가된 비구조적인 메모나 설명을 찾을 때:

```bash
node dist/cli/main-simple.js fractal --free-text doc.md
```

**발견 가능한 것**:
- 임시로 추가한 설명
- 정리되지 않은 메모
- 섹션 밖에 작성된 부연 설명

#### 사례 3: JSON 형식으로 프로그래밍 처리

```bash
node dist/cli/main-simple.js fractal --free-text doc.md --format json
```

**출력**:
```json
[
  {
    "content": "...",
    "startLine": 13,
    "endLine": 15
  }
]
```

### 알고리즘

1. 프론트매터 영역 제외
2. 모든 헤딩 위치 파악 (레벨 무관)
3. 프론트매터 끝 ~ 첫 헤딩 전 텍스트 추출
4. 헤딩+1 ~ 다음 헤딩-1 사이 텍스트 추출
5. 마지막 헤딩+1 ~ 문서 끝 텍스트 추출

## 참고 문서 #References

- [Fractal Document Structure](../core/fractal-document-structure.md) - 프랙탈 문서 전체 명세
- [Glossary System](../core/glossary-system.md) - 용어집 시스템 설명
- [FractalHeadingTagParser](../../src/parsers/markdown/FractalHeadingTagParser.ts) - 파서 구현

---

*Last Updated: 2025-10-13 (v1.1.0 - Added free text extraction)*
