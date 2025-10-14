---
rdfId: dependency-linker/docs/nextFractal/cli/migration.md
id: fractal-cli-migration
type: guide
status: stable
version: 1.0.0
---

# Document Migration

프랙탈 문서와 폴더를 이동하면서 모든 링크를 자동으로 보정하는 CLI 도구입니다.

## Parent #Parent

* [CLI Tools](./README.md) @type:tools !required - CLI 도구 개요

## Dependencies #Dependencies

* [FractalDocumentMigrator](../../../src/parsers/markdown/FractalDocumentMigrator.ts) @type:implementation !required - 마이그레이션 구현체
* [FractalDocumentAnalyzer](../../../src/parsers/markdown/FractalDocumentAnalyzer.ts) @type:implementation !required - 문서 분석기

## Tests #Tests

* [Migration Tests](../../../tests/fractal-migration.test.ts) @type:test !required - 기본 마이그레이션 테스트
* [Comprehensive Path Tests](../../../tests/fractal-migration-comprehensive.test.ts) @type:test !required - 포괄적 경로 테스트

---

## Overview #Overview

Document Migration 도구는 프랙탈 문서를 이동할 때 발생하는 모든 경로 문제를 자동으로 해결합니다:

- ✅ **내부 링크 자동 보정**: 이동하는 문서 내부의 모든 상대 경로 업데이트
- ✅ **역참조 자동 업데이트**: 이동한 문서를 참조하는 다른 문서들의 경로 업데이트
- ✅ **폴더 재귀 이동**: 하위 모든 파일과 디렉토리 구조 유지하며 이동
- ✅ **15개 관계 태그 지원**: Parent, Children, Dependencies, Siblings, References 등
- ✅ **GraphDB 최적화**: 역참조 찾기 10-100배 성능 향상
- ✅ **Dry-run 모드**: 실행 전 미리보기로 안전하게 확인

---

## Usage #Usage

### 기본 사용법

```bash
npm run migrate:fractal -- <source> <target> [options]
```

### 단일 파일 이동

#### Dry-run (미리보기)

```bash
# 변경사항 미리보기
npm run migrate:fractal -- docs/old/guide.md docs/new/guide.md --dry-run

# 출력 예시:
# === DRY RUN MODE ===
# Would move: docs/old/guide.md → docs/new/guide.md
# Links to update: 3
#   - /abs/path/to/parent.md → ../parent.md
#   - /abs/path/to/child.md → ./child.md
#   - /abs/path/to/utils.md → ../shared/utils.md
```

#### 실제 실행

```bash
# 기본 (백업 포함, 역참조 업데이트)
npm run migrate:fractal -- docs/old/guide.md docs/new/guide.md

# 백업 없이 실행
npm run migrate:fractal -- docs/old/guide.md docs/new/guide.md --no-backup

# 역참조 업데이트 제외
npm run migrate:fractal -- docs/old/guide.md docs/new/guide.md --no-update-refs
```

### 폴더 단위 이동

#### 자동 감지

```bash
# 디렉토리 자동 감지 (폴더면 자동으로 폴더 모드)
npm run migrate:fractal -- docs/old-guides docs/new-guides

# Dry-run으로 확인
npm run migrate:fractal -- docs/old-guides docs/new-guides --dry-run
```

#### 명시적 폴더 플래그

```bash
# --folder 플래그 명시
npm run migrate:fractal -- docs/guides docs/tutorials --folder

# 백업 없이 폴더 이동
npm run migrate:fractal -- docs/guides docs/tutorials --folder --no-backup
```

---

## Options #Options

| Option | Short | Description | Default |
|--------|-------|-------------|---------|
| `--dry-run` | `-d` | 미리보기 모드 (파일 변경 없음) | `false` |
| `--folder` | `-f` | 명시적 폴더 이동 모드 | 자동 감지 |
| `--no-backup` | - | 백업 파일 생성 안 함 | 백업 생성 |
| `--no-update-refs` | - | 역참조 업데이트 안 함 | 업데이트 함 |
| `--project-root` | `-p` | 프로젝트 루트 디렉토리 | `process.cwd()` |
| `--help` | `-h` | 도움말 표시 | - |

---

## Features #Features

### 1. 내부 링크 자동 보정

문서 이동 시 내부의 모든 상대 경로를 새 위치에 맞게 자동 조정합니다.

**지원하는 경로 형식**:
- Dot-relative: `./file.md`
- Parent-relative: `../file.md`
- Nested parent: `../../file.md`
- Same-directory: `file.md`
- With anchors: `./file.md#section`

**예시**:
```markdown
# 원본 (docs/guide.md)
* [Parent](../overview.md)
* [Child](./basics/intro.md)
* [Sibling](./advanced.md)

# 이동 후 (tutorials/guide.md)
* [Parent](../docs/overview.md)      # ← 자동 조정
* [Child](../docs/basics/intro.md)   # ← 자동 조정
* [Sibling](../docs/advanced.md)     # ← 자동 조정
```

### 2. 역참조 자동 업데이트

이동한 문서를 참조하는 **다른 문서들**의 경로도 자동으로 업데이트합니다.

**단일 파일 예시**:
```
docs/old/guide.md → docs/new/guide.md 이동 시

참조 문서 1 (docs/overview.md):
  Before: * [Guide](./old/guide.md)
  After:  * [Guide](./new/guide.md)

참조 문서 2 (docs/intro/intro.md):
  Before: * [Guide](../old/guide.md)
  After:  * [Guide](../new/guide.md)
```

**폴더 이동 예시**:
```
docs/guides/ → docs/tutorials/ 이동 시

외부 참조 (docs/README.md):
  Before: * [Setup](./guides/basics/intro.md)
  After:  * [Setup](./tutorials/basics/intro.md)

내부 파일 (tutorials/basics/intro.md):
  Before: * [Advanced](../advanced/topics.md)
  After:  * [Advanced](../advanced/topics.md)  # ← 상대 경로 유지
```

### 3. 폴더 재귀 이동

폴더와 하위 모든 파일을 구조 유지하며 이동합니다.

**특징**:
- ✅ 하위 모든 마크다운 파일 재귀적 이동
- ✅ 폴더 구조 완전 유지 (서브디렉토리 포함)
- ✅ 폴더 내부 파일 간 링크 자동 보정
- ✅ 외부 참조 자동 업데이트
- ✅ 빈 원본 폴더 자동 삭제

**실행 과정**:
1. **Phase 1**: 모든 파일 이동 + 내부 링크 보정
2. **Phase 2**: 외부 문서의 참조 업데이트

### 4. GraphDB 최적화

GraphDB 연동 시 역참조 찾기가 10-100배 빠릅니다.

**성능 비교**:
```
GraphDB 없이: 전체 프로젝트 스캔
  - 시간: ~1-5초
  - 복잡도: O(n) - 파일 수에 비례

GraphDB 사용: SQL 쿼리
  - 시간: ~10-50ms
  - 복잡도: O(1) - 파일 수와 무관
```

**GraphDB 사용법**:
```typescript
import { GraphDatabase } from '../database/GraphDatabase';
import { FractalDocumentMigrator } from '../parsers/markdown/FractalDocumentMigrator';

const graphDB = new GraphDatabase('./graph.db');
await graphDB.initialize();

const migrator = new FractalDocumentMigrator(projectRoot, graphDB);
await migrator.migrate(source, target, { updateReferences: true });
```

### 5. 백업 시스템

기본적으로 원본 파일의 백업을 생성합니다.

**백업 파일 형식**:
```
원본: docs/guide.md
백업: docs/guide.md.backup
```

**백업 관리**:
```bash
# 백업 포함 (기본)
npm run migrate:fractal -- source target

# 백업 제외
npm run migrate:fractal -- source target --no-backup

# 백업 복구 (수동)
mv docs/guide.md.backup docs/guide.md
```

---

## Examples #Examples

### Example 1: 단일 문서 이동

```bash
# 상황: API 문서를 reference로 이동
npm run migrate:fractal -- \
  docs/api/authentication.md \
  docs/reference/auth-api.md \
  --dry-run

# 확인 후 실행
npm run migrate:fractal -- \
  docs/api/authentication.md \
  docs/reference/auth-api.md
```

### Example 2: 폴더 구조 변경

```bash
# 상황: guides 폴더를 tutorials로 리네임
npm run migrate:fractal -- \
  docs/guides \
  docs/tutorials \
  --dry-run

# 확인 후 실행
npm run migrate:fractal -- \
  docs/guides \
  docs/tutorials
```

### Example 3: 백업 없이 빠른 이동

```bash
# 상황: 임시 파일 이동 (백업 불필요)
npm run migrate:fractal -- \
  temp/draft.md \
  docs/final.md \
  --no-backup
```

### Example 4: 역참조 업데이트 제외

```bash
# 상황: 내부 링크만 보정하고 싶을 때
npm run migrate:fractal -- \
  docs/old.md \
  docs/new.md \
  --no-update-refs
```

---

## Path Handling #PathHandling

### 지원하는 모든 경로 형식

#### 1. Dot-relative (./file.md)
```markdown
docs/guide.md:
  * [Child](./basics/intro.md)

→ tutorials/guide.md:
  * [Child](../docs/basics/intro.md)
```

#### 2. Parent-relative (../file.md)
```markdown
docs/sub/guide.md:
  * [Main](../main.md)

→ tutorials/guide.md:
  * [Main](../docs/main.md)
```

#### 3. Nested parent (../../file.md)
```markdown
a/b/c/guide.md:
  * [Root](../../root.md)

→ x/guide.md:
  * [Root](../a/root.md)
```

#### 4. Same-directory (file.md)
```markdown
docs/guide.md:
  * [Sibling](sibling.md)

→ tutorials/guide.md:
  * [Sibling](../docs/sibling.md)
```

#### 5. With anchors (#section)
```markdown
docs/guide.md:
  * [Section](./doc.md#overview)

→ tutorials/guide.md:
  * [Section](../docs/doc.md#overview)
```

#### 6. External URLs (unchanged)
```markdown
* [API](https://api.example.com)  # ← 변경 안 됨
* [Docs](http://docs.example.com) # ← 변경 안 됨
```

---

## Troubleshooting #Troubleshooting

### 문제 1: 링크가 업데이트되지 않음

**원인**: 외부 URL이거나 프로젝트 외부 파일
**해결**:
```bash
# 로그 확인
npm run migrate:fractal -- source target --dry-run

# 외부 URL은 의도적으로 변경 안 됨
```

### 문제 2: 역참조 찾기가 느림

**원인**: GraphDB 미사용으로 전체 스캔
**해결**:
```typescript
// GraphDB 연동
const graphDB = new GraphDatabase('./graph.db');
const migrator = new FractalDocumentMigrator(root, graphDB);
```

### 문제 3: 백업 파일이 많아짐

**원인**: 반복 테스트로 .backup 파일 누적
**해결**:
```bash
# 백업 파일 일괄 삭제
find . -name "*.md.backup" -delete

# 또는 --no-backup 사용
npm run migrate:fractal -- source target --no-backup
```

### 문제 4: 폴더 이동 후 빈 폴더 남음

**원인**: 마크다운 외 다른 파일 존재
**해결**:
```bash
# 원본 폴더 확인
ls -la docs/old-guides

# 수동 삭제
rm -rf docs/old-guides
```

---

## Implementation Details #Implementation

### 핵심 알고리즘

#### 1. 경로 계산
```typescript
calculateNewRelativePath(
  targetAbsolutePath: string,  // 참조 대상의 절대 경로
  oldSourcePath: string,        // 원본 문서 경로
  newSourcePath: string         // 새 문서 경로
): string {
  // 새 위치에서 target까지의 상대 경로 계산
  const newSourceDir = path.dirname(newSourcePath);
  const relativePath = path.relative(newSourceDir, targetAbsolutePath);

  // ./로 정규화
  return relativePath.startsWith(".")
    ? relativePath
    : `./${relativePath}`;
}
```

#### 2. 경로 매칭
```typescript
updateDocumentPaths(content, pathChanges, sourcePath) {
  const originalPaths = extractOriginalPaths(content);
  const sourceDir = path.dirname(sourcePath);

  for (const change of pathChanges) {
    // 원본 마크다운 경로를 절대 경로로 변환하여 매칭
    const originalPath = originalPaths.find(p => {
      const resolved = path.resolve(sourceDir, p);
      return resolved === change.oldPath;
    });

    if (originalPath) {
      // 정규식으로 안전하게 치환
      content = content.replace(
        new RegExp(`(\\[[^\\]]+\\]\\()${escape(originalPath)}(\\))`),
        `$1${change.newPath}$2`
      );
    }
  }
}
```

#### 3. 폴더 이동 2단계
```typescript
async migrateFolder(sourceFolder, targetFolder, options) {
  // Phase 1: 모든 파일 이동 (내부 링크 보정)
  for (const file of markdownFiles) {
    await migrate(file, newPath, {
      updateReferences: false  // 나중에 일괄 처리
    });
  }

  // Phase 2: 외부 참조 일괄 업데이트
  if (updateReferences) {
    const externalDocs = await findReferencingDocuments(files);
    for (const doc of externalDocs) {
      await updateReferencingDocument(doc, oldPaths, newPaths);
    }
  }
}
```

---

## Testing #Testing

### 테스트 실행

```bash
# 마이그레이션 기본 테스트
npm run test:jest -- tests/fractal-migration.test.ts

# 포괄적 경로 테스트
npm run test:jest -- tests/fractal-migration-comprehensive.test.ts
```

### 테스트 커버리지

- ✅ 11개 기본 마이그레이션 테스트
- ✅ 12개 포괄적 경로 테스트
- ✅ 모든 경로 형식 검증
- ✅ 역참조 업데이트 검증
- ✅ 폴더 이동 검증

---

*Last Updated: 2025-10-14*
