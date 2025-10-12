/**
 * Fractal Document Analyzer Tests
 */

import { FractalDocumentAnalyzer } from "../src/parsers/markdown/FractalDocumentAnalyzer";
import { FractalHeadingTagParser } from "../src/parsers/markdown/FractalHeadingTagParser";

describe("FractalHeadingTagParser", () => {
	let parser: FractalHeadingTagParser;

	beforeEach(() => {
		parser = new FractalHeadingTagParser();
	});

	test("should parse heading tags correctly", async () => {
		const markdown = `
# Main Title

## Section 1 #Parent

Some content here.

## Section 2 #Dependencies

More content.

### Subsection #Overview

Details.
`;

		const headings = await parser.parseHeadingTags(markdown);

		expect(headings).toHaveLength(4);
		expect(headings[0]).toMatchObject({
			text: "Main Title",
			tag: undefined,
			level: 1,
		});
		expect(headings[1]).toMatchObject({
			text: "Section 1",
			tag: "Parent",
			level: 2,
		});
		expect(headings[2]).toMatchObject({
			text: "Section 2",
			tag: "Dependencies",
			level: 2,
		});
		expect(headings[3]).toMatchObject({
			text: "Subsection",
			tag: "Overview",
			level: 3,
		});
	});

	test("should extract section by tag", async () => {
		const markdown = `
## Parent Section #Parent

* [Parent Doc](../parent.md)
  * @catalog

## Dependencies #Dependencies

Content here.
`;

		const section = await parser.extractSectionByTag(markdown, "Parent");

		expect(section).not.toBeNull();
		expect(section?.heading.text).toBe("Parent Section");
		expect(section?.heading.tag).toBe("Parent");
		expect(section?.content).toContain("* [Parent Doc](../parent.md)");
	});

	test("should group sections by tag", async () => {
		const markdown = `
## Section A #Parent

Content A.

## Section B #Dependencies

Content B.

## Section C #Parent

Content C.
`;

		const grouped = await parser.groupSectionsByTag(markdown);

		expect(grouped.has("Parent")).toBe(true);
		expect(grouped.has("Dependencies")).toBe(true);
		expect(grouped.get("Parent")).toHaveLength(2);
		expect(grouped.get("Dependencies")).toHaveLength(1);
	});

	test("should handle sections with subsections", async () => {
		const markdown = `
## Main Section #Parent

Main content.

### Subsection 1

Sub content 1.

### Subsection 2

Sub content 2.

## Next Section #Dependencies

Next content.
`;

		const section = await parser.extractSectionByTag(markdown, "Parent");

		expect(section).not.toBeNull();
		expect(section?.content).toContain("Main content");
		expect(section?.content).toContain("### Subsection 1");
		expect(section?.content).toContain("### Subsection 2");
		expect(section?.content).not.toContain("## Next Section");
	});
});

describe("FractalDocumentAnalyzer", () => {
	let analyzer: FractalDocumentAnalyzer;

	beforeEach(() => {
		analyzer = new FractalDocumentAnalyzer();
	});

	test("should extract frontmatter", async () => {
		const markdown = `---
id: test/document
type: rule
status: active
---

# Test Document
`;

		const result = await analyzer.analyze(markdown, "test.md");

		expect(result.id).toBe("test/document");
		expect(result.type).toBe("rule");
		expect(result.status).toBe("active");
	});

	test("should infer ID from file path when frontmatter is missing", async () => {
		const markdown = `# Test Document`;

		const result = await analyzer.analyze(
			markdown,
			"/path/to/features/test/document.md",
		);

		expect(result.id).toBe("test/document");
	});

	test("should parse parent relationships", async () => {
		const markdown = `
## Parent #Parent

* [Parent Document](../parent.md)
  * @catalog
  * Main parent document
`;

		const result = await analyzer.analyze(markdown, "/path/to/test.md");

		expect(result.relationships.parent).toHaveLength(1);
		expect(result.relationships.parent[0]).toMatchObject({
			title: "Parent Document",
			metadata: {
				type: "catalog",
				description: "Main parent document",
			},
		});
	});

	test("should parse dependencies with metadata", async () => {
		const markdown = `
## Dependencies #Dependencies

* [GraphDB](../src/database.ts)
  * @code
  * #uses
  * !required
  * Database operations

* [Parser](../src/parser.ts)
  * @code
  * #uses
  * !optional
`;

		const result = await analyzer.analyze(markdown, "/path/to/test.md");

		expect(result.relationships.dependencies).toHaveLength(2);

		const graphDB = result.relationships.dependencies[0];
		expect(graphDB).toMatchObject({
			title: "GraphDB",
			metadata: {
				type: "code",
				relation: "uses",
				strength: "required",
				description: "Database operations",
			},
		});

		const parser = result.relationships.dependencies[1];
		expect(parser).toMatchObject({
			title: "Parser",
			metadata: {
				type: "code",
				relation: "uses",
				strength: "optional",
			},
		});
	});

	test("should parse children relationships", async () => {
		const markdown = `
## Children #Children

* [Child 1](./children/child1.md)
  * @rule
* [Child 2](./children/child2.md)
  * @rule
`;

		const result = await analyzer.analyze(markdown, "/path/to/test.md");

		expect(result.relationships.children).toHaveLength(2);
		expect(result.relationships.children[0].title).toBe("Child 1");
		expect(result.relationships.children[1].title).toBe("Child 2");
	});

	test("should validate parent requirement", async () => {
		const markdown = `
## Dependencies #Dependencies

* [Some Dep](./dep.md)
`;

		const result = await analyzer.analyze(markdown, "/path/to/test.md");

		expect(result.warnings).toContain(
			"Missing parent document (required for non-root documents)",
		);
	});

	test("should warn about multiple parents", async () => {
		const markdown = `
## Parent #Parent

* [Parent 1](../parent1.md)
* [Parent 2](../parent2.md)
`;

		const result = await analyzer.analyze(markdown, "/path/to/test.md");

		expect(result.warnings).toContain(
			"Multiple parent documents found (should have only one)",
		);
	});

	test("should parse siblings relationships", async () => {
		const markdown = `
## Siblings.Before #Siblings.Before

* [Previous Doc](./previous.md)

## Siblings.After #Siblings.After

* [Next Doc](./next.md)

## Siblings.Related #Siblings.Related

* [Related Doc](./related.md)
`;

		const result = await analyzer.analyze(markdown, "/path/to/test.md");

		expect(result.relationships.siblingsBefore).toHaveLength(1);
		expect(result.relationships.siblingsAfter).toHaveLength(1);
		expect(result.relationships.siblingsRelated).toHaveLength(1);
	});

	test("should handle external URLs", async () => {
		const markdown = `
## Dependencies #Dependencies

* [External API](https://api.example.com)
  * @external:api
`;

		const result = await analyzer.analyze(markdown, "/path/to/test.md");

		expect(result.relationships.dependencies[0]).toMatchObject({
			title: "External API",
			path: "https://api.example.com",
			metadata: {
				external: "api",
			},
		});
	});

	test("should visualize relationships as text", async () => {
		const markdown = `---
id: test/document
type: rule
status: active
---

## Parent #Parent

* [Parent Doc](../parent.md)

## Dependencies #Dependencies

* [Dep 1](./dep1.md)
  * !required
`;

		const result = await analyzer.analyze(markdown, "/path/to/test.md");
		const visualization = analyzer.visualizeRelationships(result);

		expect(visualization).toContain("Document: test/document");
		expect(visualization).toContain("Type: rule");
		expect(visualization).toContain("Status: active");
		expect(visualization).toContain("🔼 Parent:");
		expect(visualization).toContain("Parent Doc");
		expect(visualization).toContain("🔗 Dependencies:");
		expect(visualization).toContain("Dep 1");
		expect(visualization).toContain("[required]");
	});
});
