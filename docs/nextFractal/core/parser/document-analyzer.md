---
rdfId: dependency-linker/docs/nextFractal/core/parser/document-analyzer.md
id: fractal-document-analyzer
type: specification
status: stable
version: 1.0.0
---

# 문서 분석기 (Document Analyzer)

프랙탈 문서의 관계를 분석하고 검증하는 하이레벨 분석 엔진입니다.

# Parent #Parent

* [Parser Implementation](../07-parser-implementation.md) @type:specification - 파서 구현 명세

# Dependencies #Dependencies

* [FractalDocumentAnalyzer.ts](../../../../src/parsers/markdown/FractalDocumentAnalyzer.ts) @type:implementation !required - 구현 파일
* [Heading Tag Parser](./heading-tag-parser.md) @type:specification !required - 헤딩 태그 파서
* [Relationship Config](./relationship-config.md) @type:specification !required - 관계 설정

# Siblings.Related #Siblings.Related

* [Heading Tag Parser](./heading-tag-parser.md) @type:specification #relation:complementary - 로우레벨 파싱 엔진
* [Relationship Config](./relationship-config.md) @type:specification #relation:complementary - 설정 시스템

---

## Overview #Overview

### 목적

FractalHeadingTagParser를 사용하여 프랙탈 문서의 관계를 추출하고 검증합니다.

### 핵심 기능

1. **문서 분석**: YAML frontmatter + 관계 추출 + 섹션 파싱
2. **관계 파싱**: 설정 기반 플러그인 시스템으로 확장 가능
3. **메타데이터 추출**: `@type`, `!strength`, `#relation` 등 파싱
4. **검증**: 규칙 기반 문서 구조 및 관계 검증
5. **시각화**: 관계 구조를 텍스트로 표현

---

## API #API

### 1. analyze()

**시그니처**:
```typescript
async analyze(
  markdown: string,
  filePath: string
): Promise<FractalAnalysisResult>
```

**목적**: 마크다운 문서 전체 분석

**입력**:
```typescript
const markdown = `
---
id: feature-guide
type: guide
status: stable
---

# Parent #Parent

* [Core Systems](./README.md) @type:architecture - 핵심 시스템

# Dependencies #Dependencies

* [Type System](./types.md) @type:specification !required - 타입 시스템
`;

const result = await analyzer.analyze(markdown, '/docs/guide.md');
```

**출력**:
```typescript
{
  id: "feature-guide",
  type: "guide",
  status: "stable",
  relationships: {
    parent: [
      {
        title: "Core Systems",
        path: "/docs/README.md",
        metadata: { type: "architecture" }
      }
    ],
    dependencies: [
      {
        title: "Type System",
        path: "/docs/types.md",
        metadata: { type: "specification", strength: "required" }
      }
    ],
    // ... other relationship types
  },
  sections: [...],
  errors: [],
  warnings: []
}
```

**동작**:
1. **Frontmatter 추출**: YAML 파싱 (js-yaml 사용)
2. **섹션 파싱**: FractalHeadingTagParser로 모든 섹션 추출
3. **관계 파싱**: 설정된 관계 타입에 대해 항목 파싱
4. **검증**: 규칙 기반 검증 실행
5. **결과 반환**: 통합된 분석 결과

---

### 2. parseRelationships()

**시그니처**:
```typescript
async parseRelationships(
  markdown: string,
  filePath: string
): Promise<DocumentRelationships>
```

**목적**: 설정 기반 관계 추출

**입력**:
```markdown
# Parent #Parent

* [Overview](../overview.md) @type:guide - 개요

# Dependencies #Dependencies

* [Type System](./types.md) @type:specification !required - 타입 시스템
  * 모든 타입 정의 제공
  * 필수 의존성

# Children #Children

* [Sub Feature](./sub-feature.md) @type:feature - 하위 기능
```

**출력**:
```typescript
{
  parent: [
    {
      title: "Overview",
      path: "/docs/overview.md",
      metadata: { type: "guide", description: "개요" }
    }
  ],
  dependencies: [
    {
      title: "Type System",
      path: "/docs/types.md",
      metadata: {
        type: "specification",
        strength: "required",
        description: "타입 시스템\n  * 모든 타입 정의 제공\n  * 필수 의존성"
      }
    }
  ],
  children: [
    {
      title: "Sub Feature",
      path: "/docs/sub-feature.md",
      metadata: { type: "feature", description: "하위 기능" }
    }
  ],
  // ... other relationship types
}
```

**동작**:
1. FractalHeadingTagParser로 태그별 섹션 그룹화
2. 설정된 관계 타입(`parent`, `dependencies`, `children`, 등)에 대해 처리
3. 각 섹션에서 관계 항목 파싱 (`parseSection` 호출)
4. 상대 경로 해결

---

### 3. parseSection()

**시그니처**:
```typescript
private parseSection(
  section: Section,
  filePath: string
): RelationshipItem[]
```

**목적**: 섹션 내 관계 항목 파싱

**동작**:
```typescript
// 입력 섹션:
const section = {
  heading: { text: "Dependencies", tag: "Dependencies", level: 1 },
  content: `
* [Type System](./types.md) @type:specification !required - 타입 시스템
  * 모든 타입 정의 제공
  * 필수 의존성

* [Parser](./parser.md) @type:implementation - 파서
  `
};

// 파싱 로직:
1. 줄별 순회
2. 링크 라인 감지: /^\s*\*\s+\[([^\]]+)\]\(([^)]+)\)/
3. 메타데이터 라인 감지: /^\s+\*\s+/ (들여쓰기된 *)
4. parseMetadataLine()으로 메타데이터 추출
5. 항목 완성 시 배열에 추가

// 출력:
[
  {
    title: "Type System",
    path: "/docs/types.md",
    metadata: {
      type: "specification",
      strength: "required",
      description: "타입 시스템\n  * 모든 타입 정의 제공\n  * 필수 의존성"
    },
    sourceLine: 15
  },
  {
    title: "Parser",
    path: "/docs/parser.md",
    metadata: {
      type: "implementation",
      description: "파서"
    },
    sourceLine: 19
  }
]
```

**특징**:
- **한 줄 형식**: `* [Title](path) @metadata - description`
- **여러 줄 형식**: 첫 줄 + 들여쓰기된 메타데이터 라인
- **상대 경로 자동 해결**: `resolveRelativePath()` 호출
- **소스 라인 추적**: 디버깅 및 에러 보고용

---

### 4. parseMetadataLine()

**시그니처**:
```typescript
private parseMetadataLine(
  line: string,
  metadata: RelationshipMetadata
): void
```

**목적**: 플러그인 기반 메타데이터 파싱

**동작**:
```typescript
// 입력:
const line = "  * @type:specification !required - 타입 시스템";

// 처리:
1. 들여쓰기 제거: "@type:specification !required - 타입 시스템"
2. 설정된 메타데이터 파서 순회
3. 첫 번째 매칭된 파서 적용:
   - @type:specification → { type: "specification" }
   - !required → { strength: "required" }
   - "- 타입 시스템" → { description: "타입 시스템" }

// 출력 (metadata 객체 업데이트):
{
  type: "specification",
  strength: "required",
  description: "타입 시스템"
}
```

**지원 패턴** (FractalRelationshipConfig 기반):
- `@type:value` → `{ type: "value" }`
- `#relation:value` → `{ relation: "value" }`
- `!strength` → `{ strength: "required|recommended|optional" }`
- `@external:domain` → `{ external: "domain" }`
- Plain text → `{ description: "text" }`

---

### 5. validate()

**시그니처**:
```typescript
private validate(
  relationships: DocumentRelationships,
  warnings: string[],
  errors: string[]
): void
```

**목적**: 규칙 기반 문서 검증

**검증 규칙** (FractalRelationshipConfig 기반):
1. **Parent 카디널리티**: Parent는 정확히 1개 (또는 Root의 경우 0개)
2. **Frontmatter 필수**: id, type, status 필드 필수
3. **순환 참조 감지**: Parent-Children 순환 검증 (향후 구현)

**동작**:
```typescript
// 예시 검증:
const relationships = {
  parent: [item1, item2], // ⚠️ Warning: 2개의 Parent
  dependencies: [],
  children: []
};

validate(relationships, warnings, errors);

// 결과:
warnings: ["Parent should be exactly 1 (or 0 for root documents)"]
errors: []
```

**에러 vs 경고**:
- **에러**: 필수 규칙 위반, 순환 참조, frontmatter 누락
- **경고**: 권장 사항 미준수, Parent 개수 불일치

---

### 6. visualizeRelationships()

**시그니처**:
```typescript
visualizeRelationships(result: FractalAnalysisResult): string
```

**목적**: 관계 구조를 텍스트로 시각화

**입력**:
```typescript
const result = {
  id: "feature-guide",
  type: "guide",
  status: "stable",
  relationships: {
    parent: [{ title: "Overview", path: "/docs/overview.md" }],
    dependencies: [
      { title: "Type System", path: "/docs/types.md", metadata: { strength: "required" } }
    ],
    children: [
      { title: "Sub Feature", path: "/docs/sub-feature.md" }
    ]
  },
  warnings: ["Parent count should be 1"],
  errors: []
};
```

**출력**:
```
Document: feature-guide
Type: guide
Status: stable

🔼 Parent:
  - Overview (/docs/overview.md)

🔗 Dependencies:
  - Type System [required]

📦 Children:
  - Sub Feature

⚠️  Warnings:
  - Parent count should be 1
```

---

## 🏗️ 아키텍처

### 레이어 구조

```
FractalDocumentAnalyzer (High-level)
├─ FractalHeadingTagParser (Low-level)
│  ├─ parseHeadingTags()
│  ├─ extractSectionByTag()
│  ├─ extractAllSections()
│  └─ groupSectionsByTag()
│
└─ FractalRelationshipConfig (Configuration)
   ├─ getRelationshipTypes()
   ├─ getMetadataParsers()
   └─ getValidationRules()
```

### 의존성 흐름

```
analyze()
├→ extractFrontmatter() [js-yaml]
├→ parser.extractAllSections() [FractalHeadingTagParser]
├→ parseRelationships()
│  ├→ parser.groupSectionsByTag() [FractalHeadingTagParser]
│  └→ parseSection()
│     ├→ parseMetadataLine() [FractalRelationshipConfig]
│     └→ resolveRelativePath()
└→ validate() [FractalRelationshipConfig]
```

---

## DataStructures #DataStructures

### RelationshipItem

```typescript
interface RelationshipItem {
  /** 제목 */
  title: string;

  /** 경로 또는 URL (절대 경로로 해결됨) */
  path: string;

  /** 메타데이터 */
  metadata: RelationshipMetadata;

  /** 원본 라인 (디버깅용) */
  sourceLine?: number;
}
```

### RelationshipMetadata

```typescript
interface RelationshipMetadata {
  /** 타입 (예: "feature", "rule", "catalog") */
  type?: string;

  /** 관계 (예: "uses", "requires", "derived-from") */
  relation?: string;

  /** 강도 (required, recommended, optional) */
  strength?: "required" | "recommended" | "optional";

  /** 외부 도메인 */
  external?: string;

  /** 설명 */
  description?: string;
}
```

### DocumentRelationships

```typescript
interface DocumentRelationships {
  parent: RelationshipItem[];           // 상위 문서 (1개)
  children: RelationshipItem[];         // 하위 문서
  dependencies: RelationshipItem[];     // 의존성
  siblingsBefore: RelationshipItem[];   // 이전 단계
  siblingsAfter: RelationshipItem[];    // 다음 단계
  siblingsRelated: RelationshipItem[];  // 관련 문서
  origin: RelationshipItem[];           // 출처
  implements: RelationshipItem[];       // 구현체
  references: RelationshipItem[];       // 참조
  tests: RelationshipItem[];            // 테스트
  examples: RelationshipItem[];         // 예시
  specifications: RelationshipItem[];   // 명세
  useCases: RelationshipItem[];         // 유스케이스
  requirements: RelationshipItem[];     // 요구사항
  api: RelationshipItem[];              // API 문서
}
```

### FractalAnalysisResult

```typescript
interface FractalAnalysisResult {
  /** 문서 ID (frontmatter 또는 경로에서 추론) */
  id: string;

  /** 문서 타입 */
  type?: string;

  /** 상태 */
  status?: string;

  /** 관계 */
  relationships: DocumentRelationships;

  /** 섹션들 (FractalHeadingTagParser 결과) */
  sections: Section[];

  /** 에러 */
  errors: string[];

  /** 경고 */
  warnings: string[];
}
```

---

## 🔍 파싱 규칙

### Frontmatter 파싱

**패턴**: `/^---\s*\n([\s\S]*?)\n---/`

**예시**:
```yaml
---
id: feature-guide
type: guide
status: stable
version: 1.0.0
---
```

**파싱**:
```typescript
{
  id: "feature-guide",
  type: "guide",
  status: "stable",
  version: "1.0.0"
}
```

**특징**:
- `js-yaml` 라이브러리 사용 (YAML 1.2 완전 지원)
- CORE_SCHEMA 사용 (안전한 파싱)
- 파싱 실패 시 빈 객체 반환

---

### 관계 항목 파싱

**한 줄 형식**:
```markdown
* [Title](path) @type:value !strength - description
```

**여러 줄 형식**:
```markdown
* [Title](path) @type:value - 첫 줄 설명
  * 추가 설명이나 상세 정보
  * 또 다른 보충 설명
  * @metadata - 추가 메타데이터
```

**파싱 로직**:
1. **링크 라인 감지**: `/^\s*\*\s+\[([^\]]+)\]\(([^)]+)\)/`
   - 새 항목 시작
   - 이전 항목 완성 및 저장
2. **메타데이터 라인 감지**: `/^\s+\*\s+/`
   - 들여쓰기된 bullet
   - 현재 항목에 메타데이터 추가
3. **메타데이터 파싱**: 플러그인 시스템 적용
   - `@type:value` → type
   - `!strength` → strength
   - Plain text → description

---

### 상대 경로 해결

**동작**:
```typescript
// 입력:
fromPath: "/docs/core/parser/document-analyzer.md"
toPath: "../parser-implementation.md"

// 처리:
fromDir = "/docs/core/parser"
resolved = path.resolve(fromDir, toPath)
         = "/docs/core/parser-implementation.md"

// 출력:
"/docs/core/parser-implementation.md"
```

**특징**:
- 외부 URL (http://, https://) 그대로 반환
- 상대 경로 자동 해결
- 절대 경로로 정규화

---

## ⚡ 성능

### 복잡도

- **analyze()**: O(n), n = 문서 라인 수
- **parseRelationships()**: O(m), m = 관계 섹션 라인 수
- **parseSection()**: O(k), k = 섹션 라인 수
- **validate()**: O(r), r = 검증 규칙 수

### 벤치마크

**일반적인 프랙탈 문서** (100-500 라인):
- analyze(): 5-15ms (frontmatter + 섹션 파싱 + 관계 파싱 + 검증)
- parseRelationships(): 2-8ms (관계 섹션만)
- visualizeRelationships(): 0.5-2ms (텍스트 생성)

**대용량 문서** (1000+ 라인):
- analyze(): 20-40ms
- 메모리 사용: 문서 크기에 비례 (대부분 < 5MB)

---

## 🔌 확장성

### 새로운 관계 타입 추가

**Step 1**: FractalRelationshipConfig에 타입 추가
```typescript
{
  tag: 'NewRelation',
  field: 'newRelation',
  description: '새로운 관계 타입',
}
```

**Step 2**: DocumentRelationships 인터페이스 확장
```typescript
interface DocumentRelationships {
  // ...기존 필드들
  newRelation: RelationshipItem[];
}
```

**Step 3**: Analyzer에서 자동 처리됨 (설정 기반)

---

### 새로운 메타데이터 패턴 추가

**FractalRelationshipConfig에 파서 추가**:
```typescript
{
  name: 'custom',
  pattern: /%custom:(\\w+)/,
  extract: (match) => ({ custom: match[1] }),
}
```

**사용**:
```markdown
* [Document](./doc.md) %custom:value - 설명
```

**결과**:
```typescript
{
  title: "Document",
  path: "./doc.md",
  metadata: { custom: "value", description: "설명" }
}
```

---

### 새로운 검증 규칙 추가

**FractalRelationshipConfig에 규칙 추가**:
```typescript
{
  name: 'custom-rule',
  level: 'warning',
  check: (relationships) => {
    // 커스텀 검증 로직
    return true;
  },
  message: 'Custom validation failed',
}
```

---

## Troubleshooting #Troubleshooting

### Frontmatter가 파싱되지 않을 때

**증상**: `result.id`가 경로에서 추론된 값으로 설정됨

**원인**:
- YAML 구문 오류 (들여쓰기, 콜론 누락)
- `---` 구분자 누락 또는 잘못된 위치
- js-yaml 파싱 실패

**해결**:
```yaml
✅ 올바른 frontmatter:
---
id: feature-guide
type: guide
status: stable
---

❌ 잘못된 frontmatter:
---
id feature-guide  # 콜론 누락
type: guide
status:stable     # 공백 누락
---
```

---

### 여러 줄 메타데이터가 무시될 때

**증상**: 들여쓰기된 메타데이터가 파싱되지 않음

**원인**: 들여쓰기 패턴 불일치 (`/^\s+\*\s+/`)

**해결**:
```markdown
✅ 올바른 들여쓰기:
* [Title](path) - 첫 줄
  * 추가 정보 (공백 2칸 + *)

❌ 잘못된 들여쓰기:
* [Title](path) - 첫 줄
* 추가 정보 (들여쓰기 없음)
```

---

### 상대 경로가 잘못 해결될 때

**증상**: 링크 경로가 의도한 파일을 가리키지 않음

**원인**: 상대 경로 계산 오류

**디버깅**:
```typescript
// RelationshipItem의 sourceLine 확인
item.sourceLine // 원본 라인 번호

// 해결된 경로 확인
item.path // 절대 경로로 변환된 결과
```

---

## 🧪 테스트

### 단위 테스트 예시

```typescript
describe('FractalDocumentAnalyzer', () => {
  it('should parse frontmatter', async () => {
    const markdown = `
---
id: test-doc
type: guide
---

# Content
`;
    const analyzer = new FractalDocumentAnalyzer();
    const result = await analyzer.analyze(markdown, '/test.md');

    expect(result.id).toBe('test-doc');
    expect(result.type).toBe('guide');
  });

  it('should parse single-line relationships', async () => {
    const markdown = `
# Parent #Parent

* [Overview](../overview.md) @type:guide - 개요
`;
    const analyzer = new FractalDocumentAnalyzer();
    const result = await analyzer.analyze(markdown, '/docs/test.md');

    expect(result.relationships.parent).toHaveLength(1);
    expect(result.relationships.parent[0].title).toBe('Overview');
    expect(result.relationships.parent[0].metadata.type).toBe('guide');
  });

  it('should parse multi-line relationships', async () => {
    const markdown = `
# Dependencies #Dependencies

* [Type System](./types.md) @type:specification - 타입 시스템
  * 모든 타입 정의 제공
  * 필수 의존성
`;
    const analyzer = new FractalDocumentAnalyzer();
    const result = await analyzer.analyze(markdown, '/docs/test.md');

    const dep = result.relationships.dependencies[0];
    expect(dep.title).toBe('Type System');
    expect(dep.metadata.description).toContain('모든 타입 정의 제공');
  });

  it('should validate parent cardinality', async () => {
    const markdown = `
# Parent #Parent

* [Doc1](./doc1.md)
* [Doc2](./doc2.md)
`;
    const analyzer = new FractalDocumentAnalyzer();
    const result = await analyzer.analyze(markdown, '/docs/test.md');

    expect(result.warnings).toContain(
      'Parent should be exactly 1 (or 0 for root documents)'
    );
  });
});
```

---

*Last Updated: 2025-10-13*
