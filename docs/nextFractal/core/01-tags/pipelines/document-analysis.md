---
rdfId: dependency-linker/docs/nextFractal/core/tags/pipelines/document-analysis.md
id: document-analysis-pipeline
type: specification
status: stable
version: 1.0.0
---

# Document Analysis Pipeline

단일 문서 전체 분석 파이프라인

## Parent #Parent

* [Pipelines Overview](../pipelines.md) @type:specification - 파이프라인 개요

## Dependencies #Dependencies

* [Effects](../effects.md) @type:specification - I/O 연산
* [Functions](../functions.md) @type:specification - 순수 함수
* [Types](../types.md) @type:specification - 타입 정의

---

## Overview #Overview

전체 문서 분석 파이프라인은 단일 마크다운 문서를 읽어 메타데이터, 관계, 검증 결과를 추출합니다.

**목적**: CLI 명령 `--validate`, 단일 파일 검증

**단계 구성**:
1. **Load** (Effect): 파일 읽기
2. **Parse Metadata** (Function): Frontmatter 파싱
3. **Extract Relationships** (Function): 15개 태그 추출
4. **Normalize** (Function): URL 정규화, 메타데이터 기본값
5. **Validate** (Function): 카디널리티, 순환 의존성 검증
6. **Cache** (Effect): 결과 저장

---

## Signature #Signature

```typescript
async function analyzeDocument(
  filePath: string,
  options: AnalysisOptions
): Promise<FractalAnalysisResult>
```

**Parameters**:
- `filePath`: 분석할 마크다운 문서 경로
- `options`: 분석 옵션 (cache, validateLinks, extractSections)

**Returns**: `FractalAnalysisResult` 객체
- `metadata`: 문서 메타데이터 (frontmatter)
- `relationships`: 추출된 모든 관계
- `validation`: 검증 결과 (errors, warnings)
- `sections`: 섹션 내용 (extractSections=true인 경우)

---

## Implementation #Implementation

```typescript
import { readDocument, storeAnalysisResult } from "./effects.md";
import {
  parseDocument,
  parseRelationshipSection,
  normalizeRelationshipItem,
  validateRelationships
} from "./functions.md";
import type {
  FractalAnalysisResult,
  DocumentMetadata,
  DocumentRelationships
} from "./types.md";
import { DEFAULT_RELATIONSHIP_TYPES, DEFAULT_METADATA_PARSERS } from "./config";

interface AnalysisOptions {
  cache?: boolean;          // 캐시 사용 여부
  validateLinks?: boolean;  // 링크 유효성 검증
  extractSections?: boolean; // 섹션 내용 추출
}

/**
 * 전체 문서 분석 파이프라인
 *
 * @param filePath - 문서 파일 경로
 * @param options - 분석 옵션
 * @returns 분석 결과 (메타데이터 + 관계 + 검증)
 *
 * @example
 * const result = await analyzeDocument("./docs/feature.md", {
 *   cache: true,
 *   validateLinks: true
 * });
 * // => {
 * //   metadata: { id: "feature", type: "feature", ... },
 * //   relationships: { parent: [...], children: [...], ... },
 * //   validation: { valid: true, errors: [], warnings: [] }
 * // }
 */
async function analyzeDocument(
  filePath: string,
  options: AnalysisOptions = {}
): Promise<FractalAnalysisResult> {
  const startTime = performance.now();

  try {
    // Step 1: Load (Effect)
    const content = await readDocument(filePath);

    // Step 2: Parse Metadata (Function)
    const { frontmatter, markdown } = parseFrontmatter(content);
    const metadata: DocumentMetadata = frontmatter || {};

    // Step 3: Extract Relationships (Function)
    const relationships = extractAllRelationships(
      markdown,
      DEFAULT_RELATIONSHIP_TYPES,
      DEFAULT_METADATA_PARSERS
    );

    // Step 4: Normalize (Function)
    const baseDir = path.dirname(filePath);
    const normalized = normalizeAllRelationships(relationships, baseDir);

    // Step 5: Validate (Function)
    const validation = validateRelationships(
      normalized,
      DEFAULT_RELATIONSHIP_TYPES,
      metadata
    );

    // Step 6: Extract Sections (Optional, Function)
    let sections: Record<string, string> | undefined;
    if (options.extractSections) {
      sections = extractSectionContents(markdown, normalized);
    }

    // Step 7: Validate Links (Optional, Effect)
    if (options.validateLinks) {
      await validateAllLinks(normalized, validation);
    }

    const result: FractalAnalysisResult = {
      metadata,
      relationships: normalized,
      validation,
      sections
    };

    // Step 8: Cache (Optional, Effect)
    if (options.cache) {
      // DB 저장은 호출자가 제공
      // await storeAnalysisResult(db, filePath, result);
    }

    const duration = performance.now() - startTime;
    console.log(`Analyzed ${filePath} in ${duration.toFixed(2)}ms`);

    return result;
  } catch (error) {
    throw new Error(`Failed to analyze document ${filePath}: ${error.message}`);
  }
}
```

---

## HelperFunctions #HelperFunctions

### parseFrontmatter

Frontmatter 파싱

```typescript
function parseFrontmatter(
  content: string
): { frontmatter: DocumentMetadata | null; markdown: string } {
  const frontmatterPattern = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/;
  const match = content.match(frontmatterPattern);

  if (!match) {
    return { frontmatter: null, markdown: content };
  }

  const [, yamlContent, markdown] = match;

  try {
    const frontmatter = parseYAML(yamlContent);
    return { frontmatter, markdown };
  } catch {
    return { frontmatter: null, markdown: content };
  }
}
```

### extractAllRelationships

모든 관계 추출

```typescript
function extractAllRelationships(
  markdown: string,
  configs: RelationshipTypeConfig[],
  parsers: MetadataParser[]
): DocumentRelationships {
  const relationships = createEmptyRelationships();

  for (const config of configs) {
    const sectionContent = extractSectionByTag(markdown, config.tag);
    if (sectionContent) {
      const items = parseRelationshipSection(sectionContent, parsers);
      relationships[config.field] = items;
    }
  }

  return relationships;
}
```

### normalizeAllRelationships

모든 관계 정규화

```typescript
function normalizeAllRelationships(
  relationships: DocumentRelationships,
  baseDir: string
): DocumentRelationships {
  const normalized = createEmptyRelationships();

  for (const [field, items] of Object.entries(relationships)) {
    normalized[field as RelationshipField] = items.map(item =>
      normalizeRelationshipItem(item, baseDir)
    );
  }

  return normalized;
}
```

### validateAllLinks

모든 링크 검증 (비동기)

```typescript
async function validateAllLinks(
  relationships: DocumentRelationships,
  validation: ValidationResult
): Promise<void> {
  const allItems = Object.values(relationships).flat();

  for (const item of allItems) {
    if (isInternalLink(item.url)) {
      const exists = await checkFileExists(item.url);
      if (!exists) {
        validation.warnings.push({
          rule: "broken-link",
          message: `Link target does not exist: ${item.url}`,
          level: "warning"
        });
      }
    } else {
      // 외부 링크는 선택적 검증 (느림)
      const valid = await checkExternalLinkValid(item.url, 5000);
      if (!valid) {
        validation.warnings.push({
          rule: "broken-link",
          message: `External link may be broken: ${item.url}`,
          level: "warning"
        });
      }
    }
  }
}
```

---

## UsageExamples #UsageExamples

### Basic Analysis

```typescript
// ✅ 기본 분석
const result = await analyzeDocument("./docs/feature.md");
// => { metadata, relationships, validation }
```

### With Caching and Link Validation

```typescript
// ✅ 캐시 + 링크 검증
const result = await analyzeDocument("./docs/feature.md", {
  cache: true,
  validateLinks: true
});
```

### With Section Extraction

```typescript
// ✅ 섹션 추출
const result = await analyzeDocument("./docs/feature.md", {
  extractSections: true
});
// => result.sections = { "Overview": "...", "Examples": "..." }
```

---

*Last Updated: 2025-10-14*
*Pipeline: Document Analysis*
