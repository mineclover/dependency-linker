#!/usr/bin/env ts-node
/**
 * Quick YAML parsing validation script
 * 빠른 YAML 파싱 검증 스크립트 (Jest 오버헤드 없이)
 */

import { FractalDocumentAnalyzer } from "../src/parsers/markdown/FractalDocumentAnalyzer";

async function test() {
	const analyzer = new FractalDocumentAnalyzer();

	console.log("🧪 YAML Frontmatter Parsing Tests\n");

	let passCount = 0;
	let failCount = 0;

	function check(name: string, actual: any, expected: any) {
		if (actual === expected) {
			console.log(`  ${name}:`, actual, "✅");
			passCount++;
			return true;
		}
		console.log(`  ${name}:`, actual, "❌ (expected:", expected, ")");
		failCount++;
		return false;
	}

	// Test 1: Quoted values
	const md1 = `---
id: "docs/test"
type: "guide"
status: "active"
---

# Test`;

	const result1 = await analyzer.analyze(md1, "test.md");
	console.log("Test 1 - Quoted values:");
	check("id", result1.id, "docs/test");
	check("type", result1.type, "guide");
	check("status", result1.status, "active");

	// Test 2: Unquoted values
	const md2 = `---
id: docs/test
type: guide
status: active
---

# Test`;

	const result2 = await analyzer.analyze(md2, "test.md");
	console.log("\nTest 2 - Unquoted values:");
	check("id", result2.id, "docs/test");
	check("type", result2.type, "guide");

	// Test 3: Mixed
	const md3 = `---
id: "docs/test"
type: guide
status: "active"
---

# Test`;

	const result3 = await analyzer.analyze(md3, "test.md");
	console.log("\nTest 3 - Mixed quoted/unquoted:");
	check("id", result3.id, "docs/test");
	check("type", result3.type, "guide");

	// Test 4: Colons in value
	const md4 = `---
id: "docs:test:colons"
type: "guide"
---

# Test`;

	const result4 = await analyzer.analyze(md4, "test.md");
	console.log("\nTest 4 - Colons in quoted value:");
	check("id", result4.id, "docs:test:colons");

	// Test 5: URL
	const md5 = `---
id: "docs/test"
url: "https://example.com/path"
---

# Test`;

	const result5 = await analyzer.analyze(md5, "test.md");
	console.log("\nTest 5 - URL in value:");
	check("id", result5.id, "docs/test");

	// Test 6: Single quotes
	const md6 = `---
id: 'docs/test'
type: 'guide'
---

# Test`;

	const result6 = await analyzer.analyze(md6, "test.md");
	console.log("\nTest 6 - Single quotes:");
	check("id", result6.id, "docs/test");
	check("type", result6.type, "guide");

	console.log(`\n📊 Results: ${passCount} passed, ${failCount} failed`);

	if (failCount === 0) {
		console.log("🎉 All tests passed!");
		process.exit(0);
	} else {
		console.log("❌ Some tests failed!");
		process.exit(1);
	}
}

test().catch((error) => {
	console.error("❌ Test script error:", error);
	process.exit(1);
});
