---
rdfId: dependency-linker/docs/nextFractal/core/tags/origin.md
id: fractal-tag-origin
type: specification
status: stable
version: 1.0.0
---

# Origin 태그

문서의 출처, 근거, 또는 영감을 제공한 원천과의 관계를 정의하는 태그입니다.

# Parent #Parent

* [Tag System](./README.md) @type:specification - 태그 시스템

# Dependencies #Dependencies

* [FractalRelationshipConfig.ts](../../../../src/parsers/markdown/FractalRelationshipConfig.ts) @type:implementation !required - 설정 파일에 등록 필요

# Siblings.Related #Siblings.Related

* [References Tag](./references.md) @type:specification #relation:complementary - 참조 태그와 함께 사용

---

## Overview #Overview

### 목적

문서의 **지적 출처**나 **영감의 근원**을 명시하여 추적 가능성과 신뢰성을 보장합니다.

### 사용 시나리오

1. **학술 논문 기반**: 연구 논문에서 아이디어 도출
2. **표준 문서**: 공식 표준이나 RFC를 기반으로 작성
3. **블로그/아티클**: 외부 글에서 영감을 받음
4. **책/강의**: 서적이나 교육 자료 기반
5. **프로젝트/시스템**: 다른 프로젝트에서 아이디어 차용

---

## Specification #Specification

### 필드 정보

**필드명**: `origin`
**태그**: `Origin`
**카디널리티**: `0..N` (선택적, 복수)
**필수 여부**: 학술/표준 문서에서 권장

### 관계 방향

```
Origin (출처)
      ↓
Current Document (현재 문서)
      ↓
Implements (구현)
```

---

## Examples #Examples

### 1. 학술 논문 출처

```markdown
# Origin #Origin

* [Fractal Documentation Pattern](https://arxiv.org/abs/example) @external:paper - 프랙탈 문서 패턴 논문
  * Authors: Smith et al.
  * Year: 2023
  * Key insight: Self-similar document structures
```

**사용**: 학술 연구 기반 문서

---

### 2. 표준 문서 기반

```markdown
# Origin #Origin

* [RFC 7234 - HTTP Caching](https://www.rfc-editor.org/rfc/rfc7234) @external:rfc !required - HTTP 캐싱 표준
  * 캐싱 메커니즘 정의
  * 표준 준수 필수
* [OpenAPI Specification](https://spec.openapis.org/oas/latest.html) @external:specification - OpenAPI 명세
  * API 문서화 형식
```

**사용**: 표준 프로토콜/명세 구현 시

---

### 3. 블로그/아티클 영감

```markdown
# Origin #Origin

* [Clean Architecture Blog](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html) @external:blog - Clean Architecture 설명
  * Uncle Bob의 아키텍처 개념
  * 계층 분리 원칙
* [Hexagonal Architecture](https://alistair.cockburn.us/hexagonal-architecture/) @external:article - 헥사고널 아키텍처
  * Ports and Adapters 패턴
```

**사용**: 아키텍처 설계 시 영감 출처

---

### 4. 책/교육 자료

```markdown
# Origin #Origin

* [Design Patterns: Elements of Reusable Object-Oriented Software](https://en.wikipedia.org/wiki/Design_Patterns) @external:book - GoF 디자인 패턴
  * Gang of Four
  * 23가지 패턴
* [MIT OpenCourseWare - Algorithms](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-fall-2011/) @external:course - 알고리즘 강의
  * DFS/BFS 알고리즘
```

**사용**: 교육 자료 기반 문서

---

### 5. 프로젝트/시스템 참고

```markdown
# Origin #Origin

* [Tree-sitter](https://tree-sitter.github.io/) @external:project !required - Tree-sitter 파서 프로젝트
  * 증분 파싱 개념
  * Query 시스템 아이디어
* [LSP (Language Server Protocol)](https://microsoft.github.io/language-server-protocol/) @external:protocol - LSP 프로토콜
  * 언어 서버 아키텍처
```

**사용**: 다른 프로젝트의 개념 차용

---

## RelationshipMetadata #RelationshipMetadata

### @external 값

| 값 | 의미 | 사용 예시 |
|---|------|----------|
| `@external:paper` | 학술 논문 | arXiv, IEEE, ACM |
| `@external:rfc` | RFC 표준 | IETF RFC 문서 |
| `@external:specification` | 공식 명세 | W3C, ECMA, ISO |
| `@external:blog` | 블로그 글 | Medium, 개인 블로그 |
| `@external:article` | 아티클 | 온라인 기사 |
| `@external:book` | 서적 | 출판된 책 |
| `@external:course` | 강의/교육 | Coursera, edX, MIT OCW |
| `@external:project` | 오픈소스 프로젝트 | GitHub 프로젝트 |
| `@external:protocol` | 프로토콜 표준 | HTTP, TCP, LSP |

---

## GuideByDocType #GuideByDocType

### Specification (명세)

```markdown
# Origin #Origin

* [Original RFC](https://www.rfc-editor.org/rfc/rfcXXXX) @external:rfc !required - 기반 RFC
* [Related Research](https://arxiv.org/abs/XXXX) @external:paper - 관련 연구
```

**특징**: 표준 문서나 논문 기반 명시

---

### Architecture (아키텍처)

```markdown
# Origin #Origin

* [Clean Architecture](https://blog.cleancoder.com/...) @external:blog !required - Clean Architecture 개념
* [Hexagonal Architecture](https://alistair.cockburn.us/...) @external:article - Hexagonal Architecture 패턴
* [DDD Book](https://domainlanguage.com/ddd/) @external:book - Domain-Driven Design
```

**특징**: 아키텍처 패턴의 출처

---

### Implementation (구현)

```markdown
# Origin #Origin

* [Algorithm Textbook](https://mitpress.mit.edu/...) @external:book - 알고리즘 교과서
  * DFS 알고리즘 Section 22.3
* [Original Paper](https://dl.acm.org/...) @external:paper - 원본 논문
  * 최적화 기법
```

**특징**: 알고리즘이나 기법의 출처

---

## RelatedTagCombinations #RelatedTagCombinations

### Origin + References

```markdown
# Origin #Origin

* [Original Paper](https://arxiv.org/abs/XXXX) @external:paper !required - 원본 논문

# References #References

* [Related Work 1](https://dl.acm.org/...) @external:paper - 관련 연구 1
* [Related Work 2](https://ieeexplore.ieee.org/...) @external:paper - 관련 연구 2
```

**차이**:
- **Origin**: 직접적 출처 (영감의 근원)
- **References**: 참고 자료 (보완적 읽을거리)

---

### Origin + Dependencies

```markdown
# Origin #Origin

* [Design Pattern Book](https://en.wikipedia.org/wiki/Design_Patterns) @external:book - GoF 패턴

# Dependencies #Dependencies

* [Type System](./type-system.md) @type:specification !required - 타입 시스템 명세
```

**차이**:
- **Origin**: 외부 아이디어 출처
- **Dependencies**: 내부 의존성

---

## ✅ 검증 규칙

### 1. Origin URL 유효성 (향후)

```typescript
{
  name: "origin-url-valid",
  check: (relationships) => {
    return relationships.origin.every(item => {
      return item.metadata.external && isValidUrl(item.path);
    });
  },
  message: "Origin should be external URL",
  level: "warning",
  enabled: false
}
```

---

### 2. 학술 문서는 Origin 권장

```typescript
{
  name: "academic-needs-origin",
  check: (relationships, metadata) => {
    if (metadata.tags?.includes('academic') || metadata.tags?.includes('research')) {
      return relationships.origin.length > 0;
    }
    return true;
  },
  message: "Academic documents should cite origin",
  level: "warning",
  enabled: false
}
```

---

## CodeIntegration #CodeIntegration

### DocumentRelationships 인터페이스

```typescript
export interface DocumentRelationships {
  // ...기존 필드들
  origin: RelationshipItem[];
}
```

---

### FractalRelationshipConfig 등록

```typescript
export const DEFAULT_RELATIONSHIP_TYPES: RelationshipTypeConfig[] = [
  // ...기존 타입들
  {
    field: "origin",
    tag: "Origin",
    cardinality: "0..N",
    description: "출처, 근거, 영감의 원천",
    required: false,
  },
];
```

---

### 분석 예시

```typescript
const analyzer = new FractalDocumentAnalyzer();
const result = await analyzer.analyze(markdown, filePath);

// Origin 관계 조회
if (result.relationships.origin.length > 0) {
  console.log('Origins:');
  result.relationships.origin.forEach(origin => {
    const type = origin.metadata.external || 'unknown';
    console.log(`  - ${origin.title} [${type}]`);
  });
}

// 외부 출처만 필터링
const externalOrigins = result.relationships.origin.filter(
  o => o.metadata.external
);
console.log(`External origins: ${externalOrigins.length}`);
```

---

## 📊 Citation 추적

### Origin 통계

```bash
# Origin 태그 사용 문서 수
grep -r "# Origin #Origin" docs/nextFractal/ | wc -l

# 외부 출처별 개수
grep -r "@external:" docs/nextFractal/ | grep Origin | cut -d: -f3 | sort | uniq -c
```

---

### 프로그래밍 방식

```typescript
async function analyzeOrigins(directory: string): Promise<Map<string, number>> {
  const files = findMarkdownFiles(directory, true);
  const analyzer = new FractalDocumentAnalyzer();
  const originTypes = new Map<string, number>();

  for (const file of files) {
    const markdown = fs.readFileSync(file, 'utf-8');
    const result = await analyzer.analyze(markdown, file);

    result.relationships.origin.forEach(origin => {
      const type = origin.metadata.external || 'internal';
      originTypes.set(type, (originTypes.get(type) || 0) + 1);
    });
  }

  return originTypes;
}

// 사용
const stats = await analyzeOrigins('docs/nextFractal/');
console.log('Origin types:', Object.fromEntries(stats));
// { paper: 5, rfc: 3, blog: 8, book: 2, project: 4 }
```

---

## Troubleshooting #Troubleshooting

### 1. Origin vs References 구분

**원칙**:
- **Origin**: 직접적 영감/아이디어의 출처 (1차 자료)
- **References**: 참고 자료, 추가 읽을거리 (2차 자료)

```markdown
# Origin #Origin
* [Original Paper](https://arxiv.org/...) @external:paper  # 핵심 아이디어 출처

# References #References
* [Survey Paper](https://dl.acm.org/...) @external:paper  # 관련 연구 서베이
* [Tutorial](https://blog.example.com/...) @external:blog  # 입문 자료
```

---

### 2. Origin vs Dependencies 구분

**원칙**:
- **Origin**: 외부 출처 (주로 @external)
- **Dependencies**: 내부 의존성 (프로젝트 내 문서)

```markdown
# Origin #Origin
* [Design Pattern Book](https://...) @external:book  # 외부 서적

# Dependencies #Dependencies
* [Type System](./types.md) @type:specification  # 내부 문서
```

---

### 3. @external 타입 선택

| 출처 타입 | @external 값 | 예시 |
|----------|-------------|------|
| 학술 논문 | `@external:paper` | arXiv, ACM, IEEE |
| 표준 문서 | `@external:rfc` 또는 `@external:specification` | IETF RFC, W3C |
| 블로그 글 | `@external:blog` | Medium, 개인 블로그 |
| 서적 | `@external:book` | O'Reilly, Manning |
| 오픈소스 | `@external:project` | GitHub 프로젝트 |

---

## 🎓 모범 사례

### 1. 명확한 Citation

```markdown
# Origin #Origin

* [Fractal Documentation (Smith et al., 2023)](https://arxiv.org/abs/XXXX) @external:paper !required
  * Authors: John Smith, Jane Doe
  * Conference: ICSE 2023
  * Key contribution: Self-similar document structures
```

---

### 2. 버전 명시

```markdown
# Origin #Origin

* [HTTP/2 RFC 7540](https://www.rfc-editor.org/rfc/rfc7540) @external:rfc !required
  * Version: HTTP/2
  * Published: May 2015
```

---

### 3. 다중 출처

```markdown
# Origin #Origin

* [Primary Source](https://...) @external:paper !required - 주 출처
  * 핵심 아이디어
* [Secondary Source](https://...) @external:article !recommended - 보조 출처
  * 구현 힌트
```

---

## FutureExpansion #FutureExpansion

### 계획 기능

1. **Citation 자동 생성**: BibTeX 스타일 인용 자동 생성
2. **Origin 검증**: URL 유효성 및 접근성 확인
3. **Citation Network**: 문서 간 인용 관계 시각화

```bash
# 향후 구현 예정
npm run cli -- fractal --citation-network docs/
```

---

## References #References

### 관련 태그
* [References Tag](./references.md) @type:specification - 참고 자료 태그
* [Dependencies Tag](./dependencies.md) @type:specification - 의존성 태그

### Citation 가이드
* [APA Style](https://apastyle.apa.org/) @external:specification - APA 인용 형식
* [IEEE Citation](https://pitt.libguides.com/citationhelp/ieee) @external:guide - IEEE 인용 형식

---

*Last Updated: 2025-10-13*
