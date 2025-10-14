---
rdfId: dependency-linker/docs/nextFractal/core/tags/specifications.md
id: fractal-tag-specifications
type: specification
status: stable
version: 1.0.0
---

# Specifications 태그

상세 기능 명세 문서와의 관계를 정의하는 태그입니다.

# Parent #Parent

* [Tag System](./README.md) @type:specification - 태그 시스템

# Dependencies #Dependencies

* [FractalRelationshipConfig.ts](../../../../src/parsers/markdown/FractalRelationshipConfig.ts) @type:implementation !required - 설정 파일에 등록 필요

# Siblings.Related #Siblings.Related

* [Requirements Tag](./requirements.md) @type:specification #relation:complementary - 요구사항과 함께 사용
* [API Tag](./api.md) @type:specification #relation:complementary - API 명세와 함께 사용

---

## Overview #Overview

### 목적

**상세한 기능 동작 명세**를 문서화하고 연결합니다.

### Requirements vs Specifications

| 구분 | Requirements | Specifications |
|------|--------------|----------------|
| 목적 | 무엇을 해야 하는가 | 어떻게 동작하는가 |
| 관점 | 비즈니스/사용자 요구 | 기술적 구현 명세 |
| 내용 | 기능 요구사항 | 동작 방식, 알고리즘, 제약사항 |
| 독자 | 기획자, PM, 고객 | 개발자, 아키텍트 |
| 형식 | User story, 요구사항 목록 | 기술 명세, 시퀀스, 상태 다이어그램 |

---

## Specification #Specification

### 필드 정보

**필드명**: `specifications`
**태그**: `Specifications`
**카디널리티**: `0..N` (선택적, 복수)
**필수 여부**: 구현 문서에서 권장

### 관계 방향

```
Requirements (요구사항)
       ↓
Specifications (기술 명세)
       ↓
Implements (구현 코드)
```

---

## Examples #Examples

### 1. 기본 사용 (단일 명세)

```markdown
# Specifications #Specifications

* [Parser Algorithm Spec](./specs/parser-algorithm.md) @type:specification - 파싱 알고리즘 명세
  * 시간 복잡도: O(n)
  * 공간 복잡도: O(1)
```

---

### 2. 레이어별 명세

```markdown
# Specifications #Specifications

* [Data Model Spec](./specs/data-model.md) @type:specification !required - 데이터 모델
  * 엔티티 관계도
  * 제약 조건
* [API Spec](./specs/api-spec.md) @type:specification !required - API 명세
  * 엔드포인트 정의
  * 요청/응답 스키마
* [Algorithm Spec](./specs/algorithm.md) @type:specification !recommended - 알고리즘 명세
  * 핵심 알고리즘 설명
  * 성능 특성
```

**패턴**: 데이터 → API → 알고리즘 순서

---

### 3. 컴포넌트별 명세

```markdown
# Specifications #Specifications

* [Parser Spec](./specs/parser.md) @type:specification !required - 파서 명세
* [Analyzer Spec](./specs/analyzer.md) @type:specification !required - 분석기 명세
* [Storage Spec](./specs/storage.md) @type:specification !required - 저장소 명세
* [Query Spec](./specs/query.md) @type:specification - 쿼리 엔진 명세
```

---

### 4. Requirements와 Specifications 조합

```markdown
# Requirements #Requirements

* [User Requirements](./requirements/user-requirements.md) @type:requirements !required
  * 사용자가 원하는 기능

# Specifications #Specifications

* [Technical Spec](./specs/technical-spec.md) @type:specification !required
  * Requirements를 만족하는 기술 명세
  * 구현 방법과 제약사항
```

**목적**: 요구사항 → 기술 명세 추적성

---

### 5. 프로토콜 명세

```markdown
# Specifications #Specifications

* [Communication Protocol](./specs/protocol.md) @type:specification !required
  * 메시지 포맷
  * 상태 전이
  * 에러 핸들링
* [Data Format Spec](./specs/data-format.md) @type:specification !required
  * 직렬화 형식
  * 버전 관리
```

---

## ValidationRules #ValidationRules

### 1. 구현 문서는 명세 필요 (권장)

```typescript
{
  name: "implementation-needs-spec",
  check: (relationships, metadata) => {
    if (metadata.type === "implementation") {
      return relationships.specifications.length > 0;
    }
    return true;
  },
  message: "Implementation documents should have specifications",
  level: "warning",
  enabled: true
}
```

---

### 2. 명세 파일 존재 확인 (향후)

```typescript
{
  name: "spec-file-exists",
  check: (relationships) => {
    return relationships.specifications.every(item => {
      if (!item.metadata.external) {
        return fs.existsSync(item.path);
      }
      return true;
    });
  },
  message: "Specification file not found",
  level: "error",
  enabled: false
}
```

---

## GuideByDocType #GuideByDocType

### Feature (기능 문서)

```markdown
# Requirements #Requirements

* [User Stories](./requirements/stories.md) @type:requirements !required

# Specifications #Specifications

* [Feature Spec](./specs/feature-spec.md) @type:specification !required
  * 기능 동작 방식
  * 제약사항 및 엣지 케이스
```

---

### Architecture (아키텍처 문서)

```markdown
# Specifications #Specifications

* [System Architecture](./specs/system-arch.md) @type:specification !required
  * 컴포넌트 구조
  * 통신 프로토콜
* [Data Architecture](./specs/data-arch.md) @type:specification !required
  * 데이터 흐름
  * 저장 전략
```

---

### Implementation (구현 문서)

```markdown
# Specifications #Specifications

* [Technical Spec](./specs/technical.md) @type:specification !required
  * 구현해야 할 기술 명세

# Implements #Implements

* [Actual Code](../../src/feature.ts) @type:implementation !required
  * 명세에 따른 실제 구현
```

---

## RelatedTagCombinations #RelatedTagCombinations

### Specifications + Requirements

```markdown
# Requirements #Requirements

* [Business Requirements](./requirements/business.md) @type:requirements !required
  * 비즈니스 요구사항

# Specifications #Specifications

* [Technical Specification](./specs/technical.md) @type:specification !required
  * 요구사항을 만족하는 기술 명세
```

**목적**: 요구사항 → 기술 명세 추적성

---

### Specifications + API

```markdown
# Specifications #Specifications

* [System Spec](./specs/system.md) @type:specification !required
  * 전체 시스템 명세

# API #API

* [API Documentation](./api/endpoints.md) @type:api !required
  * 명세에 정의된 API 상세 문서
```

**목적**: 시스템 명세 → API 명세 상세화

---

### Specifications + Implements + Tests

```markdown
# Specifications #Specifications

* [Algorithm Spec](./specs/algorithm.md) @type:specification !required
  * 알고리즘 명세

# Implements #Implements

* [Implementation](../../src/algorithm.ts) @type:implementation !required
  * 명세 구현

# Tests #Tests

* [Spec Tests](../../tests/algorithm.test.ts) @type:test !required
  * 명세 준수 검증
```

**목적**: 명세 → 구현 → 검증 추적

---

## CodeIntegration #CodeIntegration

### DocumentRelationships 인터페이스

```typescript
export interface DocumentRelationships {
  // ...기존 필드들
  specifications: RelationshipItem[];
}
```

---

### FractalRelationshipConfig 등록

```typescript
export const DEFAULT_RELATIONSHIP_TYPES: RelationshipTypeConfig[] = [
  // ...기존 타입들
  {
    field: "specifications",
    tag: "Specifications",
    cardinality: "0..N",
    description: "상세 기능 명세 문서",
    required: false,
  },
];
```

---

### 분석 예시

```typescript
const analyzer = new FractalDocumentAnalyzer();
const result = await analyzer.analyze(markdown, filePath);

// Specifications 조회
if (result.relationships.specifications.length > 0) {
  console.log('Specifications:');
  result.relationships.specifications.forEach(spec => {
    const strength = spec.metadata.strength || 'optional';
    console.log(`  [${strength}] ${spec.title}`);
  });
}

// 필수 명세 필터링
const required = result.relationships.specifications.filter(
  s => s.metadata.strength === 'required'
);
console.log(`Required specs: ${required.length}`);
```

---

## WritingGuide #WritingGuide

### 구조

```markdown
# [Specification Title]

## Overview #Overview
[명세의 목적과 범위]

## Terminology #Terminology
- **Term 1**: 정의
- **Term 2**: 정의

## FunctionalSpecification #FunctionalSpecification

### Feature 1
**입력**: [입력 형식]
**출력**: [출력 형식]
**동작**:
1. [단계 1]
2. [단계 2]

**제약사항**:
- [제약 1]
- [제약 2]

## PerformanceRequirements #PerformanceRequirements
- 응답 시간: < 200ms
- 처리량: > 1000 req/s

## ErrorHandling #ErrorHandling
| 에러 | 조건 | 처리 방법 |
|------|------|----------|
| E001 | [조건] | [처리] |
```

---

### 알고리즘 명세 예시

```typescript
/**
 * 파싱 알고리즘 명세
 */

// 시간 복잡도: O(n), n = 문서 라인 수
function parseDocument(markdown: string): ParseResult {
  // 1단계: 헤딩 추출 O(n)
  const headings = extractHeadings(markdown);

  // 2단계: 섹션 분리 O(n)
  const sections = splitSections(headings);

  // 3단계: 관계 파싱 O(n)
  const relationships = parseRelationships(sections);

  return { headings, sections, relationships };
}

// 제약사항:
// - 최대 문서 크기: 10MB
// - 최대 헤딩 레벨: 6
// - 코드 펜스 내 헤딩 무시
```

---

## CoverageTracking #CoverageTracking

### 스크립트

```bash
#!/bin/bash
# check-spec-coverage.sh

echo "=== Specification Coverage ==="

# 구현 문서 수
impls=$(find docs -name "*.md" -exec grep -l "type: implementation" {} \; | wc -l)

# Specifications 태그 있는 문서 수
with_specs=$(grep -r "# Specifications #Specifications" docs | wc -l)

# 커버리지 계산
coverage=$(echo "scale=1; $with_specs * 100 / $impls" | bc)

echo "Implementations: $impls"
echo "With Specifications: $with_specs"
echo "Coverage: ${coverage}%"
```

---

## Troubleshooting #Troubleshooting

### 1. Specifications vs Requirements 선택

**질문**: "이 문서는 Spec인가 Requirement인가?"

**답변**:
- **What(무엇)을 하는가?** → Requirements
- **How(어떻게) 동작하는가?** → Specifications
- **둘 다 필요** → Requirements + Specifications

```markdown
# Requirements #Requirements
* [User Needs](./requirements.md) @type:requirements

# Specifications #Specifications
* [Technical Details](./specs.md) @type:specification
  * Requirements를 만족하는 구현 방법
```

---

### 2. 명세 세분화

```markdown
# ❌ 너무 일반적
# Specifications #Specifications
* [System Spec](./spec.md)

# ✅ 적절히 세분화
# Specifications #Specifications
* [Data Model Spec](./specs/data-model.md)
* [API Spec](./specs/api.md)
* [Algorithm Spec](./specs/algorithm.md)
```

---

### 3. 명세 위치

**원칙**: 구현과 가까운 곳에 `specs/` 디렉토리

```
docs/feature/
├── README.md (기능 개요)
├── requirements/
│   └── user-requirements.md
├── specs/
│   ├── technical-spec.md
│   ├── api-spec.md
│   └── algorithm-spec.md
└── implementation.md
```

---

## Automation #Automation

### 명세 준수 테스트

```typescript
// tests/verify-specs.test.ts
import { readFileSync } from 'fs';
import { FractalDocumentAnalyzer } from '../src';

describe('Specification Compliance', () => {
  it('should implement all specified behaviors', async () => {
    const specDoc = readFileSync('docs/specs/feature.md', 'utf-8');
    const analyzer = new FractalDocumentAnalyzer();
    const result = await analyzer.analyze(specDoc, 'docs/specs/feature.md');

    // 명세에 정의된 모든 동작이 테스트되었는지 확인
    const specBehaviors = extractBehaviors(result);
    const testCoverage = calculateTestCoverage(specBehaviors);

    expect(testCoverage).toBeGreaterThan(0.9); // 90% 이상
  });
});
```

---

## FutureExpansion #FutureExpansion

### 계획 기능

1. **Spec Validation**: 명세 일관성 자동 검증
2. **Traceability Matrix**: 요구사항-명세-구현 추적 매트릭스
3. **Spec Templates**: 재사용 가능한 명세 템플릿

```bash
# 향후 구현 예정
npm run cli -- fractal --validate-spec docs/feature.md
npm run cli -- fractal --trace-requirements docs/feature.md
```

---

*Last Updated: 2025-10-13*
