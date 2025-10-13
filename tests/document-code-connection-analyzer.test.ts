/**
 * Document-Code Connection Strength Analyzer Tests
 *
 * Tests for bidirectional document-code connection strength analysis
 */

import { DocumentCodeConnectionAnalyzer } from "../src/cli/validators/DocumentCodeConnectionAnalyzer";
import type { FeatureTraceability } from "../src/cli/validators/FeatureTraceabilityValidator";
import type { CoverageAnalysisResult, ImplementationFile } from "../src/cli/validators/ImplementationCoverageAnalyzer";

describe("DocumentCodeConnectionAnalyzer", () => {
	let analyzer: DocumentCodeConnectionAnalyzer;

	beforeEach(() => {
		analyzer = new DocumentCodeConnectionAnalyzer();
	});

	describe("analyzeConnectionStrength", () => {
		it("should calculate perfect connection strength (100/100)", () => {
			// Mock data: perfect forward and reverse traceability
			const features: FeatureTraceability[] = [
				{
					featureDoc: "/docs/feature1.md",
					id: "feature1",
					type: "feature",
					status: "completed",
					hasImplementsSection: true,
					hasTestsSection: true,
					implementations: [
						{
							path: "/src/file1.ts",
							symbol: "Feature1Class",
							exists: true,
							symbolFound: true,
							testFile: "/tests/file1.test.ts",
							hasTest: true,
							metadata: { type: "implementation" },
						},
					],
					tests: [
						{
							path: "/tests/file1.test.ts",
							exists: true,
							metadata: { type: "test" },
						},
					],
					score: 100,
					grade: "A",
					issues: [],
				},
				{
					featureDoc: "/docs/feature2.md",
					id: "feature2",
					type: "feature",
					status: "completed",
					hasImplementsSection: true,
					hasTestsSection: true,
					implementations: [
						{
							path: "/src/file2.ts",
							symbol: "Feature2Class",
							exists: true,
							symbolFound: true,
							testFile: "/tests/file2.test.ts",
							hasTest: true,
							metadata: { type: "implementation" },
						},
					],
					tests: [
						{
							path: "/tests/file2.test.ts",
							exists: true,
							metadata: { type: "test" },
						},
					],
					score: 100,
					grade: "A",
					issues: [],
				},
			];

			const coverage: CoverageAnalysisResult = {
				totalFiles: 2,
				documentedFiles: 2,
				undocumentedFiles: 0,
				coverageRatio: 1.0,
				files: [
					{
						path: "/src/file1.ts",
						relativePath: "src/file1.ts",
						priority: 80,
						referencedBy: ["/docs/feature1.md"],
					},
					{
						path: "/src/file2.ts",
						relativePath: "src/file2.ts",
						priority: 80,
						referencedBy: ["/docs/feature2.md"],
					},
				],
			};

			const result = analyzer.analyzeConnectionStrength(features, coverage);

			// Should have excellent metrics
			expect(result.metrics.forwardStrength).toBe(100);
			expect(result.metrics.reverseStrength).toBe(100);
			expect(result.metrics.balanceScore).toBe(100);
			expect(result.metrics.linkQualityScore).toBe(100);
			expect(result.metrics.connectionScore).toBeGreaterThanOrEqual(95);

			// Should have all strong connections
			expect(result.strongConnections.files).toBe(2);
			expect(result.strongConnections.documents).toBe(2);
			expect(result.noConnections.files).toBe(0);
			expect(result.noConnections.documents).toBe(0);
		});

		it("should detect low reverse coverage (docs exist, but code not documented)", () => {
			const features: FeatureTraceability[] = [
				{
					featureDoc: "/docs/feature1.md",
					id: "feature1",
					type: "feature",
					status: "completed",
					hasImplementsSection: true,
					hasTestsSection: true,
					implementations: [
						{
							path: "/src/file1.ts",
							exists: true,
							hasTest: true,
							metadata: {},
						},
					],
					tests: [],
					score: 80,
					grade: "B",
					issues: [],
				},
			];

			const coverage: CoverageAnalysisResult = {
				totalFiles: 10,
				documentedFiles: 1,
				undocumentedFiles: 9,
				coverageRatio: 0.1, // Only 10% coverage
				files: [
					{
						path: "/src/file1.ts",
						relativePath: "src/file1.ts",
						priority: 80,
						referencedBy: ["/docs/feature1.md"],
					},
					...Array.from({ length: 9 }, (_, i) => ({
						path: `/src/file${i + 2}.ts`,
						relativePath: `src/file${i + 2}.ts`,
						priority: 70,
						referencedBy: [],
					})),
				],
			};

			const result = analyzer.analyzeConnectionStrength(features, coverage);

			// Forward should be good (80), but reverse is low (10)
			expect(result.metrics.forwardStrength).toBe(80);
			expect(result.metrics.reverseStrength).toBe(10);
			expect(result.metrics.balanceScore).toBeLessThan(50); // Imbalanced

			// Should recommend improving reverse coverage
			expect(result.recommendations).toContainEqual(
				expect.stringContaining("Improve reverse coverage"),
			);

			// Should have many undocumented files
			expect(result.noConnections.files).toBe(9);
		});

		it("should detect broken links and reduce quality score", () => {
			const features: FeatureTraceability[] = [
				{
					featureDoc: "/docs/feature1.md",
					id: "feature1",
					type: "feature",
					status: "completed",
					hasImplementsSection: true,
					hasTestsSection: false,
					implementations: [
						{
							path: "/src/file1.ts",
							exists: false, // Broken link
							hasTest: false,
							metadata: {},
						},
					],
					tests: [],
					score: 60,
					grade: "C",
					issues: [
						{
							severity: "error",
							category: "broken-link",
							message: "Implementation file not found: /src/file1.ts",
						},
					],
				},
			];

			const coverage: CoverageAnalysisResult = {
				totalFiles: 1,
				documentedFiles: 0,
				undocumentedFiles: 1,
				coverageRatio: 0.0,
				files: [
					{
						path: "/src/file1.ts",
						relativePath: "src/file1.ts",
						priority: 80,
						referencedBy: [],
					},
				],
			};

			const result = analyzer.analyzeConnectionStrength(features, coverage);

			// Link quality should be reduced due to broken link
			expect(result.metrics.linkQualityScore).toBe(0); // 1 feature with issues out of 1

			// Should recommend fixing broken links
			expect(result.recommendations).toContainEqual(
				expect.stringContaining("Fix broken links"),
			);
		});

		it("should prioritize high-priority undocumented files", () => {
			const features: FeatureTraceability[] = [];

			const coverage: CoverageAnalysisResult = {
				totalFiles: 3,
				documentedFiles: 0,
				undocumentedFiles: 3,
				coverageRatio: 0.0,
				files: [
					{
						path: "/src/high-priority.ts",
						relativePath: "src/high-priority.ts",
						priority: 90,
						referencedBy: [],
					},
					{
						path: "/src/medium-priority.ts",
						relativePath: "src/medium-priority.ts",
						priority: 50,
						referencedBy: [],
					},
					{
						path: "/src/low-priority.ts",
						relativePath: "src/low-priority.ts",
						priority: 20,
						referencedBy: [],
					},
				],
			};

			const result = analyzer.analyzeConnectionStrength(features, coverage);

			// Should recommend high-priority files
			expect(result.recommendations).toContainEqual(
				expect.stringContaining("high-priority files lack documentation"),
			);

			// Files should be sorted by priority
			expect(result.fileStrengths[0].priorityScore).toBe(90);
			expect(result.fileStrengths[1].priorityScore).toBe(50);
			expect(result.fileStrengths[2].priorityScore).toBe(20);
		});

		it("should calculate balanced connections", () => {
			// Both forward and reverse are moderate
			const features: FeatureTraceability[] = [
				{
					featureDoc: "/docs/feature1.md",
					id: "feature1",
					type: "feature",
					status: "completed",
					hasImplementsSection: true,
					hasTestsSection: false,
					implementations: [
						{
							path: "/src/file1.ts",
							exists: true,
							hasTest: false,
							metadata: {},
						},
					],
					tests: [],
					score: 70,
					grade: "B",
					issues: [],
				},
			];

			const coverage: CoverageAnalysisResult = {
				totalFiles: 2,
				documentedFiles: 1,
				undocumentedFiles: 1,
				coverageRatio: 0.5,
				files: [
					{
						path: "/src/file1.ts",
						relativePath: "src/file1.ts",
						priority: 70,
						referencedBy: ["/docs/feature1.md"],
					},
					{
						path: "/src/file2.ts",
						relativePath: "src/file2.ts",
						priority: 70,
						referencedBy: [],
					},
				],
			};

			const result = analyzer.analyzeConnectionStrength(features, coverage);

			// Forward: 70, Reverse: 50
			expect(result.metrics.forwardStrength).toBe(70);
			expect(result.metrics.reverseStrength).toBe(50);

			// Balance score should be high (difference is 20)
			expect(result.metrics.balanceScore).toBe(80); // 100 - 20
		});

		it("should handle empty inputs gracefully", () => {
			const features: FeatureTraceability[] = [];
			const coverage: CoverageAnalysisResult = {
				totalFiles: 0,
				documentedFiles: 0,
				undocumentedFiles: 0,
				coverageRatio: 0.0,
				files: [],
			};

			const result = analyzer.analyzeConnectionStrength(features, coverage);

			expect(result.metrics.forwardStrength).toBe(0);
			expect(result.metrics.reverseStrength).toBe(0);
			expect(result.metrics.balanceScore).toBe(100); // No difference
			expect(result.metrics.linkQualityScore).toBe(100); // No issues
			expect(result.fileStrengths).toHaveLength(0);
			expect(result.documentStrengths).toHaveLength(0);
		});
	});

	describe("generateReport", () => {
		it("should generate readable text report", () => {
			const features: FeatureTraceability[] = [
				{
					featureDoc: "/docs/feature1.md",
					id: "feature1",
					type: "feature",
					status: "completed",
					hasImplementsSection: true,
					hasTestsSection: true,
					implementations: [
						{
							path: "/src/file1.ts",
							exists: true,
							hasTest: true,
							metadata: {},
						},
					],
					tests: [],
					score: 90,
					grade: "A",
					issues: [],
				},
			];

			const coverage: CoverageAnalysisResult = {
				totalFiles: 1,
				documentedFiles: 1,
				undocumentedFiles: 0,
				coverageRatio: 1.0,
				files: [
					{
						path: "/src/file1.ts",
						relativePath: "src/file1.ts",
						priority: 80,
						referencedBy: ["/docs/feature1.md"],
					},
				],
			};

			const result = analyzer.analyzeConnectionStrength(features, coverage);
			const report = analyzer.generateReport(result);

			// Should contain key sections
			expect(report).toContain("Overall Metrics");
			expect(report).toContain("Connection Score");
			expect(report).toContain("Forward Strength");
			expect(report).toContain("Reverse Strength");
			expect(report).toContain("Connection Distribution");
			expect(report).toContain("Recommendations");

			// Should contain visual elements
			expect(report).toContain("█"); // Progress bar
			expect(report).toContain("🟢"); // Quality emoji
		});

		it("should include top files and documents in report", () => {
			const features: FeatureTraceability[] = Array.from({ length: 15 }, (_, i) => ({
				featureDoc: `/docs/feature${i}.md`,
				id: `feature${i}`,
				type: "feature",
				status: "completed",
				hasImplementsSection: true,
				hasTestsSection: false,
				implementations: [
					{
						path: `/src/file${i}.ts`,
						exists: true,
						hasTest: false,
						metadata: {},
					},
				],
				tests: [],
				score: 80 - i,
				grade: "B",
				issues: [],
			}));

			const coverage: CoverageAnalysisResult = {
				totalFiles: 15,
				documentedFiles: 15,
				undocumentedFiles: 0,
				coverageRatio: 1.0,
				files: Array.from({ length: 15 }, (_, i) => ({
					path: `/src/file${i}.ts`,
					relativePath: `src/file${i}.ts`,
					priority: 80 - i,
					referencedBy: [`/docs/feature${i}.md`],
				})),
			};

			const result = analyzer.analyzeConnectionStrength(features, coverage);
			const report = analyzer.generateReport(result);

			// Should show top 10 files
			expect(report).toContain("Top 10 Strongest File Connections");
			expect(report).toContain("src/file0.ts"); // Highest priority

			// Should show top 10 documents
			expect(report).toContain("Top 10 Strongest Document Connections");
			expect(report).toContain("feature0"); // Highest score
		});
	});

	describe("generateJSONReport", () => {
		it("should generate valid JSON report", () => {
			const features: FeatureTraceability[] = [
				{
					featureDoc: "/docs/feature1.md",
					id: "feature1",
					type: "feature",
					status: "completed",
					hasImplementsSection: true,
					hasTestsSection: true,
					implementations: [
						{
							path: "/src/file1.ts",
							exists: true,
							hasTest: true,
							metadata: {},
						},
					],
					tests: [],
					score: 90,
					grade: "A",
					issues: [],
				},
			];

			const coverage: CoverageAnalysisResult = {
				totalFiles: 1,
				documentedFiles: 1,
				undocumentedFiles: 0,
				coverageRatio: 1.0,
				files: [
					{
						path: "/src/file1.ts",
						relativePath: "src/file1.ts",
						priority: 80,
						referencedBy: ["/docs/feature1.md"],
					},
				],
			};

			const result = analyzer.analyzeConnectionStrength(features, coverage);
			const jsonReport = analyzer.generateJSONReport(result);

			// Should be valid JSON
			const parsed = JSON.parse(jsonReport);

			expect(parsed).toHaveProperty("overallMetrics");
			expect(parsed).toHaveProperty("distribution");
			expect(parsed).toHaveProperty("topFiles");
			expect(parsed).toHaveProperty("topDocuments");
			expect(parsed).toHaveProperty("recommendations");

			// Check metrics structure
			expect(parsed.overallMetrics).toHaveProperty("connectionScore");
			expect(parsed.overallMetrics).toHaveProperty("forwardStrength");
			expect(parsed.overallMetrics).toHaveProperty("reverseStrength");
			expect(parsed.overallMetrics).toHaveProperty("balanceScore");
			expect(parsed.overallMetrics).toHaveProperty("linkQualityScore");
		});
	});

	describe("edge cases", () => {
		it("should handle features with no implementations", () => {
			const features: FeatureTraceability[] = [
				{
					featureDoc: "/docs/feature1.md",
					id: "feature1",
					type: "feature",
					status: "planned",
					hasImplementsSection: false,
					hasTestsSection: false,
					implementations: [],
					tests: [],
					score: 0,
					grade: "F",
					issues: [
						{
							severity: "error",
							category: "missing-section",
							message: "No #Implements section",
						},
					],
				},
			];

			const coverage: CoverageAnalysisResult = {
				totalFiles: 1,
				documentedFiles: 0,
				undocumentedFiles: 1,
				coverageRatio: 0.0,
				files: [
					{
						path: "/src/file1.ts",
						relativePath: "src/file1.ts",
						priority: 80,
						referencedBy: [],
					},
				],
			};

			const result = analyzer.analyzeConnectionStrength(features, coverage);

			expect(result.metrics.forwardStrength).toBe(0);
			expect(result.documentStrengths[0].implementationCount).toBe(0);
			expect(result.documentStrengths[0].connectionQuality).toBe("none");
		});

		it("should handle files with no references", () => {
			const features: FeatureTraceability[] = [];

			const coverage: CoverageAnalysisResult = {
				totalFiles: 5,
				documentedFiles: 0,
				undocumentedFiles: 5,
				coverageRatio: 0.0,
				files: Array.from({ length: 5 }, (_, i) => ({
					path: `/src/file${i}.ts`,
					relativePath: `src/file${i}.ts`,
					priority: 50,
					referencedBy: [],
				})),
			};

			const result = analyzer.analyzeConnectionStrength(features, coverage);

			expect(result.noConnections.files).toBe(5);
			result.fileStrengths.forEach((file) => {
				expect(file.connectionQuality).toBe("none");
				expect(file.referencingDocuments).toBe(0);
			});
		});

		it("should handle extremely imbalanced connections", () => {
			// High forward, zero reverse
			const features: FeatureTraceability[] = [
				{
					featureDoc: "/docs/feature1.md",
					id: "feature1",
					type: "feature",
					status: "completed",
					hasImplementsSection: true,
					hasTestsSection: true,
					implementations: [
						{
							path: "/src/file1.ts",
							exists: true,
							hasTest: true,
							metadata: {},
						},
					],
					tests: [],
					score: 100,
					grade: "A",
					issues: [],
				},
			];

			const coverage: CoverageAnalysisResult = {
				totalFiles: 100,
				documentedFiles: 1,
				undocumentedFiles: 99,
				coverageRatio: 0.01, // 1%
				files: [
					{
						path: "/src/file1.ts",
						relativePath: "src/file1.ts",
						priority: 80,
						referencedBy: ["/docs/feature1.md"],
					},
					...Array.from({ length: 99 }, (_, i) => ({
						path: `/src/file${i + 2}.ts`,
						relativePath: `src/file${i + 2}.ts`,
						priority: 70,
						referencedBy: [],
					})),
				],
			};

			const result = analyzer.analyzeConnectionStrength(features, coverage);

			// Forward: 100, Reverse: 1
			expect(result.metrics.forwardStrength).toBe(100);
			expect(result.metrics.reverseStrength).toBe(1);

			// Balance score should be very low (difference is 99)
			expect(result.metrics.balanceScore).toBe(1); // 100 - 99

			// Should recommend balance improvement
			expect(result.recommendations).toContainEqual(
				expect.stringContaining("Balance improvement"),
			);
		});
	});
});
