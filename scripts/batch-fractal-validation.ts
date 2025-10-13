/**
 * Batch Fractal Document Validation
 * 전체 문서 그래프 분석 및 순환 의존성 검증
 */

import { readFileSync, existsSync } from "fs";
import { glob } from "glob";
import { resolve } from "path";
import { FractalDocumentAnalyzer } from "../src/parsers/markdown/FractalDocumentAnalyzer";
import type { DocumentMetadata } from "../src/parsers/markdown/FractalRelationshipConfig";
import { globalFractalConfig } from "../src/parsers/markdown/FractalRelationshipConfig";
import {
	DocumentGraphBuilder,
	detectCircularDependencies,
	detectParentChildrenCycles,
} from "../src/parsers/markdown/FractalValidationContext";
import type { ValidationContext } from "../src/parsers/markdown/FractalValidationContext";

/**
 * 배치 분석 및 검증
 */
async function batchValidation(pattern: string) {
	console.log("🔍 Batch Fractal Document Validation\n");
	console.log(`Pattern: ${pattern}\n`);

	// 1. 모든 문서 찾기
	const files = glob.sync(pattern);
	console.log(`📁 Found ${files.length} documents\n`);

	if (files.length === 0) {
		console.log("❌ No documents found!");
		return;
	}

	// 2. 문서 그래프 구축
	console.log("🏗️  Building document graph...");
	const graphBuilder = new DocumentGraphBuilder();
	const analyzer = new FractalDocumentAnalyzer();

	let loadedCount = 0;
	const failedFiles: string[] = [];

	for (const file of files) {
		try {
			const markdown = readFileSync(file, "utf-8");
			const result = await analyzer.analyze(markdown, resolve(file));

			graphBuilder.addDocument(resolve(file), result.relationships, {
				id: result.id,
				type: result.type,
				status: result.status,
			});

			loadedCount++;
		} catch (error) {
			console.error(`   ⚠️  Failed to load ${file}:`, error);
			failedFiles.push(file);
		}
	}

	console.log(`   ✅ Loaded ${loadedCount}/${files.length} documents`);
	if (failedFiles.length > 0) {
		console.log(`   ⚠️  Failed: ${failedFiles.length} documents`);
	}

	const graph = graphBuilder.getGraph();
	const stats = graphBuilder.getStats();

	console.log(`\n📊 Graph Statistics:`);
	console.log(`   Total Documents: ${stats.totalDocuments}`);
	console.log(`   Total Dependencies: ${stats.totalDependencies}`);
	console.log(`   Total Parent-Child Links: ${stats.totalParentChildLinks}`);

	// 3. 순환 의존성 검증
	console.log(`\n🔄 Checking for circular dependencies...`);

	let totalCycles = 0;
	const documentsWithCycles: string[] = [];

	for (const [filePath, node] of graph.entries()) {
		const context: ValidationContext = {
			currentFilePath: filePath,
			currentRelationships: node.relationships,
			currentMetadata: node.metadata,
			documentGraph: graph,
		};

		// Dependencies 순환 검사
		const depResult = detectCircularDependencies(context);
		if (!depResult.valid) {
			documentsWithCycles.push(filePath);
			totalCycles += depResult.cycles.length;

			console.log(`\n   ❌ ${filePath}:`);
			for (const cycle of depResult.cycles) {
				const cycleStr = cycle
					.map((p) => {
						const n = graph.get(p);
						return n?.metadata?.id || p.split("/").pop();
					})
					.join(" → ");
				console.log(`      - ${cycleStr}`);
			}
		}
	}

	if (totalCycles === 0) {
		console.log(`   ✅ No circular dependencies found!`);
	} else {
		console.log(`\n   📊 Total cycles detected: ${totalCycles}`);
		console.log(`   📊 Documents with cycles: ${documentsWithCycles.length}`);
	}

	// 4. Parent-Children 순환 검증
	console.log(`\n🔄 Checking for Parent-Children cycles...`);

	let totalParentCycles = 0;
	const docsWithParentCycles: string[] = [];

	for (const [filePath, node] of graph.entries()) {
		const context: ValidationContext = {
			currentFilePath: filePath,
			currentRelationships: node.relationships,
			currentMetadata: node.metadata,
			documentGraph: graph,
		};

		// Parent-Children 순환 검사
		const parentResult = detectParentChildrenCycles(context);
		if (!parentResult.valid) {
			docsWithParentCycles.push(filePath);
			totalParentCycles += parentResult.cycles.length;

			console.log(`\n   ❌ ${filePath}:`);
			for (const cycle of parentResult.cycles) {
				const cycleStr = cycle
					.map((p) => {
						const n = graph.get(p);
						return n?.metadata?.id || p.split("/").pop();
					})
					.join(" → ");
				console.log(`      - ${cycleStr}`);
			}
		}
	}

	if (totalParentCycles === 0) {
		console.log(`   ✅ No Parent-Children cycles found!`);
	} else {
		console.log(`\n   📊 Total Parent-Children cycles: ${totalParentCycles}`);
		console.log(`   📊 Documents with cycles: ${docsWithParentCycles.length}`);
	}

	// 5. 최종 요약
	console.log(`\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`);
	console.log(`📋 Validation Summary:`);
	console.log(`   Total Documents Analyzed: ${loadedCount}`);
	console.log(`   Failed to Load: ${failedFiles.length}`);
	console.log(`   Dependency Cycles: ${totalCycles}`);
	console.log(`   Parent-Children Cycles: ${totalParentCycles}`);

	if (totalCycles === 0 && totalParentCycles === 0 && failedFiles.length === 0) {
		console.log(`\n✅ All validations passed!`);
	} else {
		console.log(`\n⚠️  Some issues detected - review above for details`);
	}

	console.log(`━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n`);
}

async function main() {
	// 커맨드 라인 인자 확인
	const pattern = process.argv[2] || "docs/nextFractal/**/*.md";

	await batchValidation(pattern);
}

main().catch(console.error);
