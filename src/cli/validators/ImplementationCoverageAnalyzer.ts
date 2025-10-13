/**
 * Implementation Coverage Analyzer
 *
 * Analyzes how well implementation files are documented in feature documents.
 * Provides reverse mapping: implementation → features that reference it.
 *
 * Key metrics:
 * - Total implementation files
 * - Documented files (referenced in feature docs)
 * - Undocumented files (missing from feature docs)
 * - Documentation coverage ratio
 * - Priority-based recommendations
 */

import * as fs from "node:fs";
import * as path from "node:path";
import type { FeatureTraceability } from "./FeatureTraceabilityValidator";

/**
 * Implementation file info
 */
export interface ImplementationFile {
	/** Absolute file path */
	path: string;
	/** Relative path from project root */
	relativePath: string;
	/** File size in bytes */
	size: number;
	/** Number of exported symbols (estimated) */
	exportCount: number;
	/** Number of lines of code */
	lineCount: number;
	/** Priority score (0-100) */
	priority: number;
	/** Feature documents that reference this file */
	referencedBy: string[];
	/** Is this file documented? */
	isDocumented: boolean;
}

/**
 * Coverage analysis result
 */
export interface CoverageAnalysisResult {
	/** Total implementation files analyzed */
	totalFiles: number;
	/** Number of documented files */
	documentedFiles: number;
	/** Number of undocumented files */
	undocumentedFiles: number;
	/** Documentation coverage ratio (0-1) */
	coverageRatio: number;
	/** All implementation files with metadata */
	files: ImplementationFile[];
	/** High-priority undocumented files */
	priorityGaps: ImplementationFile[];
}

/**
 * Implementation Coverage Analyzer
 */
export class ImplementationCoverageAnalyzer {
	/**
	 * Analyze implementation coverage for a directory
	 *
	 * @param sourceDir Source directory (e.g., "src")
	 * @param features Feature traceability results
	 * @returns Coverage analysis result
	 */
	async analyzeCoverage(
		sourceDir: string,
		features: FeatureTraceability[],
	): Promise<CoverageAnalysisResult> {
		// 1. Find all implementation files
		const allFiles = await this.findImplementationFiles(sourceDir);

		// 2. Build reverse mapping: implementation → features
		const reverseMap = this.buildReverseMapping(features);

		// 3. Analyze each file
		const files: ImplementationFile[] = [];
		for (const filePath of allFiles) {
			const fileInfo = await this.analyzeFile(filePath, sourceDir, reverseMap);
			files.push(fileInfo);
		}

		// 4. Calculate metrics
		const documentedFiles = files.filter((f) => f.isDocumented).length;
		const undocumentedFiles = files.length - documentedFiles;
		const coverageRatio =
			files.length > 0 ? documentedFiles / files.length : 0;

		// 5. Identify high-priority gaps
		const priorityGaps = files
			.filter((f) => !f.isDocumented && f.priority >= 50)
			.sort((a, b) => b.priority - a.priority)
			.slice(0, 20); // Top 20 priority gaps

		return {
			totalFiles: files.length,
			documentedFiles,
			undocumentedFiles,
			coverageRatio,
			files,
			priorityGaps,
		};
	}

	/**
	 * Build reverse mapping: implementation file → feature documents
	 */
	private buildReverseMapping(
		features: FeatureTraceability[],
	): Map<string, string[]> {
		const reverseMap = new Map<string, string[]>();

		for (const feature of features) {
			for (const impl of feature.implementations) {
				const normalized = path.normalize(impl.path);
				const existing = reverseMap.get(normalized) || [];
				existing.push(feature.featureDoc);
				reverseMap.set(normalized, existing);
			}
		}

		return reverseMap;
	}

	/**
	 * Analyze single implementation file
	 */
	private async analyzeFile(
		filePath: string,
		sourceDir: string,
		reverseMap: Map<string, string[]>,
	): Promise<ImplementationFile> {
		const normalized = path.normalize(filePath);
		const referencedBy = reverseMap.get(normalized) || [];
		const relativePath = path.relative(process.cwd(), filePath);

		// Read file for analysis
		const content = await fs.promises.readFile(filePath, "utf-8");
		const lines = content.split("\n");
		const lineCount = lines.length;

		// Count exports (simple heuristic)
		const exportCount = this.countExports(content);

		// Get file size
		const stats = await fs.promises.stat(filePath);
		const size = stats.size;

		// Calculate priority
		const priority = this.calculatePriority(
			relativePath,
			size,
			lineCount,
			exportCount,
		);

		return {
			path: filePath,
			relativePath,
			size,
			exportCount,
			lineCount,
			priority,
			referencedBy,
			isDocumented: referencedBy.length > 0,
		};
	}

	/**
	 * Calculate file priority (0-100)
	 *
	 * Higher priority = more important to document
	 */
	private calculatePriority(
		relativePath: string,
		size: number,
		lineCount: number,
		exportCount: number,
	): number {
		let priority = 0;

		// 1. Directory-based priority (max 40 points)
		if (relativePath.includes("src/api/")) priority += 40;
		else if (relativePath.includes("src/core/")) priority += 35;
		else if (relativePath.includes("src/cli/")) priority += 30;
		else if (relativePath.includes("src/integration/")) priority += 25;
		else if (relativePath.includes("src/parsers/")) priority += 20;
		else if (relativePath.includes("src/database/")) priority += 15;
		else priority += 10;

		// 2. Export count (max 30 points)
		priority += Math.min(exportCount * 3, 30);

		// 3. File size (max 20 points)
		if (lineCount > 500) priority += 20;
		else if (lineCount > 300) priority += 15;
		else if (lineCount > 200) priority += 10;
		else if (lineCount > 100) priority += 5;

		// 4. Public API indicators (max 10 points)
		if (relativePath.includes("index.ts")) priority += 10;
		else if (relativePath.includes("types.ts")) priority += 5;

		return Math.min(priority, 100);
	}

	/**
	 * Count export statements in file (simple heuristic)
	 */
	private countExports(content: string): number {
		const exportMatches = content.match(
			/^export\s+(class|function|const|interface|type|enum)\s+\w+/gm,
		);
		return exportMatches ? exportMatches.length : 0;
	}

	/**
	 * Find all implementation files in directory (recursive)
	 * Excludes test files
	 */
	private async findImplementationFiles(dir: string): Promise<string[]> {
		const files: string[] = [];

		async function scan(currentDir: string) {
			const entries = await fs.promises.readdir(currentDir, {
				withFileTypes: true,
			});

			for (const entry of entries) {
				const fullPath = path.join(currentDir, entry.name);

				if (entry.isDirectory()) {
					await scan(fullPath);
				} else if (entry.isFile() && entry.name.endsWith(".ts")) {
					// Exclude test files and declaration files
					if (
						!entry.name.endsWith(".test.ts") &&
						!entry.name.endsWith(".spec.ts") &&
						!entry.name.endsWith(".d.ts")
					) {
						files.push(fullPath);
					}
				}
			}
		}

		await scan(dir);
		return files;
	}

	/**
	 * Generate human-readable coverage report
	 */
	generateReport(result: CoverageAnalysisResult): string {
		const lines: string[] = [];

		lines.push("📊 Implementation Coverage Report");
		lines.push("");
		lines.push("═".repeat(80));
		lines.push("");

		// Summary
		const coveragePercent = (result.coverageRatio * 100).toFixed(1);
		lines.push("📈 Summary:");
		lines.push(`   Total Implementation Files: ${result.totalFiles}`);
		lines.push(`   Documented Files: ${result.documentedFiles}`);
		lines.push(`   Undocumented Files: ${result.undocumentedFiles}`);
		lines.push(`   Coverage Ratio: ${coveragePercent}%`);
		lines.push("");

		// Coverage bar
		const barLength = 50;
		const filledLength = Math.round(result.coverageRatio * barLength);
		const bar =
			"█".repeat(filledLength) + "░".repeat(barLength - filledLength);
		lines.push(`   [${bar}] ${coveragePercent}%`);
		lines.push("");
		lines.push("─".repeat(80));
		lines.push("");

		// Priority gaps
		if (result.priorityGaps.length > 0) {
			lines.push(
				`🚨 High-Priority Undocumented Files (Top ${result.priorityGaps.length}):`,
			);
			lines.push("");

			for (const file of result.priorityGaps) {
				const priorityBar = this.getPriorityBar(file.priority);
				lines.push(
					`   ${priorityBar} Priority ${file.priority}/100 - ${file.relativePath}`,
				);
				lines.push(`      Lines: ${file.lineCount} | Exports: ${file.exportCount}`);
			}
			lines.push("");
			lines.push("─".repeat(80));
			lines.push("");
		}

		// Top referenced files
		const topReferenced = result.files
			.filter((f) => f.isDocumented)
			.sort((a, b) => b.referencedBy.length - a.referencedBy.length)
			.slice(0, 10);

		if (topReferenced.length > 0) {
			lines.push("⭐ Most Referenced Implementation Files:");
			lines.push("");

			for (const file of topReferenced) {
				lines.push(
					`   📄 ${file.relativePath} (${file.referencedBy.length} references)`,
				);
				for (const featureDoc of file.referencedBy) {
					lines.push(`      → ${path.basename(featureDoc)}`);
				}
			}
			lines.push("");
			lines.push("─".repeat(80));
			lines.push("");
		}

		// Recommendations
		lines.push("💡 Recommendations:");
		lines.push("");

		if (result.coverageRatio < 0.5) {
			lines.push(
				"   ⚠️  Coverage is below 50% - consider documenting high-priority files",
			);
		} else if (result.coverageRatio < 0.7) {
			lines.push(
				"   ℹ️  Coverage is moderate - focus on core API and integration files",
			);
		} else {
			lines.push("   ✅ Good coverage! Continue maintaining documentation quality");
		}

		lines.push("");

		if (result.priorityGaps.length > 0) {
			lines.push(
				`   1. Document ${Math.min(5, result.priorityGaps.length)} highest priority files first`,
			);
			lines.push("   2. Focus on public API files (api/, core/ directories)");
			lines.push("   3. Add feature documents for major components");
		}

		return lines.join("\n");
	}

	/**
	 * Generate JSON coverage report
	 */
	generateJSONReport(result: CoverageAnalysisResult): string {
		return JSON.stringify(
			{
				summary: {
					totalFiles: result.totalFiles,
					documentedFiles: result.documentedFiles,
					undocumentedFiles: result.undocumentedFiles,
					coverageRatio: result.coverageRatio,
					coveragePercent: (result.coverageRatio * 100).toFixed(1),
				},
				priorityGaps: result.priorityGaps.map((f) => ({
					path: f.relativePath,
					priority: f.priority,
					lineCount: f.lineCount,
					exportCount: f.exportCount,
				})),
				topReferenced: result.files
					.filter((f) => f.isDocumented)
					.sort((a, b) => b.referencedBy.length - a.referencedBy.length)
					.slice(0, 10)
					.map((f) => ({
						path: f.relativePath,
						referenceCount: f.referencedBy.length,
						referencedBy: f.referencedBy.map((doc) => path.basename(doc)),
					})),
				allFiles: result.files.map((f) => ({
					path: f.relativePath,
					documented: f.isDocumented,
					priority: f.priority,
					lineCount: f.lineCount,
					exportCount: f.exportCount,
					referencedBy: f.referencedBy.map((doc) => path.basename(doc)),
				})),
			},
			null,
			2,
		);
	}

	/**
	 * Get priority bar visualization
	 */
	private getPriorityBar(priority: number): string {
		if (priority >= 80) return "🔴";
		if (priority >= 60) return "🟠";
		if (priority >= 40) return "🟡";
		if (priority >= 20) return "🟢";
		return "⚪";
	}
}
