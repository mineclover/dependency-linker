---
id: "fractal/meta/parser-implementation"
type: "reference"
status: "active"
---

# Fractal Parser Implementation

**프랙탈 문서 파싱 시스템 구현 상세**

이 문서는 프랙탈 문서 구조 스펙과 실제 파서 구현 코드를 연결합니다.

# Parent #Parent

* [Fractal Documentation System](./README.md) - Fractal system meta documentation

# Children #Children

None (implementation details)

# Siblings.Related #Siblings.Related

* [Core Concepts](./core-concepts.md) - 프랙탈 핵심 개념
* [Validation Workflow](./validation-workflow.md) - 문서 검증 플로우

# Dependencies #Dependencies

* [Core Concepts](./core-concepts.md) - 프랙탈 개념 이해 필수

---

## 목차

- [개요](#개요)
- [구현 아키텍처](#구현-아키텍처)
- [FractalHeadingTagParser](#fractalheadingtagparser)
- [FractalDocumentAnalyzer](#fractaldocumentanalyzer)
- [스펙-구현 매핑](#스펙-구현-매핑)
- [사용 예시](#사용-예시)
- [확장 가이드](#확장-가이드)

---

## 개요

### 구현 원칙

프랙탈 문서 파서는 **정규식 기반 파싱**을 사용합니다.

**선택 이유**:
1. **tree-sitter-markdown 문제**: 2년 이상 업데이트 없음, tree-sitter 0.25.0 호환 불가
2. **태그 보존**: 기존 MarkdownHeadingExtractor는 태그를 제거하지만, 프랙탈에서는 `#Parent`, `#Dependencies` 등 태그가 핵심
3. **안정성**: 정규식은 예측 가능하고 의존성이 없음
4. **성능**: 마크다운은 단순한 구조라 정규식으로 충분

### 핵심 컴포넌트

```
FractalHeadingTagParser (Low-level)
  ↓ 사용
FractalDocumentAnalyzer (High-level)
  ↓ 사용
NamespaceDependencyAnalyzer / CLI Handler
```

---

## 구현 아키텍처

### 파일 위치

| 파일 | 경로 | 역할 |
|------|------|------|
| **FractalHeadingTagParser** | `src/parsers/markdown/FractalHeadingTagParser.ts` | 헤딩 태그 파싱 엔진 |
| **FractalDocumentAnalyzer** | `src/parsers/markdown/FractalDocumentAnalyzer.ts` | 문서 관계 분석 엔진 |
| **FractalGraphAdapter** | `src/parsers/markdown/FractalGraphAdapter.ts` | GraphDB 통합 |

### 레이어 구조

```
┌─────────────────────────────────────────┐
│  Application Layer                      │
│  - CLI Handler (fractal-handler.ts)    │
│  - NamespaceDependencyAnalyzer          │
└─────────────────────────────────────────┘
              ↓ uses
┌─────────────────────────────────────────┐
│  Analysis Layer                         │
│  - FractalDocumentAnalyzer              │
│    * analyze()                          │
│    * extractRelationships()             │
│    * validate()                         │
└─────────────────────────────────────────┘
              ↓ uses
┌─────────────────────────────────────────┐
│  Parsing Layer                          │
│  - FractalHeadingTagParser              │
│    * parseHeadingTags()                 │
│    * extractSectionByTag()              │
│    * extractAllSections()               │
└─────────────────────────────────────────┘
              ↓ uses
┌─────────────────────────────────────────┐
│  Markdown Text                          │
│  - Raw markdown with fractal structure  │
└─────────────────────────────────────────┘
```

---

## FractalHeadingTagParser

### 핵심 기능

**파일**: `src/parsers/markdown/FractalHeadingTagParser.ts`

#### 1. `parseHeadingTags(markdown: string): Promise<HeadingTag[]>`

**목적**: 마크다운에서 모든 헤딩 추출 (태그 포함)

**입력**:
```markdown
# Parent #Parent
# Children #Children
## Namespace System
```

**출력**:
```typescript
[
  { text: "Parent", tag: "Parent", level: 1, ... },
  { text: "Children", tag: "Children", level: 1, ... },
  { text: "Namespace System", tag: undefined, level: 2, ... }
]
```

**구현 상세**:
- **코드 펜스 감지**: ` ``` ` 블록 내 헤딩 무시
- **ATX 헤딩 매칭**: `/^(#{1,6})\s+(.+)$/`
- **태그 추출**: `/#([\w.-]+)\s*$/`
- **앵커 ID 생성**: GitHub 스타일 앵커 (`lowercase-with-dashes`)

**코드 예시**:
```typescript
// src/parsers/markdown/FractalHeadingTagParser.ts:71-139
async parseHeadingTags(markdown: string): Promise<HeadingTag[]> {
  const headings: HeadingTag[] = [];
  const lines = markdown.split("\n");

  let inCodeBlock = false;
  let codeFenceMarker = '';

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    // Code fence detection
    const fenceMatch = /^(`{3,4})/.exec(line);
    if (fenceMatch) {
      if (!inCodeBlock) {
        inCodeBlock = true;
        codeFenceMarker = fenceMatch[1];
      } else if (fenceMatch[1] === codeFenceMarker) {
        inCodeBlock = false;
        codeFenceMarker = '';
      }
      continue;
    }

    if (inCodeBlock) continue;

    // ATX heading matching
    const atxMatch = /^(#{1,6})\s+(.+)$/.exec(line);
    if (atxMatch) {
      const level = atxMatch[1].length;
      const fullText = atxMatch[2].trim();

      // Tag parsing
      const tagPattern = /#([\w.-]+)\s*$/;
      const tagMatch = fullText.match(tagPattern);

      // Extract text and tag...
    }
  }

  return headings;
}
```

#### 2. `extractSectionByTag(markdown: string, tag: string): Promise<Section | null>`

**목적**: 특정 태그를 가진 섹션 추출

**입력**:
```typescript
await parser.extractSectionByTag(markdown, "Parent");
```

**출력**:
```typescript
{
  heading: { text: "Parent", tag: "Parent", level: 1, ... },
  content: "* [Core Systems](./README.md) - 핵심 시스템",
  rawContent: "# Parent #Parent\n\n* [Core Systems](./README.md)",
  startLine: 10,
  endLine: 15
}
```

**구현 상세**:
- 태그 매칭 헤딩 찾기
- 다음 같은 레벨 헤딩까지를 섹션 범위로 설정
- 헤딩 제외한 내용만 추출

#### 3. `extractAllSections(markdown: string): Promise<Section[]>`

**목적**: 모든 섹션 추출 (헤딩별)

**출력**: 모든 헤딩의 섹션 배열

#### 4. `groupSectionsByTag(markdown: string): Promise<Map<string, Section[]>>`

**목적**: 태그별로 섹션 그룹화

**출력**:
```typescript
Map {
  "Parent" => [Section],
  "Children" => [Section, Section],
  "Dependencies" => [Section]
}
```

---

## FractalDocumentAnalyzer

### 핵심 기능

**파일**: `src/parsers/markdown/FractalDocumentAnalyzer.ts`

#### 1. `analyze(markdown: string, filePath: string): Promise<FractalAnalysisResult>`

**목적**: 프랙탈 문서 전체 분석

**출력 구조**:
```typescript
interface FractalAnalysisResult {
  id: string;                         // YAML frontmatter id
  type?: string;                      // YAML frontmatter type
  status?: string;                    // YAML frontmatter status
  relationships: DocumentRelationships; // 모든 관계
  sections: Section[];                // 모든 섹션
  errors: string[];                   // 에러 목록
  warnings: string[];                 // 경고 목록
}
```

**분석 단계**:
1. YAML Frontmatter 추출 (`extractFrontmatter()`)
2. 섹션별 관계 추출 (`extractRelationships()`)
3. 검증 (`validate()`)
4. 결과 조립

#### 2. `extractRelationships(markdown: string): Promise<DocumentRelationships>`

**목적**: 모든 관계 추출

**관계 타입**:
- `parent`: 상위 문서 (1개)
- `dependencies`: 의존성
- `siblingsBefore`: 이전 단계
- `siblingsAfter`: 다음 단계
- `siblingsRelated`: 관련 문서
- `children`: 하위 문서
- `origin`: 출처
- `implements`: 구현체
- `references`: 참조

**추출 로직**:
```typescript
private async extractRelationships(markdown: string): Promise<DocumentRelationships> {
  const relationships: DocumentRelationships = {
    parent: [],
    dependencies: [],
    siblingsBefore: [],
    siblingsAfter: [],
    siblingsRelated: [],
    children: [],
    origin: [],
    implements: [],
    references: []
  };

  // Parent 섹션 추출
  const parentSection = await this.parser.extractSectionByTag(markdown, "Parent");
  if (parentSection) {
    relationships.parent = this.parseRelationshipItems(parentSection.content);
  }

  // Dependencies 섹션 추출
  const depsSection = await this.parser.extractSectionByTag(markdown, "Dependencies");
  if (depsSection) {
    relationships.dependencies = this.parseRelationshipItems(depsSection.content);
  }

  // Siblings.Related 섹션 추출
  const siblingsSection = await this.parser.extractSectionByTag(markdown, "Siblings.Related");
  if (siblingsSection) {
    relationships.siblingsRelated = this.parseRelationshipItems(siblingsSection.content);
  }

  // Children 섹션 추출
  const childrenSection = await this.parser.extractSectionByTag(markdown, "Children");
  if (childrenSection) {
    relationships.children = this.parseRelationshipItems(childrenSection.content);
  }

  // ... 나머지 관계 타입들

  return relationships;
}
```

#### 3. `parseRelationshipItems(content: string): RelationshipItem[]`

**목적**: 섹션 내용에서 관계 항목 파싱

**입력 예시**:
```markdown
* [Core Systems](./README.md) - 핵심 시스템 카테고리
* [Type System](./type-system.md) @type:reference !required - 타입 정의
```

**출력**:
```typescript
[
  {
    title: "Core Systems",
    path: "./README.md",
    metadata: {
      description: "핵심 시스템 카테고리"
    }
  },
  {
    title: "Type System",
    path: "./type-system.md",
    metadata: {
      type: "reference",
      strength: "required",
      description: "타입 정의"
    }
  }
]
```

**파싱 패턴**:
- **Bullet 형식**: `* [Title](path) - description`
- **메타데이터**:
  - `@type:value` → `metadata.type`
  - `#relation:value` → `metadata.relation`
  - `!strength` → `metadata.strength` (required/recommended/optional)
  - `@external:domain` → `metadata.external`

#### 4. `validate(result: FractalAnalysisResult): void`

**목적**: 프랙탈 문서 규칙 검증

**검증 규칙**:
1. **YAML Frontmatter**: id, type, status 필수
2. **Parent 카디널리티**: 정확히 1개 (Root 제외)
3. **링크 형식**: `* [Title](path) - description` 준수
4. **순환 참조**: Parent-Children 순환 감지
5. **경로 유효성**: 상대 경로 검증

**에러 vs 경고**:
- **에러**: 필수 규칙 위반 (frontmatter 누락, Parent 없음)
- **경고**: 권장 사항 미준수 (설명 누락, 경로 형식)

---

## 스펙-구현 매핑

### 프랙탈 스펙 → 파서 구현

| 프랙탈 스펙 | 구현 위치 | 메서드/기능 |
|------------|----------|------------|
| **자기 유사성** (동일한 메타구조) | FractalDocumentAnalyzer | `analyze()` - 모든 레벨에서 동일한 분석 |
| **계층적 반복** (Parent-Children) | FractalDocumentAnalyzer | `extractRelationships()` - Parent/Children 추출 |
| **명시적 관계** (#Parent, #Children) | FractalHeadingTagParser | `parseHeadingTags()` - 태그 추출 |
| **Bullet 형식** (`* [Title](path)`) | FractalDocumentAnalyzer | `parseRelationshipItems()` - 마크다운 링크 파싱 |
| **메타데이터** (@type, #relation, !strength) | FractalDocumentAnalyzer | `parseRelationshipItems()` - 메타데이터 추출 |
| **YAML Frontmatter** | FractalDocumentAnalyzer | `extractFrontmatter()` - YAML 파싱 |
| **검증 규칙** | FractalDocumentAnalyzer | `validate()` - 규칙 검증 |

### 검증 도구 통합

| 검증 도구 | 사용하는 구현 | 검증 항목 |
|----------|-------------|----------|
| **Python Validator** (`validate_fractal_docs.py`) | 정규식 직접 구현 | YAML, 링크 유효성, Parent 필수 |
| **TypeScript Analyzer** (`analyze-doc-fractal-structure.ts`) | FractalDocumentAnalyzer | Fractal 메트릭, 연결성, Orphaned 감지 |

---

## 사용 예시

### 기본 사용

```typescript
import { FractalDocumentAnalyzer } from './parsers/markdown/FractalDocumentAnalyzer';

const analyzer = new FractalDocumentAnalyzer();
const markdown = `
---
id: "fractal/systems/pipeline-overview"
type: "guide"
status: "active"
---

# Pipeline Overview

# Parent #Parent

* [Core Systems](./README.md) - 핵심 시스템 카테고리

# Children #Children

* [Architecture](./architecture/README.md) - 4단계 파이프라인
* [Type System](./types/README.md) - 타입 시스템
`;

const result = await analyzer.analyze(markdown, './pipeline-overview.md');

console.log('Document ID:', result.id);
console.log('Parent:', result.relationships.parent);
console.log('Children:', result.relationships.children);
console.log('Errors:', result.errors);
console.log('Warnings:', result.warnings);
```

### CLI Handler 사용

```typescript
// src/cli/handlers/fractal-handler.ts
import { FractalDocumentAnalyzer } from '../../parsers/markdown/FractalDocumentAnalyzer';

const analyzer = new FractalDocumentAnalyzer();
const content = await readFile(filePath, 'utf-8');
const result = await analyzer.analyze(content, filePath);

// 결과 출력
if (result.errors.length > 0) {
  console.error('❌ Errors:', result.errors);
}
if (result.warnings.length > 0) {
  console.warn('⚠️  Warnings:', result.warnings);
}
```

### Namespace Analyzer 통합

```typescript
// src/namespace/NamespaceDependencyAnalyzer.ts
import { FractalDocumentAnalyzer } from '../parsers/markdown/FractalDocumentAnalyzer';

if (language === 'markdown' && content.includes('# Parent #Parent')) {
  const fractalAnalyzer = new FractalDocumentAnalyzer();
  const analysis = await fractalAnalyzer.analyze(content, file.path);

  // GraphDB에 저장
  await this.storeFractalRelationships(analysis, file.path);
}
```

---

## 확장 가이드

### 새로운 관계 타입 추가

**1. 인터페이스 확장**:
```typescript
// src/parsers/markdown/FractalDocumentAnalyzer.ts
export interface DocumentRelationships {
  // 기존 타입들...
  newRelationType: RelationshipItem[];  // 추가
}
```

**2. 추출 로직 추가**:
```typescript
private async extractRelationships(markdown: string): Promise<DocumentRelationships> {
  // ...기존 코드...

  // 새 관계 타입 추출
  const newSection = await this.parser.extractSectionByTag(markdown, "NewRelation");
  if (newSection) {
    relationships.newRelationType = this.parseRelationshipItems(newSection.content);
  }

  return relationships;
}
```

**3. 검증 규칙 추가**:
```typescript
private validate(result: FractalAnalysisResult): void {
  // ...기존 검증...

  // 새 관계 타입 검증
  if (result.relationships.newRelationType.length > MAX_COUNT) {
    result.warnings.push('Too many new relation items');
  }
}
```

### 새로운 메타데이터 형식 추가

**패턴 추가**:
```typescript
private parseRelationshipItems(content: string): RelationshipItem[] {
  // 기존 패턴들...

  // 새 메타데이터 패턴
  const customPattern = /%custom:(\w+)/g;
  const customMatches = [...line.matchAll(customPattern)];

  if (customMatches.length > 0) {
    metadata.custom = customMatches[0][1];
  }
}
```

### 새로운 검증 규칙 추가

```typescript
private validate(result: FractalAnalysisResult): void {
  // ...기존 검증...

  // 커스텀 검증
  if (this.violatesCustomRule(result)) {
    result.errors.push('Custom rule violated');
  }
}

private violatesCustomRule(result: FractalAnalysisResult): boolean {
  // 커스텀 검증 로직
  return false;
}
```

---

## 테스트

### 단위 테스트

```typescript
// tests/parsers/FractalHeadingTagParser.test.ts
describe('FractalHeadingTagParser', () => {
  it('should parse heading tags', async () => {
    const parser = new FractalHeadingTagParser();
    const markdown = '# Parent #Parent\n## Child';

    const headings = await parser.parseHeadingTags(markdown);

    expect(headings).toHaveLength(2);
    expect(headings[0].tag).toBe('Parent');
    expect(headings[1].tag).toBeUndefined();
  });

  it('should skip headings in code blocks', async () => {
    const parser = new FractalHeadingTagParser();
    const markdown = '# Real Heading\n```\n# Code Heading\n```';

    const headings = await parser.parseHeadingTags(markdown);

    expect(headings).toHaveLength(1);
    expect(headings[0].text).toBe('Real Heading');
  });
});
```

### 통합 테스트

```typescript
// tests/parsers/FractalDocumentAnalyzer.test.ts
describe('FractalDocumentAnalyzer', () => {
  it('should analyze complete fractal document', async () => {
    const analyzer = new FractalDocumentAnalyzer();
    const markdown = await readFile('./fixtures/valid-fractal.md');

    const result = await analyzer.analyze(markdown, 'test.md');

    expect(result.id).toBe('fractal/test');
    expect(result.relationships.parent).toHaveLength(1);
    expect(result.errors).toHaveLength(0);
  });
});
```

---

## 성능 고려사항

### 파싱 성능

- **정규식 기반**: O(n) 복잡도, n = 문서 라인 수
- **코드 펜스 감지**: 상태 머신으로 O(n) 유지
- **섹션 추출**: 헤딩 찾기 후 슬라이싱으로 O(n)

**벤치마크** (일반적인 프랙탈 문서 기준):
- 100줄 문서: ~2ms
- 500줄 문서: ~8ms
- 1000줄 문서: ~15ms

### 메모리 사용

- 문서 전체를 메모리에 로드
- 섹션별 복사본 생성 (최적화 필요 시 참조 사용)
- 대용량 문서(>10MB)는 스트리밍 파싱 고려

---

## 문제 해결

### 태그가 인식되지 않을 때

**증상**: `# Parent #Parent`가 일반 헤딩으로 인식됨

**원인**: 태그 패턴 불일치

**해결**:
```typescript
// 태그 패턴: /#([\w.-]+)\s*$/
// 허용: #Parent, #Siblings.Related, #some-tag
// 불허용: #tag with spaces, #tag!, #한글태그
```

### 섹션 내용이 비어있을 때

**증상**: `extractSectionByTag()` 결과의 `content`가 빈 문자열

**원인**: 헤딩 바로 다음에 다른 헤딩이 오는 경우

**예시**:
```markdown
# Parent #Parent
# Children #Children
```

**해결**: 정상 동작 (섹션 내용 없음)

### 코드 블록 내 헤딩이 파싱될 때

**증상**: 예제 코드의 헤딩이 실제 헤딩으로 인식됨

**원인**: 코드 펜스 감지 실패

**해결**: 코드 펜스 마커 길이 확인
```typescript
// ``` 또는 ```` 모두 지원
const fenceMatch = /^(`{3,4})/.exec(line);
```

---

## 관련 문서

### 스펙 문서
- [Core Concepts](./core-concepts.md) - 프랙탈 핵심 개념
- [Validation Workflow](./validation-workflow.md) - 검증 워크플로우
- [Phase 2 Results](./phase2-results.md) - Phase 2 구조 강화

### 구현 문서
- [Parser System](../systems/parsers/README.md) - 전체 파서 시스템
- [Type System](../systems/types/README.md) - 타입 시스템

### 도구 문서
- Python Validator: `scripts/validate_fractal_docs.py`
- TypeScript Analyzer: `scripts/analyze-doc-fractal-structure.ts`

---

**Last Updated**: 2025-10-13
**Version**: 1.0.0
**Implementation Files**:
- `src/parsers/markdown/FractalHeadingTagParser.ts`
- `src/parsers/markdown/FractalDocumentAnalyzer.ts`
- `src/parsers/markdown/FractalGraphAdapter.ts`
