---
rdfId: dependency-linker/docs/nextFractal/core/parser/heading-tag-parser.md
id: fractal-heading-tag-parser
type: specification
status: stable
version: 1.0.0
---

# Heading 태그 파서

마크다운 헤딩과 태그를 추출하는 로우레벨 파서입니다.

# Parent #Parent

* [Parser Implementation](../07-parser-implementation.md) @type:specification - 파서 구현 명세

# Dependencies #Dependencies

* [FractalHeadingTagParser.ts](../../../../src/parsers/markdown/FractalHeadingTagParser.ts) @type:implementation !required - 구현 파일

# Siblings.Related #Siblings.Related

* [Document Analyzer](./document-analyzer.md) @type:specification #relation:complementary - 문서 분석기
* [Relationship Config](./relationship-config.md) @type:specification #relation:complementary - 관계 설정

---

## Overview #Overview

### 목적

마크다운 문서에서 헤딩과 태그를 추출하는 기본 파싱 엔진입니다.

### 핵심 기능

1. **헤딩 추출**: ATX 스타일 헤딩 파싱 (`# Heading`)
2. **태그 인식**: 헤딩 끝의 태그 추출 (`#TagName`)
3. **코드 펜스 감지**: 코드 블록 내 헤딩 무시
4. **섹션 추출**: 태그별 섹션 내용 추출

---

## API #API

### 1. parseHeadingTags()

**시그니처**:
```typescript
async parseHeadingTags(markdown: string): Promise<HeadingTag[]>
```

**목적**: 마크다운에서 모든 헤딩 추출 (태그 포함)

**입력**:
```markdown
# Parent #Parent
# Children #Children
## Namespace System
```

**출력**:
```typescript
[
  {
    text: "Parent",
    tag: "Parent",
    level: 1,
    anchorId: "parent",
    startLine: 1
  },
  {
    text: "Children",
    tag: "Children",
    level: 1,
    anchorId: "children",
    startLine: 2
  },
  {
    text: "Namespace System",
    tag: undefined,
    level: 2,
    anchorId: "namespace-system",
    startLine: 3
  }
]
```

**특징**:
- 코드 펜스(` ``` `) 블록 내 헤딩 무시
- GitHub 스타일 앵커 ID 생성 (lowercase-with-dashes)
- 태그 패턴: `/#([\w.-]+)\s*$/`

---

### 2. extractSectionByTag()

**시그니처**:
```typescript
async extractSectionByTag(
  markdown: string,
  tag: string
): Promise<Section | null>
```

**목적**: 특정 태그를 가진 섹션 추출

**입력**:
```typescript
await parser.extractSectionByTag(markdown, "Parent");
```

**출력**:
```typescript
{
  heading: {
    text: "Parent",
    tag: "Parent",
    level: 1
  },
  content: "* [Core Systems](./README.md) - 핵심 시스템",
  rawContent: "# Parent #Parent\n\n* [Core Systems](./README.md)",
  startLine: 10,
  endLine: 15
}
```

**동작**:
1. 태그 매칭 헤딩 찾기
2. 다음 같은 레벨 헤딩까지를 섹션 범위로 설정
3. 헤딩 제외한 내용만 추출

---

### 3. extractAllSections()

**시그니처**:
```typescript
async extractAllSections(markdown: string): Promise<Section[]>
```

**목적**: 모든 섹션 추출 (헤딩별)

**출력**: 모든 헤딩의 섹션 배열

**사용 사례**:
- 전체 문서 구조 파악
- TOC 생성
- 문서 리팩토링

---

### 4. groupSectionsByTag()

**시그니처**:
```typescript
async groupSectionsByTag(
  markdown: string
): Promise<Map<string, Section[]>>
```

**목적**: 태그별로 섹션 그룹화

**출력**:
```typescript
Map {
  "Parent" => [Section],
  "Children" => [Section, Section],
  "Dependencies" => [Section]
}
```

**사용 사례**:
- 관계 타입별 섹션 처리
- 중복 태그 검증
- 문서 구조 분석

---

## ParsingRules #ParsingRules

### Heading 패턴

**ATX 스타일**: `/^(#{1,6})\s+(.+)$/`

**매칭 예시**:
```markdown
# Level 1
## Level 2
### Level 3
#### Level 4
##### Level 5
###### Level 6
```

**비매칭 예시**:
```markdown
#NoSpace
#
####### Too many hashes
```

---

### 태그 패턴

**패턴**: `/#([\w.-]+)\s*$/`

**허용**:
- `#Parent`
- `#Siblings.Related`
- `#some-tag`
- `#tag123`

**불허용**:
- `#tag with spaces`
- `#tag!`
- `#한글태그` (ASCII 외)
- `# tag` (앞에 공백)

---

### 코드 펜스 감지

**목적**: 코드 블록 내 헤딩 무시

**지원 형식**:
- ` ``` ` (3 backticks)
- ` ```` ` (4 backticks)

**동작**:
```typescript
let inCodeBlock = false;
let codeFenceMarker = '';

for (const line of lines) {
  const fenceMatch = /^(`{3,4})/.exec(line);

  if (fenceMatch) {
    if (!inCodeBlock) {
      inCodeBlock = true;
      codeFenceMarker = fenceMatch[1];
    } else if (fenceMatch[1] === codeFenceMarker) {
      inCodeBlock = false;
      codeFenceMarker = '';
    }
  }

  if (inCodeBlock) continue; // Skip headings in code

  // Parse heading...
}
```

**예시**:
```markdown
# Real Heading

` ` `
# Code Heading (ignored)
` ` `

## Another Real Heading
```

---

### 앵커 ID 생성

**규칙** (GitHub 스타일):
1. 소문자 변환
2. 공백 → 하이픈 (-)
3. 특수문자 제거
4. 연속 하이픈 하나로

**변환 예시**:

| Heading | Anchor ID |
|---------|-----------|
| `# User Type` | `#user-type` |
| `## API Endpoint` | `#api-endpoint` |
| `### Get User Data!!!` | `#get-user-data` |
| `# Multi   Spaces` | `#multi-spaces` |

---

## ⚙️ 인터페이스

### HeadingTag

```typescript
interface HeadingTag {
  /** 헤딩 텍스트 (태그 제외) */
  text: string;

  /** 추출된 태그 (없으면 undefined) */
  tag?: string;

  /** 헤딩 레벨 (1-6) */
  level: number;

  /** GitHub 스타일 앵커 ID */
  anchorId: string;

  /** 시작 라인 번호 (1-based) */
  startLine: number;

  /** 원본 라인 전체 */
  rawLine: string;
}
```

### Section

```typescript
interface Section {
  /** 섹션 헤딩 정보 */
  heading: HeadingTag;

  /** 섹션 내용 (헤딩 제외) */
  content: string;

  /** 원본 내용 (헤딩 포함) */
  rawContent: string;

  /** 시작 라인 (헤딩) */
  startLine: number;

  /** 종료 라인 */
  endLine: number;
}
```

---

## 🔍 사용 예시

### 기본 사용

```typescript
import { FractalHeadingTagParser } from './FractalHeadingTagParser';

const parser = new FractalHeadingTagParser();
const markdown = `
# Parent #Parent

* [Core Systems](./README.md)

# Children #Children

* [Type System](./types.md)
`;

// 모든 헤딩 추출
const headings = await parser.parseHeadingTags(markdown);
console.log(headings.length); // 2

// 특정 태그 섹션 추출
const parentSection = await parser.extractSectionByTag(markdown, 'Parent');
console.log(parentSection.content); // "* [Core Systems](./README.md)"

// 태그별 그룹화
const grouped = await parser.groupSectionsByTag(markdown);
console.log(grouped.get('Parent').length); // 1
```

---

## ⚡ 성능

### 복잡도

- **parseHeadingTags**: O(n), n = 라인 수
- **extractSectionByTag**: O(n), n = 라인 수
- **extractAllSections**: O(n), n = 라인 수
- **groupSectionsByTag**: O(n), n = 라인 수

### 벤치마크

**일반적인 프랙탈 문서** (100-500 라인):
- parseHeadingTags: 1-3ms
- extractSectionByTag: 0.5-2ms
- groupSectionsByTag: 2-5ms

---

## Troubleshooting #Troubleshooting

### 태그가 인식되지 않을 때

**증상**: `# Parent #Parent`가 일반 헤딩으로 인식

**원인**:
- 태그에 공백 포함 (`#Parent Tag`)
- 특수문자 포함 (`#Parent!`)
- 태그가 중간에 위치 (`# #Parent Text`)

**해결**: 태그는 헤딩 끝에만 위치, ASCII 문자/숫자/하이픈/점만 허용

---

### 코드 블록 내 헤딩이 파싱될 때

**증상**: 예제 코드의 헤딩이 실제 헤딩으로 인식

**원인**: 코드 펜스 마커 불일치

**해결**:
```markdown
✅ 올바른 코드 펜스:
` ` `
# Code (ignored)
` ` `

❌ 잘못된 코드 펜스:
` ` `
# Code
` `  # Different marker!
```

---

## 🧪 테스트

### 단위 테스트

```typescript
describe('FractalHeadingTagParser', () => {
  it('should parse heading with tag', async () => {
    const parser = new FractalHeadingTagParser();
    const markdown = '# Parent #Parent';

    const headings = await parser.parseHeadingTags(markdown);

    expect(headings[0].text).toBe('Parent');
    expect(headings[0].tag).toBe('Parent');
    expect(headings[0].level).toBe(1);
  });

  it('should skip headings in code blocks', async () => {
    const parser = new FractalHeadingTagParser();
    const markdown = '# Real\n```\n# Code\n```';

    const headings = await parser.parseHeadingTags(markdown);

    expect(headings).toHaveLength(1);
    expect(headings[0].text).toBe('Real');
  });

  it('should generate anchor IDs', async () => {
    const parser = new FractalHeadingTagParser();
    const markdown = '## User Type System';

    const headings = await parser.parseHeadingTags(markdown);

    expect(headings[0].anchorId).toBe('user-type-system');
  });
});
```

---

*Last Updated: 2025-10-13*
