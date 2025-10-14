---
rdfId: dependency-linker/docs/nextFractal/conventions/heading-tag-convention.md
id: fractal-heading-tag-convention
type: convention
status: stable
version: 1.0.0
---

# Heading Tag Convention

Heading writing rules and Fractal tag usage conventions for the Fractal document system.

# Parent #Parent

* [Conventions](./README.md) @type:specification - 컨벤션 시스템

# Siblings.Related #Siblings.Related

* [6-Layer Structure](./02-6-layer-structure.md) @type:convention #relation:complementary - 문서 구조 컨벤션
* [Tag System](../core/01-tags/README.md) @type:specification #relation:complementary - 태그 시스템

---

## Overview #Overview

All Fractal document headings must follow Fractal tag format for automated relationship extraction, structure validation, navigation, and document analysis.

Fractal tags: `#TagName` identifiers appended to heading ends. Example: `## Overview #Overview`

---

## Convention #Convention

**Level 1 (H1)**: Use Fractal tags for document relationships (Parent, Dependencies, Specifications, Implements).

**Level 2 (H2)**: Always use Fractal tags for major sections. FractalDocumentAnalyzer extracts these automatically.

**Level 3-6 (H3-H6)**: Do not use Fractal tags. Internal structure subdivision only.

---

## StandardTags #StandardTags

Common section tags for all document types:

| Tag | Purpose | Required |
|-----|---------|----------|
| `#Overview` | Document overview and purpose | Recommended |
| `#Specification` | Technical specification | Type-specific |
| `#Examples` | Usage examples | Recommended |
| `#ValidationRules` | Validation rules | Optional |
| `#Troubleshooting` | Problem resolution | Recommended |
| `#Automation` | Automation | Optional |

Domain-specific tags exist for Architecture, API, and Specification documents. See [Tag System](../core/01-tags/README.md) for complete list.

---

## NamingRules #NamingRules

Tags use PascalCase with no spaces. English only for tags, content in Korean.

✅ Correct: `#Overview`, `#FunctionalSpecification`, `#RelatedTagCombinations`

❌ Incorrect: `#overview` (lowercase), `#Functional Specification` (spaces), `#related-tag-combinations` (kebab-case)

---

## CodeBlockConvention #CodeBlockConvention

Markdown examples inside code blocks must also use Fractal tags for copy-paste usability.

---

## ValidationRules #ValidationRules

1. All level 2 headings must include tags (no exceptions)
2. Tags must be PascalCase
3. Code block examples must follow conventions

Validation: `grep "^## [^#]" docs/**/*.md` finds untagged level 2 headings.

---

## MigrationGuide #MigrationGuide

Convert existing documents:

1. Run `npx ts-node scripts/convert-emoji-headings.ts`
2. Manually add tags to level 2 headings (reference [StandardTags](#standardtags-standardtags))
3. Run `npx ts-node scripts/fix-code-block-headings.ts`
4. Validate: `npm run cli -- fractal --validate docs/`

---

## Troubleshooting #Troubleshooting

**Which tag to use?**
1. Check [StandardTags](#standardtags-standardtags)
2. Reference similar documents
3. Use concise English with PascalCase

**Tag conflicts?**
Standardize to common tags unless existing tag is clearer. Requires team consensus.

**Code block conversion missed?**
Run `npx ts-node scripts/fix-code-block-headings.ts`

---

## Automation #Automation

CLI validation:
```bash
npm run cli -- fractal --validate docs/
npm run cli -- fractal --find-untagged docs/
```

Pre-commit hook and CI/CD integration examples available in scripts/ directory.

---

## References #References

* [Tag System](../core/01-tags/README.md) @type:specification - 태그 시스템
* [FractalHeadingTagParser](../core/parser/heading-tag-parser.md) @type:specification - 헤딩 파서
* [Validation Rules](../core/01-tags/validation-rules.md) @type:specification - 검증 규칙
* [convert-emoji-headings.ts](../../../scripts/convert-emoji-headings.ts) @type:implementation - Emoji 헤딩 변환
* [fix-code-block-headings.ts](../../../scripts/fix-code-block-headings.ts) @type:implementation - 코드 블록 헤딩 변환

---

*Last Updated: 2025-10-14*
