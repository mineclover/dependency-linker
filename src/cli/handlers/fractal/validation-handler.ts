/**
 * Fractal Document Validation
 */

import * as fs from "node:fs";
import * as path from "node:path";
import { FractalDocumentAnalyzer } from "../../../parsers/markdown/FractalDocumentAnalyzer";
import { findMarkdownFiles } from "./utils";

/**
 * Validate single fractal document structure
 */
export async function runFractalValidation(
	filePath: string,
	options: { verbose?: boolean } = {},
): Promise<void> {
	console.log(`\n🔍 Validating fractal document: ${filePath}\n`);

	try {
		// 파일 읽기
		const markdown = fs.readFileSync(filePath, "utf-8");

		// 분석
		const analyzer = new FractalDocumentAnalyzer();
		const result = await analyzer.analyze(markdown, filePath);

		// 결과 출력
		console.log(analyzer.visualizeRelationships(result));

		// 상세 모드
		if (options.verbose) {
			console.log("📋 Detailed Information:");
			console.log(`  Sections: ${result.sections.length}`);
			console.log(`  Parent links: ${result.relationships.parent.length}`);
			console.log(
				`  Dependencies: ${result.relationships.dependencies.length}`,
			);
			console.log(`  Children: ${result.relationships.children.length}`);
		}

		// 종료 코드
		if (result.errors.length > 0) {
			process.exit(1);
		}
	} catch (error) {
		console.error("❌ Validation failed:", error);
		process.exit(1);
	}
}

/**
 * Validate all fractal documents in directory
 */
export async function runFractalBatchValidation(
	directory: string,
	options: { pattern?: string; recursive?: boolean } = {},
): Promise<void> {
	console.log(`\n🔍 Batch validating fractal documents in: ${directory}\n`);

	try {
		// 파일 찾기
		const files = findMarkdownFiles(directory, options.recursive || false);
		console.log(`Found ${files.length} markdown files\n`);

		const analyzer = new FractalDocumentAnalyzer();
		let totalErrors = 0;
		let totalWarnings = 0;

		// 각 파일 검증
		for (const file of files) {
			console.log(`\n📄 ${path.relative(directory, file)}`);
			const markdown = fs.readFileSync(file, "utf-8");
			const result = await analyzer.analyze(markdown, file);

			// 요약 출력
			if (result.errors.length > 0 || result.warnings.length > 0) {
				console.log(
					`  ❌ ${result.errors.length} errors, ⚠️  ${result.warnings.length} warnings`,
				);
				totalErrors += result.errors.length;
				totalWarnings += result.warnings.length;
			} else {
				console.log("  ✅ Valid");
			}
		}

		// 전체 요약
		console.log("\n" + "=".repeat(60));
		console.log(`Total: ${files.length} files`);
		console.log(`Errors: ${totalErrors}`);
		console.log(`Warnings: ${totalWarnings}`);

		if (totalErrors > 0) {
			process.exit(1);
		}
	} catch (error) {
		console.error("❌ Batch validation failed:", error);
		process.exit(1);
	}
}
