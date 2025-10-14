---
rdfId: dependency-linker/docs/nextFractal/core/tags/effects.md
---

# Tag System Effects (Layer 4: Side Effects)

**레이어 정의**: 부수효과 함수 - "외부와 어떻게 상호작용"하는가

**의존성**: contracts.md (인터페이스), types.md (데이터 모델), functions.md (순수 로직)

**피의존성**: pipelines.md, flows.md

---

# Parent #Parent

* [Tag System Overview](./README.md) @type:specification

# Dependencies #Dependencies

* [Contracts](./contracts.md) @type:specification - 태그 인터페이스 정의
* [Types](./types.md) @type:specification - 데이터 모델
* [Functions](./functions.md) @type:specification - 순수 로직

---

## Overview #Overview

이 문서는 Fractal Document System의 **부수효과 함수(Effect Functions)**를 명세합니다.

모든 Effect 함수는:
- **외부 상호작용** (External Interaction): 파일 I/O, DB 접근, 네트워크 호출
- **비결정적** (Non-Deterministic): 동일 입력도 외부 상태에 따라 다른 결과
- **에러 가능** (Fallible): 외부 실패 시 에러 발생
- **순수 함수 활용** (Uses Pure Functions): functions.md의 순수 함수를 내부에서 사용

**Layer 구분**:
- ❌ Layer 3 (functions.md): 순수 함수 (부수효과 없음)
- ✅ Layer 4 (effects.md): 부수효과 함수 (이 문서)
- ✅ Layer 5 (pipelines.md): Effect 조합 (오케스트레이션)

---

## FileSystemEffects #FileSystemEffects

### readDocument

문서 파일 읽기

**함수 시그니처**:
```typescript
async function readDocument(
  filePath: string
): Promise<string>
```

**목적**:
- 마크다운 파일을 파일시스템에서 읽기
- 가장 기본적인 I/O Effect

**구현**:
```typescript
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

/**
 * 문서 파일 읽기
 *
 * @param filePath - 파일 경로 (절대 또는 상대)
 * @returns 파일 내용 (UTF-8 문자열)
 * @throws 파일 없음, 권한 없음, 인코딩 에러 등
 *
 * @example
 * const content = await readDocument("./docs/feature.md");
 * // => "# Feature\n\n## Overview #Overview\n..."
 */
async function readDocument(
  filePath: string
): Promise<string> {
  try {
    const absolutePath = resolve(filePath);
    const content = await readFile(absolutePath, "utf-8");
    return content;
  } catch (error) {
    if (error.code === "ENOENT") {
      throw new Error(`Document not found: ${filePath}`);
    }
    if (error.code === "EACCES") {
      throw new Error(`Permission denied: ${filePath}`);
    }
    throw new Error(`Failed to read document: ${filePath} - ${error.message}`);
  }
}
```

**에러 케이스**:
```typescript
// ❌ 파일 없음
await readDocument("./nonexistent.md")
// => Error: Document not found: ./nonexistent.md

// ❌ 권한 없음
await readDocument("/root/protected.md")
// => Error: Permission denied: /root/protected.md

// ❌ 잘못된 인코딩
await readDocument("./binary-file.pdf")
// => Error: Failed to read document: ... (인코딩 에러)
```

---

### writeDocument

문서 파일 쓰기

**함수 시그니처**:
```typescript
async function writeDocument(
  filePath: string,
  content: string
): Promise<void>
```

**목적**:
- 마크다운 파일을 파일시스템에 쓰기
- 문서 생성, 업데이트

**구현**:
```typescript
import { writeFile, mkdir } from "node:fs/promises";
import { resolve, dirname } from "node:path";

/**
 * 문서 파일 쓰기
 *
 * @param filePath - 파일 경로 (절대 또는 상대)
 * @param content - 파일 내용 (UTF-8 문자열)
 * @throws 권한 없음, 디스크 가득 참 등
 *
 * @example
 * await writeDocument("./docs/new-feature.md", "# New Feature\n\n...");
 */
async function writeDocument(
  filePath: string,
  content: string
): Promise<void> {
  try {
    const absolutePath = resolve(filePath);
    const dir = dirname(absolutePath);

    // 디렉토리 없으면 생성
    await mkdir(dir, { recursive: true });

    // 파일 쓰기
    await writeFile(absolutePath, content, "utf-8");
  } catch (error) {
    if (error.code === "EACCES") {
      throw new Error(`Permission denied: ${filePath}`);
    }
    if (error.code === "ENOSPC") {
      throw new Error(`Disk full: ${filePath}`);
    }
    throw new Error(`Failed to write document: ${filePath} - ${error.message}`);
  }
}
```

**에러 케이스**:
```typescript
// ❌ 권한 없음
await writeDocument("/root/file.md", "content")
// => Error: Permission denied: /root/file.md

// ❌ 디스크 가득 참
await writeDocument("./huge-file.md", "x".repeat(1e10))
// => Error: Disk full: ./huge-file.md
```

---

### listDocumentsInDirectory

디렉토리 내 문서 목록

**함수 시그니처**:
```typescript
async function listDocumentsInDirectory(
  dirPath: string,
  recursive: boolean = false
): Promise<string[]>
```

**목적**:
- 디렉토리 내 모든 `.md` 파일 목록 가져오기
- 재귀 옵션으로 하위 디렉토리 포함 가능

**구현**:
```typescript
import { readdir, stat } from "node:fs/promises";
import { join, resolve } from "node:path";

/**
 * 디렉토리 내 문서 목록
 *
 * @param dirPath - 디렉토리 경로
 * @param recursive - 재귀 탐색 여부 (기본: false)
 * @returns 마크다운 파일 경로 배열
 *
 * @example
 * await listDocumentsInDirectory("./docs", false)
 * // => ["./docs/README.md", "./docs/guide.md"]
 *
 * @example
 * await listDocumentsInDirectory("./docs", true)
 * // => ["./docs/README.md", "./docs/features/auth.md", ...]
 */
async function listDocumentsInDirectory(
  dirPath: string,
  recursive: boolean = false
): Promise<string[]> {
  const absolutePath = resolve(dirPath);
  const results: string[] = [];

  async function scan(dir: string): Promise<void> {
    const entries = await readdir(dir, { withFileTypes: true });

    for (const entry of entries) {
      const fullPath = join(dir, entry.name);

      if (entry.isDirectory()) {
        if (recursive) {
          await scan(fullPath);
        }
      } else if (entry.isFile() && entry.name.endsWith(".md")) {
        results.push(fullPath);
      }
    }
  }

  await scan(absolutePath);
  return results;
}
```

**사용 예시**:
```typescript
// ✅ 단일 레벨
const files = await listDocumentsInDirectory("./docs", false);
// => ["./docs/README.md", "./docs/overview.md"]

// ✅ 재귀
const allFiles = await listDocumentsInDirectory("./docs", true);
// => ["./docs/README.md", "./docs/features/auth.md", "./docs/guides/setup.md"]
```

---

### checkFileExists

파일 존재 여부 확인

**함수 시그니처**:
```typescript
async function checkFileExists(
  filePath: string
): Promise<boolean>
```

**목적**:
- Broken link 검증에 사용
- contracts.md#ValidationContract "Valid Links" 구현

**구현**:
```typescript
import { access } from "node:fs/promises";
import { resolve } from "node:path";

/**
 * 파일 존재 여부 확인
 *
 * @param filePath - 파일 경로
 * @returns true if exists, false otherwise
 *
 * @example
 * await checkFileExists("./docs/feature.md") // => true
 * await checkFileExists("./docs/missing.md") // => false
 */
async function checkFileExists(
  filePath: string
): Promise<boolean> {
  try {
    const absolutePath = resolve(filePath);
    await access(absolutePath);
    return true;
  } catch {
    return false;
  }
}
```

---

## DatabaseEffects #DatabaseEffects

### storeAnalysisResult

분석 결과 저장

**함수 시그니처**:
```typescript
async function storeAnalysisResult(
  db: Database,
  filePath: string,
  result: FractalAnalysisResult
): Promise<void>
```

**목적**:
- 문서 분석 결과를 DB에 캐싱
- 재분석 방지 (성능 최적화)

**구현**:
```typescript
import type { Database } from "sqlite";

/**
 * 분석 결과 저장
 *
 * @param db - SQLite 데이터베이스 연결
 * @param filePath - 문서 파일 경로
 * @param result - 분석 결과
 *
 * @example
 * await storeAnalysisResult(db, "./docs/feature.md", analysisResult);
 */
async function storeAnalysisResult(
  db: Database,
  filePath: string,
  result: FractalAnalysisResult
): Promise<void> {
  const sql = `
    INSERT OR REPLACE INTO fractal_analysis_cache (
      file_path,
      metadata,
      relationships,
      validation,
      timestamp
    ) VALUES (?, ?, ?, ?, ?)
  `;

  await db.run(sql, [
    filePath,
    JSON.stringify(result.metadata),
    JSON.stringify(result.relationships),
    JSON.stringify(result.validation),
    Date.now()
  ]);
}
```

---

### loadAnalysisResult

분석 결과 로드

**함수 시그니처**:
```typescript
async function loadAnalysisResult(
  db: Database,
  filePath: string
): Promise<FractalAnalysisResult | null>
```

**목적**:
- 캐시된 분석 결과 가져오기
- 파일 변경 확인 후 캐시 무효화

**구현**:
```typescript
import { stat } from "node:fs/promises";

/**
 * 분석 결과 로드
 *
 * @param db - SQLite 데이터베이스 연결
 * @param filePath - 문서 파일 경로
 * @returns 캐시된 결과 (없거나 오래되면 null)
 *
 * @example
 * const cached = await loadAnalysisResult(db, "./docs/feature.md");
 * if (cached) {
 *   // 캐시 사용
 * } else {
 *   // 재분석 필요
 * }
 */
async function loadAnalysisResult(
  db: Database,
  filePath: string
): Promise<FractalAnalysisResult | null> {
  const sql = `
    SELECT metadata, relationships, validation, timestamp
    FROM fractal_analysis_cache
    WHERE file_path = ?
  `;

  const row = await db.get(sql, [filePath]);

  if (!row) return null;

  // 파일 수정 시간 확인
  const stats = await stat(filePath);
  const fileModifiedTime = stats.mtimeMs;
  const cacheTime = row.timestamp;

  // 파일이 캐시보다 최신이면 무효화
  if (fileModifiedTime > cacheTime) {
    return null;
  }

  return {
    metadata: JSON.parse(row.metadata),
    relationships: JSON.parse(row.relationships),
    validation: JSON.parse(row.validation)
  };
}
```

---

### storeRelationship

관계 저장 (GraphDB)

**함수 시그니처**:
```typescript
async function storeRelationship(
  db: Database,
  sourceDoc: string,
  targetDoc: string,
  relationshipType: RelationshipField
): Promise<void>
```

**목적**:
- 문서 간 관계를 그래프 DB에 저장
- 전체 문서 그래프 구축

**구현**:
```typescript
/**
 * 관계 저장 (GraphDB)
 *
 * @param db - SQLite/GraphDB 연결
 * @param sourceDoc - 출발 문서 경로
 * @param targetDoc - 도착 문서 경로
 * @param relationshipType - 관계 타입 (parent, children, dependencies 등)
 *
 * @example
 * await storeRelationship(db, "./docs/feature.md", "./docs/parent.md", "parent");
 */
async function storeRelationship(
  db: Database,
  sourceDoc: string,
  targetDoc: string,
  relationshipType: RelationshipField
): Promise<void> {
  const sql = `
    INSERT OR REPLACE INTO document_relationships (
      source,
      target,
      type,
      created_at
    ) VALUES (?, ?, ?, ?)
  `;

  await db.run(sql, [
    sourceDoc,
    targetDoc,
    relationshipType,
    Date.now()
  ]);
}
```

---

### queryRelationships

관계 쿼리

**함수 시그니처**:
```typescript
async function queryRelationships(
  db: Database,
  sourceDoc: string,
  relationshipType?: RelationshipField
): Promise<RelationshipQueryResult[]>
```

**목적**:
- 특정 문서의 관계 조회
- 관계 타입 필터링 가능

**구현**:
```typescript
interface RelationshipQueryResult {
  target: string;
  type: RelationshipField;
  createdAt: number;
}

/**
 * 관계 쿼리
 *
 * @param db - SQLite/GraphDB 연결
 * @param sourceDoc - 출발 문서 경로
 * @param relationshipType - 관계 타입 필터 (선택적)
 * @returns 관계 목록
 *
 * @example
 * // 모든 관계
 * await queryRelationships(db, "./docs/feature.md");
 * // => [{ target: "./docs/parent.md", type: "parent", ... }, ...]
 *
 * @example
 * // Parent만
 * await queryRelationships(db, "./docs/feature.md", "parent");
 * // => [{ target: "./docs/parent.md", type: "parent", ... }]
 */
async function queryRelationships(
  db: Database,
  sourceDoc: string,
  relationshipType?: RelationshipField
): Promise<RelationshipQueryResult[]> {
  let sql = `
    SELECT target, type, created_at as createdAt
    FROM document_relationships
    WHERE source = ?
  `;

  const params: any[] = [sourceDoc];

  if (relationshipType) {
    sql += " AND type = ?";
    params.push(relationshipType);
  }

  const rows = await db.all(sql, params);
  return rows;
}
```

---

## NetworkEffects #NetworkEffects

### fetchExternalDocument

외부 문서 가져오기

**함수 시그니처**:
```typescript
async function fetchExternalDocument(
  url: string,
  timeout: number = 5000
): Promise<string>
```

**목적**:
- 외부 링크 검증 (HTTP 링크 확인)
- contracts.md#ValidationContract "Valid Links" 구현

**구현**:
```typescript
/**
 * 외부 문서 가져오기
 *
 * @param url - 외부 URL (http/https)
 * @param timeout - 타임아웃 (ms, 기본: 5000)
 * @returns 응답 내용
 * @throws 네트워크 에러, 타임아웃, 404 등
 *
 * @example
 * const content = await fetchExternalDocument("https://example.com/doc.md");
 */
async function fetchExternalDocument(
  url: string,
  timeout: number = 5000
): Promise<string> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeout);

  try {
    const response = await fetch(url, {
      signal: controller.signal
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    const content = await response.text();
    return content;
  } catch (error) {
    if (error.name === "AbortError") {
      throw new Error(`Timeout fetching ${url}`);
    }
    throw new Error(`Failed to fetch ${url}: ${error.message}`);
  } finally {
    clearTimeout(timeoutId);
  }
}
```

**사용 예시**:
```typescript
// ✅ 성공
const content = await fetchExternalDocument("https://example.com/doc.md");
// => "# Document\n\n..."

// ❌ 404
await fetchExternalDocument("https://example.com/missing.md")
// => Error: HTTP 404: Not Found

// ❌ 타임아웃
await fetchExternalDocument("https://slow-server.com/doc.md", 1000)
// => Error: Timeout fetching https://slow-server.com/doc.md
```

---

### checkExternalLinkValid

외부 링크 유효성 확인 (HEAD 요청)

**함수 시그니처**:
```typescript
async function checkExternalLinkValid(
  url: string,
  timeout: number = 5000
): Promise<boolean>
```

**목적**:
- 링크 유효성만 확인 (내용 다운로드 안함)
- HEAD 요청으로 성능 최적화

**구현**:
```typescript
/**
 * 외부 링크 유효성 확인
 *
 * @param url - 외부 URL
 * @param timeout - 타임아웃 (ms)
 * @returns true if valid (2xx, 3xx), false otherwise
 *
 * @example
 * await checkExternalLinkValid("https://example.com/doc.md") // => true
 * await checkExternalLinkValid("https://example.com/404.md") // => false
 */
async function checkExternalLinkValid(
  url: string,
  timeout: number = 5000
): Promise<boolean> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeout);

  try {
    const response = await fetch(url, {
      method: "HEAD",
      signal: controller.signal
    });

    // 2xx, 3xx는 valid
    return response.ok || (response.status >= 300 && response.status < 400);
  } catch {
    return false;
  } finally {
    clearTimeout(timeoutId);
  }
}
```

---

## CacheEffects #CacheEffects

### getCachedData

캐시 데이터 조회

**함수 시그니처**:
```typescript
async function getCachedData<T>(
  cache: Map<string, CacheEntry<T>>,
  key: string,
  ttl: number = 3600000 // 1시간
): Promise<T | null>
```

**목적**:
- 메모리 캐시에서 데이터 조회
- TTL 기반 자동 무효화

**구현**:
```typescript
interface CacheEntry<T> {
  data: T;
  timestamp: number;
}

/**
 * 캐시 데이터 조회
 *
 * @param cache - 캐시 Map
 * @param key - 캐시 키
 * @param ttl - Time To Live (ms, 기본: 1시간)
 * @returns 캐시 데이터 (없거나 만료되면 null)
 *
 * @example
 * const cached = await getCachedData(cache, "document:/docs/feature.md");
 * if (cached) {
 *   return cached; // 캐시 히트
 * }
 * // 캐시 미스 - DB/파일 읽기 필요
 */
async function getCachedData<T>(
  cache: Map<string, CacheEntry<T>>,
  key: string,
  ttl: number = 3600000
): Promise<T | null> {
  const entry = cache.get(key);

  if (!entry) return null;

  const age = Date.now() - entry.timestamp;

  if (age > ttl) {
    // 만료된 캐시 제거
    cache.delete(key);
    return null;
  }

  return entry.data;
}
```

---

### setCachedData

캐시 데이터 저장

**함수 시그니처**:
```typescript
async function setCachedData<T>(
  cache: Map<string, CacheEntry<T>>,
  key: string,
  data: T
): Promise<void>
```

**구현**:
```typescript
/**
 * 캐시 데이터 저장
 *
 * @param cache - 캐시 Map
 * @param key - 캐시 키
 * @param data - 저장할 데이터
 *
 * @example
 * await setCachedData(cache, "document:/docs/feature.md", analysisResult);
 */
async function setCachedData<T>(
  cache: Map<string, CacheEntry<T>>,
  key: string,
  data: T
): Promise<void> {
  cache.set(key, {
    data,
    timestamp: Date.now()
  });
}
```

---

### invalidateCache

캐시 무효화

**함수 시그니처**:
```typescript
async function invalidateCache(
  cache: Map<string, CacheEntry<any>>,
  keyPattern?: string | RegExp
): Promise<number>
```

**목적**:
- 특정 패턴의 캐시 항목 제거
- 파일 변경 시 관련 캐시 무효화

**구현**:
```typescript
/**
 * 캐시 무효화
 *
 * @param cache - 캐시 Map
 * @param keyPattern - 키 패턴 (문자열 또는 정규식, 선택적)
 * @returns 제거된 항목 수
 *
 * @example
 * // 모든 캐시 제거
 * await invalidateCache(cache);
 *
 * @example
 * // 특정 디렉토리 캐시 제거
 * await invalidateCache(cache, /^document:\/docs\/features\//);
 */
async function invalidateCache(
  cache: Map<string, CacheEntry<any>>,
  keyPattern?: string | RegExp
): Promise<number> {
  if (!keyPattern) {
    const count = cache.size;
    cache.clear();
    return count;
  }

  let count = 0;

  for (const key of cache.keys()) {
    const matches =
      typeof keyPattern === "string"
        ? key.includes(keyPattern)
        : keyPattern.test(key);

    if (matches) {
      cache.delete(key);
      count++;
    }
  }

  return count;
}
```

---

## LoggingEffects #LoggingEffects

### logAnalysisEvent

분석 이벤트 로깅

**함수 시그니처**:
```typescript
async function logAnalysisEvent(
  logger: Logger,
  event: AnalysisEvent
): Promise<void>
```

**목적**:
- 분석 파이프라인 추적
- 디버깅 및 모니터링

**구현**:
```typescript
interface AnalysisEvent {
  type: "start" | "complete" | "error";
  filePath: string;
  timestamp: number;
  duration?: number;
  error?: string;
}

interface Logger {
  info(message: string, metadata?: any): void;
  warn(message: string, metadata?: any): void;
  error(message: string, metadata?: any): void;
}

/**
 * 분석 이벤트 로깅
 *
 * @param logger - 로거 인스턴스
 * @param event - 분석 이벤트
 *
 * @example
 * await logAnalysisEvent(logger, {
 *   type: "complete",
 *   filePath: "./docs/feature.md",
 *   timestamp: Date.now(),
 *   duration: 125
 * });
 */
async function logAnalysisEvent(
  logger: Logger,
  event: AnalysisEvent
): Promise<void> {
  const { type, filePath, timestamp, duration, error } = event;

  switch (type) {
    case "start":
      logger.info(`Analysis started: ${filePath}`, { timestamp });
      break;

    case "complete":
      logger.info(`Analysis complete: ${filePath}`, {
        timestamp,
        duration: `${duration}ms`
      });
      break;

    case "error":
      logger.error(`Analysis failed: ${filePath}`, {
        timestamp,
        error
      });
      break;
  }
}
```

---

## ErrorHandlingPatterns #ErrorHandlingPatterns

### 에러 래핑 패턴

```typescript
/**
 * Effect 함수 에러 래핑
 *
 * 외부 에러를 도메인 에러로 변환
 */
async function safeReadDocument(
  filePath: string
): Promise<Result<string, DocumentError>> {
  try {
    const content = await readDocument(filePath);
    return { ok: true, value: content };
  } catch (error) {
    return {
      ok: false,
      error: {
        type: "file-read-error",
        message: error.message,
        filePath
      }
    };
  }
}

type Result<T, E> =
  | { ok: true; value: T }
  | { ok: false; error: E };

interface DocumentError {
  type: string;
  message: string;
  filePath: string;
}
```

---

### 재시도 패턴

```typescript
/**
 * 재시도 로직
 *
 * 일시적 실패 대응 (네트워크 등)
 */
async function retryEffect<T>(
  effect: () => Promise<T>,
  maxRetries: number = 3,
  delay: number = 1000
): Promise<T> {
  let lastError: Error;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await effect();
    } catch (error) {
      lastError = error;

      if (attempt < maxRetries) {
        await new Promise(resolve => setTimeout(resolve, delay * attempt));
      }
    }
  }

  throw lastError!;
}

// Usage
const content = await retryEffect(
  () => fetchExternalDocument("https://example.com/doc.md"),
  3,
  1000
);
```

---

### 타임아웃 패턴

```typescript
/**
 * 타임아웃 래퍼
 *
 * 느린 Effect 중단
 */
async function withTimeout<T>(
  effect: () => Promise<T>,
  timeoutMs: number
): Promise<T> {
  return Promise.race([
    effect(),
    new Promise<never>((_, reject) =>
      setTimeout(() => reject(new Error("Timeout")), timeoutMs)
    )
  ]);
}

// Usage
const content = await withTimeout(
  () => readDocument("./large-file.md"),
  5000 // 5초 제한
);
```

---

## CompositionPatterns #CompositionPatterns

### Effect 체이닝

```typescript
/**
 * Effect 순차 실행
 */
async function analyzeAndStore(
  filePath: string,
  db: Database
): Promise<FractalAnalysisResult> {
  // 1. 파일 읽기 (Effect)
  const content = await readDocument(filePath);

  // 2. 파싱 (Pure Function - functions.md)
  const parsed = parseDocument(content);

  // 3. 검증 (Pure Function)
  const validation = validateRelationships(parsed.relationships, configs);

  // 4. 결과 저장 (Effect)
  const result: FractalAnalysisResult = { ...parsed, validation };
  await storeAnalysisResult(db, filePath, result);

  return result;
}
```

---

### Effect 병렬 실행

```typescript
/**
 * 여러 Effect 병렬 실행
 */
async function analyzeMultipleDocuments(
  filePaths: string[],
  db: Database
): Promise<FractalAnalysisResult[]> {
  // 병렬 분석 (Promise.all)
  const results = await Promise.all(
    filePaths.map(filePath => analyzeAndStore(filePath, db))
  );

  return results;
}
```

---

## TestingGuidelines #TestingGuidelines

### Effect 함수 테스트

**1. Mock 외부 의존성**
```typescript
describe("readDocument", () => {
  it("should read file content", async () => {
    // Mock fs
    const mockFs = {
      readFile: jest.fn().mockResolvedValue("# Document")
    };

    const content = await readDocument("./test.md");
    expect(content).toBe("# Document");
  });
});
```

**2. 통합 테스트 (실제 파일)**
```typescript
describe("readDocument (integration)", () => {
  it("should read real file", async () => {
    const content = await readDocument("./fixtures/test.md");
    expect(content).toContain("# Test Document");
  });
});
```

**3. 에러 케이스 테스트**
```typescript
describe("readDocument error cases", () => {
  it("should throw on missing file", async () => {
    await expect(readDocument("./missing.md"))
      .rejects
      .toThrow("Document not found");
  });
});
```

---

*Last Updated: 2025-10-14*
*Layer: 4 (Effects)*
*Dependencies: contracts.md, types.md, functions.md*
