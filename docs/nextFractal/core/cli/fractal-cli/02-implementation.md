# Fractal CLI Implementation Details

프랙탈 CLI의 내부 구현 상세 사항입니다.

## Parent #Parent

* [Fractal CLI](../fractal-cli.md) @type:specification - CLI 메인 문서

## Dependencies #Dependencies

* [fractal-handler.ts](../../../../../src/cli/handlers/fractal-handler.ts) @type:implementation !required - CLI 핸들러 구현
* [main.ts](../../../../../src/cli/main.ts) @type:implementation !required - CLI 진입점

---

## 🔧 Handler 함수 (fractal-handler.ts)

### 1. runFractalValidation()

**시그니처**:
```typescript
async function runFractalValidation(
  filePath: string,
  options: { verbose?: boolean } = {}
): Promise<void>
```

**위치**: `src/cli/handlers/fractal-handler.ts:13-49`

**동작**:
1. 파일 읽기 (`fs.readFileSync`)
2. FractalDocumentAnalyzer 생성
3. `analyzer.analyze()` 호출
4. `analyzer.visualizeRelationships()` 출력
5. verbose 모드: 섹션/관계 개수 출력
6. 에러 발견 시 `process.exit(1)`

**에러 처리**:
```typescript
try {
  // 분석 로직
} catch (error) {
  console.error("❌ Validation failed:", error);
  process.exit(1);
}
```

---

### 2. runFractalGraph()

**시그니처**:
```typescript
async function runFractalGraph(
  filePath: string,
  options: { format?: "text" | "json"; local?: boolean } = {}
): Promise<void>
```

**위치**: `src/cli/handlers/fractal-handler.ts:54-79`

**동작**:
1. 파일 읽기
2. FractalDocumentAnalyzer 생성
3. `analyzer.analyze()` 호출
4. 포맷 선택:
   - `json`: `JSON.stringify(result, null, 2)`
   - `text`: `printTextGraph()` 호출

**포맷 옵션**:
```typescript
if (options.format === "json") {
  console.log(JSON.stringify(result, null, 2));
} else {
  printTextGraph(result, options.local || false);
}
```

---

### 3. runFractalBatchValidation()

**시그니처**:
```typescript
async function runFractalBatchValidation(
  directory: string,
  options: { pattern?: string; recursive?: boolean } = {}
): Promise<void>
```

**위치**: `src/cli/handlers/fractal-handler.ts:151-197`

**동작**:
1. `findMarkdownFiles()` 호출로 파일 목록 수집
2. 각 파일에 대해:
   - 파일 읽기
   - `analyzer.analyze()` 호출
   - 에러/경고 카운트
3. 전체 요약 출력
4. 에러 발견 시 `process.exit(1)`

**파일 수집 로직**:
```typescript
function findMarkdownFiles(directory: string, recursive: boolean): string[] {
  const files: string[] = [];

  function scan(dir: string): void {
    const entries = fs.readdirSync(dir, { withFileTypes: true });

    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);

      if (entry.isDirectory()) {
        if (recursive && !entry.name.startsWith(".")) {
          scan(fullPath); // 재귀 호출
        }
      } else if (entry.isFile() && entry.name.endsWith(".md")) {
        files.push(fullPath);
      }
    }
  }

  scan(directory);
  return files;
}
```

**특징**:
- `.` 시작 디렉토리 제외 (`.git`, `.github` 등)
- `.md` 확장자만 수집
- 재귀 옵션에 따라 하위 디렉토리 포함

---

### 4. printTextGraph()

**시그니처**:
```typescript
function printTextGraph(result: any, localOnly: boolean): void
```

**위치**: `src/cli/handlers/fractal-handler.ts:84-146`

**목적**: 텍스트 형식으로 관계 그래프 출력

**출력 구조**:
```
📄 [Document ID] (@type)

     ↑
  [Parent Title] @type

  ┌────────────────────────────┐
  │  [Current Document]        │ ⬅️ HERE
  └────────────────────────────┘

  Dependencies:
    → [Dependency Title] #relation !strength

  Children:
    ↓ [Child Title] @type

  Siblings:
    ← [Before Title] (before)
    → [After Title] (after)
    ↔ [Related Title] (related)
```

**메타데이터 표시**:
```typescript
// Dependencies
const strength = item.metadata.strength ? ` !${item.metadata.strength}` : "";
const relation = item.metadata.relation ? ` #${item.metadata.relation}` : "";
console.log(`    → [${item.title}]${relation}${strength}`);

// Children
console.log(`    ↓ [${item.title}] @${item.metadata.type || "unknown"}`);
```

---

## CLI 명령어 등록 (main.ts)

**위치**: `src/cli/main.ts:448-483`

```typescript
program
  .command("fractal")
  .description("Fractal document analysis")
  .option("--validate <file>", "Validate fractal document")
  .option("--graph <file>", "Show document relationships graph")
  .option("--batch <directory>", "Batch validate all documents in directory")
  .option("--format <format>", "Output format (text|json)", "text")
  .option("--local", "Show only local relationships (3-hop)")
  .option("--recursive", "Scan directory recursively")
  .option("-v, --verbose", "Verbose output")
  .action(async (options) => {
    try {
      if (options.validate) {
        await runFractalValidation(options.validate, {
          verbose: options.verbose,
        });
      } else if (options.graph) {
        await runFractalGraph(options.graph, {
          format: options.format,
          local: options.local,
        });
      } else if (options.batch) {
        await runFractalBatchValidation(options.batch, {
          recursive: options.recursive,
        });
      } else {
        console.log(
          "❌ Please specify operation (--validate, --graph, --batch)"
        );
        process.exit(1);
      }
    } catch (error) {
      console.error("❌ Fractal operation failed:", error);
      process.exit(1);
    }
  });
```

**특징**:
- Commander.js 프레임워크 사용
- 옵션 검증: 최소 1개 operation 필수
- 에러 처리: 통합 try-catch로 전역 에러 핸들링

---

*Last Updated: 2025-10-14*
