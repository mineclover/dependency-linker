---
rdfId: dependency-linker/docs/nextFractal/core/tags/functions/parsing.md
id: parsing-functions
type: specification
status: stable
version: 1.0.0
---

# Parsing Functions

태그 및 메타데이터 파싱 함수 명세

# Parent #Parent

* [Tag System Functions](../functions.md) @type:specification

# Dependencies #Dependencies

* [Contracts](../contracts.md) @type:specification - 태그 형식 규칙
* [Types](../types.md) @type:specification - RelationshipItem, MetadataAttributes

---

## parseHeadingTag #parseHeadingTag

헤딩에서 Fractal 태그 추출

**함수 시그니처**:
```typescript
function parseHeadingTag(
  heading: string
): { tag: string; content: string } | null
```

**목적**:
- `## Heading #Tag` 형식에서 태그와 내용 분리
- contracts.md의 태그 형식 규칙 구현

**알고리즘**:
```typescript
function parseHeadingTag(
  heading: string
): { tag: string; content: string } | null {
  // 1. 헤딩 레벨 제거 (##, ###, 등)
  const withoutLevel = heading.replace(/^#+\s*/, "");

  // 2. 태그 패턴 매칭: 끝에 #TagName 형식
  const tagPattern = /^(.+?)\s+#([\w.]+)$/;
  const match = withoutLevel.match(tagPattern);

  if (!match) return null;

  const [, content, tag] = match;

  return {
    tag: tag.trim(),
    content: content.trim()
  };
}
```

**테스트 케이스**:
```typescript
// ✅ 기본 케이스
parseHeadingTag("## Overview #Overview")
// => { tag: "Overview", content: "Overview" }

// ✅ 다른 헤딩 레벨
parseHeadingTag("# Parent #Parent")
// => { tag: "Parent", content: "Parent" }

// ✅ Dot notation (Siblings)
parseHeadingTag("## Siblings.Before #Siblings.Before")
// => { tag: "Siblings.Before", content: "Siblings.Before" }

// ✅ 내용과 태그 다름
parseHeadingTag("## 개요 #Overview")
// => { tag: "Overview", content: "개요" }

// ❌ 태그 없음
parseHeadingTag("## Just Heading")
// => null

// ❌ 잘못된 형식
parseHeadingTag("## Heading#NoSpace")
// => null
```

**Edge Cases**:
```typescript
// Multiple spaces
parseHeadingTag("##   Overview   #Overview  ")
// => { tag: "Overview", content: "Overview" }

// 코드 펜스 안에서는 파싱 안됨 (호출자가 필터링 필요)
// "```markdown\n## Example #Example\n```"
// => 호출 전에 code fence 감지 필요
```

---

## parseMetadata #parseMetadata

링크 메타데이터 파싱

**함수 시그니처**:
```typescript
function parseMetadata(
  metadataString: string,
  parsers: MetadataParser[]
): MetadataAttributes
```

**목적**:
- `@type:reference !required #relation:next @external:blog` 형식 파싱
- contracts.md#MetadataContract 구현

**알고리즘**:
```typescript
function parseMetadata(
  metadataString: string,
  parsers: MetadataParser[]
): MetadataAttributes {
  const metadata: MetadataAttributes = {};

  // 공백으로 분리된 각 토큰 처리
  const tokens = metadataString.trim().split(/\s+/);

  for (const token of tokens) {
    // 우선순위 높은 파서부터 시도
    for (const parser of parsers) {
      const match = token.match(parser.pattern);
      if (match) {
        // 파서의 extract 함수로 메타데이터 추출
        const extracted = parser.extract(match);
        Object.assign(metadata, extracted);
        break; // 첫 매치로 중단
      }
    }
  }

  return metadata;
}
```

**테스트 케이스**:
```typescript
// ✅ @type
parseMetadata("@type:reference", parsers)
// => { type: "reference" }

// ✅ !strength
parseMetadata("!required", parsers)
// => { strength: "required" }

// ✅ #relation
parseMetadata("#relation:next", parsers)
// => { relation: "next" }

// ✅ @external
parseMetadata("@external:blog", parsers)
// => { external: "blog" }

// ✅ 조합
parseMetadata("@type:implementation !required #relation:previous", parsers)
// => { type: "implementation", strength: "required", relation: "previous" }

// ✅ 빈 문자열
parseMetadata("", parsers)
// => {}
```

---

## parseRelationshipLink #parseRelationshipLink

단일 관계 링크 파싱

**함수 시그니처**:
```typescript
function parseRelationshipLink(
  linkLine: string,
  parsers: MetadataParser[]
): RelationshipItem | null
```

**목적**:
- `* [Title](./url.md) @type:reference !required` 형식 파싱
- RelationshipItem 생성

**알고리즘**:
```typescript
function parseRelationshipLink(
  linkLine: string,
  parsers: MetadataParser[]
): RelationshipItem | null {
  // 1. 리스트 마커 제거 (*, -, +)
  const withoutMarker = linkLine.replace(/^\s*[-*+]\s+/, "");

  // 2. 마크다운 링크 패턴: [title](url)
  const linkPattern = /\[([^\]]+)\]\(([^)]+)\)/;
  const linkMatch = withoutMarker.match(linkPattern);

  if (!linkMatch) return null;

  const [fullMatch, title, url] = linkMatch;

  // 3. 링크 뒤의 메타데이터 추출
  const afterLink = withoutMarker.substring(fullMatch.length).trim();

  // 4. 메타데이터 파싱
  const metadata = afterLink.length > 0
    ? parseMetadata(afterLink, parsers)
    : undefined;

  return {
    url: url.trim(),
    title: title.trim(),
    metadata
  };
}
```

**테스트 케이스**:
```typescript
// ✅ 기본 링크
parseRelationshipLink("* [Parent](./parent.md)", parsers)
// => { url: "./parent.md", title: "Parent" }

// ✅ 메타데이터 포함
parseRelationshipLink("* [Parent](./parent.md) @type:reference", parsers)
// => { url: "./parent.md", title: "Parent", metadata: { type: "reference" } }

// ✅ 다중 메타데이터
parseRelationshipLink(
  "* [Implementation](../../src/auth.ts) @type:implementation !required",
  parsers
)
// => {
//   url: "../../src/auth.ts",
//   title: "Implementation",
//   metadata: { type: "implementation", strength: "required" }
// }

// ✅ 외부 링크
parseRelationshipLink(
  "* [Paper](https://example.com/paper.pdf) @external:academic",
  parsers
)
// => {
//   url: "https://example.com/paper.pdf",
//   title: "Paper",
//   metadata: { external: "academic" }
// }

// ❌ 잘못된 형식
parseRelationshipLink("* Not a link", parsers)
// => null
```

---

*Last Updated: 2025-10-14*
