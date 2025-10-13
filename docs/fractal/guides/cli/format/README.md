---
id: "fractal/guides/cli-format"
type: "guide"
status: "active"
---

# Format Commands

**포맷 명령어**: 특수 파일 형식 분석

## 개요

Format 명령어 그룹은 Markdown과 Fractal 문서 등 특수 파일 형식에 특화된 분석을 수행합니다.

# Parent #Parent

* [CLI Guides](../README.md) - CLI 가이드 카테고리

# Children #Children

## 📄 포맷 명령어

* [markdown](./markdown.md) - Markdown 파일 분석, 링크 추적, 헤딩 추출
* [fractal](./fractal.md) - Fractal 문서 검증, 그래프 생성

# Siblings.Related #Siblings.Related

* [Analysis Commands](../analysis/README.md) - 코드 분석
* [Inference Commands](../inference/README.md) - 추론 시스템

# Overview #Overview

---

## 지원 형식

### 1. Markdown
- 링크 추적 (`[text](url)`, `[[wikilink]]`)
- 헤딩 추출 및 구조 분석
- 해시태그 수집
- 심볼 참조 (@ClassName)

### 2. Fractal 문서
- 계층 구조 검증
- Parent/Children 링크 확인
- 순환 참조 감지
- 문서 그래프 생성

## 명령어 비교

| 명령어 | 대상 형식 | 주요 기능 | 출력 |
|--------|-----------|-----------|------|
| `markdown` | `.md` 파일 | 링크 및 구조 분석 | 링크 그래프 |
| `fractal` | Fractal 문서 | 문서 계층 검증 | 검증 리포트 |

## 사용 시나리오

### 1. Markdown 분석
```bash
# 링크 추적
npm run cli -- markdown --track-links --file README.md

# 헤딩 추출
npm run cli -- markdown --extract-headings --directory docs

# 전체 분석
npm run cli -- markdown --analyze --pattern "docs/**/*.md"
```

### 2. Fractal 문서 검증
```bash
# 단일 문서 검증
npm run cli -- fractal --validate --file docs/guide.md

# 배치 검증
npm run cli -- fractal --validate-batch --directory docs/fractal

# 그래프 생성
npm run cli -- fractal --graph --output fractal-graph.json
```

### 3. 문서 통계
```bash
# Markdown 통계
npm run cli -- markdown --stats

# Fractal 구조 통계
npm run cli -- fractal --stats
```

---

## Markdown 의존성 타입

| 타입 | 예시 | 설명 |
|------|------|------|
| `md-link` | `[text](url)` | 표준 Markdown 링크 |
| `md-wikilink` | `[[target]]` | Wiki 스타일 링크 |
| `md-symbol-ref` | `@ClassName` | 심볼 참조 |
| `md-hashtag` | `#tag` | 해시태그 |
| `md-image` | `![alt](url)` | 이미지 링크 |
| `md-contains-heading` | `# Heading` | 헤딩 계층 |

## Fractal 구조 요소

```markdown
---
id: "fractal/category/document"
type: "guide"
status: "active"
---

# Parent #Parent
* [Parent Document](../parent.md)

# Children #Children
* [Child Document](./child.md)
```

## Quick Start

```bash
# 가장 많이 사용하는 명령어
npm run cli -- markdown --track-links --directory docs
npm run cli -- fractal --validate-batch --directory docs/fractal
npm run cli -- markdown --extract-headings --file README.md
```

---

**Last Updated**: 2025-10-12
**Command Count**: 2
**Supported Formats**: Markdown, Fractal
