---
rdfId: dependency-linker/docs/nextFractal/core/01-tags/tag-system-details/tag-registration-process.md
id: tag-system-tag-registration-process
type: guide
status: stable
version: 1.0.0
---

# 태그 등록 프로세스

## Parent #Parent

* [프랙탈 태그 시스템](./README.md) @type:specification - 상위 태그 시스템 문서

### Step 1: 태그 명세 작성

`tags/[tag-name].md` 파일 생성:

```markdown
---
id: fractal-tag-[name]
type: specification
status: stable
version: 1.0.0
---

# [TagName] 태그

## Purpose #Purpose
[태그의 목적과 사용 사례]

## 카디널리티
[1, N, 0..1, 0..N]

## 사용 예시
```markdown
# [TagName] #[TagName]

* [Example](./example.md) @type:value
```

## 검증 규칙
[필수 검증 규칙]
```

---

### Step 2: DocumentRelationships 업데이트

`src/parsers/markdown/FractalDocumentAnalyzer.ts`:

```typescript
export interface DocumentRelationships {
  // ...기존 필드들
  [newField]: RelationshipItem[];
}
```

---

### Step 3: FractalRelationshipConfig 등록

`src/parsers/markdown/FractalRelationshipConfig.ts`:

```typescript
export const DEFAULT_RELATIONSHIP_TYPES: RelationshipTypeConfig[] = [
  // ...기존 타입들
  {
    field: "[newField]",
    tag: "[TagName]",
    cardinality: "0..N",
    description: "[설명]",
    required: false,
  },
];
```

---

### Step 4: README.md 업데이트

`docs/nextFractal/core/tags/README.md`의 태그 목록에 추가:

```markdown
| `[TagName]` | [newField] | 0..N | [목적] |
```

---

### Step 5: 검증

```bash
# 1. 빌드
npm run build

# 2. 새 태그 사용 예시 작성
vim docs/example-with-new-tag.md

# 3. 검증
npm run cli -- fractal --validate docs/example-with-new-tag.md
```

