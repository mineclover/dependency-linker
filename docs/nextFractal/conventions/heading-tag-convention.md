---
id: fractal-heading-tag-convention
type: convention
status: stable
version: 1.0.0
---

# Heading Tag Convention

Fractal 문서 시스템의 헤딩 작성 규칙과 Fractal 태그 사용 컨벤션입니다.

# Parent #Parent

* [Conventions](./README.md) @type:specification - 컨벤션 시스템

# Siblings.Related #Siblings.Related

* [6-Layer Structure](./6-layer-structure.md) @type:convention #relation:complementary - 문서 구조 컨벤션
* [Tag System](../core/tags/README.md) @type:specification #relation:complementary - 태그 시스템

---

## Overview #Overview

### 목적

**모든 Fractal 문서의 헤딩은 Fractal 태그 형식을 따라야 합니다.**

Fractal 태그 형식은 문서 구조를 파싱 가능하게 만들어:
1. **자동 관계 추출**: 문서 간 관계 자동 파싱
2. **구조 검증**: 문서 구조 일관성 검증
3. **네비게이션**: 문서 간 자동 링크 생성
4. **분석**: 문서 커버리지 및 품질 분석

### Fractal 태그란?

헤딩 끝에 `#TagName` 형식으로 추가하는 식별자입니다.

```markdown
## Overview #Overview
## Examples #Examples
## Troubleshooting #Troubleshooting
```

---

## Convention #Convention

### 1. 레벨 1 헤딩 (H1)

**규칙**: 레벨 1 헤딩에는 Fractal 태그를 사용합니다.

```markdown
# Parent #Parent
# Dependencies #Dependencies
# Specifications #Specifications
# Implements #Implements
```

**목적**: FractalDocumentAnalyzer가 문서 관계를 자동으로 추출합니다.

---

### 2. 레벨 2 헤딩 (H2)

**규칙**: 레벨 2 헤딩에는 **반드시** Fractal 태그를 사용합니다.

```markdown
## Overview #Overview
## Specification #Specification
## Examples #Examples
## ValidationRules #ValidationRules
```

**이유**:
- 문서 구조의 주요 섹션을 표시
- 파서가 섹션 내용을 추출할 수 있도록 함
- 문서 간 일관성 유지

---

### 3. 레벨 3-6 헤딩 (H3-H6)

**규칙**: 레벨 3 이하 헤딩은 Fractal 태그를 **사용하지 않습니다**.

```markdown
### 1. 기본 사용
### Feature (기능 문서)
#### 상세 설명
```

**이유**:
- 내부 구조 세분화용
- 파싱 복잡도 증가 방지
- 가독성 우선

---

## StandardTags #StandardTags

### 공통 섹션 태그

모든 문서 타입에서 공통으로 사용하는 태그:

| 태그 | 용도 | 필수 여부 |
|-----|------|----------|
| `#Overview` | 문서 개요 및 목적 | 권장 |
| `#Specification` | 기술 명세 | 문서 타입별 |
| `#Examples` | 사용 예시 | 권장 |
| `#ValidationRules` | 검증 규칙 | 선택 |
| `#GuideByDocType` | 문서 타입별 가이드 | 선택 |
| `#RelatedTagCombinations` | 관련 태그 조합 | 선택 |
| `#CodeIntegration` | 코드 통합 | 선택 |
| `#WritingGuide` | 작성 가이드 | 선택 |
| `#CoverageTracking` | 커버리지 추적 | 선택 |
| `#Troubleshooting` | 문제 해결 | 권장 |
| `#Automation` | 자동화 | 선택 |
| `#FutureExpansion` | 향후 확장 | 선택 |

---

### 도메인별 섹션 태그

특정 도메인에서 사용하는 태그:

#### Architecture 문서

| 태그 | 용도 |
|-----|------|
| `#SystemArchitecture` | 시스템 구조 |
| `#DataFlow` | 데이터 흐름 |
| `#ComponentDiagram` | 컴포넌트 다이어그램 |

#### API 문서

| 태그 | 용도 |
|-----|------|
| `#Endpoints` | 엔드포인트 목록 |
| `#Authentication` | 인증 방법 |
| `#ErrorCodes` | 에러 코드 |

#### 명세 문서

| 태그 | 용도 |
|-----|------|
| `#FunctionalSpecification` | 기능 명세 |
| `#PerformanceRequirements` | 성능 요구사항 |
| `#SecurityRequirements` | 보안 요구사항 |
| `#Constraints` | 제약사항 |

---

## NamingRules #NamingRules

### 태그 명명 규칙

**규칙**: PascalCase를 사용하고 공백은 제거합니다.

```markdown
✅ 올바른:
## Overview #Overview
## FunctionalSpecification #FunctionalSpecification
## RelatedTagCombinations #RelatedTagCombinations

❌ 잘못된:
## Overview #overview (소문자)
## Functional Specification #Functional Specification (공백)
## related-tag-combinations #related-tag-combinations (kebab-case)
```

---

### 태그 이름 선택 가이드

**원칙**: 영어로 작성하되, 간결하고 명확하게

```markdown
✅ 좋은 예:
#Overview (간결)
#Examples (명확)
#Troubleshooting (표준 용어)

❌ 나쁜 예:
#OverviewAndIntroduction (너무 김)
#Eg (약어 사용)
#Problems (모호함)
```

---

### 다국어 지원

**규칙**: 태그는 영어, 내용은 한국어

```markdown
## Overview #Overview
문서의 개요입니다.

## 개요 #Overview
이것은 잘못된 예시입니다. (태그만 영어)
```

---

## CodeBlockConvention #CodeBlockConvention

### 코드 블록 내부 예제

**규칙**: 코드 블록 내부의 마크다운 예제도 Fractal 태그를 사용합니다.

```markdown
### 문서 템플릿

\```markdown
# [Document Title]

## Overview #Overview
[문서 설명]

## Specification #Specification
[기술 명세]

## Examples #Examples
[사용 예시]
\```
```

**이유**: 사용자가 복사-붙여넣기로 사용할 수 있도록

---

## ValidationRules #ValidationRules

### 1. 레벨 2 헤딩은 반드시 태그 포함

**규칙**: 모든 `## ` 헤딩은 `#TagName` 형식이어야 합니다.

**검증 방법**:
```bash
# 태그 없는 레벨 2 헤딩 찾기
grep "^## [^#]" docs/**/*.md
```

**예외**: 없음

---

### 2. 태그는 PascalCase

**규칙**: 태그는 대문자로 시작하고 공백 없이 작성합니다.

**검증 방법**:
```bash
# 소문자 태그 찾기
grep "^## .* #[a-z]" docs/**/*.md
```

---

### 3. 코드 블록 예제 일관성

**규칙**: 코드 블록 내부의 마크다운 예제도 컨벤션을 따릅니다.

**검증 방법**:
```typescript
// FractalDocumentAnalyzer로 코드 블록 추출 후 검증
const codeBlocks = extractCodeBlocks(markdown);
for (const block of codeBlocks.filter(b => b.lang === 'markdown')) {
  validateHeadingTags(block.content);
}
```

---

## MigrationGuide #MigrationGuide

### 기존 문서 변환

**단계**:

1. **Emoji 헤딩 변환**
   ```bash
   npx ts-node scripts/convert-emoji-headings.ts
   ```

2. **일반 헤딩 변환**
   - 수동으로 레벨 2 헤딩에 태그 추가
   - 공통 패턴 참조: [StandardTags](#standardtags-standardtags)

3. **코드 블록 변환**
   ```bash
   npx ts-node scripts/fix-code-block-headings.ts
   ```

4. **검증**
   ```bash
   npm run cli -- fractal --validate docs/
   ```

---

### 변환 예시

**Before**:
```markdown
## 개요
문서의 개요입니다.

## 사용 예시
예시를 보여줍니다.
```

**After**:
```markdown
## Overview #Overview
문서의 개요입니다.

## Examples #Examples
예시를 보여줍니다.
```

---

## Troubleshooting #Troubleshooting

### 1. 어떤 태그를 사용해야 하나요?

**질문**: "이 섹션의 태그는 무엇인가요?"

**답변**:
1. [StandardTags](#standardtags-standardtags) 참조
2. 비슷한 문서의 태그 참조
3. 영어로 간결하게 표현
4. PascalCase 사용

---

### 2. 기존 태그 명명 규칙과 충돌

**질문**: "이미 다른 이름의 태그를 사용 중입니다."

**답변**:
- 표준 태그로 통일 권장
- 기존 태그가 더 명확하면 유지 가능
- 팀 내 합의 필요

---

### 3. 코드 블록 예제 변환 누락

**질문**: "코드 블록 내부를 깜빡했어요."

**답변**:
```bash
# 자동 변환 스크립트 실행
npx ts-node scripts/fix-code-block-headings.ts
```

---

## Automation #Automation

### CLI 검증

```bash
# 모든 문서 검증
npm run cli -- fractal --validate docs/

# 특정 문서 검증
npm run cli -- fractal --validate docs/feature.md

# 태그 없는 헤딩 찾기
npm run cli -- fractal --find-untagged docs/
```

---

### Pre-commit Hook

```bash
#!/bin/bash
# .git/hooks/pre-commit

# 변경된 마크다운 파일만 검증
changed_docs=$(git diff --cached --name-only --diff-filter=ACM | grep '\.md$')

if [ -n "$changed_docs" ]; then
  for doc in $changed_docs; do
    npm run cli -- fractal --validate "$doc" || exit 1
  done
fi
```

---

### CI/CD 통합

```yaml
# .github/workflows/validate-docs.yml
name: Validate Fractal Documents

on: [push, pull_request]

jobs:
  validate:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm install
      - run: npm run cli -- fractal --validate docs/
```

---

## References #References

### 관련 문서
* [Tag System](../core/tags/README.md) @type:specification - 태그 시스템
* [FractalHeadingTagParser](../core/parser/heading-tag-parser.md) @type:specification - 헤딩 파서
* [Validation Rules](../core/tags/validation-rules.md) @type:specification - 검증 규칙

### 변환 스크립트
* [convert-emoji-headings.ts](../../../scripts/convert-emoji-headings.ts) @type:implementation - Emoji 헤딩 변환
* [fix-code-block-headings.ts](../../../scripts/fix-code-block-headings.ts) @type:implementation - 코드 블록 헤딩 변환

---

*Last Updated: 2025-10-14*
