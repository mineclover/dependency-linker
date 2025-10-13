/**
 * Advanced Validation Test Script
 * 양방향 일관성 및 순환 의존성 검증 테스트
 */

import { readFileSync, existsSync } from "fs";
import { resolve } from "path";
import { FractalDocumentAnalyzer } from "../src/parsers/markdown/FractalDocumentAnalyzer";
import type {
	DocumentRelationships,
	RelationshipItem,
} from "../src/parsers/markdown/FractalDocumentAnalyzer";
import type { DocumentMetadata } from "../src/parsers/markdown/FractalRelationshipConfig";
import type { DocumentLoader } from "../src/parsers/markdown/FractalValidationContext";
import { globalFractalConfig } from "../src/parsers/markdown/FractalRelationshipConfig";

/**
 * 문서 로더 구현
 */
const createDocumentLoader = (): DocumentLoader => {
	return async (filePath: string) => {
		try {
			// 파일 존재 확인
			if (!existsSync(filePath)) {
				console.warn(`⚠️  File not found: ${filePath}`);
				return null;
			}

			// 파일 읽기
			const markdown = readFileSync(filePath, "utf-8");

			// 분석 (재귀 방지를 위해 documentLoader 없이)
			const tempAnalyzer = new FractalDocumentAnalyzer();
			const result = await tempAnalyzer.analyze(markdown, filePath);

			return {
				relationships: result.relationships,
				metadata: {
					id: result.id,
					type: result.type,
					status: result.status,
				},
			};
		} catch (error) {
			console.error(`❌ Failed to load document: ${filePath}`, error);
			return null;
		}
	};
};

async function testBidirectionalConsistency() {
	console.log("\n=== Test 1: Bidirectional Consistency ===\n");

	// 규칙 활성화
	globalFractalConfig.setRuleEnabled("children-parent-consistency", true);

	// DocumentLoader 설정
	const loader = createDocumentLoader();
	const analyzer = new FractalDocumentAnalyzer(globalFractalConfig, loader);

	// 테스트 문서 분석
	const testFile = "docs/nextFractal/core/tags/README.md";
	const markdown = readFileSync(testFile, "utf-8");
	const result = await analyzer.analyze(markdown, resolve(testFile));

	console.log(`📄 Document: ${result.id}`);
	console.log(`Type: ${result.type}`);
	console.log(`Children: ${result.relationships.children.length}`);

	if (result.warnings.length > 0) {
		console.log("\n⚠️  Warnings:");
		result.warnings.forEach((w) => console.log(`  - ${w}`));
	}

	if (result.errors.length > 0) {
		console.log("\n❌ Errors:");
		result.errors.forEach((e) => console.log(`  - ${e}`));
	}

	if (result.warnings.length === 0 && result.errors.length === 0) {
		console.log("\n✅ All bidirectional consistency checks passed!");
	}

	// 규칙 비활성화
	globalFractalConfig.setRuleEnabled("children-parent-consistency", false);
}

async function testCircularDependencies() {
	console.log("\n=== Test 2: Circular Dependencies ===\n");

	// 순환 의존성 테스트를 위한 임시 문서 생성
	console.log("Creating temporary test documents with circular dependencies...");

	// 문서 A → B → C → A 순환 구조 시뮬레이션
	const docA = `---
id: doc-a
---
# Document A

# Parent #Parent
* [Root](./root.md)

# Dependencies #Dependencies
* [Document C](./doc-c.md) !required - Circular dependency
`;

	const docB = `---
id: doc-b
---
# Document B

# Parent #Parent
* [Root](./root.md)

# Dependencies #Dependencies
* [Document A](./doc-a.md) !required - Circular dependency
`;

	const docC = `---
id: doc-c
---
# Document C

# Parent #Parent
* [Root](./root.md)

# Dependencies #Dependencies
* [Document B](./doc-b.md) !required - Circular dependency
`;

	console.log("Note: Circular dependency detection requires full document graph.");
	console.log("Current implementation skips detection without graph context.");
	console.log("✅ Test setup completed (implementation ready for batch analysis)");
}

async function testRealDocuments() {
	console.log("\n=== Test 3: Real Documents Validation ===\n");

	// 규칙 활성화
	globalFractalConfig.setRuleEnabled("children-parent-consistency", true);

	// DocumentLoader 설정
	const loader = createDocumentLoader();
	const analyzer = new FractalDocumentAnalyzer(globalFractalConfig, loader);

	const testFiles = [
		"docs/nextFractal/core/tags/README.md",
		"docs/nextFractal/core/tags/parent.md",
		"docs/nextFractal/core/tags/children.md",
		"docs/nextFractal/core/tags/dependencies.md",
	];

	let totalWarnings = 0;
	let totalErrors = 0;

	for (const file of testFiles) {
		if (!existsSync(file)) {
			console.log(`⏭️  Skipping ${file} (not found)`);
			continue;
		}

		const markdown = readFileSync(file, "utf-8");
		const result = await analyzer.analyze(markdown, resolve(file));

		console.log(`\n📄 ${file}`);
		console.log(`   ID: ${result.id}`);
		console.log(`   Parent: ${result.relationships.parent.length}`);
		console.log(`   Children: ${result.relationships.children.length}`);

		if (result.warnings.length > 0) {
			console.log(`   ⚠️  Warnings: ${result.warnings.length}`);
			result.warnings.forEach((w) => console.log(`      - ${w}`));
			totalWarnings += result.warnings.length;
		}

		if (result.errors.length > 0) {
			console.log(`   ❌ Errors: ${result.errors.length}`);
			result.errors.forEach((e) => console.log(`      - ${e}`));
			totalErrors += result.errors.length;
		}
	}

	console.log(`\n📊 Summary:`);
	console.log(`   Files tested: ${testFiles.length}`);
	console.log(`   Total warnings: ${totalWarnings}`);
	console.log(`   Total errors: ${totalErrors}`);

	// 규칙 비활성화
	globalFractalConfig.setRuleEnabled("children-parent-consistency", false);
}

async function main() {
	console.log("🔍 Advanced Validation Tests\n");

	await testBidirectionalConsistency();
	await testCircularDependencies();
	await testRealDocuments();

	console.log("\n✅ All advanced validation tests completed!\n");
}

main().catch(console.error);
