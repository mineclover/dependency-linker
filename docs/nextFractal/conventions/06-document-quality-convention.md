---
rdfId: dependency-linker/docs/nextFractal/conventions/document-quality-convention.md
id: document-quality-convention
type: convention
status: stable
version: 1.0.0
---

# Document Quality Convention

**핵심 원칙**: 모든 프랙탈 문서는 자동 검증 가능한 품질 기준을 충족해야 한다.

## Parent #Parent

* [Conventions Overview](./README.md) @type:convention !required - 컨벤션 개요

## Dependencies #Dependencies

* [Heading Tag Convention](./01-heading-tag-convention.md) @type:convention !required - 헤딩 태그 규칙
* [Validation Rules](../core/01-tags/validation-rules.md) @type:specification !required - 검증 규칙 명세
* [FractalDocumentAnalyzer](../../../src/parsers/markdown/FractalDocumentAnalyzer.ts) @type:implementation !required - 분석기 구현

---

## Overview #Overview

프랙탈 문서의 **일관성, 정확성, 유지보수성**을 보장하기 위한 3단계 품질 검증 체계입니다.

### 검증 3단계

```
1️⃣ Format Validation (기본 형식)
   ↓ 필수 필드, 구조 검사

2️⃣ Auto-fix (자동 개선)
   ↓ 수정 가능한 문제 자동 해결

3️⃣ Lint Check (품질 검증)
   ↓ 복잡도, 일관성, 링크 검증
```

### 적용 시점

- **작성 시**: Pre-commit hook으로 자동 검증
- **병합 시**: CI/CD 파이프라인에서 검증
- **정기 점검**: 주기적 전체 문서 검증

---

## 1. Format Validation (기본 형식 검사) #FormatValidation

프랙탈 문서의 기본 형식 검증에 대한 상세 내용은 다음 문서를 참조하세요.

#### Children #Children

* [기본 형식 검사 상세](./document-quality-convention/format-validation.md) @type:specification - Frontmatter, Heading Tag, 필수 섹션 구조 검증

---

## 2. Auto-fix (자동 개선) #AutoFix

프랙탈 문서의 자동 개선 기능에 대한 상세 내용은 다음 문서를 참조하세요.

#### Children #Children

* [자동 개선 상세](./document-quality-convention/auto-fix.md) @type:specification - Frontmatter, Heading Tag 자동 생성, Entry Point 최적화

---

## 3. Lint Check (품질 검증) #LintCheck

프랙탈 문서의 Lint Check (품질 검증)에 대한 상세 내용은 다음 문서를 참조하세요.

#### Children #Children

* [Lint Check 상세](./document-quality-convention/lint-check.md) @type:specification - 섹션 복잡도, 관계 일관성, 링크 유효성, 구현 참조, 중복 내용 검출

---

## 4. Validation Process (검증 프로세스) #ValidationProcess

프랙탈 문서의 검증 프로세스에 대한 상세 내용은 다음 문서를 참조하세요.

#### Children #Children

* [검증 프로세스 상세](./document-quality-convention/validation-process.md) @type:specification - Pre-commit Hook, CI/CD 통합, Validation Levels

---

## 5. Quality Metrics (품질 지표) #QualityMetrics

프랙탈 문서의 품질 지표에 대한 상세 내용은 다음 문서를 참조하세요.

#### Children #Children

* [품질 지표 상세](./document-quality-convention/quality-metrics.md) @type:specification - Document Health Score, Repository-wide Statistics

---

## 6. Best Practices #BestPractices

프랙탈 문서의 Best Practices에 대한 상세 내용은 다음 문서를 참조하세요.

#### Children #Children

* [Best Practices 상세](./document-quality-convention/best-practices.md) @type:specification - Documentation Workflow, Common Issues & Solutions, Quality Gates

---

## 7. Tools & Scripts #Tools

프랙탈 문서의 Tools & Scripts에 대한 상세 내용은 다음 문서를 참조하세요.

#### Children #Children

* [Tools & Scripts 상세](./document-quality-convention/tools-scripts.md) @type:specification - CLI Commands Summary, Custom Scripts

---

## 8. Future Enhancements #FutureEnhancements

프랙탈 문서의 Future Enhancements에 대한 상세 내용은 다음 문서를 참조하세요.

#### Children #Children

* [Future Enhancements 상세](./document-quality-convention/future-enhancements.md) @type:specification - 자동 수정 확대, 고급 검증, IDE 통합, AI 지원

---

## Related Conventions #RelatedConventions

* [Heading Tag Convention](./01-heading-tag-convention.md) - 헤딩 태그 작성 규칙
* [Entry Point-Knowledge Separation](./03-entrypoint-knowledge-separation.md) - 문서 분리 패턴
* [Implementation Reference](./05-implementation-reference.md) - 구현 참조 규칙

---

## Quick Reference #QuickReference

**일상 작업**:
```bash
# 문서 작성 중
npm run cli -- fractal --validate docs/my-doc.md --fix

# 커밋 전
npm run lint:docs

# PR 제출 전
npm run cli -- fractal --health-score docs/my-doc.md
```

**문제 해결**:
```bash
# 깨진 링크 찾기
npm run cli -- fractal --health-check docs/ --recursive

# 복잡한 섹션 찾기
npm run check:section-complexity:batch docs/ --recursive

# 전체 품질 현황
npm run cli -- fractal --stats docs/
```

---

*Last Updated: 2025-10-14*
