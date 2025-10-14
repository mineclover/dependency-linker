---
rdfId: dependency-linker/docs/nextFractal/core/tags/pipelines.md
---

# Tag System Pipelines (Layer 5: Orchestration)

**레이어 정의**: 오케스트레이션 - "어떻게 조합"하여 실행하는가

**의존성**: contracts.md, types.md, functions.md, effects.md

**피의존성**: flows.md

---

# Parent #Parent

* [Tag System Overview](./README.md) @type:specification

# Dependencies #Dependencies

* [Contracts](./contracts.md) @type:specification - 태그 인터페이스 정의
* [Types](./types.md) @type:specification - 데이터 모델
* [Functions](./functions.md) @type:specification - 순수 로직
* [Effects](./effects.md) @type:specification - 부수효과

---

## Overview #Overview

이 문서는 Fractal Document System의 **파이프라인(Pipelines)**을 명세합니다.

모든 Pipeline은:
- **Effect + Function 조합** (Composition): 순수 함수와 부수효과를 조합
- **다단계 워크플로우** (Multi-Step Workflow): 여러 단계를 순차/병렬 실행
- **에러 처리** (Error Handling): 각 단계의 실패를 처리
- **상태 전달** (State Passing): 단계 간 데이터 전달

**Layer 구분**:
- ❌ Layer 3 (functions.md): 순수 함수 (단일 변환)
- ❌ Layer 4 (effects.md): 부수효과 함수 (단일 I/O)
- ✅ Layer 5 (pipelines.md): 파이프라인 (이 문서 - 조합 및 오케스트레이션)

---

## DocumentAnalysisPipeline #DocumentAnalysisPipeline

### analyzeDocument

전체 문서 분석 파이프라인

**파이프라인 시그니처**:
```typescript
async function analyzeDocument(
  filePath: string,
  options: AnalysisOptions
): Promise<FractalAnalysisResult>
```

**단계 구성**:
1. **Load** (Effect): 파일 읽기
2. **Parse Metadata** (Function): Frontmatter 파싱
3. **Extract Relationships** (Function): 15개 태그 추출
4. **Normalize** (Function): URL 정규화, 메타데이터 기본값
5. **Validate** (Function): 카디널리티, 순환 의존성 검증
6. **Cache** (Effect): 결과 저장

**구현**:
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

**헬퍼 함수들**:
```typescript
/**
 * Frontmatter 파싱
 */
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

/**
 * 모든 관계 추출
 */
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

/**
 * 모든 관계 정규화
 */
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

/**
 * 모든 링크 검증 (비동기)
 */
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

**사용 예시**:
```typescript
// ✅ 기본 분석
const result = await analyzeDocument("./docs/feature.md");
// => { metadata, relationships, validation }

// ✅ 캐시 + 링크 검증
const result = await analyzeDocument("./docs/feature.md", {
  cache: true,
  validateLinks: true
});

// ✅ 섹션 추출
const result = await analyzeDocument("./docs/feature.md", {
  extractSections: true
});
// => result.sections = { "Overview": "...", "Examples": "..." }
```

---

## BatchAnalysisPipeline #BatchAnalysisPipeline

### analyzeDirectory

디렉토리 전체 분석 파이프라인

**파이프라인 시그니처**:
```typescript
async function analyzeDirectory(
  dirPath: string,
  options: BatchAnalysisOptions
): Promise<BatchAnalysisResult>
```

**단계 구성**:
1. **List Files** (Effect): 디렉토리 내 `.md` 파일 목록
2. **Parallel Analysis** (Pipeline): 각 파일 분석 (병렬)
3. **Build Graph** (Function): 전체 문서 관계 그래프 구축
4. **Detect Cycles** (Function): 순환 의존성 탐지
5. **Generate Report** (Function): 분석 리포트 생성

**구현**:
```typescript
interface BatchAnalysisOptions extends AnalysisOptions {
  recursive?: boolean;     // 재귀 탐색
  concurrency?: number;    // 병렬 실행 수 (기본: 5)
}

interface BatchAnalysisResult {
  documents: Map<string, FractalAnalysisResult>;
  graph: Map<string, string[]>;
  cycles: string[][];
  summary: AnalysisSummary;
}

interface AnalysisSummary {
  totalDocuments: number;
  validDocuments: number;
  errorCount: number;
  warningCount: number;
  duration: number;
}

/**
 * 디렉토리 전체 분석 파이프라인
 *
 * @param dirPath - 디렉토리 경로
 * @param options - 분석 옵션
 * @returns 배치 분석 결과 (모든 문서 + 그래프 + 순환 감지)
 *
 * @example
 * const result = await analyzeDirectory("./docs", {
 *   recursive: true,
 *   concurrency: 10
 * });
 * // => {
 * //   documents: Map { "./docs/a.md" => result, ... },
 * //   graph: Map { "./docs/a.md" => ["./docs/b.md"], ... },
 * //   cycles: [["./docs/a.md", "./docs/b.md", "./docs/a.md"]],
 * //   summary: { totalDocuments: 15, ... }
 * // }
 */
async function analyzeDirectory(
  dirPath: string,
  options: BatchAnalysisOptions = {}
): Promise<BatchAnalysisResult> {
  const startTime = performance.now();

  // Step 1: List Files (Effect)
  const filePaths = await listDocumentsInDirectory(
    dirPath,
    options.recursive ?? false
  );

  // Step 2: Parallel Analysis (Pipeline)
  const concurrency = options.concurrency ?? 5;
  const documents = new Map<string, FractalAnalysisResult>();
  let errorCount = 0;
  let warningCount = 0;

  // 병렬 실행 (Batch 처리)
  for (let i = 0; i < filePaths.length; i += concurrency) {
    const batch = filePaths.slice(i, i + concurrency);

    const results = await Promise.allSettled(
      batch.map(filePath => analyzeDocument(filePath, options))
    );

    for (let j = 0; j < batch.length; j++) {
      const filePath = batch[j];
      const result = results[j];

      if (result.status === "fulfilled") {
        documents.set(filePath, result.value);
        errorCount += result.value.validation.errors.length;
        warningCount += result.value.validation.warnings.length;
      } else {
        console.error(`Failed to analyze ${filePath}:`, result.reason);
      }
    }
  }

  // Step 3: Build Graph (Function)
  const graph = buildDependencyGraph(documents);

  // Step 4: Detect Cycles (Function)
  const cycles: string[][] = [];
  for (const docPath of documents.keys()) {
    const cycle = detectCircularDependency(graph, docPath);
    if (cycle) {
      cycles.push(cycle);
    }
  }

  // Step 5: Generate Summary
  const duration = performance.now() - startTime;
  const validDocuments = Array.from(documents.values()).filter(
    doc => doc.validation.valid
  ).length;

  const summary: AnalysisSummary = {
    totalDocuments: filePaths.length,
    validDocuments,
    errorCount,
    warningCount,
    duration
  };

  return {
    documents,
    graph,
    cycles,
    summary
  };
}
```

**헬퍼 함수**:
```typescript
/**
 * 문서 맵으로부터 의존성 그래프 구축
 */
function buildDependencyGraph(
  documents: Map<string, FractalAnalysisResult>
): Map<string, string[]> {
  const graph = new Map<string, string[]>();

  for (const [docPath, result] of documents.entries()) {
    const deps = result.relationships.dependencies.map(item => item.url);
    graph.set(docPath, deps);
  }

  return graph;
}
```

**사용 예시**:
```typescript
// ✅ 단일 레벨 분석
const result = await analyzeDirectory("./docs", {
  recursive: false
});
// => { documents: Map(...), graph: Map(...), cycles: [], summary: {...} }

// ✅ 재귀 + 병렬 10개
const result = await analyzeDirectory("./docs", {
  recursive: true,
  concurrency: 10,
  validateLinks: true
});

console.log(`Analyzed ${result.summary.totalDocuments} documents`);
console.log(`Found ${result.cycles.length} circular dependencies`);
```

---

## ValidationPipeline #ValidationPipeline

### validateDocumentGraph

전체 문서 그래프 검증 파이프라인

**파이프라인 시그니처**:
```typescript
async function validateDocumentGraph(
  documents: Map<string, FractalAnalysisResult>
): Promise<GraphValidationResult>
```

**단계 구성**:
1. **Build Graph** (Function): 의존성 그래프 구축
2. **Detect Cycles** (Function): 순환 의존성 탐지
3. **Check Bidirectional** (Function): 양방향 일관성 확인
4. **Validate Links** (Effect): 모든 링크 유효성 확인
5. **Generate Report** (Function): 검증 리포트 생성

**구현**:
```typescript
interface GraphValidationResult {
  valid: boolean;
  cycles: string[][];
  brokenLinks: BrokenLinkInfo[];
  inconsistencies: BidirectionalInconsistency[];
  summary: ValidationSummary;
}

interface BrokenLinkInfo {
  source: string;
  target: string;
  field: RelationshipField;
}

interface BidirectionalInconsistency {
  docA: string;
  docB: string;
  reason: string;
}

interface ValidationSummary {
  totalDocuments: number;
  cycleCount: number;
  brokenLinkCount: number;
  inconsistencyCount: number;
}

/**
 * 전체 문서 그래프 검증 파이프라인
 *
 * @param documents - 분석된 문서 맵
 * @returns 그래프 검증 결과
 *
 * @example
 * const result = await validateDocumentGraph(documents);
 * if (!result.valid) {
 *   console.log(`Found ${result.cycles.length} cycles`);
 *   console.log(`Found ${result.brokenLinks.length} broken links`);
 * }
 */
async function validateDocumentGraph(
  documents: Map<string, FractalAnalysisResult>
): Promise<GraphValidationResult> {
  // Step 1: Build Graph
  const graph = buildDependencyGraph(documents);

  // Step 2: Detect Cycles
  const cycles: string[][] = [];
  for (const docPath of documents.keys()) {
    const cycle = detectCircularDependency(graph, docPath);
    if (cycle && !cycles.some(c => arraysEqual(c, cycle))) {
      cycles.push(cycle);
    }
  }

  // Step 3: Check Bidirectional Consistency
  const inconsistencies = checkBidirectionalConsistency(documents);

  // Step 4: Validate Links (병렬)
  const brokenLinks = await validateAllDocumentLinks(documents);

  // Step 5: Generate Summary
  const summary: ValidationSummary = {
    totalDocuments: documents.size,
    cycleCount: cycles.length,
    brokenLinkCount: brokenLinks.length,
    inconsistencyCount: inconsistencies.length
  };

  return {
    valid: cycles.length === 0 && brokenLinks.length === 0,
    cycles,
    brokenLinks,
    inconsistencies,
    summary
  };
}

/**
 * 양방향 일관성 확인
 */
function checkBidirectionalConsistency(
  documents: Map<string, FractalAnalysisResult>
): BidirectionalInconsistency[] {
  const inconsistencies: BidirectionalInconsistency[] = [];

  for (const [docPath, result] of documents.entries()) {
    // Children → Parent 일관성
    for (const child of result.relationships.children) {
      const childDoc = documents.get(child.url);
      if (childDoc) {
        const hasParentLink = childDoc.relationships.parent.some(
          p => p.url === docPath
        );
        if (!hasParentLink) {
          inconsistencies.push({
            docA: docPath,
            docB: child.url,
            reason: `${docPath} lists ${child.url} as child, but ${child.url} does not list ${docPath} as parent`
          });
        }
      }
    }
  }

  return inconsistencies;
}

/**
 * 모든 문서의 링크 검증
 */
async function validateAllDocumentLinks(
  documents: Map<string, FractalAnalysisResult>
): Promise<BrokenLinkInfo[]> {
  const brokenLinks: BrokenLinkInfo[] = [];

  for (const [docPath, result] of documents.entries()) {
    for (const [field, items] of Object.entries(result.relationships)) {
      for (const item of items as RelationshipItem[]) {
        if (isInternalLink(item.url)) {
          const exists = await checkFileExists(item.url);
          if (!exists) {
            brokenLinks.push({
              source: docPath,
              target: item.url,
              field: field as RelationshipField
            });
          }
        }
      }
    }
  }

  return brokenLinks;
}
```

**사용 예시**:
```typescript
// ✅ 전체 그래프 검증
const batchResult = await analyzeDirectory("./docs", { recursive: true });
const validation = await validateDocumentGraph(batchResult.documents);

if (!validation.valid) {
  console.error("Graph validation failed:");
  console.error(`  Cycles: ${validation.cycles.length}`);
  console.error(`  Broken links: ${validation.brokenLinks.length}`);
  console.error(`  Inconsistencies: ${validation.inconsistencies.length}`);

  for (const cycle of validation.cycles) {
    console.error(`  Cycle: ${cycle.join(" → ")}`);
  }
}
```

---

## CachingPipeline #CachingPipeline

### analyzeWithCache

캐시 기반 분석 파이프라인

**파이프라인 시그니처**:
```typescript
async function analyzeWithCache(
  filePath: string,
  db: Database,
  options: AnalysisOptions
): Promise<FractalAnalysisResult>
```

**단계 구성**:
1. **Check File Modified** (Effect): 파일 수정 시간 확인
2. **Load Cache** (Effect): 캐시된 결과 로드
3. **Compare Timestamps** (Function): 캐시 유효성 확인
4. **Analyze (if needed)** (Pipeline): 캐시 미스 시 분석
5. **Store Cache** (Effect): 새 결과 캐싱

**구현**:
```typescript
import { stat } from "node:fs/promises";

/**
 * 캐시 기반 분석 파이프라인
 *
 * @param filePath - 문서 파일 경로
 * @param db - 데이터베이스 연결
 * @param options - 분석 옵션
 * @returns 분석 결과 (캐시 또는 새로 분석)
 *
 * @example
 * const result = await analyzeWithCache("./docs/feature.md", db, {});
 * // => 첫 실행: 파일 분석 → DB 캐시
 * // => 두 번째 실행: DB에서 로드 (빠름)
 */
async function analyzeWithCache(
  filePath: string,
  db: Database,
  options: AnalysisOptions = {}
): Promise<FractalAnalysisResult> {
  // Step 1: Check File Modified (Effect)
  const stats = await stat(filePath);
  const fileModifiedTime = stats.mtimeMs;

  // Step 2: Load Cache (Effect)
  const cached = await loadAnalysisResult(db, filePath);

  // Step 3: Compare Timestamps (Function)
  if (cached && cached.cacheTimestamp > fileModifiedTime) {
    console.log(`Cache hit: ${filePath}`);
    return cached.result;
  }

  console.log(`Cache miss: ${filePath}`);

  // Step 4: Analyze (Pipeline)
  const result = await analyzeDocument(filePath, options);

  // Step 5: Store Cache (Effect)
  await storeAnalysisResult(db, filePath, result, Date.now());

  return result;
}
```

---

## ReportGenerationPipeline #ReportGenerationPipeline

### generateAnalysisReport

분석 리포트 생성 파이프라인

**파이프라인 시그니처**:
```typescript
async function generateAnalysisReport(
  batchResult: BatchAnalysisResult,
  outputPath: string
): Promise<void>
```

**단계 구성**:
1. **Aggregate Statistics** (Function): 통계 집계
2. **Format Report** (Function): 마크다운 리포트 생성
3. **Write File** (Effect): 리포트 파일 쓰기

**구현**:
```typescript
/**
 * 분석 리포트 생성 파이프라인
 *
 * @param batchResult - 배치 분석 결과
 * @param outputPath - 출력 파일 경로
 *
 * @example
 * const batchResult = await analyzeDirectory("./docs", { recursive: true });
 * await generateAnalysisReport(batchResult, "./analysis-report.md");
 */
async function generateAnalysisReport(
  batchResult: BatchAnalysisResult,
  outputPath: string
): Promise<void> {
  // Step 1: Aggregate Statistics (Function)
  const stats = aggregateStatistics(batchResult);

  // Step 2: Format Report (Function)
  const markdown = formatReportMarkdown(stats, batchResult);

  // Step 3: Write File (Effect)
  await writeDocument(outputPath, markdown);

  console.log(`Report generated: ${outputPath}`);
}

/**
 * 통계 집계
 */
function aggregateStatistics(
  batchResult: BatchAnalysisResult
): ReportStatistics {
  const tagCounts = new Map<RelationshipField, number>();

  for (const doc of batchResult.documents.values()) {
    for (const [field, items] of Object.entries(doc.relationships)) {
      const current = tagCounts.get(field as RelationshipField) || 0;
      tagCounts.set(field as RelationshipField, current + items.length);
    }
  }

  return {
    totalDocuments: batchResult.summary.totalDocuments,
    validDocuments: batchResult.summary.validDocuments,
    errorCount: batchResult.summary.errorCount,
    warningCount: batchResult.summary.warningCount,
    cycleCount: batchResult.cycles.length,
    tagCounts,
    duration: batchResult.summary.duration
  };
}

/**
 * 마크다운 리포트 포맷팅
 */
function formatReportMarkdown(
  stats: ReportStatistics,
  batchResult: BatchAnalysisResult
): string {
  return `# Fractal Document Analysis Report

## Summary

- **Total Documents**: ${stats.totalDocuments}
- **Valid Documents**: ${stats.validDocuments}
- **Errors**: ${stats.errorCount}
- **Warnings**: ${stats.warningCount}
- **Cycles**: ${stats.cycleCount}
- **Analysis Duration**: ${(stats.duration / 1000).toFixed(2)}s

## Tag Usage

| Tag | Count |
|-----|-------|
${Array.from(stats.tagCounts.entries())
  .sort((a, b) => b[1] - a[1])
  .map(([tag, count]) => `| ${tag} | ${count} |`)
  .join("\n")}

## Circular Dependencies

${
  batchResult.cycles.length === 0
    ? "✅ No circular dependencies found"
    : batchResult.cycles
        .map(cycle => `- ❌ ${cycle.join(" → ")}`)
        .join("\n")
}

## Document List

${Array.from(batchResult.documents.entries())
  .map(
    ([path, doc]) =>
      `- ${doc.validation.valid ? "✅" : "❌"} [${path}](${path})`
  )
  .join("\n")}
`;
}
```

**사용 예시**:
```typescript
// ✅ 전체 분석 + 리포트 생성
const batchResult = await analyzeDirectory("./docs", {
  recursive: true,
  validateLinks: true
});

await generateAnalysisReport(batchResult, "./analysis-report.md");
// => analysis-report.md 생성
```

---

## IncrementalAnalysisPipeline #IncrementalAnalysisPipeline

### analyzeChangedDocuments

변경된 문서만 재분석 파이프라인

**파이프라인 시그니처**:
```typescript
async function analyzeChangedDocuments(
  dirPath: string,
  db: Database,
  options: AnalysisOptions
): Promise<IncrementalAnalysisResult>
```

**단계 구성**:
1. **List All Files** (Effect): 현재 파일 목록
2. **Load Previous State** (Effect): 이전 분석 상태 로드
3. **Detect Changes** (Function): 변경/추가/삭제 파일 감지
4. **Analyze Changed** (Pipeline): 변경된 파일만 분석
5. **Update State** (Effect): 새 상태 저장

**구현**:
```typescript
interface IncrementalAnalysisResult {
  analyzed: Map<string, FractalAnalysisResult>;
  added: string[];
  modified: string[];
  deleted: string[];
  unchanged: string[];
}

/**
 * 변경된 문서만 재분석 파이프라인
 *
 * @param dirPath - 디렉토리 경로
 * @param db - 데이터베이스 연결
 * @param options - 분석 옵션
 * @returns 증분 분석 결과
 *
 * @example
 * const result = await analyzeChangedDocuments("./docs", db, {});
 * console.log(`Modified: ${result.modified.length}`);
 * console.log(`Added: ${result.added.length}`);
 * console.log(`Deleted: ${result.deleted.length}`);
 */
async function analyzeChangedDocuments(
  dirPath: string,
  db: Database,
  options: AnalysisOptions = {}
): Promise<IncrementalAnalysisResult> {
  // Step 1: List All Files
  const currentFiles = new Set(
    await listDocumentsInDirectory(dirPath, true)
  );

  // Step 2: Load Previous State
  const previousFiles = await loadPreviousFileList(db);

  // Step 3: Detect Changes
  const added: string[] = [];
  const modified: string[] = [];
  const deleted: string[] = [];
  const unchanged: string[] = [];

  for (const file of currentFiles) {
    if (!previousFiles.has(file)) {
      added.push(file);
    } else {
      const changed = await isFileModified(file, db);
      if (changed) {
        modified.push(file);
      } else {
        unchanged.push(file);
      }
    }
  }

  for (const file of previousFiles) {
    if (!currentFiles.has(file)) {
      deleted.push(file);
    }
  }

  // Step 4: Analyze Changed
  const toAnalyze = [...added, ...modified];
  const analyzed = new Map<string, FractalAnalysisResult>();

  for (const file of toAnalyze) {
    const result = await analyzeDocument(file, options);
    analyzed.set(file, result);
    await storeAnalysisResult(db, file, result, Date.now());
  }

  // Step 5: Update State
  await updateFileList(db, Array.from(currentFiles));

  // Step 6: Clean up deleted files
  for (const file of deleted) {
    await deleteAnalysisResult(db, file);
  }

  return {
    analyzed,
    added,
    modified,
    deleted,
    unchanged
  };
}

/**
 * 파일 수정 여부 확인
 */
async function isFileModified(
  filePath: string,
  db: Database
): Promise<boolean> {
  const stats = await stat(filePath);
  const cached = await loadAnalysisResult(db, filePath);

  if (!cached) return true;

  return stats.mtimeMs > cached.cacheTimestamp;
}
```

**사용 예시**:
```typescript
// ✅ 증분 분석 (변경된 파일만)
const result = await analyzeChangedDocuments("./docs", db, {
  validateLinks: true
});

console.log(`Analyzed ${result.added.length + result.modified.length} files`);
console.log(`Skipped ${result.unchanged.length} unchanged files`);
```

---

## ErrorRecoveryPatterns #ErrorRecoveryPatterns

### resilientAnalysis

에러 복구 기능이 있는 분석 파이프라인

**파이프라인 시그니처**:
```typescript
async function resilientAnalysis(
  filePath: string,
  options: ResilientAnalysisOptions
): Promise<Result<FractalAnalysisResult, AnalysisError>>
```

**구현**:
```typescript
interface ResilientAnalysisOptions extends AnalysisOptions {
  retries?: number;      // 재시도 횟수 (기본: 3)
  fallback?: boolean;    // 실패 시 partial 결과 반환
}

type Result<T, E> =
  | { ok: true; value: T }
  | { ok: false; error: E };

interface AnalysisError {
  type: string;
  message: string;
  filePath: string;
  partial?: Partial<FractalAnalysisResult>;
}

/**
 * 에러 복구 기능이 있는 분석 파이프라인
 *
 * @param filePath - 문서 파일 경로
 * @param options - 분석 옵션 (재시도, fallback)
 * @returns Result 타입 (성공 또는 에러)
 *
 * @example
 * const result = await resilientAnalysis("./docs/feature.md", {
 *   retries: 3,
 *   fallback: true
 * });
 *
 * if (result.ok) {
 *   console.log("Analysis successful");
 * } else {
 *   console.error("Analysis failed:", result.error.message);
 *   if (result.error.partial) {
 *     console.log("Using partial result");
 *   }
 * }
 */
async function resilientAnalysis(
  filePath: string,
  options: ResilientAnalysisOptions = {}
): Promise<Result<FractalAnalysisResult, AnalysisError>> {
  const retries = options.retries ?? 3;
  let lastError: Error;

  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const result = await analyzeDocument(filePath, options);
      return { ok: true, value: result };
    } catch (error) {
      lastError = error;
      console.warn(`Attempt ${attempt}/${retries} failed: ${error.message}`);

      if (attempt < retries) {
        await new Promise(resolve => setTimeout(resolve, 1000 * attempt));
      }
    }
  }

  // Fallback: Partial result
  if (options.fallback) {
    try {
      const content = await readDocument(filePath);
      const { frontmatter } = parseFrontmatter(content);

      return {
        ok: false,
        error: {
          type: "analysis-failed-with-partial",
          message: lastError!.message,
          filePath,
          partial: {
            metadata: frontmatter || {},
            relationships: createEmptyRelationships(),
            validation: {
              valid: false,
              errors: [
                {
                  rule: "analysis-failed",
                  message: lastError!.message,
                  level: "error"
                }
              ],
              warnings: []
            }
          }
        }
      };
    } catch {
      // Fallback도 실패
    }
  }

  return {
    ok: false,
    error: {
      type: "analysis-failed",
      message: lastError!.message,
      filePath
    }
  };
}
```

---

*Last Updated: 2025-10-14*
*Layer: 5 (Pipelines)*
*Dependencies: contracts.md, types.md, functions.md, effects.md*
