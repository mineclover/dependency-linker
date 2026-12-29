---
rdfId: dependency-linker/docs/nextFractal/conventions/document-quality-convention/format-validation.md
id: document-quality-format-validation
type: specification
status: stable
version: 1.0.0
---

# 1. Format Validation (기본 형식 검사) #FormatValidation

### 1.1 Frontmatter 필수 필드 검증

**필수 필드**:
```yaml
---
rdfId: dependency-linker/path/to/document.md
id: document-identifier
type: guide|convention|specification|implementation|documentation
status: draft|review|stable|deprecated
version: X.Y.Z
---
```

**검증 규칙**:

| 필드 | 규칙 | 예시 | 에러 |
|------|------|------|------|
| `rdfId` | `dependency-linker/`로 시작 | `dependency-linker/docs/guide.md` | ❌ Missing or invalid format |
| `id` | kebab-case, 고유 식별자 | `user-guide`, `api-reference` | ❌ Missing or invalid format |
| `type` | 5개 타입 중 하나 | `guide`, `convention`, `specification` | ❌ Invalid type |
| `status` | 4개 상태 중 하나 | `draft`, `stable`, `deprecated` | ❌ Invalid status |
| `version` | Semantic versioning | `1.0.0`, `2.1.3` | ⚠️ Missing (warning) |

**검증 명령어**:
```bash
npm run cli -- fractal --validate docs/guide.md
```

**출력 예시**:
```
❌ Frontmatter Errors (2):
   - Missing required field: id
   - Invalid type: 'tutorial' (must be one of: guide, convention, specification, implementation, documentation)
```

---

### 1.2 Heading Tag 형식 검증

**필수 규칙**:
- 모든 Level 2 헤딩: `## Title #Tag` 형식
- Level 1 헤딩: 문서당 1개만 (제목)
- 태그는 PascalCase

**검증 항목**:

```markdown
# ✅ 올바른 형식
## Overview #Overview
## Parent #Parent
## Dependencies #Dependencies

# ❌ 잘못된 형식
## Overview         (태그 누락)
## overview #overview  (소문자 태그)
## Core Concepts #core-concepts  (kebab-case 태그)
```

**검증 로직**:
```typescript
// FractalHeadingTagParser가 자동 검증
const sections = await parser.extractAllSections(markdown);

// 태그 없는 Level 2 헤딩 감지
const untaggedHeadings = sections.filter(s =>
  s.heading.level === 2 && !s.heading.tag
);
```

---

### 1.3 필수 섹션 구조 검증

**모든 문서 필수**:
- `## Parent #Parent` (Root 문서 제외)
- `## Dependencies #Dependencies` (의존성 있는 경우)

**Entry Point 문서 필수**:
- `## Children #Children` (하위 문서가 있는 경우)
- `## Overview #Overview`

**검증 규칙**:
```typescript
interface RequiredSections {
  parent: boolean;      // Root 문서만 제외
  dependencies: boolean; // 실제 의존성 있을 때만
  overview: boolean;     // Entry Point는 필수
}
```
