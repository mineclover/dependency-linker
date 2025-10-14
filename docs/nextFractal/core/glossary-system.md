---
rdfId: dependency-linker/docs/nextFractal/core/glossary-system.md
id: fractal-glossary-system
type: specification
status: draft
version: 0.4.0
---

# Glossary Document System (용어집 문서 시스템)

**철학**: 각 용어를 독립적인 프랙탈 문서로 관리하고, `glossary` 네임스페이스로 용어집 속성을 명확히 구분합니다.

# Parent #Parent

* [Core README](./README.md) @type:architecture - 코어 시스템 개요

# Siblings.Related #Siblings.Related

* [Glossary](./glossary.md) @type:reference - 현재 용어집 (마이그레이션 대상)
* [Tag System](./tags/README.md) @type:specification - 관계 태그 시스템

---

## CoreIdeas #CoreIdeas

### 용어도 프랙탈 문서다

각 용어를 **문서 단위**로 관리:
- ✅ **Glossary 네임스페이스**: 용어집 속성을 `glossary` 하위로 명확히 구분
- ✅ **Aliases 시스템**: 한글/영문/약어 모두 지원
- ✅ Relation Tags 활용: #RelatedTerms, #Implementation
- ✅ 디렉토리로 자동 분류

### Glossary 네임스페이스

```yaml
glossary:
  nature: concept
  domain: core
  importance: essential
  aliases:
    - 프랙탈 문서
    - Fractal Doc
```

**장점**:
- 용어집 전용 속성임을 명시적으로 표현
- 다른 문서 타입과 속성 충돌 방지
- 향후 용어집 속성 추가 시 확장 용이

---

## 🏗️ 디렉토리 구조

```
docs/nextFractal/glossary/
├── README.md                    # 인덱스 + Alias 색인
├── core/                        # 핵심 개념
│   ├── fractal-document.md
│   ├── frontmatter.md
│   └── relationship-tag.md
├── tags/                        # 15개 관계 태그
│   ├── parent.md
│   ├── children.md
│   └── ... (13개 더)
├── parser/                      # 파서 시스템
│   ├── document-analyzer.md
│   └── heading-tag-parser.md
├── validation/                  # 검증 시스템
│   ├── validation-rule.md
│   └── parent-required.md
└── metadata/                    # 메타데이터
    ├── type-annotation.md
    └── relation-annotation.md
```

**디렉토리 = Domain**: 파일 위치만으로 영역 파악 가능

---

## 📄 Frontmatter 속성

### 필드 정의

```yaml
---
id: term-fractal-document        # 고유 ID
type: glossary-term              # 문서 타입 (고정)
glossary:                        # 용어집 전용 네임스페이스
  nature: concept                # 성격 (3가지)
  domain: core                   # 영역 (5가지)
  importance: essential          # 중요도 (3단계)
  aliases:                       # 별칭 (핵심!)
    - 프랙탈 문서
    - Fractal Doc
---
```

### Nature (성격) - 3가지

| 값 | 의미 |
|----|------|
| `concept` | 개념/아이디어/용어 |
| `code` | 클래스/인터페이스/함수 |
| `rule` | 검증 규칙/패턴/알고리즘 |

### Domain (영역) - 5가지

| 값 | 디렉토리 |
|----|----------|
| `core` | `glossary/core/` |
| `tag` | `glossary/tags/` |
| `parser` | `glossary/parser/` |
| `validation` | `glossary/validation/` |
| `metadata` | `glossary/metadata/` |

### Importance (중요도) - 3단계

| 값 | 의미 | 비율 |
|----|------|------|
| `essential` | 필수 | 10-15개 |
| `important` | 중요 | 20-30개 |
| `reference` | 참고 | 나머지 |

### Aliases (별칭) - 핵심 기능!

**다양한 표기를 같은 용어로 연결**:

```yaml
# 예시 1: 한글 ↔ 영문
glossary:
  aliases:
    - 프랙탈 문서
    - Fractal Doc

# 예시 2: 약어
glossary:
  aliases:
    - Document Relationships
    - DR
    - 문서 관계

# 예시 3: 복수형/변형
glossary:
  aliases:
    - Validation Rule
    - Validation Rules
    - 검증 규칙
```

**README.md 자동 색인**:
- 모든 alias → 파일 경로 매핑
- 사용자는 어떤 표기로도 검색 가능

---

## 📝 용어 문서 템플릿

```markdown
---
id: term-[name]
type: glossary-term
glossary:
  nature: concept | code | rule
  domain: core | tag | parser | validation | metadata
  importance: essential | important | reference
  aliases:
    - 별칭1
    - 별칭2
    - 별칭3
---

# [용어명]

**정의**: [한 문장 정의]

# Related Terms #RelatedTerms
* [관련 용어1](./term1.md) @type:concept - 설명
* [관련 용어2](./term2.md) @type:code - 설명

# Implementation #Implementation
* [파일명.ts](../../../src/path/file.ts) - 구현 설명

# Examples #Examples (선택)
\`\`\`markdown
[예시 코드]
\`\`\`
```

---

## 🎯 실전 예시

### 예시 1: Core 개념 - Fractal Document

**파일**: `glossary/core/fractal-document.md`

```markdown
---
id: term-fractal-document
type: glossary-term
glossary:
  nature: concept
  domain: core
  importance: essential
  aliases:
    - 프랙탈 문서
    - Fractal Doc
---

# Fractal Document

**정의**: 관계 태그를 사용하여 문서 간 연결을 자기 설명적으로 표현하는 마크다운 문서

# Related Terms #RelatedTerms
* [Frontmatter](./frontmatter.md) @type:concept - 메타데이터 블록
* [Heading Tag](./heading-tag.md) @type:concept - 관계 표현 방식
* [Root Document](./root-document.md) @type:concept - Parent 없는 최상위 문서

# Implementation #Implementation
* [FractalDocumentAnalyzer.ts](../../../src/parsers/markdown/FractalDocumentAnalyzer.ts) - 프랙탈 문서 분석기
* [FractalHeadingTagParser.ts](../../../src/parsers/markdown/FractalHeadingTagParser.ts) - 헤딩 태그 파서

# Examples #Examples
\`\`\`markdown
---
id: example-spec
type: specification
status: stable
---

# Example Specification

문서 내용...

# Parent #Parent
* [Core System](../core.md) @type:architecture

# Children #Children
* [Detail 1](./detail1.md) @type:implementation
* [Detail 2](./detail2.md) @type:test
\`\`\`
```

---

### 예시 2: Tag 개념 - Parent

**파일**: `glossary/tags/parent.md`

```markdown
---
id: term-parent
type: glossary-term
glossary:
  nature: concept
  domain: tag
  importance: essential
  aliases:
    - Parent Tag
    - 부모 태그
    - 상위 문서
---

# Parent

**정의**: 현재 문서의 상위 문서를 나타내는 계층 관계 태그 (카디널리티: 1)

# Related Terms #RelatedTerms
* [Children](./children.md) @type:concept - 역관계 (양방향 일관성)
* [Root Document](../core/root-document.md) @type:concept - Parent 없는 유일한 예외
* [Hierarchical Relationship](../core/hierarchical-relationship.md) @type:concept - 계층 관계 개념

# Implementation #Implementation
* [FractalRelationshipConfig.ts](../../../src/parsers/markdown/FractalRelationshipConfig.ts) - 관계 타입 등록

# Examples #Examples
\`\`\`markdown
# Parent #Parent
* [Core System](../core.md) @type:architecture !required - 코어 시스템 개요
\`\`\`

**검증 규칙**:
- `parent-required`: Root 제외 모든 문서 Parent 필수
- `parent-single`: 정확히 1개만 허용
- `children-parent-consistency`: Children과 양방향 일관성

**vs Dependencies**: Parent는 구조적 계층(part-of), Dependencies는 기능적 의존(depends-on)
```

---

### 예시 3: Code 클래스 - FractalDocumentAnalyzer

**파일**: `glossary/parser/document-analyzer.md`

```markdown
---
id: term-fractal-document-analyzer
type: glossary-term
glossary:
  nature: code
  domain: parser
  importance: important
  aliases:
    - FractalDocumentAnalyzer
    - 프랙탈 문서 분석기
    - FDA
---

# FractalDocumentAnalyzer

**정의**: 프랙탈 마크다운 문서를 파싱하고 관계를 추출하는 핵심 분석 클래스

# Related Terms #RelatedTerms
* [FractalHeadingTagParser](./heading-tag-parser.md) @type:code - 헤딩 태그 파서
* [FractalRelationshipConfig](./relationship-config.md) @type:code - 관계 설정
* [DocumentRelationships](./document-relationships.md) @type:code - 출력 인터페이스

# Implementation #Implementation
* [FractalDocumentAnalyzer.ts](../../../src/parsers/markdown/FractalDocumentAnalyzer.ts) - 메인 클래스

**주요 메서드**:

\`\`\`typescript
async analyze(
  markdown: string,
  filePath: string
): Promise<FractalAnalysisResult>
\`\`\`

**기능**:
1. Frontmatter 추출 (gray-matter)
2. Heading 태그 파싱
3. 관계 항목 추출
4. 메타데이터 파싱
5. 검증 규칙 실행

# Examples #Examples
\`\`\`typescript
import { FractalDocumentAnalyzer } from './FractalDocumentAnalyzer';

const analyzer = new FractalDocumentAnalyzer();
const result = await analyzer.analyze(markdownContent, filePath);

console.log(result.metadata.id);
console.log(result.relationships.parent);
console.log(result.validationResults);
\`\`\`
```

---

## 📖 README.md 자동 색인 (중요!)

### Alias → 파일 매핑

`glossary/README.md`에 자동 생성:

```markdown
# 프랙탈 용어집

## 🔍 Alias 색인

### F
- **Fractal Doc** → [Fractal Document](./core/fractal-document.md)
- **Fractal Document** → [Fractal Document](./core/fractal-document.md)
- **FDA** → [FractalDocumentAnalyzer](./parser/document-analyzer.md)
- **FractalDocumentAnalyzer** → [FractalDocumentAnalyzer](./parser/document-analyzer.md)

### P
- **Parent** → [Parent](./tags/parent.md)
- **Parent Tag** → [Parent](./tags/parent.md)

### ㅍ
- **프랙탈 문서** → [Fractal Document](./core/fractal-document.md)
- **프랙탈 문서 분석기** → [FractalDocumentAnalyzer](./parser/document-analyzer.md)
- **부모 태그** → [Parent](./tags/parent.md)

## CategoryIndex #CategoryIndex

### Essential Terms (필수 - 12개)
- [Fractal Document](./core/fractal-document.md)
- [Parent](./tags/parent.md)
- [Children](./tags/children.md)
...

### Core (핵심 개념 - 5개)
- [Fractal Document](./core/fractal-document.md)
- [Frontmatter](./core/frontmatter.md)
...

### Tags (관계 태그 - 15개)
- [Parent](./tags/parent.md)
- [Children](./tags/children.md)
...
```

---

## 🛠️ 파서 확장

### GlossaryIndexGenerator 클래스

```typescript
interface GlossaryTerm {
  id: string;
  title: string;
  filePath: string;
  glossary: {
    nature: 'concept' | 'code' | 'rule';
    domain: 'core' | 'tag' | 'parser' | 'validation' | 'metadata';
    importance: 'essential' | 'important' | 'reference';
    aliases: string[];
  };
}

class GlossaryIndexGenerator {
  // 모든 용어 파일 스캔
  async scanGlossary(glossaryDir: string): Promise<GlossaryTerm[]> {
    // 1. glossary/ 하위 모든 .md 파일 찾기
    // 2. Frontmatter 추출
    // 3. GlossaryTerm 배열 생성
  }

  // Alias 색인 생성
  generateAliasIndex(terms: GlossaryTerm[]): string {
    // 1. 모든 alias 추출
    // 2. 알파벳/한글 순 정렬
    // 3. Markdown 색인 생성
  }

  // 카테고리별 색인 생성
  generateCategoryIndex(terms: GlossaryTerm[]): string {
    // 1. importance, domain별 그룹화
    // 2. Markdown 색인 생성
  }

  // README.md 자동 생성
  async generateReadme(glossaryDir: string): Promise<void> {
    const terms = await this.scanGlossary(glossaryDir);
    const aliasIndex = this.generateAliasIndex(terms);
    const categoryIndex = this.generateCategoryIndex(terms);

    const readme = `# 프랙탈 용어집\n\n${aliasIndex}\n\n${categoryIndex}`;
    await fs.writeFile(`${glossaryDir}/README.md`, readme);
  }
}
```

---

## 🚀 마이그레이션 계획

### Phase 1: 디렉토리 준비
```bash
mkdir -p docs/nextFractal/glossary/{core,tags,parser,validation,metadata}
```

### Phase 2: 핵심 용어 변환 (3개)
1. Fractal Document → `glossary/core/fractal-document.md`
2. Parent → `glossary/tags/parent.md`
3. FractalDocumentAnalyzer → `glossary/parser/document-analyzer.md`

### Phase 3: 전체 마이그레이션 (50+ 용어)
- 현재 glossary.md의 모든 용어 변환
- Frontmatter 속성 부여
- Aliases 정의 (한글/영문/약어)

### Phase 4: 자동화
- GlossaryIndexGenerator 구현
- README.md 자동 생성 스크립트
- CI에 색인 갱신 추가

---

## 📊 예상 효과

### ✅ 사용자 경험
- **검색 편의**: "프랙탈 문서" 또는 "Fractal Doc" 모두 같은 결과
- **명확한 분류**: 디렉토리만 보면 용어 영역 파악
- **빠른 탐색**: Alias 색인으로 즉시 찾기

### ✅ 시스템 이점
- **프랙탈 일관성**: 용어도 프랙탈 문서 (Relation Tags 활용)
- **자동화**: 파서로 색인/통계 자동 생성
- **확장 가능**: 새 용어 추가 시 README 자동 갱신

### ✅ 유지보수
- **독립성**: 각 용어 독립 편집 가능
- **추적성**: Git으로 용어별 변경 이력 관리
- **협업**: 용어별 PR, 충돌 최소화

---

*Last Updated: 2025-10-13*
