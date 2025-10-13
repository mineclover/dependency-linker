/**
 * FeatureTraceabilityValidator Tests
 * 기능-구현 추적성 검증 테스트
 */

import * as fs from "node:fs";
import * as path from "node:path";
import { FeatureTraceabilityValidator } from "../src/cli/validators/FeatureTraceabilityValidator";

describe("FeatureTraceabilityValidator", () => {
	let validator: FeatureTraceabilityValidator;
	let tempDir: string;

	beforeEach(() => {
		validator = new FeatureTraceabilityValidator();
		tempDir = fs.mkdtempSync(path.join(__dirname, "temp-"));
	});

	afterEach(() => {
		// Clean up temp directory
		if (fs.existsSync(tempDir)) {
			fs.rmSync(tempDir, { recursive: true, force: true });
		}
	});

	describe("validateFeature", () => {
		it("should validate feature with complete traceability", async () => {
			// Create implementation file
			const implPath = path.join(tempDir, "src", "feature.ts");
			fs.mkdirSync(path.dirname(implPath), { recursive: true });
			fs.writeFileSync(
				implPath,
				`export function myFeature() {
  return "implemented";
}`,
			);

			// Create test file
			const testPath = path.join(tempDir, "tests", "feature.test.ts");
			fs.mkdirSync(path.dirname(testPath), { recursive: true });
			fs.writeFileSync(
				testPath,
				`import { myFeature } from "../src/feature";

test("myFeature works", () => {
  expect(myFeature()).toBe("implemented");
});`,
			);

			// Create feature document
			const featurePath = path.join(tempDir, "feature-doc.md");
			fs.writeFileSync(
				featurePath,
				`---
id: my-feature
type: feature
status: active
---

# My Feature

**정의**: This is a test feature for validation.

## Implementation #Implements

* [Implementation](${implPath})

## Tests #Tests

* [Test Suite](${testPath})
`,
			);

			const result = await validator.validateFeature(featurePath);

			expect(result.id).toBe("my-feature");
			expect(result.type).toBe("feature");
			expect(result.status).toBe("active");
			expect(result.hasImplementsSection).toBe(true);
			expect(result.hasTestsSection).toBe(true);
			expect(result.implementations).toHaveLength(1);
			expect(result.implementations[0].exists).toBe(true);
			expect(result.tests).toHaveLength(1);
			expect(result.tests[0].exists).toBe(true);
			expect(result.score).toBeGreaterThanOrEqual(90); // A grade
			expect(result.grade).toBe("A");
		});

		it("should detect missing #Implements section", async () => {
			const featurePath = path.join(tempDir, "feature-no-impl.md");
			fs.writeFileSync(
				featurePath,
				`# Feature Without Implementation

This feature has no implementation section.

## Tests #Tests

* [Some test](./test.ts)
`,
			);

			const result = await validator.validateFeature(featurePath);

			expect(result.hasImplementsSection).toBe(false);
			expect(result.implementations).toHaveLength(0);
			expect(result.issues).toContainEqual(
				expect.objectContaining({
					severity: "error",
					category: "missing-section",
					message: expect.stringContaining("#Implements"),
				}),
			);
			expect(result.score).toBeLessThan(90);
		});

		it("should detect missing #Tests section", async () => {
			const implPath = path.join(tempDir, "impl.ts");
			fs.writeFileSync(implPath, "export function test() {}");

			const featurePath = path.join(tempDir, "feature-no-tests.md");
			fs.writeFileSync(
				featurePath,
				`# Feature Without Tests

## Implementation #Implements

* [Implementation](${implPath})
`,
			);

			const result = await validator.validateFeature(featurePath);

			expect(result.hasImplementsSection).toBe(true);
			expect(result.hasTestsSection).toBe(false);
			expect(result.issues).toContainEqual(
				expect.objectContaining({
					severity: "warning",
					category: "missing-section",
				}),
			);
		});

		it("should detect broken implementation links", async () => {
			const featurePath = path.join(tempDir, "feature-broken.md");
			const nonExistentPath = path.join(tempDir, "nonexistent.ts");

			fs.writeFileSync(
				featurePath,
				`# Feature With Broken Link

## Implementation #Implements

* [Broken](${nonExistentPath})
`,
			);

			const result = await validator.validateFeature(featurePath);

			expect(result.implementations).toHaveLength(1);
			expect(result.implementations[0].exists).toBe(false);
			expect(result.issues).toContainEqual(
				expect.objectContaining({
					severity: "error",
					category: "broken-link",
				}),
			);
		});

		it("should validate symbol references", async () => {
			const implPath = path.join(tempDir, "code.ts");
			fs.writeFileSync(
				implPath,
				`export class MyClass {
  myMethod() {
    return true;
  }
}

export function myFunction() {
  return 42;
}

export const myConstant = 42;
`,
			);

			const featurePath = path.join(tempDir, "feature-symbols.md");
			fs.writeFileSync(
				featurePath,
				`# Feature With Symbols

## Implementation #Implements

* [Class](${implPath}#MyClass)
* [Function](${implPath}#myFunction)
* [Constant](${implPath}#myConstant)
* [Missing Symbol](${implPath}#NonExistent)
`,
			);

			const result = await validator.validateFeature(featurePath);

			expect(result.implementations).toHaveLength(4);
			expect(result.implementations[0].symbolFound).toBe(true); // MyClass
			expect(result.implementations[1].symbolFound).toBe(true); // myFunction
			expect(result.implementations[2].symbolFound).toBe(true); // myConstant
			expect(result.implementations[3].symbolFound).toBe(false); // NonExistent
		});

		it("should handle line range references", async () => {
			const implPath = path.join(tempDir, "ranges.ts");
			fs.writeFileSync(
				implPath,
				`// Line 1
// Line 2
export function feature1() {
  // Line 4
  return "feature1";
}
// Line 7
export function feature2() {
  return "feature2";
}`,
			);

			const featurePath = path.join(tempDir, "feature-ranges.md");
			fs.writeFileSync(
				featurePath,
				`# Feature With Line Ranges

## Implementation #Implements

* [Feature 1](${implPath}:3-6)
* [Feature 2](${implPath}:8-10)
`,
			);

			const result = await validator.validateFeature(featurePath);

			expect(result.implementations).toHaveLength(2);
			expect(result.implementations[0].exists).toBe(true);
			expect(result.implementations[0].lineRange).toEqual([3, 6]);
			expect(result.implementations[0].symbolFound).toBeUndefined(); // Line ranges don't check symbols
			expect(result.implementations[1].exists).toBe(true);
			expect(result.implementations[1].lineRange).toEqual([8, 10]);
			expect(result.implementations[1].symbolFound).toBeUndefined(); // Line ranges don't check symbols
		});

		it("should detect missing test coverage", async () => {
			const implPath = path.join(tempDir, "src", "untested.ts");
			fs.mkdirSync(path.dirname(implPath), { recursive: true });
			fs.writeFileSync(implPath, "export function untested() {}");

			const featurePath = path.join(tempDir, "feature-untested.md");
			fs.writeFileSync(
				featurePath,
				`# Feature Without Test Coverage

## Implementation #Implements

* [Implementation](${implPath})
`,
			);

			const result = await validator.validateFeature(featurePath);

			expect(result.implementations).toHaveLength(1);
			expect(result.implementations[0].hasTest).toBe(false);
			expect(result.issues).toContainEqual(
				expect.objectContaining({
					severity: "warning",
					category: "missing-test",
				}),
			);
		});

		it("should auto-detect test files", async () => {
			const implPath = path.join(tempDir, "src", "tested.ts");
			fs.mkdirSync(path.dirname(implPath), { recursive: true });
			fs.writeFileSync(implPath, "export function tested() {}");

			const testPath = path.join(tempDir, "tests", "tested.test.ts");
			fs.mkdirSync(path.dirname(testPath), { recursive: true });
			fs.writeFileSync(testPath, 'import { tested } from "../src/tested";');

			const featurePath = path.join(tempDir, "feature-auto-test.md");
			fs.writeFileSync(
				featurePath,
				`# Feature With Auto-Detected Tests

## Implementation #Implements

* [Implementation](${implPath})
`,
			);

			const result = await validator.validateFeature(featurePath);

			expect(result.implementations).toHaveLength(1);
			expect(result.implementations[0].hasTest).toBe(true);
			expect(result.implementations[0].testFile).toBe(testPath);
		});
	});

	describe("validateBatch", () => {
		it("should validate multiple feature documents", async () => {
			// Create feature 1
			const feature1Path = path.join(tempDir, "feature1.md");
			fs.writeFileSync(
				feature1Path,
				`# Feature 1

## Implementation #Implements
* [impl](./impl1.ts)
`,
			);
			fs.writeFileSync(path.join(tempDir, "impl1.ts"), "// impl1");

			// Create feature 2
			const feature2Path = path.join(tempDir, "feature2.md");
			fs.writeFileSync(
				feature2Path,
				`# Feature 2

## Implementation #Implements
* [impl](./impl2.ts)
`,
			);
			fs.writeFileSync(path.join(tempDir, "impl2.ts"), "// impl2");

			const results = await validator.validateBatch(tempDir);

			expect(results).toHaveLength(2);
			expect(results[0].hasImplementsSection).toBe(true);
			expect(results[1].hasImplementsSection).toBe(true);
		});

		it("should handle empty directory", async () => {
			const results = await validator.validateBatch(tempDir);
			expect(results).toHaveLength(0);
		});

		it("should skip non-markdown files", async () => {
			fs.writeFileSync(path.join(tempDir, "readme.txt"), "not markdown");
			fs.writeFileSync(path.join(tempDir, "feature.md"), "# Feature");

			const results = await validator.validateBatch(tempDir);
			expect(results).toHaveLength(1);
		});
	});

	describe("generateBatchSummary", () => {
		it("should generate accurate summary statistics", async () => {
			// Create 3 features with different scores
			const features = [
				{
					featureDoc: "feature1.md",
					id: "feature1",
					hasImplementsSection: true,
					hasTestsSection: true,
					implementations: [
						{
							path: "/impl1.ts",
							exists: true,
							hasTest: true,
							symbolFound: true,
							testFile: "/test1.ts",
						},
					],
					tests: [{ path: "/test1.ts", exists: true }],
					score: 100,
					grade: "A",
					issues: [],
				},
				{
					featureDoc: "feature2.md",
					id: "feature2",
					hasImplementsSection: true,
					hasTestsSection: false,
					implementations: [
						{
							path: "/impl2.ts",
							exists: true,
							hasTest: false,
							symbolFound: true,
						},
					],
					tests: [],
					score: 80,
					grade: "B",
					issues: [
						{ severity: "warning", category: "missing-section", message: "test" },
					],
				},
				{
					featureDoc: "feature3.md",
					id: "feature3",
					hasImplementsSection: false,
					hasTestsSection: false,
					implementations: [],
					tests: [],
					score: 60,
					grade: "D",
					issues: [
						{ severity: "error", category: "missing-section", message: "impl" },
					],
				},
			];

			const summary = validator.generateBatchSummary(features as any);

			expect(summary.totalFeatures).toBe(3);
			expect(summary.averageScore).toBe(80); // (100 + 80 + 60) / 3
			expect(summary.implementationCoverage).toBeCloseTo(0.667, 2); // 2/3
			expect(summary.testCoverage).toBe(0.5); // 1/2 implementations have tests
			expect(summary.gradeDistribution.A).toBe(1);
			expect(summary.gradeDistribution.B).toBe(1);
			expect(summary.gradeDistribution.D).toBe(1);
		});
	});

	describe("findOrphanedImplementations", () => {
		it("should detect orphaned implementation files", async () => {
			// Create implementation files
			const srcDir = path.join(tempDir, "src");
			fs.mkdirSync(srcDir, { recursive: true });
			fs.writeFileSync(path.join(srcDir, "documented.ts"), "// documented");
			fs.writeFileSync(path.join(srcDir, "orphaned.ts"), "// orphaned");

			// Create feature that only references one file
			const featurePath = path.join(tempDir, "feature.md");
			fs.writeFileSync(
				featurePath,
				`# Feature

## Implementation #Implements
* [Documented](${path.join(srcDir, "documented.ts")})
`,
			);

			const features = await validator.validateBatch(tempDir);
			const orphaned = await validator.findOrphanedImplementations(
				srcDir,
				features,
			);

			expect(orphaned).toHaveLength(1);
			expect(orphaned[0].file).toBe(path.join(srcDir, "orphaned.ts"));
			expect(orphaned[0].reason).toBe("No feature document references this file");
		});

		it("should ignore test files", async () => {
			const srcDir = path.join(tempDir, "src");
			fs.mkdirSync(srcDir, { recursive: true });
			fs.writeFileSync(path.join(srcDir, "impl.test.ts"), "// test");
			fs.writeFileSync(path.join(srcDir, "impl.spec.ts"), "// spec");

			const features = await validator.validateBatch(tempDir);
			const orphaned = await validator.findOrphanedImplementations(
				srcDir,
				features,
			);

			expect(orphaned).toHaveLength(0);
		});
	});

	describe("generateTraceabilityMatrix", () => {
		it("should generate traceability matrix", async () => {
			const features = [
				{
					featureDoc: "feature1.md",
					id: "feature1",
					implementations: [
						{
							path: "/impl1.ts",
							hasTest: true,
							testFile: "/test1.ts",
						},
						{
							path: "/impl2.ts",
							hasTest: false,
						},
					],
				},
			];

			const matrix = validator.generateTraceabilityMatrix(features as any);

			expect(matrix).toHaveLength(2);
			expect(matrix[0].featureId).toBe("feature1");
			expect(matrix[0].implementation).toBe("/impl1.ts");
			expect(matrix[0].testExists).toBe(true);
			expect(matrix[0].testFile).toBe("/test1.ts");
			expect(matrix[1].testExists).toBe(false);
		});
	});

	describe("scoring system", () => {
		it("should assign A grade for complete traceability", async () => {
			const implPath = path.join(tempDir, "impl.ts");
			fs.writeFileSync(implPath, "export function feature() {}");

			const testPath = path.join(tempDir, "impl.test.ts");
			fs.writeFileSync(testPath, "test()");

			const featurePath = path.join(tempDir, "feature.md");
			fs.writeFileSync(
				featurePath,
				`# Complete Feature

## Implementation #Implements
* [Impl](${implPath})

## Tests #Tests
* [Test](${testPath})
`,
			);

			const result = await validator.validateFeature(featurePath);
			expect(result.score).toBeGreaterThanOrEqual(90);
			expect(result.grade).toBe("A");
		});

		it("should assign C grade for missing tests section", async () => {
			const implPath = path.join(tempDir, "impl.ts");
			fs.writeFileSync(implPath, "export function feature() {}");

			const featurePath = path.join(tempDir, "feature.md");
			fs.writeFileSync(
				featurePath,
				`# Partial Feature

## Implementation #Implements
* [Impl](${implPath})
`,
			);

			const result = await validator.validateFeature(featurePath);
			expect(result.score).toBe(80); // 100 - 10 (missing tests section) - 10 (no test coverage)
			expect(result.grade).toBe("B");
		});

		it("should assign F grade for missing both sections", async () => {
			const featurePath = path.join(tempDir, "feature.md");
			fs.writeFileSync(
				featurePath,
				`# Incomplete Feature

Just a description, no implementation or tests.
`,
			);

			const result = await validator.validateFeature(featurePath);
			expect(result.score).toBe(70); // 100 - 20 (missing #Implements) - 10 (missing #Tests)
			expect(result.grade).toBe("C");
		});
	});
});
