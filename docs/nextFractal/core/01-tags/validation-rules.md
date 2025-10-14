---
rdfId: dependency-linker/docs/nextFractal/core/tags/validation-rules.md
id: fractal-validation-rules
type: specification
status: stable
version: 1.0.0
---

# 프랙탈 문서 검증 규칙

프랙탈 문서 시스템의 검증 규칙 명세와 사용 가이드입니다.

# Parent #Parent

* [Tag System](./README.md) @type:specification - 태그 시스템

# Children #Children

* [Core Tag Rules](./validation-rules/01-core-tag-rules.md) @type:specification - 계층 구조 무결성 검증
* [Feature Specification Rules](./validation-rules/02-feature-specification-rules.md) @type:specification - 기능 문서 추적성 검증
* [General Rules](./validation-rules/03-general-rules.md) @type:specification - 범용 품질 검증
* [Programmatic Usage Guide](./validation-rules/04-programmatic-usage.md) @type:guide - 프로그래밍 방식 사용법
* [Advanced Validation Guide](./validation-rules/05-advanced-validation.md) @type:guide - 배치 분석 및 그래프 검증
* [Integration Guide](./validation-rules/06-integration-guide.md) @type:guide - 테스트, 문제 해결, CI/CD 통합

# Dependencies #Dependencies

* [FractalRelationshipConfig.ts](../../../../src/parsers/markdown/FractalRelationshipConfig.ts) @type:implementation !required - 검증 규칙 구현

---

## Overview #Overview

프랙탈 문서의 **품질과 일관성을 보장**하기 위한 자동 검증 시스템입니다.

### 핵심 원칙

1. **조기 발견**: 문서 작성 시점에 문제 발견
2. **명확한 메시지**: 문제 원인과 해결 방법 제시
3. **단계적 엄격도**: Warning과 Error 구분
4. **확장 가능**: 새로운 규칙 추가 용이

---

## 검증 규칙 카테고리 #Categories

### 1. Core Tag Rules
**문서**: [01-core-tag-rules.md](./validation-rules/01-core-tag-rules.md)

계층 구조 무결성을 보장하는 핵심 검증 규칙:
- `parent-required`: Root 문서 제외 모든 문서 Parent 필요
- `parent-single`: 문서당 1개의 Parent만 허용
- `children-parent-consistency`: Children과 Parent의 양방향 일관성
- `no-circular-dependencies`: 순환 의존성 방지

### 2. Feature Specification Rules
**문서**: [02-feature-specification-rules.md](./validation-rules/02-feature-specification-rules.md)

기능 문서의 추적성과 완전성을 보장:
- `feature-needs-requirements`: 기능 문서는 Requirements 필요
- `api-system-needs-docs`: API 시스템은 API 문서 필수
- `specification-needs-tests`: 명세 문서는 테스트 권장
- `implementation-needs-specification`: 구현 문서는 명세 참조 필요
- `usecase-needs-requirements`: UseCases가 있으면 Requirements도 필요

### 3. General Rules
**문서**: [03-general-rules.md](./validation-rules/03-general-rules.md)

모든 문서 타입에 적용 가능한 범용 검증:
- `no-empty-relationships`: 관계가 전혀 없는 문서 방지

---

## 사용 가이드 #Guides

### Programmatic Usage
**문서**: [04-programmatic-usage.md](./validation-rules/04-programmatic-usage.md)

프로그래밍 방식으로 검증 시스템 사용:
- 기본 사용법: 문서 분석 및 검증 결과 확인
- 규칙 활성화/비활성화: 프로젝트별 규칙 설정
- 커스텀 규칙 추가: 프로젝트 특화 검증 로직
- 커스텀 Config: 완전한 설정 제어

### Advanced Validation
**문서**: [05-advanced-validation.md](./validation-rules/05-advanced-validation.md)

전체 문서 네트워크 분석:
- 배치 분석: 여러 문서 동시 검증
- DocumentLoader: 양방향 일관성 검증
- DocumentGraph: 순환 의존성 검출
- 전체 그래프 통계: 문서 네트워크 분석

### Integration Guide
**문서**: [06-integration-guide.md](./validation-rules/06-integration-guide.md)

실전 통합과 문제 해결:
- 테스트 예시: 다양한 검증 시나리오
- 문제 해결: 일반적인 문제와 해결책
- CI/CD 통합: 자동화된 검증 파이프라인
- 미래 확장: 계획된 검증 기능

---

## 검증 규칙 요약 #Summary

| 규칙 이름 | 심각도 | 활성화 | 대상 | 문서 |
|----------|--------|--------|------|------|
| parent-required | ⚠️ Warning | ✅ Yes | 모든 문서 (Root 제외) | [Core Tag Rules](./validation-rules/01-core-tag-rules.md#rule-1-parent-required-rule) |
| parent-single | ⚠️ Warning | ✅ Yes | 모든 문서 | [Core Tag Rules](./validation-rules/01-core-tag-rules.md#rule-2-parent-single-rule) |
| children-parent-consistency | ⚠️ Warning | ❌ No | Children 있는 문서 | [Core Tag Rules](./validation-rules/01-core-tag-rules.md#rule-3-children-parent-consistency-rule) |
| no-circular-dependencies | ❌ Error | ❌ No | Dependencies 있는 문서 | [Core Tag Rules](./validation-rules/01-core-tag-rules.md#rule-4-no-circular-dependencies-rule) |
| feature-needs-requirements | ⚠️ Warning | ✅ Yes | type: feature | [Feature Spec Rules](./validation-rules/02-feature-specification-rules.md#rule-5-feature-needs-requirements-rule) |
| api-system-needs-docs | ❌ Error | ✅ Yes | tags: api-server | [Feature Spec Rules](./validation-rules/02-feature-specification-rules.md#rule-6-api-system-needs-docs-rule) |
| specification-needs-tests | ⚠️ Warning | ❌ No | type: specification | [Feature Spec Rules](./validation-rules/02-feature-specification-rules.md#rule-7-specification-needs-tests-rule) |
| implementation-needs-specification | ⚠️ Warning | ✅ Yes | type: implementation | [Feature Spec Rules](./validation-rules/02-feature-specification-rules.md#rule-8-implementation-needs-specification-rule) |
| usecase-needs-requirements | ⚠️ Warning | ✅ Yes | UseCases 있는 문서 | [Feature Spec Rules](./validation-rules/02-feature-specification-rules.md#rule-9-usecase-needs-requirements-rule) |
| no-empty-relationships | ⚠️ Warning | ❌ No | 모든 문서 | [General Rules](./validation-rules/03-general-rules.md#rule-10-no-empty-relationships-rule) |

**전체 규칙**: 10개 (100% 구현 완료)
**활성화된 규칙**: 6/10 (60%)
**Error 규칙**: 2개
**Warning 규칙**: 8개

---

## Quick Start #QuickStart

### 기본 사용

```typescript
import { FractalDocumentAnalyzer } from './FractalDocumentAnalyzer';

const analyzer = new FractalDocumentAnalyzer();
const result = await analyzer.analyze(markdown, filePath);

if (result.errors.length > 0) {
  console.error('Validation errors:', result.errors);
}
```

자세한 내용은 [Programmatic Usage Guide](./validation-rules/04-programmatic-usage.md)를 참조하세요.

### 배치 분석

```bash
npx ts-node scripts/batch-fractal-validation.ts "docs/**/*.md"
```

자세한 내용은 [Advanced Validation Guide](./validation-rules/05-advanced-validation.md)를 참조하세요.

---

*Last Updated: 2025-10-14*
