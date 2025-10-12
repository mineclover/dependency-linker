/**
 * YAML Frontmatter Parsing Tests
 * 프랙탈 문서의 YAML frontmatter 파싱 안정성 테스트
 */

import { FractalDocumentAnalyzer } from "../src/parsers/markdown/FractalDocumentAnalyzer";

describe("YAML Frontmatter Parsing", () => {
	let analyzer: FractalDocumentAnalyzer;

	beforeEach(() => {
		analyzer = new FractalDocumentAnalyzer();
	});

	describe("Quote Handling", () => {
		it("should remove double quotes from values", async () => {
			const markdown = `---
id: "docs/test"
type: "guide"
status: "active"
---

# Test Document`;

			const result = await analyzer.analyze(markdown, "test.md");

			expect(result.id).toBe("docs/test");
			expect(result.type).toBe("guide");
			expect(result.status).toBe("active");
		});

		it("should remove single quotes from values", async () => {
			const markdown = `---
id: 'docs/test'
type: 'guide'
status: 'active'
---

# Test Document`;

			const result = await analyzer.analyze(markdown, "test.md");

			expect(result.id).toBe("docs/test");
			expect(result.type).toBe("guide");
			expect(result.status).toBe("active");
		});

		it("should handle unquoted values", async () => {
			const markdown = `---
id: docs/test
type: guide
status: active
---

# Test Document`;

			const result = await analyzer.analyze(markdown, "test.md");

			expect(result.id).toBe("docs/test");
			expect(result.type).toBe("guide");
			expect(result.status).toBe("active");
		});

		it("should handle mixed quoted and unquoted values", async () => {
			const markdown = `---
id: "docs/test"
type: guide
status: "active"
---

# Test Document`;

			const result = await analyzer.analyze(markdown, "test.md");

			expect(result.id).toBe("docs/test");
			expect(result.type).toBe("guide");
			expect(result.status).toBe("active");
		});
	});

	describe("Special Characters", () => {
		it("should handle colons in quoted values", async () => {
			const markdown = `---
id: "docs:test:with:colons"
type: "guide"
---

# Test Document`;

			const result = await analyzer.analyze(markdown, "test.md");

			expect(result.id).toBe("docs:test:with:colons");
		});

		it("should handle URLs in values", async () => {
			const markdown = `---
id: "docs/test"
type: "guide"
url: "https://example.com/docs"
---

# Test Document`;

			const result = await analyzer.analyze(markdown, "test.md");

			expect(result.id).toBe("docs/test");
		});

		it("should handle paths with slashes", async () => {
			const markdown = `---
id: "docs/specifications/core"
type: "specification"
---

# Test Document`;

			const result = await analyzer.analyze(markdown, "test.md");

			expect(result.id).toBe("docs/specifications/core");
			expect(result.type).toBe("specification");
		});

		it("should handle hyphens and underscores", async () => {
			const markdown = `---
id: "docs/user-guides/quick_start"
type: "guide"
status: "active"
---

# Test Document`;

			const result = await analyzer.analyze(markdown, "test.md");

			expect(result.id).toBe("docs/user-guides/quick_start");
		});
	});

	describe("Edge Cases", () => {
		it("should handle empty frontmatter", async () => {
			const markdown = `---
---

# Test Document`;

			const result = await analyzer.analyze(markdown, "test.md");

			// Should infer ID from file path
			expect(result.id).toBeTruthy();
		});

		it("should handle missing frontmatter", async () => {
			const markdown = `# Test Document

No frontmatter here.`;

			const result = await analyzer.analyze(markdown, "test.md");

			// Should infer ID from file path
			expect(result.id).toBeTruthy();
		});

		it("should handle values with spaces", async () => {
			const markdown = `---
id: "docs/test document"
type: "guide"
---

# Test Document`;

			const result = await analyzer.analyze(markdown, "test.md");

			expect(result.id).toBe("docs/test document");
		});

		it("should handle multiline values (only first line)", async () => {
			const markdown = `---
id: "docs/test"
description: "This is a long description that might span multiple lines"
type: "guide"
---

# Test Document`;

			const result = await analyzer.analyze(markdown, "test.md");

			expect(result.id).toBe("docs/test");
			expect(result.type).toBe("guide");
		});
	});

	describe("Real-World Examples", () => {
		it("should parse actual fractal document frontmatter", async () => {
			const markdown = `---
id: "docs/hub"
type: "document"
status: "active"
---

# Documentation Hub

# Parent

Root document (no parent)

# Children

- [Getting Started](./01-getting-started/README.md) - Introduction and setup
- [User Guides](./02-user-guides/README.md) - Usage guides`;

			const result = await analyzer.analyze(markdown, "docs/README.md");

			expect(result.id).toBe("docs/hub");
			expect(result.type).toBe("document");
			expect(result.status).toBe("active");
		});

		it("should parse specification document", async () => {
			const markdown = `---
id: "docs/specifications/core"
type: "specification"
status: "active"
---

# Core Specification`;

			const result = await analyzer.analyze(
				markdown,
				"docs/specifications/CORE-SPECIFICATION.md",
			);

			expect(result.id).toBe("docs/specifications/core");
			expect(result.type).toBe("specification");
			expect(result.status).toBe("active");
		});

		it("should parse reference document", async () => {
			const markdown = `---
id: "docs/reference/glossary"
type: "reference"
status: "active"
---

# Glossary`;

			const result = await analyzer.analyze(
				markdown,
				"docs/reference/GLOSSARY.md",
			);

			expect(result.id).toBe("docs/reference/glossary");
			expect(result.type).toBe("reference");
			expect(result.status).toBe("active");
		});
	});

	describe("Backwards Compatibility", () => {
		it("should work with old unquoted format", async () => {
			const markdown = `---
id: docs/test
type: guide
status: active
---

# Test Document`;

			const result = await analyzer.analyze(markdown, "test.md");

			expect(result.id).toBe("docs/test");
			expect(result.type).toBe("guide");
			expect(result.status).toBe("active");
		});

		it("should work with new quoted format", async () => {
			const markdown = `---
id: "docs/test"
type: "guide"
status: "active"
---

# Test Document`;

			const result = await analyzer.analyze(markdown, "test.md");

			expect(result.id).toBe("docs/test");
			expect(result.type).toBe("guide");
			expect(result.status).toBe("active");
		});
	});
});
