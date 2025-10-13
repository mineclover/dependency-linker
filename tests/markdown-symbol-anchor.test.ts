/**
 * Test symbol reference detection in markdown links
 * Tests [symbol](path#symbol-name) pattern recognition
 */

import { extractMarkdownDependencies } from "../src/core/MarkdownDependencyExtractor";
import { isSymbolAnchor } from "../src/core/markdown-types";

describe("Symbol Anchor Detection", () => {
	describe("isSymbolAnchor", () => {
		it("should detect PascalCase symbols", () => {
			expect(isSymbolAnchor("MyClass")).toBe(true);
			expect(isSymbolAnchor("TypeScriptParser")).toBe(true);
			expect(isSymbolAnchor("FractalDocumentAnalyzer")).toBe(true);
		});

		it("should detect camelCase symbols", () => {
			expect(isSymbolAnchor("myFunction")).toBe(true);
			expect(isSymbolAnchor("handleClick")).toBe(true);
			expect(isSymbolAnchor("getUserData")).toBe(true);
		});

		it("should detect snake_case symbols", () => {
			expect(isSymbolAnchor("get_user_data")).toBe(true);
			expect(isSymbolAnchor("parse_markdown")).toBe(true);
			expect(isSymbolAnchor("extract_links")).toBe(true);
		});

		it("should detect function signatures", () => {
			expect(isSymbolAnchor("myFunction()")).toBe(true);
			expect(isSymbolAnchor("getData(params)")).toBe(true);
			expect(isSymbolAnchor("calculate(x, y)")).toBe(true);
		});

		it("should detect class members", () => {
			expect(isSymbolAnchor("MyClass.method")).toBe(true);
			expect(isSymbolAnchor("Parser.parse")).toBe(true);
			expect(isSymbolAnchor("MyClass::method")).toBe(true);
		});

		it("should NOT detect kebab-case section headings", () => {
			expect(isSymbolAnchor("installation")).toBe(false);
			expect(isSymbolAnchor("getting-started")).toBe(false);
			expect(isSymbolAnchor("api-reference")).toBe(false);
			expect(isSymbolAnchor("quick-start")).toBe(false);
		});

		it("should NOT detect section headings with spaces", () => {
			expect(isSymbolAnchor("installation guide")).toBe(false);
			expect(isSymbolAnchor("api reference")).toBe(false);
		});

		it("should NOT detect lowercase-only anchors", () => {
			expect(isSymbolAnchor("introduction")).toBe(false);
			expect(isSymbolAnchor("overview")).toBe(false);
			expect(isSymbolAnchor("usage")).toBe(false);
		});
	});

	describe("extractMarkdownDependencies with symbol anchors", () => {
		it("should extract symbol references from TypeScript file links", () => {
			const content = `
# Documentation

See [MyClass](./parser.ts#MyClass) for implementation.
The [parse method](./parser.ts#parseMethod) handles the parsing.
`;

			const result = extractMarkdownDependencies("test.md", content);

			const symbolRefs = result.dependencies.filter(
				dep => dep.type === "symbol-reference"
			);

			expect(symbolRefs).toHaveLength(2);
			expect(symbolRefs[0].to).toBe("parser.ts");
			expect(symbolRefs[0].metadata?.symbol).toBe("MyClass");
			expect(symbolRefs[1].to).toBe("parser.ts");
			expect(symbolRefs[1].metadata?.symbol).toBe("parseMethod");
		});

		it("should extract symbol references from markdown file links", () => {
			const content = `
See [handleClick](./api.md#handleClick) for details.
Check [getUserData](./utils.md#getUserData) implementation.
`;

			const result = extractMarkdownDependencies("test.md", content);

			const symbolRefs = result.dependencies.filter(
				dep => dep.type === "symbol-reference"
			);

			expect(symbolRefs).toHaveLength(2);
			expect(symbolRefs[0].metadata?.symbol).toBe("handleClick");
			expect(symbolRefs[1].metadata?.symbol).toBe("getUserData");
		});

		it("should NOT extract symbol references from section heading links", () => {
			const content = `
See [Installation](#installation) section.
Check [API Reference](./docs.md#api-reference) for details.
Read [Getting Started](./guide.md#getting-started).
`;

			const result = extractMarkdownDependencies("test.md", content);

			const symbolRefs = result.dependencies.filter(
				dep => dep.type === "symbol-reference"
			);
			const regularLinks = result.dependencies.filter(
				dep => dep.type === "link" || dep.type === "anchor"
			);

			expect(symbolRefs).toHaveLength(0);
			expect(regularLinks.length).toBeGreaterThan(0);
		});

		it("should handle mixed symbol and section links", () => {
			const content = `
# Guide

## Setup
See [installation](#installation) for setup.

## Usage
Use [MyClass](./parser.ts#MyClass) to parse.
See [parse()](./parser.ts#parseImpl) method.
Check [API Reference](#api-reference) for more.
`;

			const result = extractMarkdownDependencies("test.md", content);

			const symbolRefs = result.dependencies.filter(
				dep => dep.type === "symbol-reference"
			);
			const anchors = result.dependencies.filter(
				dep => dep.type === "anchor"
			);

			expect(symbolRefs).toHaveLength(2); // MyClass, parseImpl
			expect(anchors).toHaveLength(2); // #installation, #api-reference
		});

		it("should detect snake_case Python symbols", () => {
			const content = `
See [get_user_data](./utils.py#get_user_data) function.
Check [parse_markdown](./parser.py#parse_markdown) for parsing.
`;

			const result = extractMarkdownDependencies("test.md", content);

			const symbolRefs = result.dependencies.filter(
				dep => dep.type === "symbol-reference"
			);

			expect(symbolRefs).toHaveLength(2);
			expect(symbolRefs[0].metadata?.symbol).toBe("get_user_data");
			expect(symbolRefs[1].metadata?.symbol).toBe("parse_markdown");
		});

		it("should detect class member symbols", () => {
			const content = `
See [Parser.parse](./parser.ts#Parser.parse) method.
Check [MyClass::method](./class.cpp#MyClass::method) implementation.
`;

			const result = extractMarkdownDependencies("test.md", content);

			const symbolRefs = result.dependencies.filter(
				dep => dep.type === "symbol-reference"
			);

			expect(symbolRefs).toHaveLength(2);
			expect(symbolRefs[0].metadata?.symbol).toBe("Parser.parse");
			expect(symbolRefs[1].metadata?.symbol).toBe("MyClass::method");
		});

		it("should preserve backward compatibility with anchor metadata", () => {
			const content = `
See [MyClass](./parser.ts#MyClass) for details.
`;

			const result = extractMarkdownDependencies("test.md", content);

			const symbolRef = result.dependencies.find(
				dep => dep.type === "symbol-reference"
			);

			expect(symbolRef).toBeDefined();
			expect(symbolRef?.metadata?.symbol).toBe("MyClass");
			expect(symbolRef?.metadata?.anchor).toBe("MyClass"); // backward compat
		});
	});
});
