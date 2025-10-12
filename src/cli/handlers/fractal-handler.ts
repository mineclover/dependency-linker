/**
 * Fractal Document Handler
 * 프랙탈 문서 분석 핸들러
 */

import * as fs from "node:fs";
import * as path from "node:path";
import { FractalDocumentAnalyzer } from "../../parsers/markdown/FractalDocumentAnalyzer";

/**
 * 프랙탈 문서 검증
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
 * 프랙탈 문서 관계 그래프 출력
 */
export async function runFractalGraph(
	filePath: string,
	options: { format?: "text" | "json"; local?: boolean } = {},
): Promise<void> {
	console.log(`\n📊 Analyzing fractal document graph: ${filePath}\n`);

	try {
		// 파일 읽기
		const markdown = fs.readFileSync(filePath, "utf-8");

		// 분석
		const analyzer = new FractalDocumentAnalyzer();
		const result = await analyzer.analyze(markdown, filePath);

		// 출력 포맷에 따라
		if (options.format === "json") {
			console.log(JSON.stringify(result, null, 2));
		} else {
			// 텍스트 그래프
			printTextGraph(result, options.local || false);
		}
	} catch (error) {
		console.error("❌ Graph generation failed:", error);
		process.exit(1);
	}
}

/**
 * 텍스트 그래프 출력
 */
function printTextGraph(result: any, localOnly: boolean): void {
	console.log(`📄 ${result.id} (@${result.type})`);
	console.log("");

	// Parent
	if (result.relationships.parent.length > 0) {
		console.log("     ↑");
		result.relationships.parent.forEach((item: any) => {
			console.log(`  [${item.title}] @${item.metadata.type || "unknown"}`);
		});
		console.log("");
	}

	// Current
	console.log("  ┌────────────────────────────┐");
	console.log(`  │  ${result.id.padEnd(24)} │ ⬅️ HERE`);
	console.log("  └────────────────────────────┘");
	console.log("");

	// Dependencies
	if (result.relationships.dependencies.length > 0) {
		console.log("  Dependencies:");
		result.relationships.dependencies.forEach((item: any) => {
			const strength = item.metadata.strength
				? ` !${item.metadata.strength}`
				: "";
			const relation = item.metadata.relation
				? ` #${item.metadata.relation}`
				: "";
			console.log(`    → [${item.title}]${relation}${strength}`);
		});
		console.log("");
	}

	// Children
	if (result.relationships.children.length > 0) {
		console.log("  Children:");
		result.relationships.children.forEach((item: any) => {
			console.log(`    ↓ [${item.title}] @${item.metadata.type || "unknown"}`);
		});
		console.log("");
	}

	// Siblings
	const hasSiblings =
		result.relationships.siblingsBefore.length > 0 ||
		result.relationships.siblingsAfter.length > 0 ||
		result.relationships.siblingsRelated.length > 0;

	if (hasSiblings) {
		console.log("  Siblings:");
		result.relationships.siblingsBefore.forEach((item: any) => {
			console.log(`    ← [${item.title}] (before)`);
		});
		result.relationships.siblingsAfter.forEach((item: any) => {
			console.log(`    → [${item.title}] (after)`);
		});
		result.relationships.siblingsRelated.forEach((item: any) => {
			console.log(`    ↔ [${item.title}] (related)`);
		});
		console.log("");
	}
}

/**
 * 디렉토리의 모든 프랙탈 문서 검증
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

/**
 * 디렉토리에서 마크다운 파일 찾기
 */
function findMarkdownFiles(directory: string, recursive: boolean): string[] {
	const files: string[] = [];

	function scan(dir: string): void {
		const entries = fs.readdirSync(dir, { withFileTypes: true });

		for (const entry of entries) {
			const fullPath = path.join(dir, entry.name);

			if (entry.isDirectory()) {
				if (recursive && !entry.name.startsWith(".")) {
					scan(fullPath);
				}
			} else if (entry.isFile() && entry.name.endsWith(".md")) {
				files.push(fullPath);
			}
		}
	}

	scan(directory);
	return files;
}
