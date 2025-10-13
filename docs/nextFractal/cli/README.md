---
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

* [CLI Rules](./rules.md) @type:specification !required - CLI 명령어 규칙

## Dependencies #Dependencies

* [Parser Implementation](../core/parser-implementation.md) @type:specification !required - 파서 구현 명세

---

## Overview #Overview

프랙탈 문서 시스템의 CLI 도구는 다음 기능을 제공합니다:

- 문서 분석 및 검증
- 관계 추출 및 그래프 생성
- 순환 의존성 감지
- 문서 건강 체크

---

## Usage #Usage

### 기본 분석

```bash
fractal-doc analyze <file-path>
```

### 디렉토리 분석

```bash
fractal-doc analyze-dir <directory-path>
```

### 검증

```bash
fractal-doc validate <file-path>
```

---

*Last Updated: 2025-10-14*
