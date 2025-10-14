---
rdfId: dependency-linker/docs/nextFractal/cli/README.md
id: fractal-cli-tools
type: tools
status: stable
version: 1.0.0
---

# CLI Tools

프랙탈 문서 분석 및 관리를 위한 명령줄 도구입니다.

## Parent #Parent

* [Fractal Document Overview](../overview.md) @type:guide !required - 프랙탈 문서 개요

## Children #Children

* [Document Migration](./01-migration.md) @type:guide !required - 파일/폴더 이동 및 경로 보정
* [Document Analysis](./02-analysis.md) @type:guide !required - 문서 분석 기능
* [Document Validation](./03-validation.md) @type:guide !required - 문서 검증 기능
* [CLI Rules](./04-rules.md) @type:specification !required - CLI 명령어 규칙

## Dependencies #Dependencies

* [Parser Implementation](../core/07-parser-implementation.md) @type:specification !required - 파서 구현 명세
* [FractalDocumentMigrator](../../../src/parsers/markdown/FractalDocumentMigrator.ts) @type:implementation !required - 마이그레이션 구현체

---

## Overview #Overview

프랙탈 문서 시스템의 CLI 도구는 다음 주요 기능을 제공합니다:

### 1. Document Migration
문서와 폴더를 이동하면서 모든 내부/외부 링크를 자동으로 보정합니다.
- 단일 파일 이동
- 폴더 재귀 이동
- 역참조 자동 업데이트
- GraphDB 최적화 지원

### 2. Document Analysis
프랙탈 문서의 구조와 관계를 분석합니다.
- 관계 추출 (Parent, Children, Dependencies, etc.)
- 그래프 생성
- 메타데이터 추출

### 3. Document Validation
문서의 무결성과 규칙 준수를 검증합니다.
- 순환 의존성 감지
- Parent 카디널리티 검증
- 링크 유효성 확인

### 4. Convention Extraction
프로젝트의 문서 관리 컨벤션을 추출하고 통합합니다.
- 여러 소스에서 컨벤션 수집
- 통합 문서 자동 생성
- 계층 구조 넘버링 규칙 포함

### 5. Section Complexity Check
문서의 섹션별 복잡도를 분석하고 과도한 내용을 검출합니다.
- 줄 수, 문자 수, 리스트 항목 수 분석
- 임계값 초과 섹션 감지
- 리팩토링 권장 사항 제시

---

## Quick Start #QuickStart

### 문서 이동 (가장 많이 사용)

```bash
# 단일 파일 이동
npm run migrate:fractal -- docs/old/guide.md docs/new/guide.md

# 폴더 전체 이동
npm run migrate:fractal -- docs/old-guides docs/new-guides

# Dry-run (미리보기)
npm run migrate:fractal -- <source> <target> --dry-run
```

### 문서 분석

```bash
# 파일 분석 (검증 + 그래프)
npm run cli -- fractal --analyze <file-path>

# 디렉토리 분석
npm run cli -- fractal --analyze-dir <directory-path> --recursive
```

### 문서 검증

```bash
# 단일 파일 검증
npm run cli -- fractal --validate <file-path>

# 디렉토리 배치 검증
npm run cli -- fractal --batch <directory-path> --recursive
```

### 컨벤션 추출

```bash
# 문서 관리 컨벤션 추출
npm run extract:conventions

# 커스텀 출력 경로
npm run cli -- fractal --extract-conventions custom/path.md
```

### 섹션 복잡도 검사

```bash
# 단일 파일 검사
npm run check:section-complexity docs/guide.md

# 디렉토리 배치 검사
npm run check:section-complexity:batch docs/guides --recursive

# 임계값 커스터마이징
npm run cli -- fractal --check-section-complexity docs/guide.md \
  --max-lines 150 --max-chars 5000 --max-list-items 30

# JSON 출력
npm run cli -- fractal --check-section-complexity docs/guide.md --format json
```

---

## Installation #Installation

CLI 도구는 프로젝트에 포함되어 있습니다:

```bash
# 마이그레이션 스크립트
npm run migrate:fractal -- <source> <target> [options]

# 또는 직접 실행
npx ts-node scripts/fractal-migrate.ts <source> <target> [options]
```

---

*Last Updated: 2025-10-14*
