---
rdfId: dependency-linker/docs/nextFractal/core/cli/fractal-cli.md
id: fractal-cli-commands
type: specification
status: stable
version: 1.0.0
---

# Fractal CLI 명령어

프랙탈 문서 분석 및 검증을 위한 CLI 도구입니다.

## Parent #Parent

* [Parser Implementation](../07-parser-implementation.md) @type:specification - 파서 구현 명세

## Dependencies #Dependencies

* [fractal-handler.ts](../../../../src/cli/handlers/fractal-handler.ts) @type:implementation !required - CLI 핸들러 구현
* [main.ts](../../../../src/cli/main.ts) @type:implementation !required - CLI 진입점

## Children #Children

* [Commands Reference](./fractal-cli/01-commands.md) @type:documentation - 모든 CLI 명령어 상세 레퍼런스
* [Implementation Details](./fractal-cli/02-implementation.md) @type:documentation - Handler 함수 및 내부 구현
* [Usage Scenarios](./fractal-cli/03-usage-scenarios.md) @type:guide - 실전 사용 패턴 및 통합 예제
* [Troubleshooting](./fractal-cli/04-troubleshooting.md) @type:guide - 일반 문제 해결 방법
* [Performance & Extensibility](./fractal-cli/05-performance-extensibility.md) @type:guide - 성능 특성 및 확장 방법

## Siblings.Related #Siblings.Related

* [Document Analyzer](../parser/document-analyzer.md) @type:specification #relation:complementary - 문서 분석기
* [Heading Tag Parser](../parser/heading-tag-parser.md) @type:specification #relation:complementary - 헤딩 태그 파서

---

## Overview #Overview

### 목적

프랙탈 문서를 명령줄에서 분석하고 검증하는 도구를 제공합니다.

### 핵심 기능

1. **문서 검증**: 단일 문서의 구조 및 관계 검증
2. **관계 그래프**: 문서 간 관계를 시각적으로 표현
3. **배치 검증**: 디렉토리 내 모든 문서를 일괄 검증

---

## 🚀 Quick Start

### 설치

```bash
npm install
npm run build
```

### 기본 사용법

```bash
# 단일 문서 검증
npm run cli -- fractal --validate docs/overview.md

# 관계 그래프 출력
npm run cli -- fractal --graph docs/overview.md

# 디렉토리 일괄 검증
npm run cli -- fractal --batch docs/nextFractal --recursive
```

---

## 📚 명령어 개요

### validate - 문서 검증
단일 프랙탈 문서의 구조 및 관계 검증

```bash
fractal --validate <file> [-v|--verbose]
```

**상세 정보**: [Commands Reference](./fractal-cli/01-commands.md#1-validate---문서-검증)

---

### graph - 관계 그래프
문서 간 관계를 그래프 형태로 시각화 (text/json 형식)

```bash
fractal --graph <file> [--format <format>] [--local]
```

**상세 정보**: [Commands Reference](./fractal-cli/01-commands.md#2-graph---관계-그래프-출력)

---

### batch - 배치 검증
디렉토리 내 모든 마크다운 문서를 일괄 검증

```bash
fractal --batch <directory> [--recursive]
```

**상세 정보**: [Commands Reference](./fractal-cli/01-commands.md#3-batch---배치-검증)

---

## 🔧 내부 구조

### CLI 핸들러 함수
- `runFractalValidation()` - 문서 검증 실행
- `runFractalGraph()` - 관계 그래프 생성
- `runFractalBatchValidation()` - 배치 검증 실행
- `printTextGraph()` - 텍스트 그래프 출력

**상세 정보**: [Implementation Details](./fractal-cli/02-implementation.md)

---

## 💡 사용 가이드

### 실전 시나리오
1. 단일 문서 작성 후 검증
2. 문서 관계 시각화
3. 전체 문서 구조 검증
4. CI/CD 파이프라인 통합
5. Pre-commit Hook 설정

**상세 정보**: [Usage Scenarios](./fractal-cli/03-usage-scenarios.md)

---

## 🔍 참고 자료

### 문제 해결
일반적인 에러 및 해결 방법: [Troubleshooting](./fractal-cli/04-troubleshooting.md)

### 성능 및 확장
벤치마크 및 확장 방법: [Performance & Extensibility](./fractal-cli/05-performance-extensibility.md)

---

*Last Updated: 2025-10-14*
