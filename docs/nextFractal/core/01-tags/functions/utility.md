---
rdfId: dependency-linker/docs/nextFractal/core/tags/functions/utility.md
id: utility-functions
type: specification
status: stable
version: 1.0.0
---

# Utility Functions

헬퍼 함수 명세

# Parent #Parent

* [Tag System Functions](../functions.md) @type:specification

---

## isInternalLink #isInternalLink

내부 링크 판별

**함수 시그니처**:
```typescript
function isInternalLink(url: string): boolean
```

**알고리즘**:
```typescript
/**
 * 내부 링크 판별
 *
 * @param url - URL 문자열
 * @returns true if internal, false if external
 *
 * @example
 * isInternalLink("./parent.md") // => true
 * isInternalLink("../../src/auth.ts") // => true
 * isInternalLink("https://example.com") // => false
 */
function isInternalLink(url: string): boolean {
  return !url.startsWith("http://") && !url.startsWith("https://");
}
```

**테스트 케이스**:
```typescript
// ✅ 내부 링크
isInternalLink("./parent.md") // => true
isInternalLink("../README.md") // => true
isInternalLink("/docs/file.md") // => true

// ❌ 외부 링크
isInternalLink("https://example.com") // => false
isInternalLink("http://blog.com/post") // => false
```

---

## extractTagFromHeading #extractTagFromHeading

헤딩 전체에서 태그만 추출

**함수 시그니처**:
```typescript
function extractTagFromHeading(heading: string): string | null
```

**알고리즘**:
```typescript
/**
 * 헤딩 전체에서 태그만 추출
 *
 * @param heading - 헤딩 문자열
 * @returns 태그명 (없으면 null)
 *
 * @example
 * extractTagFromHeading("## Overview #Overview") // => "Overview"
 * extractTagFromHeading("# Parent #Parent") // => "Parent"
 * extractTagFromHeading("## Just Heading") // => null
 */
function extractTagFromHeading(heading: string): string | null {
  const parsed = parseHeadingTag(heading);
  return parsed ? parsed.tag : null;
}
```

**테스트 케이스**:
```typescript
// ✅ 태그 있음
extractTagFromHeading("## Overview #Overview") // => "Overview"
extractTagFromHeading("# Parent #Parent") // => "Parent"

// ❌ 태그 없음
extractTagFromHeading("## Just Heading") // => null
```

---

*Last Updated: 2025-10-14*
