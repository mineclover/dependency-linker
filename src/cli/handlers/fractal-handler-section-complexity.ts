/**
 * Section Complexity Analysis
 * 섹션 복잡도 분석 - 과도하게 긴 섹션 검출
 */

import * as fs from "node:fs";
import * as path from "node:path";

interface ComplexityThresholds {
	maxLines?: number; // 기본값: 100줄
	maxChars?: number; // 기본값: 3000자
	maxListItems?: number; // 기본값: 20개
}

interface SectionComplexityIssue {
	severity: "error" | "warning" | "info";
	metric: string;
	actual: number;
	threshold: number;
	recommendation: string;
}

interface SectionComplexityResult {
	file: string;
	section: {
		tag: string;
		title: string;
		startLine: number;
		endLine: number;
	};
	metrics: {
		lineCount: number;
		charCount: number;
		listItemCount: number;
	};
	issues: SectionComplexityIssue[];
	needsRefactoring: boolean;
}

/**
 * 섹션 복잡도 검사
 * 특정 섹션에 내용이 과하게 많은지 검토
 */
export async function runSectionComplexityCheck(
	filePath: string,
	options: {
		format?: "text" | "json";
		thresholds?: ComplexityThresholds;
		verbose?: boolean;
	} = {},
): Promise<void> {
	console.log(`\n📏 Checking section complexity: ${filePath}\n`);

	try {
		// 기본 임계값 설정
		const thresholds: Required<ComplexityThresholds> = {
			maxLines: options.thresholds?.maxLines ?? 100,
			maxChars: options.thresholds?.maxChars ?? 3000,
			maxListItems: options.thresholds?.maxListItems ?? 20,
		};

		// 파일 읽기
		const markdown = fs.readFileSync(filePath, "utf-8");

		// FractalHeadingTagParser 임포트
		const { FractalHeadingTagParser } = await import(
			"../../parsers/markdown/FractalHeadingTagParser"
		);
		const parser = new FractalHeadingTagParser();

		// 섹션 추출
		const sections = await parser.extractAllSections(markdown);

		if (sections.length === 0) {
			console.log("📭 No sections found in document");
			return;
		}

		// 각 섹션 분석
		const results: SectionComplexityResult[] = [];

		for (const section of sections) {
			const lineCount = section.endLine - section.startLine + 1;
			const charCount = section.content.length;
			const listItemCount = countListItems(section.content);

			const issues: SectionComplexityIssue[] = [];

			// 1. 줄 수 체크
			if (lineCount > thresholds.maxLines) {
				issues.push({
					severity: lineCount > thresholds.maxLines * 1.5 ? "error" : "warning",
					metric: "lines",
					actual: lineCount,
					threshold: thresholds.maxLines,
					recommendation:
						lineCount > thresholds.maxLines * 2
							? "Split into multiple sub-sections"
							: "Consider breaking down into smaller sections",
				});
			}

			// 2. 문자 수 체크
			if (charCount > thresholds.maxChars) {
				issues.push({
					severity: charCount > thresholds.maxChars * 1.5 ? "error" : "warning",
					metric: "characters",
					actual: charCount,
					threshold: thresholds.maxChars,
					recommendation:
						charCount > thresholds.maxChars * 2
							? "Refactor into separate documents"
							: "Simplify content or extract details to sub-sections",
				});
			}

			// 3. 리스트 항목 수 체크
			if (listItemCount > thresholds.maxListItems) {
				issues.push({
					severity:
						listItemCount > thresholds.maxListItems * 1.5 ? "error" : "warning",
					metric: "list items",
					actual: listItemCount,
					threshold: thresholds.maxListItems,
					recommendation:
						listItemCount > thresholds.maxListItems * 2
							? "Group items into categories"
							: "Consider using sub-sections or tables",
				});
			}

			// 복잡한 섹션만 결과에 포함
			if (issues.length > 0 || options.verbose) {
				results.push({
					file: filePath,
					section: {
						tag: section.heading.tag || "(no tag)",
						title: section.heading.text,
						startLine: section.startLine,
						endLine: section.endLine,
					},
					metrics: {
						lineCount,
						charCount,
						listItemCount,
					},
					issues,
					needsRefactoring: issues.some((i) => i.severity === "error"),
				});
			}
		}

		// 결과 출력
		if (options.format === "json") {
			const output = {
				file: filePath,
				thresholds,
				totalSections: sections.length,
				sectionsAnalyzed: results.length,
				sectionsNeedingRefactoring: results.filter((r) => r.needsRefactoring)
					.length,
				results,
			};
			console.log(JSON.stringify(output, null, 2));
		} else {
			// 텍스트 출력
			console.log(`📄 ${path.basename(filePath)}`);
			console.log(`   Total Sections: ${sections.length}`);
			console.log("");

			console.log("📊 Complexity Thresholds:");
			console.log(`   Max Lines: ${thresholds.maxLines}`);
			console.log(`   Max Characters: ${thresholds.maxChars}`);
			console.log(`   Max List Items: ${thresholds.maxListItems}`);
			console.log("");

			if (results.length === 0) {
				console.log("✅ All sections are within complexity limits!");
			} else {
				console.log(`⚠️  Found ${results.length} section(s) with issues:\n`);

				for (const result of results) {
					const icon = result.needsRefactoring ? "❌" : "⚠️ ";
					const status = result.needsRefactoring
						? "NEEDS REFACTORING"
						: "Review recommended";

					console.log("─".repeat(70));
					console.log(
						`${icon} #${result.section.tag} - ${result.section.title}`,
					);
					console.log(`   Lines ${result.section.startLine}-${result.section.endLine} (${status})`);
					console.log("");

					console.log("   📈 Metrics:");
					console.log(`      Lines: ${result.metrics.lineCount}`);
					console.log(`      Characters: ${result.metrics.charCount}`);
					console.log(`      List Items: ${result.metrics.listItemCount}`);
					console.log("");

					if (result.issues.length > 0) {
						console.log("   🔍 Issues:");
						for (const issue of result.issues) {
							const severityIcon =
								issue.severity === "error" ? "❌" : "⚠️ ";
							console.log(
								`      ${severityIcon} ${issue.metric}: ${issue.actual} (threshold: ${issue.threshold})`,
							);
							console.log(`         → ${issue.recommendation}`);
						}
						console.log("");
					}
				}

				console.log("─".repeat(70));
				console.log("");

				// 요약 및 권장 사항
				const criticalCount = results.filter((r) => r.needsRefactoring).length;
				const warningCount = results.length - criticalCount;

				console.log("📈 Summary:");
				console.log(`   Critical (needs refactoring): ${criticalCount}`);
				console.log(`   Warnings (review recommended): ${warningCount}`);
				console.log("");

				if (criticalCount > 0) {
					console.log("💡 Recommendations:");
					console.log("   1. Split critical sections into sub-sections");
					console.log("   2. Extract detailed content to separate documents");
					console.log("   3. Use tables or structured formats for large lists");
					console.log("   4. Consider creating child documents for complex topics");
					console.log("");
				}
			}
		}
	} catch (error) {
		console.error("❌ Section complexity check failed:", error);
		process.exit(1);
	}
}

/**
 * 배치 섹션 복잡도 검사
 */
export async function runBatchSectionComplexityCheck(
	directory: string,
	options: {
		format?: "text" | "json";
		thresholds?: ComplexityThresholds;
		recursive?: boolean;
	} = {},
): Promise<void> {
	console.log(`\n📏 Batch section complexity check: ${directory}\n`);

	try {
		// 마크다운 파일 찾기
		const files = findMarkdownFiles(directory, options.recursive || false);
		console.log(`Found ${files.length} markdown files\n`);

		if (files.length === 0) {
			console.log("📭 No markdown files found");
			return;
		}

		const thresholds: Required<ComplexityThresholds> = {
			maxLines: options.thresholds?.maxLines ?? 100,
			maxChars: options.thresholds?.maxChars ?? 3000,
			maxListItems: options.thresholds?.maxListItems ?? 20,
		};

		const { FractalHeadingTagParser } = await import(
			"../../parsers/markdown/FractalHeadingTagParser"
		);
		const parser = new FractalHeadingTagParser();

		const batchResults: Array<{
			file: string;
			totalSections: number;
			complexSections: number;
			criticalSections: number;
		}> = [];

		// 각 파일 처리
		for (const file of files) {
			const relativePath = path.relative(directory, file);
			const markdown = fs.readFileSync(file, "utf-8");
			const sections = await parser.extractAllSections(markdown);

			let complexSections = 0;
			let criticalSections = 0;

			for (const section of sections) {
				const lineCount = section.endLine - section.startLine + 1;
				const charCount = section.content.length;
				const listItemCount = countListItems(section.content);

				const isCritical =
					lineCount > thresholds.maxLines * 1.5 ||
					charCount > thresholds.maxChars * 1.5 ||
					listItemCount > thresholds.maxListItems * 1.5;

				const hasIssues =
					lineCount > thresholds.maxLines ||
					charCount > thresholds.maxChars ||
					listItemCount > thresholds.maxListItems;

				if (isCritical) criticalSections++;
				if (hasIssues) complexSections++;
			}

			if (complexSections > 0) {
				batchResults.push({
					file: relativePath,
					totalSections: sections.length,
					complexSections,
					criticalSections,
				});
			}
		}

		// 결과 출력
		if (options.format === "json") {
			console.log(JSON.stringify(batchResults, null, 2));
		} else {
			if (batchResults.length === 0) {
				console.log("✅ All documents have well-sized sections!");
			} else {
				console.log("📊 Complexity Analysis Results:\n");
				console.log("─".repeat(80));
				console.log("Critical  Complex  Total  File".padEnd(80));
				console.log("─".repeat(80));

				// 심각도 순으로 정렬
				batchResults.sort((a, b) => b.criticalSections - a.criticalSections);

				for (const result of batchResults) {
					const criticalStr = result.criticalSections.toString().padStart(8);
					const complexStr = result.complexSections.toString().padStart(7);
					const totalStr = result.totalSections.toString().padStart(5);
					const icon = result.criticalSections > 0 ? "❌" : "⚠️ ";

					console.log(
						`${icon} ${criticalStr}  ${complexStr}  ${totalStr}    ${result.file}`,
					);
				}

				console.log("─".repeat(80));
				console.log("");

				// 전체 요약
				const totalCritical = batchResults.reduce(
					(sum, r) => sum + r.criticalSections,
					0,
				);
				const totalComplex = batchResults.reduce(
					(sum, r) => sum + r.complexSections,
					0,
				);

				console.log("📈 Summary:");
				console.log(`   Files with issues: ${batchResults.length}/${files.length}`);
				console.log(`   Critical sections (needs refactoring): ${totalCritical}`);
				console.log(`   Complex sections (review recommended): ${totalComplex}`);
				console.log("");

				if (totalCritical > 0) {
					console.log("💡 Recommendation:");
					console.log(
						`   Focus on refactoring ${totalCritical} critical section(s) first.`,
					);
					console.log("");
				}
			}
		}
	} catch (error) {
		console.error("❌ Batch complexity check failed:", error);
		process.exit(1);
	}
}

/**
 * 리스트 항목 수 계산
 */
function countListItems(content: string): number {
	// 코드 블록 내부의 리스트는 제외
	let inCodeBlock = false;
	let codeFenceMarker = "";
	let count = 0;

	const lines = content.split("\n");

	for (const line of lines) {
		// 코드 블록 감지
		const fenceMatch = /^(\s*(`{3,4}|~{3,4}))/.exec(line);
		if (fenceMatch) {
			if (!inCodeBlock) {
				inCodeBlock = true;
				codeFenceMarker = fenceMatch[1];
			} else if (line.trim().startsWith(codeFenceMarker.trim())) {
				inCodeBlock = false;
				codeFenceMarker = "";
			}
			continue;
		}

		// 코드 블록 내부는 제외
		if (inCodeBlock) continue;

		// 리스트 항목 감지: - 또는 * 로 시작
		if (/^\s*[-*]\s+/.test(line)) {
			count++;
		}

		// 숫자 리스트: 1. 2. 3. 형식
		if (/^\s*\d+\.\s+/.test(line)) {
			count++;
		}
	}

	return count;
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
