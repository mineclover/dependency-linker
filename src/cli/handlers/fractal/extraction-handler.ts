/**
 * Fractal Document Content Extraction
 */

import * as fs from "node:fs";
import * as path from "node:path";
import { FractalDocumentAnalyzer } from "../../../parsers/markdown/FractalDocumentAnalyzer";
import { FractalHeadingTagParser } from "../../../parsers/markdown/FractalHeadingTagParser";
import { extractDefinition } from "./utils";

/**
 * Extract core summary: ID, type, definition, relationships
 */
export async function runCoreSummaryExtraction(
	filePath: string,
	options: {
		format?: "text" | "json";
	} = {},
): Promise<void> {
	console.log(`\n📋 Extracting core summary from: ${filePath}\n`);

	try {
		// 파일 읽기
		const markdown = fs.readFileSync(filePath, "utf-8");

		const analyzer = new FractalDocumentAnalyzer();

		// 문서 분석
		const result = await analyzer.analyze(markdown, filePath);

		// 핵심 요약 추출
		const summary = {
			id: result.id,
			type: result.type,
			title: path.basename(filePath, ".md"),
			definition: extractDefinition(result),
			parent: result.relationships.parent.map((p) => ({
				title: p.title,
				path: p.path,
			})),
			children: result.relationships.children.map((c) => ({
				title: c.title,
				path: c.path,
			})),
		};

		// 출력 포맷
		if (options.format === "json") {
			console.log(JSON.stringify(summary, null, 2));
		} else {
			// 텍스트 포맷
			console.log(`📄 ${summary.id || summary.title}`);
			if (summary.type) console.log(`   Type: ${summary.type}`);
			console.log("");

			if (summary.definition) {
				console.log("📖 Definition:");
				console.log(`   ${summary.definition}`);
				console.log("");
			}

			if (summary.parent.length > 0) {
				console.log("⬆️  Parent:");
				summary.parent.forEach((p) => {
					console.log(`   - ${p.title}`);
				});
				console.log("");
			}

			if (summary.children.length > 0) {
				console.log("⬇️  Children:");
				summary.children.forEach((c) => {
					console.log(`   - ${c.title}`);
				});
				console.log("");
			}
		}
	} catch (error) {
		console.error("❌ Core summary extraction failed:", error);
		process.exit(1);
	}
}

/**
 * Extract free text blocks outside defined sections
 */
export async function runFreeTextExtraction(
	filePath: string,
	options: {
		format?: "text" | "json";
	} = {},
): Promise<void> {
	console.log(`\n📝 Extracting free text from: ${filePath}\n`);

	try {
		// 파일 읽기
		const markdown = fs.readFileSync(filePath, "utf-8");

		const parser = new FractalHeadingTagParser();

		// 자유 텍스트 추출
		const freeTexts = await parser.extractFreeText(markdown);

		// 출력 포맷
		if (options.format === "json") {
			console.log(JSON.stringify(freeTexts, null, 2));
		} else {
			// 텍스트 포맷
			if (freeTexts.length === 0) {
				console.log("📭 No free text found (all content is in defined sections)");
			} else {
				console.log(`📦 Found ${freeTexts.length} free text block(s)\n`);

				freeTexts.forEach((block, index) => {
					console.log("─".repeat(60));
					console.log(
						`📍 Block ${index + 1}: (Line ${block.startLine}-${block.endLine})`,
					);
					console.log("─".repeat(60));
					console.log(block.content);
					console.log("");
				});
			}
		}
	} catch (error) {
		console.error("❌ Free text extraction failed:", error);
		process.exit(1);
	}
}

/**
 * Extract section bodies by tag
 */
export async function runSectionBodyExtraction(
	filePath: string,
	options: {
		tag?: string;
		contentOnly?: boolean;
		format?: "text" | "json";
	} = {},
): Promise<void> {
	console.log(`\n📖 Extracting section bodies from: ${filePath}\n`);

	try {
		// 파일 읽기
		const markdown = fs.readFileSync(filePath, "utf-8");

		const parser = new FractalHeadingTagParser();

		// 관계 태그 목록 (내용이 아닌 메타데이터)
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

		// 섹션 추출
		let sections: any[];
		if (options.tag) {
			// 특정 태그만 추출
			const section = await parser.extractSectionByTag(markdown, options.tag);
			sections = section ? [section] : [];
		} else {
			// 모든 섹션 추출
			sections = await parser.extractAllSections(markdown);
		}

		// contentOnly 옵션: 관계 태그 제외
		if (options.contentOnly) {
			sections = sections.filter(
				(section) => !relationshipTags.includes(section.heading.tag),
			);
		}

		// 출력 포맷
		if (options.format === "json") {
			console.log(
				JSON.stringify(
					sections.map((section) => ({
						tag: section.heading.tag,
						level: section.heading.level,
						title: section.heading.title,
						content: section.content,
						startLine: section.startLine,
						endLine: section.endLine,
					})),
					null,
					2,
				),
			);
		} else {
			// 텍스트 포맷
			if (sections.length === 0) {
				console.log("📭 No sections found");
			} else {
				console.log(`📦 Found ${sections.length} section(s)\n`);

				sections.forEach((section, index) => {
					console.log("─".repeat(60));
					console.log(
						`📍 Section ${index + 1}: #${section.heading.tag} (Line ${section.startLine}-${section.endLine})`,
					);
					console.log("─".repeat(60));
					console.log(section.content.trim());
					console.log("");
				});
			}
		}
	} catch (error) {
		console.error("❌ Section extraction failed:", error);
		process.exit(1);
	}
}
