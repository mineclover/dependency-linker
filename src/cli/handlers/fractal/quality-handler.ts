/**
 * Fractal Document Quality Analysis
 */

import * as fs from "node:fs";
import * as path from "node:path";
import { FractalDocumentAnalyzer } from "../../../parsers/markdown/FractalDocumentAnalyzer";
import { FractalHeadingTagParser } from "../../../parsers/markdown/FractalHeadingTagParser";
import { findMarkdownFiles, extractDefinition } from "./utils";

/**
 * Check document health: structure, definition, links
 */
export async function runDocumentHealthCheck(
	filePath: string,
	options: {
		format?: "text" | "json";
		thresholds?: {
			freeTextRatio?: number; // 기본값: 0.3 (30% 이상이면 경고)
			minDefinitionLength?: number; // 기본값: 10자
		};
	} = {},
): Promise<void> {
	console.log(`\n🏥 Running health check on: ${filePath}\n`);

	try {
		// 기본 임계값 설정
		const thresholds = {
			freeTextRatio: options.thresholds?.freeTextRatio ?? 0.3,
			minDefinitionLength: options.thresholds?.minDefinitionLength ?? 10,
		};

		// 파일 읽기
		const markdown = fs.readFileSync(filePath, "utf-8");

		const analyzer = new FractalDocumentAnalyzer();
		const parser = new FractalHeadingTagParser();

		// 기본 분석
		const result = await analyzer.analyze(markdown, filePath);
		const sections = await parser.extractAllSections(markdown);
		const freeTexts = await parser.extractFreeText(markdown);

		// 메트릭 계산
		const totalCharCount = markdown.length;
		const freeTextCharCount = freeTexts.reduce(
			(sum, block) => sum + block.content.length,
			0,
		);
		const freeTextRatio = totalCharCount > 0
			? freeTextCharCount / totalCharCount
			: 0;

		// 관계 태그 목록
		const relationshipTags = [
			"Parent",
			"Children",
			"Dependencies",
			"Siblings.Before",
			"Siblings.After",
			"Siblings.Related",
			"Origin",
			"Implements",
			"References",
			"Tests",
			"Examples",
			"Specifications",
			"UseCases",
			"Requirements",
			"API",
			"RelatedTerms",
		];

		const contentSections = sections.filter(
			(section) => !section.heading.tag || !relationshipTags.includes(section.heading.tag),
		);

		// 정의 추출
		const definition = extractDefinition(result);

		// 품질 이슈 수집
		const issues: Array<{
			severity: "error" | "warning" | "info";
			category: string;
			message: string;
		}> = [];

		// 1. Free text 비율 체크 (높을수록 구조화 안 됨)
		if (freeTextRatio > thresholds.freeTextRatio) {
			issues.push({
				severity: "warning",
				category: "structure",
				message: `Free text ratio is ${(freeTextRatio * 100).toFixed(1)}% (threshold: ${(thresholds.freeTextRatio * 100).toFixed(0)}%). Document is poorly structured - consider adding section headings.`,
			});
		} else if (freeTextRatio > 0) {
			issues.push({
				severity: "info",
				category: "structure",
				message: `Free text ratio is ${(freeTextRatio * 100).toFixed(1)}% - acceptable.`,
			});
		}

		// 2. 정의 누락 체크
		if (!definition) {
			issues.push({
				severity: "error",
				category: "content",
				message: "No definition found. Add a definition section or pattern.",
			});
		} else if (definition.length < thresholds.minDefinitionLength) {
			issues.push({
				severity: "warning",
				category: "content",
				message: `Definition is too short (${definition.length} chars, minimum: ${thresholds.minDefinitionLength}).`,
			});
		}

		// 3. 관계 정보 체크
		if (result.relationships.parent.length === 0) {
			issues.push({
				severity: "info",
				category: "relationships",
				message: "No parent relationship defined (might be a root document).",
			});
		}

		// 4. 깨진 링크 체크 (경로 기반)
		const brokenLinks: string[] = [];
		for (const rel of Object.values(result.relationships).flat() as any[]) {
			if (rel.path && !rel.metadata?.external) {
				// 상대 경로 해결
				let targetPath = rel.path;
				if (!path.isAbsolute(targetPath)) {
					targetPath = path.resolve(path.dirname(filePath), targetPath);
				}

				// 디렉토리인 경우 README.md로 해석
				if (fs.existsSync(targetPath) && fs.statSync(targetPath).isDirectory()) {
					targetPath = path.join(targetPath, "README.md");
				}

				if (!fs.existsSync(targetPath)) {
					brokenLinks.push(rel.path);
				}
			}
		}

		if (brokenLinks.length > 0) {
			issues.push({
				severity: "error",
				category: "links",
				message: `Found ${brokenLinks.length} broken link(s): ${brokenLinks.slice(0, 3).join(", ")}${brokenLinks.length > 3 ? "..." : ""}`,
			});
		}

		// 5. 섹션 구조 체크
		if (sections.length === 0) {
			issues.push({
				severity: "warning",
				category: "structure",
				message: "No structured sections found - entire document is free text.",
			});
		}

		// 건강 점수 계산 (100점 만점)
		let healthScore = 100;

		const errorCount = issues.filter((i) => i.severity === "error").length;
		const warningCount = issues.filter((i) => i.severity === "warning").length;

		healthScore -= errorCount * 20; // 에러당 -20점
		healthScore -= warningCount * 10; // 경고당 -10점
		healthScore = Math.max(0, healthScore);

		// 건강 등급
		let healthGrade: string;
		if (healthScore >= 90) healthGrade = "A (Excellent)";
		else if (healthScore >= 80) healthGrade = "B (Good)";
		else if (healthScore >= 70) healthGrade = "C (Fair)";
		else if (healthScore >= 60) healthGrade = "D (Poor)";
		else healthGrade = "F (Critical)";

		// 결과 객체
		const healthReport = {
			file: filePath,
			healthScore,
			healthGrade,
			metrics: {
				totalCharacters: totalCharCount,
				freeTextCharacters: freeTextCharCount,
				freeTextRatio: Number((freeTextRatio * 100).toFixed(1)),
				totalSections: sections.length,
				contentSections: contentSections.length,
				relationshipSections: sections.length - contentSections.length,
				freeTextBlocks: freeTexts.length,
				hasDefinition: !!definition,
				definitionLength: definition?.length || 0,
				parentCount: result.relationships.parent.length,
				childrenCount: result.relationships.children.length,
				brokenLinksCount: brokenLinks.length,
			},
			issues,
			thresholds,
		};

		// 출력
		if (options.format === "json") {
			console.log(JSON.stringify(healthReport, null, 2));
		} else {
			// 텍스트 출력
			console.log(`📊 Health Score: ${healthScore}/100 (${healthGrade})`);
			console.log("");

			console.log("📈 Metrics:");
			console.log(
				`   Free Text Ratio: ${healthReport.metrics.freeTextRatio}% (${freeTextCharCount}/${totalCharCount} chars)`,
			);
			console.log(
				`   Sections: ${healthReport.metrics.totalSections} total (${healthReport.metrics.contentSections} content, ${healthReport.metrics.relationshipSections} relationship)`,
			);
			console.log(
				`   Definition: ${healthReport.metrics.hasDefinition ? `✅ ${healthReport.metrics.definitionLength} chars` : "❌ Missing"}`,
			);
			console.log(
				`   Relationships: ${healthReport.metrics.parentCount} parent(s), ${healthReport.metrics.childrenCount} children`,
			);
			console.log(`   Broken Links: ${healthReport.metrics.brokenLinksCount}`);
			console.log("");

			// 이슈 출력
			if (issues.length > 0) {
				console.log("🔍 Issues:");

				const errors = issues.filter((i) => i.severity === "error");
				const warnings = issues.filter((i) => i.severity === "warning");
				const infos = issues.filter((i) => i.severity === "info");

				if (errors.length > 0) {
					console.log(`\n  ❌ Errors (${errors.length}):`);
					errors.forEach((issue) => {
						console.log(`     [${issue.category}] ${issue.message}`);
					});
				}

				if (warnings.length > 0) {
					console.log(`\n  ⚠️  Warnings (${warnings.length}):`);
					warnings.forEach((issue) => {
						console.log(`     [${issue.category}] ${issue.message}`);
					});
				}

				if (infos.length > 0) {
					console.log(`\n  ℹ️  Info (${infos.length}):`);
					infos.forEach((issue) => {
						console.log(`     [${issue.category}] ${issue.message}`);
					});
				}
			} else {
				console.log("✅ No issues found!");
			}

			console.log("");
		}
	} catch (error) {
		console.error("❌ Health check failed:", error);
		process.exit(1);
	}
}

/**
 * Check health of all documents in directory
 */
export async function runBatchHealthCheck(
	directory: string,
	options: {
		recursive?: boolean;
		format?: "text" | "json";
		thresholds?: {
			freeTextRatio?: number;
			minDefinitionLength?: number;
		};
	} = {},
): Promise<void> {
	console.log(`\n🏥 Running batch health check on: ${directory}\n`);

	try {
		// 파일 찾기
		const files = findMarkdownFiles(directory, options.recursive || false);
		console.log(`Found ${files.length} markdown files\n`);

		const results: Array<{
			file: string;
			score: number;
			grade: string;
			errorCount: number;
			warningCount: number;
		}> = [];

		// 각 파일 검사
		for (const file of files) {
			const relativePath = path.relative(directory, file);

			// 개별 health check 실행 (JSON 포맷으로)
			const markdown = fs.readFileSync(file, "utf-8");

			const analyzer = new FractalDocumentAnalyzer();
			const parser = new FractalHeadingTagParser();

			const result = await analyzer.analyze(markdown, file);
			const sections = await parser.extractAllSections(markdown);
			const freeTexts = await parser.extractFreeText(markdown);

			// 메트릭 계산
			const totalCharCount = markdown.length;
			const freeTextCharCount = freeTexts.reduce(
				(sum, block) => sum + block.content.length,
				0,
			);
			const freeTextRatio = totalCharCount > 0
				? freeTextCharCount / totalCharCount
				: 0;

			const definition = extractDefinition(result);

			// 이슈 카운트
			let errorCount = 0;
			let warningCount = 0;

			const thresholds = {
				freeTextRatio: options.thresholds?.freeTextRatio ?? 0.3,
				minDefinitionLength: options.thresholds?.minDefinitionLength ?? 10,
			};

			if (freeTextRatio > thresholds.freeTextRatio) warningCount++;
			if (!definition) errorCount++;
			else if (definition.length < thresholds.minDefinitionLength) warningCount++;

			// 깨진 링크 체크
			let brokenLinksCount = 0;
			for (const rel of Object.values(result.relationships).flat() as any[]) {
				if (rel.path && !rel.metadata?.external) {
					let targetPath = rel.path;
					if (!path.isAbsolute(targetPath)) {
						targetPath = path.resolve(path.dirname(file), targetPath);
					}
					if (fs.existsSync(targetPath) && fs.statSync(targetPath).isDirectory()) {
						targetPath = path.join(targetPath, "README.md");
					}
					if (!fs.existsSync(targetPath)) {
						brokenLinksCount++;
					}
				}
			}

			if (brokenLinksCount > 0) errorCount++;
			if (sections.length === 0) warningCount++;

			// 점수 계산
			let healthScore = 100;
			healthScore -= errorCount * 20;
			healthScore -= warningCount * 10;
			healthScore = Math.max(0, healthScore);

			let healthGrade: string;
			if (healthScore >= 90) healthGrade = "A";
			else if (healthScore >= 80) healthGrade = "B";
			else if (healthScore >= 70) healthGrade = "C";
			else if (healthScore >= 60) healthGrade = "D";
			else healthGrade = "F";

			results.push({
				file: relativePath,
				score: healthScore,
				grade: healthGrade,
				errorCount,
				warningCount,
			});
		}

		// 결과 출력
		if (options.format === "json") {
			console.log(JSON.stringify(results, null, 2));
		} else {
			// 점수순으로 정렬 (낮은 점수 먼저)
			results.sort((a, b) => a.score - b.score);

			console.log("📊 Health Check Results:\n");
			console.log("─".repeat(80));
			console.log(
				"Score  Grade  Errors  Warnings  File".padEnd(80),
			);
			console.log("─".repeat(80));

			for (const result of results) {
				const scoreStr = result.score.toString().padStart(3);
				const gradeStr = result.grade.padEnd(5);
				const errorStr = result.errorCount.toString().padStart(6);
				const warningStr = result.warningCount.toString().padStart(8);
				const icon = result.score >= 80 ? "✅" : result.score >= 60 ? "⚠️ " : "❌";

				console.log(
					`${icon} ${scoreStr}  ${gradeStr}  ${errorStr}  ${warningStr}    ${result.file}`,
				);
			}

			console.log("─".repeat(80));

			// 전체 요약
			const avgScore = results.reduce((sum, r) => sum + r.score, 0) /
				results.length;
			const excellentCount = results.filter((r) => r.score >= 90).length;
			const goodCount = results.filter((r) => r.score >= 80 && r.score < 90)
				.length;
			const fairCount = results.filter((r) => r.score >= 70 && r.score < 80)
				.length;
			const poorCount = results.filter((r) => r.score >= 60 && r.score < 70)
				.length;
			const criticalCount = results.filter((r) => r.score < 60).length;

			console.log("");
			console.log(`📈 Summary:`);
			console.log(`   Total Files: ${results.length}`);
			console.log(`   Average Score: ${avgScore.toFixed(1)}/100`);
			console.log(`   Distribution:`);
			console.log(`     A (90-100): ${excellentCount} files`);
			console.log(`     B (80-89):  ${goodCount} files`);
			console.log(`     C (70-79):  ${fairCount} files`);
			console.log(`     D (60-69):  ${poorCount} files`);
			console.log(`     F (0-59):   ${criticalCount} files`);
			console.log("");

			// 권장 사항
			if (criticalCount > 0) {
				console.log("⚠️  Recommendation: Focus on fixing critical (F grade) documents first.");
			} else if (poorCount > 0) {
				console.log("💡 Recommendation: Improve poor (D grade) documents next.");
			} else if (avgScore >= 90) {
				console.log("🎉 Excellent! All documents are well-maintained.");
			}
		}
	} catch (error) {
		console.error("❌ Batch health check failed:", error);
		process.exit(1);
	}
}
