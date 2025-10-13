/**
 * Tests for Indented Metadata Parsing in Fractal Documents
 *
 * 들여쓰기 형식의 메타데이터 어노테이션 지원 검증
 */

import { FractalDocumentAnalyzer } from "../src/parsers/markdown/FractalDocumentAnalyzer";

describe("FractalDocumentAnalyzer - Indented Metadata", () => {
	let analyzer: FractalDocumentAnalyzer;

	beforeEach(() => {
		analyzer = new FractalDocumentAnalyzer();
	});

	describe("Basic Indented Metadata", () => {
		it("should parse @type annotation in indented format", async () => {
			const markdown = `---
id: test-doc
type: guide
---

# Test Document

## Dependencies #Dependencies

* [User Type](./types.md#user)
  * @type:interface
`;

			const result = await analyzer.analyze(markdown, "/test/doc.md");

			expect(result.relationships.dependencies).toHaveLength(1);
			expect(result.relationships.dependencies[0].metadata.type).toBe("interface");
		});

		it("should parse !strength annotation in indented format", async () => {
			const markdown = `---
id: test-doc
---

# Test Document

## Dependencies #Dependencies

* [Logger](./logger.md)
  * !required
`;

			const result = await analyzer.analyze(markdown, "/test/doc.md");

			expect(result.relationships.dependencies).toHaveLength(1);
			expect(result.relationships.dependencies[0].metadata.strength).toBe("required");
		});

		it("should parse description in indented format", async () => {
			const markdown = `---
id: test-doc
---

# Test Document

## Dependencies #Dependencies

* [Metrics](./metrics.md)
  * Metrics collection service
`;

			const result = await analyzer.analyze(markdown, "/test/doc.md");

			expect(result.relationships.dependencies).toHaveLength(1);
			expect(result.relationships.dependencies[0].metadata.description).toBe(
				"Metrics collection service"
			);
		});
	});

	describe("Multiple Indented Metadata Lines", () => {
		it("should parse multiple metadata lines for single link", async () => {
			const markdown = `---
id: test-doc
---

# Test Document

## Dependencies #Dependencies

* [User Service](./user-service.md)
  * @type:service
  * !required
  * User management service
`;

			const result = await analyzer.analyze(markdown, "/test/doc.md");

			expect(result.relationships.dependencies).toHaveLength(1);
			const dep = result.relationships.dependencies[0];
			expect(dep.title).toBe("User Service");
			expect(dep.metadata.type).toBe("service");
			expect(dep.metadata.strength).toBe("required");
			expect(dep.metadata.description).toBe("User management service");
		});

		it("should parse all annotation types in indented format", async () => {
			const markdown = `---
id: test-doc
---

# Test Document

## Dependencies #Dependencies

* [Auth Module](./auth.md)
  * @type:module
  * !recommended
  * #relation:core
  * Authentication module
`;

			const result = await analyzer.analyze(markdown, "/test/doc.md");

			expect(result.relationships.dependencies).toHaveLength(1);
			const dep = result.relationships.dependencies[0];
			expect(dep.metadata.type).toBe("module");
			expect(dep.metadata.strength).toBe("recommended");
			expect(dep.metadata.relation).toBe("core");
			expect(dep.metadata.description).toBe("Authentication module");
		});
	});

	describe("Multiple Links with Indented Metadata", () => {
		it("should parse multiple links each with indented metadata", async () => {
			const markdown = `---
id: test-doc
---

# Test Document

## Dependencies #Dependencies

* [User Type](./types.md#user)
  * @type:interface
  * !required
  * User interface definition

* [Logger](./logger.md)
  * @type:utility
  * !recommended
  * Logging utility

* [Metrics](./metrics.md)
  * @type:service
  * !optional
  * Metrics collection
`;

			const result = await analyzer.analyze(markdown, "/test/doc.md");

			expect(result.relationships.dependencies).toHaveLength(3);

			// First dependency
			expect(result.relationships.dependencies[0].title).toBe("User Type");
			expect(result.relationships.dependencies[0].metadata.type).toBe("interface");
			expect(result.relationships.dependencies[0].metadata.strength).toBe("required");
			expect(result.relationships.dependencies[0].metadata.description).toBe(
				"User interface definition"
			);

			// Second dependency
			expect(result.relationships.dependencies[1].title).toBe("Logger");
			expect(result.relationships.dependencies[1].metadata.type).toBe("utility");
			expect(result.relationships.dependencies[1].metadata.strength).toBe("recommended");
			expect(result.relationships.dependencies[1].metadata.description).toBe("Logging utility");

			// Third dependency
			expect(result.relationships.dependencies[2].title).toBe("Metrics");
			expect(result.relationships.dependencies[2].metadata.type).toBe("service");
			expect(result.relationships.dependencies[2].metadata.strength).toBe("optional");
			expect(result.relationships.dependencies[2].metadata.description).toBe(
				"Metrics collection"
			);
		});
	});

	describe("Mixed Inline and Indented Metadata", () => {
		it("should support both inline and indented metadata in same document", async () => {
			const markdown = `---
id: test-doc
---

# Test Document

## Dependencies #Dependencies

* [User Type](./types.md) @type:interface !required - User interface (inline)

* [Logger](./logger.md)
  * @type:utility
  * !recommended
  * Logging utility (indented)

* [Metrics](./metrics.md) @type:service - Metrics (mixed)
  * !optional
`;

			const result = await analyzer.analyze(markdown, "/test/doc.md");

			expect(result.relationships.dependencies).toHaveLength(3);

			// Inline format
			expect(result.relationships.dependencies[0].metadata.type).toBe("interface");
			expect(result.relationships.dependencies[0].metadata.strength).toBe("required");
			expect(result.relationships.dependencies[0].metadata.description).toBe(
				"User interface (inline)"
			);

			// Indented format
			expect(result.relationships.dependencies[1].metadata.type).toBe("utility");
			expect(result.relationships.dependencies[1].metadata.strength).toBe("recommended");
			expect(result.relationships.dependencies[1].metadata.description).toBe(
				"Logging utility (indented)"
			);

			// Mixed format (inline + indented)
			expect(result.relationships.dependencies[2].metadata.type).toBe("service");
			expect(result.relationships.dependencies[2].metadata.strength).toBe("optional");
			expect(result.relationships.dependencies[2].metadata.description).toBe("Metrics (mixed)");
		});
	});

	describe("External Resources with Indented Metadata", () => {
		it("should parse @external annotation in indented format", async () => {
			const markdown = `---
id: test-doc
---

# Test Document

## Dependencies #Dependencies

* [JWT Library](https://jwt.io)
  * @external:library
  * !required
  * JWT authentication library
`;

			const result = await analyzer.analyze(markdown, "/test/doc.md");

			expect(result.relationships.dependencies).toHaveLength(1);
			const dep = result.relationships.dependencies[0];
			expect(dep.metadata.external).toBe("library");
			expect(dep.metadata.strength).toBe("required");
			expect(dep.metadata.description).toBe("JWT authentication library");
		});
	});

	describe("Siblings with Indented Metadata", () => {
		it("should parse sibling relationships with indented metadata", async () => {
			const markdown = `---
id: test-doc
---

# Test Document

## Siblings.Related #Siblings.Related

* [Authorization](./authz.md)
  * @type:implementation
  * #relation:complementary
  * Authorization management

* [OAuth](./oauth.md)
  * @type:implementation
  * #relation:alternative
  * OAuth authentication
`;

			const result = await analyzer.analyze(markdown, "/test/doc.md");

			expect(result.relationships.siblingsRelated).toHaveLength(2);

			// First sibling
			expect(result.relationships.siblingsRelated[0].metadata.type).toBe("implementation");
			expect(result.relationships.siblingsRelated[0].metadata.relation).toBe("complementary");
			expect(result.relationships.siblingsRelated[0].metadata.description).toBe(
				"Authorization management"
			);

			// Second sibling
			expect(result.relationships.siblingsRelated[1].metadata.type).toBe("implementation");
			expect(result.relationships.siblingsRelated[1].metadata.relation).toBe("alternative");
			expect(result.relationships.siblingsRelated[1].metadata.description).toBe(
				"OAuth authentication"
			);
		});
	});

	describe("Edge Cases", () => {
		it("should handle links with no indented metadata", async () => {
			const markdown = `---
id: test-doc
---

# Test Document

## Dependencies #Dependencies

* [Simple Link](./simple.md)
`;

			const result = await analyzer.analyze(markdown, "/test/doc.md");

			expect(result.relationships.dependencies).toHaveLength(1);
			expect(result.relationships.dependencies[0].title).toBe("Simple Link");
			expect(result.relationships.dependencies[0].metadata).toEqual({});
		});

		it("should handle mixed whitespace in indentation", async () => {
			const markdown = `---
id: test-doc
---

# Test Document

## Dependencies #Dependencies

* [Module](./module.md)
    * @type:module
      * !required
  * Module description
`;

			const result = await analyzer.analyze(markdown, "/test/doc.md");

			expect(result.relationships.dependencies).toHaveLength(1);
			const dep = result.relationships.dependencies[0];
			expect(dep.metadata.type).toBe("module");
			expect(dep.metadata.strength).toBe("required");
			expect(dep.metadata.description).toBe("Module description");
		});

		it("should skip code blocks even with indented metadata format", async () => {
			const markdown = `---
id: test-doc
---

# Test Document

## Dependencies #Dependencies

* [Real Link](./real.md)
  * @type:module
  * This is real

Example:

\`\`\`markdown
* [Example Link](./example.md)
  * @type:example
  * This is an example
\`\`\`
`;

			const result = await analyzer.analyze(markdown, "/test/doc.md");

			// Should only have 1 link (code block should be skipped)
			expect(result.relationships.dependencies).toHaveLength(1);
			expect(result.relationships.dependencies[0].title).toBe("Real Link");
			expect(result.relationships.dependencies[0].metadata.type).toBe("module");
		});

		it("should handle empty lines between metadata", async () => {
			const markdown = `---
id: test-doc
---

# Test Document

## Dependencies #Dependencies

* [Module](./module.md)
  * @type:module

  * !required

  * Module description
`;

			const result = await analyzer.analyze(markdown, "/test/doc.md");

			expect(result.relationships.dependencies).toHaveLength(1);
			const dep = result.relationships.dependencies[0];
			expect(dep.metadata.type).toBe("module");
			expect(dep.metadata.strength).toBe("required");
			expect(dep.metadata.description).toBe("Module description");
		});
	});

	describe("Complex Real-World Example", () => {
		it("should parse complex document with mixed formats", async () => {
			const markdown = `---
id: authentication-system
type: implementation
status: active
---

# Authentication System

## Dependencies #Dependencies

* [User Type](./types.md#user)
  * @type:interface
  * !required
  * User interface definition

* [JWT Library](https://jwt.io) @external:library !required - JWT token handling

* [Password Hash](./crypto.md#hash)
  * @type:function
  * !required
  * Password hashing utility

* [Session Store](./session.md) @type:service - Session management
  * !recommended

## Siblings.Related #Siblings.Related

* [Authorization](./authz.md)
  * @type:implementation
  * #relation:complementary
  * Authorization and permission management

* [OAuth Provider](./oauth.md) @type:implementation #relation:alternative - OAuth 2.0 integration

## Tests #Tests

* [Auth Tests](../tests/auth.test.ts)
  * @type:test-suite
  * !required
  * Unit and integration tests
`;

			const result = await analyzer.analyze(markdown, "/src/auth.md");

			// Dependencies
			expect(result.relationships.dependencies).toHaveLength(4);
			expect(result.relationships.dependencies[0].metadata).toMatchObject({
				type: "interface",
				strength: "required",
				description: "User interface definition",
			});
			expect(result.relationships.dependencies[1].metadata).toMatchObject({
				external: "library",
				strength: "required",
				description: "JWT token handling",
			});
			expect(result.relationships.dependencies[2].metadata).toMatchObject({
				type: "function",
				strength: "required",
				description: "Password hashing utility",
			});
			expect(result.relationships.dependencies[3].metadata).toMatchObject({
				type: "service",
				strength: "recommended",
				description: "Session management",
			});

			// Siblings
			expect(result.relationships.siblingsRelated).toHaveLength(2);
			expect(result.relationships.siblingsRelated[0].metadata).toMatchObject({
				type: "implementation",
				relation: "complementary",
				description: "Authorization and permission management",
			});
			expect(result.relationships.siblingsRelated[1].metadata).toMatchObject({
				type: "implementation",
				relation: "alternative",
				description: "OAuth 2.0 integration",
			});

			// Tests
			expect(result.relationships.tests).toHaveLength(1);
			expect(result.relationships.tests[0].metadata).toMatchObject({
				type: "test-suite",
				strength: "required",
				description: "Unit and integration tests",
			});
		});
	});
});
