---
id: writing-principles
type: reference
status: stable
version: 1.0.0
convention: entrypoint-knowledge-separation
---

# Documentation Writing Principles

Based on Jean-luc Doumont's "Trees, maps, and theorems"

## ReferencedBy #ReferencedBy

* [Writing Guide](./writing-guide.md) @type:entrypoint - 문서 작성 통합 가이드
* [Core Principles](./nextFractal/core/core-principles.md) @type:reference - 프랙탈 7원칙 (7번째 원칙에서 참조)

---

## Core Principles

### 1. Simplicity

Write to minimize cognitive load.

Remove unnecessary words:
- "in order to" → "to"
- "it is important to note that" → (delete)
- "the process of analyzing" → "analyzing"

Use short sentences. One idea per sentence.

### 2. Clarity

One concept per paragraph. First sentence states the main idea.

Avoid ambiguous references:
- "This can cause problems" → "Missing definitions cause validation errors"
- "It handles both cases" → "The parser handles inline and block tags"

### 3. Structure

Use hierarchical organization. Headings reveal document structure.

Avoid deep nesting. Maximum 3 heading levels in most cases.

### 4. Emphasis

Rely on structure and position for emphasis, not formatting.

Avoid bold/italic unless necessary:
- Code: use backticks
- Terms: define on first use, no special formatting after
- Important points: put them first, not in bold

### 5. Precision

Choose specific verbs:
- "uses" → "parses", "validates", "extracts"
- "handles" → "processes", "analyzes", "transforms"
- "works with" → "accepts", "requires", "consumes"

State facts, not opinions:
- "This is a powerful feature" → "This feature reduces validation time by 40%"
- "We recommend" → "Use X when Y conditions apply"

## Code Comments

### Function Comments

State what the function does, not how:

Good:
```typescript
/**
 * Validate fractal document structure
 */
```

Bad:
```typescript
/**
 * This function reads the file, parses the markdown,
 * analyzes the structure, and validates against rules
 */
```

### Inline Comments

Explain why, not what:

Good:
```typescript
// Prevent infinite loops in circular references
if (visited.has(absPath)) return null;
```

Bad:
```typescript
// Check if path is in visited set
if (visited.has(absPath)) return null;
```

Use comments sparingly. Prefer self-documenting code:

Good:
```typescript
const hasParentRelationship = result.relationships.parent.length > 0;
```

Bad:
```typescript
// Check if there are parent relationships
if (result.relationships.parent.length > 0) {
```

## Document Structure

### Headings

Use descriptive headings. Avoid generic terms:

Good:
- "Parser Implementation"
- "Validation Rules"
- "Error Handling Strategy"

Bad:
- "Implementation"
- "Rules"
- "Details"

### Lists

Use lists for parallel items. Keep items grammatically parallel:

Good:
- Parse document
- Extract relationships
- Validate structure

Bad:
- Parsing the document
- Relationships are extracted
- Validation of structure

### Examples

Examples serve planning, not documentation.

When examples are necessary:
- Initial design phase: clarify requirements
- Edge cases: show unexpected behavior
- Complex algorithms: illustrate logic

When examples are unnecessary:
- Code exists: read the implementation
- Tests exist: read the test cases
- API is self-explanatory: type signatures suffice

Remove examples when:
- Implementation is complete
- Tests cover the behavior
- Example duplicates code/tests

Good (when needed):
```
Input: `## Parent #Parent`
Output: { tag: "Parent", title: "Parent" }
```

Bad (when code exists):
```
// Example 1: Basic usage
const result = parser.parse("...");

// Example 2: With options
const result = parser.parse("...", { verbose: true });

// Example 3: Error handling
try { parser.parse("...") } catch (e) { }
```

Prefer references over duplication:
- "See tests/parser.test.ts for usage examples"
- "See src/parser.ts:45 for implementation details"

## Anti-Patterns

Avoid these common mistakes:

### Redundancy

Bad: "The validation function validates documents"
Good: "Validates document structure"

### Vagueness

Bad: "This improves performance"
Good: "Reduces parse time from 200ms to 50ms"

### Unnecessary Complexity

Bad: "Utilize the functionality provided by"
Good: "Use"

### Marketing Language

Bad: "Our powerful, enterprise-grade parser"
Good: "The parser"

### Example Overload

Bad: Long example sections when code/tests exist
Good: Link to code: "See src/parser.ts:45"

Symptoms of example overload:
- Multiple similar examples showing trivial variations
- Examples that duplicate test cases
- Examples that restate what code already shows
- Examples longer than the code they explain

Fix: Delete examples, point to source of truth (code or tests)

## Documentation Lifecycle

Documentation evolves through phases:

Planning phase:
- Heavy use of examples to explore design
- Multiple scenarios to clarify requirements
- Examples guide implementation

Implementation phase:
- Code replaces examples
- Tests validate behavior
- Examples become redundant

Maintenance phase:
- Documentation references code/tests
- No example duplication
- Single source of truth

Rule: When code or tests exist, delete corresponding examples from documentation.

## Review Checklist

Before publishing documentation:

- Every paragraph has one main idea
- First sentence of each paragraph states that idea
- No unnecessary words remain
- No bold/italic except code and first-term-definitions
- Headings form a clear hierarchy
- Examples deleted if code/tests exist
- Links to code replace redundant examples
- Facts replace opinions

## Metrics

Good documentation achieves:

- Reading time: 2 minutes per page maximum
- Comprehension: Readers can act after one reading
- Maintenance: Updates require minimal changes
