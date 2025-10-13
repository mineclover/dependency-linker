/**
 * Feature Traceability Validator
 *
 * Validates that feature specification documents properly reference:
 * 1. Implementation files (via #Implements tag)
 * 2. Test files (via #Tests tag)
 * 3. All referenced files exist
 * 4. Symbols are valid (basic check)
 *
 * Also detects orphaned implementations (code without feature docs).
 */

import * as fs from "node:fs";
import * as path from "node:path";
import { FractalDocumentAnalyzer } from "../../parsers/markdown/FractalDocumentAnalyzer";
import type {
	RelationshipItem,
	FractalAnalysisResult,
} from "../../parsers/markdown/FractalDocumentAnalyzer";

/**
 * Implementation reference from feature document
 */
export interface ImplementationRef {
	/** File path (absolute, resolved from feature doc) */
	path: string;
	/** Symbol name (e.g., "runHealthCheck" from "file.ts#runHealthCheck") */
	symbol?: string;
	/** Line range (e.g., [100, 200] from "file.ts:100-200") */
	lineRange?: [number, number];
	/** Whether file exists */
	exists: boolean;
	/** Whether symbol was found in file (if symbol specified) */
	symbolFound?: boolean;
	/** Test file path (if found) */
	testFile?: string;
	/** Whether test file exists */
	hasTest: boolean;
	/** Original relationship item metadata */
	metadata: {
		type?: string;
		strength?: string;
		description?: string;
	};
}

/**
 * Test reference from feature document
 */
export interface TestRef {
	/** Test file path (absolute, resolved) */
	path: string;
	/** Whether file exists */
	exists: boolean;
	/** Test metadata */
	metadata: {
		type?: string;
		strength?: string;
		description?: string;
	};
}

/**
 * Validation issue
 */
export interface ValidationIssue {
	severity: "error" | "warning" | "info";
	category: string;
	message: string;
	file?: string;
	symbol?: string;
}

/**
 * Feature traceability result
 */
export interface FeatureTraceability {
	/** Feature document path (absolute) */
	featureDoc: string;
	/** Feature ID (from frontmatter) */
	id: string;
	/** Feature type (from frontmatter) */
	type?: string;
	/** Feature status (from frontmatter) */
	status?: string;
	/** Has #Implements section */
	hasImplementsSection: boolean;
	/** Has #Tests section */
	hasTestsSection: boolean;
	/** Implementation references */
	implementations: ImplementationRef[];
	/** Test references */
	tests: TestRef[];
	/** Validation score (0-100) */
	score: number;
	/** Grade (A-F) */
	grade: string;
	/** Issues found */
	issues: ValidationIssue[];
}

/**
 * Orphaned implementation file (no feature doc references it)
 */
export interface OrphanedFile {
	/** File path (absolute) */
	file: string;
	/** Reason why it's orphaned */
	reason: string;
}

/**
 * Batch validation summary
 */
export interface BatchTraceabilitySummary {
	/** Total features validated */
	totalFeatures: number;
	/** Average traceability score */
	averageScore: number;
	/** Implementation coverage (% of features with implementations) */
	implementationCoverage: number;
	/** Test coverage (% of implementations with tests) */
	testCoverage: number;
	/** Grade distribution */
	gradeDistribution: {
		A: number;
		B: number;
		C: number;
		D: number;
		F: number;
	};
}

/**
 * Traceability matrix entry
 */
export interface TraceabilityMatrixEntry {
	feature: string;
	featureId: string;
	implementation: string;
	implementationExists: boolean;
	testFile?: string;
	testExists: boolean;
}

/**
 * Feature Traceability Validator
 */
export class FeatureTraceabilityValidator {
	private analyzer: FractalDocumentAnalyzer;

	constructor() {
		this.analyzer = new FractalDocumentAnalyzer();
	}

	/**
	 * Validate single feature document
	 */
	async validateFeature(featurePath: string): Promise<FeatureTraceability> {
		// Read and analyze feature document
		const content = await fs.promises.readFile(featurePath, "utf-8");
		const analysis = await this.analyzer.analyze(content, featurePath);

		const result: FeatureTraceability = {
			featureDoc: featurePath,
			id: analysis.id,
			type: analysis.type,
			status: analysis.status,
			hasImplementsSection: false,
			hasTestsSection: false,
			implementations: [],
			tests: [],
			score: 100,
			grade: "A",
			issues: [],
		};

		// Check for #Implements section
		if (analysis.relationships.implements.length > 0) {
			result.hasImplementsSection = true;
			result.implementations = await this.parseImplementations(
				analysis.relationships.implements,
				featurePath,
			);
		} else {
			result.issues.push({
				severity: "error",
				category: "missing-section",
				message: "Feature document missing #Implements section",
			});
			result.score -= 20;
		}

		// Check for #Tests section
		if (analysis.relationships.tests.length > 0) {
			result.hasTestsSection = true;
			result.tests = this.parseTests(
				analysis.relationships.tests,
				featurePath,
			);
		} else {
			result.issues.push({
				severity: "warning",
				category: "missing-section",
				message: "Feature document missing #Tests section",
			});
			result.score -= 10;
		}

		// Validate implementations
		for (const impl of result.implementations) {
			if (!impl.exists) {
				result.issues.push({
					severity: "error",
					category: "broken-link",
					message: `Implementation file not found: ${impl.path}`,
					file: impl.path,
				});
				result.score -= 20;
			} else if (impl.symbol && !impl.symbolFound) {
				result.issues.push({
					severity: "warning",
					category: "broken-symbol",
					message: `Symbol not found in file: ${impl.symbol}`,
					file: impl.path,
					symbol: impl.symbol,
				});
				result.score -= 5;
			}

			if (!impl.hasTest) {
				result.issues.push({
					severity: "warning",
					category: "missing-test",
					message: `Implementation has no test file: ${path.basename(impl.path)}`,
					file: impl.path,
				});
				result.score -= 10;
			}
		}

		// Validate tests
		for (const test of result.tests) {
			if (!test.exists) {
				result.issues.push({
					severity: "error",
					category: "broken-link",
					message: `Test file not found: ${test.path}`,
					file: test.path,
				});
				result.score -= 20;
			}
		}

		// Ensure score is within bounds
		result.score = Math.max(0, Math.min(100, result.score));
		result.grade = this.calculateGrade(result.score);

		return result;
	}

	/**
	 * Validate batch of feature documents
	 */
	async validateBatch(featureDir: string): Promise<FeatureTraceability[]> {
		const features: FeatureTraceability[] = [];
		const files = await this.findMarkdownFiles(featureDir);

		for (const file of files) {
			try {
				const result = await this.validateFeature(file);
				features.push(result);
			} catch (error) {
				console.error(`Error validating ${file}:`, error);
			}
		}

		return features;
	}

	/**
	 * Generate batch summary
	 */
	generateBatchSummary(
		features: FeatureTraceability[],
	): BatchTraceabilitySummary {
		const totalFeatures = features.length;
		const averageScore =
			features.reduce((sum, f) => sum + f.score, 0) / totalFeatures;

		const featuresWithImplementations = features.filter(
			(f) => f.implementations.length > 0,
		).length;
		const implementationCoverage = featuresWithImplementations / totalFeatures;

		const totalImplementations = features.reduce(
			(sum, f) => sum + f.implementations.length,
			0,
		);
		const testedImplementations = features.reduce(
			(sum, f) => sum + f.implementations.filter((i) => i.hasTest).length,
			0,
		);
		const testCoverage =
			totalImplementations > 0
				? testedImplementations / totalImplementations
				: 0;

		const gradeDistribution = { A: 0, B: 0, C: 0, D: 0, F: 0 };
		for (const feature of features) {
			gradeDistribution[feature.grade as keyof typeof gradeDistribution]++;
		}

		return {
			totalFeatures,
			averageScore,
			implementationCoverage,
			testCoverage,
			gradeDistribution,
		};
	}

	/**
	 * Find orphaned implementations (source files not referenced by any feature)
	 */
	async findOrphanedImplementations(
		sourceDir: string,
		features: FeatureTraceability[],
	): Promise<OrphanedFile[]> {
		// Build set of all referenced implementation files
		const referencedFiles = new Set<string>();
		for (const feature of features) {
			for (const impl of feature.implementations) {
				referencedFiles.add(path.normalize(impl.path));
			}
		}

		// Find all source files
		const sourceFiles = await this.findSourceFiles(sourceDir);

		// Identify orphaned files
		const orphaned: OrphanedFile[] = [];
		for (const file of sourceFiles) {
			const normalized = path.normalize(file);
			if (!referencedFiles.has(normalized)) {
				orphaned.push({
					file,
					reason: "No feature document references this file",
				});
			}
		}

		return orphaned;
	}

	/**
	 * Generate traceability matrix
	 */
	generateTraceabilityMatrix(
		features: FeatureTraceability[],
	): TraceabilityMatrixEntry[] {
		const matrix: TraceabilityMatrixEntry[] = [];

		for (const feature of features) {
			for (const impl of feature.implementations) {
				matrix.push({
					feature: path.basename(feature.featureDoc),
					featureId: feature.id,
					implementation: impl.path,
					implementationExists: impl.exists,
					testFile: impl.testFile,
					testExists: impl.hasTest,
				});
			}
		}

		return matrix;
	}

	/**
	 * Parse implementation references from #Implements section
	 */
	private async parseImplementations(
		items: RelationshipItem[],
		featurePath: string,
	): Promise<ImplementationRef[]> {
		const implementations: ImplementationRef[] = [];

		for (const item of items) {
			const ref = this.parseImplementationPath(item.path);
			const resolved = this.resolvePath(featurePath, ref.basePath);

			const impl: ImplementationRef = {
				path: resolved,
				symbol: ref.symbol,
				lineRange: ref.lineRange,
				exists: fs.existsSync(resolved),
				hasTest: false,
				metadata: {
					type: item.metadata?.type,
					strength: item.metadata?.strength,
					description: item.metadata?.description,
				},
			};

			// Check if symbol exists in file (basic grep) - skip for line ranges
			if (impl.exists && impl.symbol && !impl.lineRange) {
				impl.symbolFound = await this.checkSymbolExists(
					resolved,
					impl.symbol,
				);
			}

			// Find test file for this implementation
			if (impl.exists) {
				const testFile = await this.findTestFile(resolved);
				if (testFile) {
					impl.testFile = testFile;
					impl.hasTest = true;
				}
			}

			implementations.push(impl);
		}

		return implementations;
	}

	/**
	 * Parse test references from #Tests section
	 */
	private parseTests(items: RelationshipItem[], featurePath: string): TestRef[] {
		const tests: TestRef[] = [];

		for (const item of items) {
			const resolved = this.resolvePath(featurePath, item.path);

			tests.push({
				path: resolved,
				exists: fs.existsSync(resolved),
				metadata: {
					type: item.metadata?.type,
					strength: item.metadata?.strength,
					description: item.metadata?.description,
				},
			});
		}

		return tests;
	}

	/**
	 * Parse implementation path into components
	 *
	 * Supported formats:
	 * - "path/to/file.ts" → { basePath: "path/to/file.ts" }
	 * - "path/to/file.ts#symbolName" → { basePath: "path/to/file.ts", symbol: "symbolName" }
	 * - "path/to/file.ts:100-200" → { basePath: "path/to/file.ts", lineRange: [100, 200] }
	 */
	private parseImplementationPath(linkPath: string): {
		basePath: string;
		symbol?: string;
		lineRange?: [number, number];
	} {
		// Check for symbol reference (file.ts#symbolName)
		const symbolMatch = /^([^#]+)#(.+)$/.exec(linkPath);
		if (symbolMatch) {
			return {
				basePath: symbolMatch[1],
				symbol: symbolMatch[2],
			};
		}

		// Check for line range (file.ts:100-200)
		const lineRangeMatch = /^([^:]+):(\d+)-(\d+)$/.exec(linkPath);
		if (lineRangeMatch) {
			return {
				basePath: lineRangeMatch[1],
				lineRange: [
					Number.parseInt(lineRangeMatch[2], 10),
					Number.parseInt(lineRangeMatch[3], 10),
				],
			};
		}

		// Plain file path
		return { basePath: linkPath };
	}

	/**
	 * Resolve relative path from feature document
	 */
	private resolvePath(featurePath: string, relativePath: string): string {
		const featureDir = path.dirname(featurePath);
		return path.resolve(featureDir, relativePath);
	}

	/**
	 * Check if symbol exists in file (basic text search)
	 */
	private async checkSymbolExists(
		filePath: string,
		symbolName: string,
	): Promise<boolean> {
		try {
			const content = await fs.promises.readFile(filePath, "utf-8");

			// Check for common patterns:
			// - export function symbolName
			// - export class symbolName
			// - export const symbolName
			// - function symbolName
			// - class symbolName
			// - const symbolName =
			const patterns = [
				new RegExp(`export\\s+(function|class|const)\\s+${symbolName}\\b`),
				new RegExp(`^(function|class|const)\\s+${symbolName}\\b`, "m"),
				new RegExp(`${symbolName}\\s*[:=]`, "m"), // Object methods
			];

			return patterns.some((pattern) => pattern.test(content));
		} catch (error) {
			return false;
		}
	}

	/**
	 * Find test file for implementation
	 *
	 * Patterns checked:
	 * - tests/path/to/file.test.ts
	 * - tests/file.test.ts
	 * - __tests__/path/to/file.test.ts
	 * - tests/unit/path/to/file.test.ts
	 * - tests/integration/file.test.ts
	 */
	private async findTestFile(implPath: string): Promise<string | undefined> {
		const parsed = path.parse(implPath);
		const baseName = parsed.name; // Without extension
		const relativePath = implPath.replace(/^.*\/src\//, ""); // Remove src/ prefix
		const relativeDir = path.dirname(relativePath);

		// Test file patterns to check
		const patterns = [
			`tests/${relativePath.replace(/\.ts$/, ".test.ts")}`, // tests/path/to/file.test.ts
			`tests/${baseName}.test.ts`, // tests/file.test.ts
			`tests/${relativeDir}/${baseName}.test.ts`, // tests/subdir/file.test.ts
			`__tests__/${relativePath.replace(/\.ts$/, ".test.ts")}`, // __tests__/path/to/file.test.ts
			`tests/unit/${relativePath.replace(/\.ts$/, ".test.ts")}`, // tests/unit/path/to/file.test.ts
			`tests/integration/${baseName}.test.ts`, // tests/integration/file.test.ts
		];

		// Get project root (assuming impl is in src/)
		const projectRoot = implPath.split("/src/")[0];

		for (const pattern of patterns) {
			const testPath = path.join(projectRoot, pattern);
			if (fs.existsSync(testPath)) {
				return testPath;
			}
		}

		return undefined;
	}

	/**
	 * Find all markdown files in directory (recursive)
	 */
	private async findMarkdownFiles(dir: string): Promise<string[]> {
		const files: string[] = [];

		async function scan(currentDir: string) {
			const entries = await fs.promises.readdir(currentDir, {
				withFileTypes: true,
			});

			for (const entry of entries) {
				const fullPath = path.join(currentDir, entry.name);

				if (entry.isDirectory()) {
					await scan(fullPath);
				} else if (entry.isFile() && entry.name.endsWith(".md")) {
					files.push(fullPath);
				}
			}
		}

		await scan(dir);
		return files;
	}

	/**
	 * Find all source files in directory (recursive)
	 * Excludes test files (*.test.ts, *.spec.ts)
	 */
	private async findSourceFiles(dir: string): Promise<string[]> {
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
					// Filter out test files
					if (!entry.name.endsWith(".test.ts") && !entry.name.endsWith(".spec.ts")) {
						files.push(fullPath);
					}
				}
			}
		}

		await scan(dir);
		return files;
	}

	/**
	 * Calculate grade from score
	 */
	private calculateGrade(score: number): string {
		if (score >= 90) return "A";
		if (score >= 80) return "B";
		if (score >= 70) return "C";
		if (score >= 60) return "D";
		return "F";
	}
}
