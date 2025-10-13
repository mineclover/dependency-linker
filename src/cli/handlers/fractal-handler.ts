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
 * 핵심 맥락 요약 추출
 * (문서의 가장 중요한 정보만 간결하게 추출)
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

		// FractalDocumentAnalyzer 동적 임포트
		const { FractalDocumentAnalyzer } = await import(
			"../../parsers/markdown/FractalDocumentAnalyzer"
		);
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
 * 정의 추출 헬퍼 함수
 * 첫 자유 텍스트 블록에서 "정의:" 패턴 찾기
 */
function extractDefinition(result: any): string | null {
	// 섹션에서 찾기
	for (const section of result.sections) {
		if (!section.heading.tag) {
			// 태그 없는 섹션 (일반적으로 정의가 있는 곳)
			const content = section.content.trim();

			// "**정의**:" 패턴 찾기
			const defMatch = content.match(/\*\*정의\*\*:\s*(.+?)(?:\n|$)/);
			if (defMatch) {
				return defMatch[1].trim();
			}

			// "정의:" 패턴 찾기
			const defMatch2 = content.match(/정의:\s*(.+?)(?:\n|$)/);
			if (defMatch2) {
				return defMatch2[1].trim();
			}

			// 첫 줄을 정의로 간주 (최대 200자)
			const firstLine = content.split("\n")[0];
			if (firstLine.length > 0 && firstLine.length < 200) {
				return firstLine;
			}
		}
	}

	return null;
}

/**
 * 자유 텍스트 추출 및 출력
 * (정의된 섹션에 속하지 않은 임의의 텍스트)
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

		// FractalHeadingTagParser 동적 임포트
		const { FractalHeadingTagParser } = await import(
			"../../parsers/markdown/FractalHeadingTagParser"
		);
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
 * 섹션 body 추출 및 출력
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

		// FractalHeadingTagParser 동적 임포트
		const { FractalHeadingTagParser } = await import(
			"../../parsers/markdown/FractalHeadingTagParser"
		);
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

/**
 * 문서 트리 탐색 및 요약
 * (루트 문서부터 시작하여 Children 관계를 따라 재귀적으로 탐색)
 */
export async function runDocumentTreeTraversal(
	rootFilePath: string,
	options: {
		maxDepth?: number;
		format?: "text" | "json";
	} = {},
): Promise<void> {
	console.log(`\n🌳 Traversing document tree from: ${rootFilePath}\n`);

	try {
		const maxDepth = options.maxDepth || 10;
		const visited = new Set<string>();
		const tree: any[] = [];

		// FractalDocumentAnalyzer 동적 임포트
		const { FractalDocumentAnalyzer } = await import(
			"../../parsers/markdown/FractalDocumentAnalyzer"
		);
		const analyzer = new FractalDocumentAnalyzer();

		// 재귀 탐색 함수
		async function traverse(
			filePath: string,
			depth: number,
		): Promise<any | null> {
			// 순환 방지
			const absPath = path.resolve(filePath);
			if (visited.has(absPath)) {
				return null;
			}

			// 깊이 제한
			if (depth > maxDepth) {
				return null;
			}

			// 파일 존재 확인
			if (!fs.existsSync(filePath)) {
				return null;
			}

			visited.add(absPath);

			// 파일 읽기 및 분석
			const markdown = fs.readFileSync(filePath, "utf-8");
			const result = await analyzer.analyze(markdown, filePath);

			// 핵심 요약 추출
			const summary = {
				id: result.id,
				type: result.type,
				title: path.basename(filePath, ".md"),
				definition: extractDefinition(result),
				path: filePath,
				depth: depth,
				children: [] as any[],
			};

			// Children 탐색
			for (const child of result.relationships.children) {
				// 상대 경로는 이미 해결되어 있음
				const childPath = child.path;

				// 디렉토리인 경우 README.md로 해석
				let targetPath = childPath;
				if (fs.existsSync(childPath) && fs.statSync(childPath).isDirectory()) {
					targetPath = path.join(childPath, "README.md");
				}

				const childNode = await traverse(targetPath, depth + 1);
				if (childNode) {
					summary.children.push(childNode);
				}
			}

			return summary;
		}

		// 루트부터 탐색 시작
		const treeRoot = await traverse(rootFilePath, 0);

		if (!treeRoot) {
			console.log("❌ Failed to traverse document tree");
			process.exit(1);
		}

		// 출력 포맷
		if (options.format === "json") {
			console.log(JSON.stringify(treeRoot, null, 2));
		} else {
			// 텍스트 트리 출력
			printTree(treeRoot, "", true);
			console.log("");
			console.log(`📊 Summary: ${visited.size} documents traversed`);
		}
	} catch (error) {
		console.error("❌ Document tree traversal failed:", error);
		process.exit(1);
	}
}

/**
 * 트리 구조 출력
 */
function printTree(node: any, prefix: string, isLast: boolean): void {
	// 현재 노드 출력
	const connector = isLast ? "└── " : "├── ";
	const line = prefix + connector;

	console.log(`${line}📄 ${node.id || node.title}`);

	if (node.definition) {
		const defPrefix = prefix + (isLast ? "    " : "│   ");
		console.log(`${defPrefix}💡 ${node.definition}`);
	}

	// Children 출력
	const childPrefix = prefix + (isLast ? "    " : "│   ");
	node.children.forEach((child: any, index: number) => {
		const isLastChild = index === node.children.length - 1;
		printTree(child, childPrefix, isLastChild);
	});
}

/**
 * 상대 경로 해결
 */
function resolveRelativePath(fromFile: string, targetPath: string): string {
	const fromDir = path.dirname(fromFile);
	return path.resolve(fromDir, targetPath);
}

/**
 * 문서 품질 검사
 * Free text 비율, 정의 누락, 깨진 링크 등을 체크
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

		// 분석기 임포트
		const { FractalDocumentAnalyzer } = await import(
			"../../parsers/markdown/FractalDocumentAnalyzer"
		);
		const { FractalHeadingTagParser } = await import(
			"../../parsers/markdown/FractalHeadingTagParser"
		);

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
 * 배치 문서 품질 검사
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

			const { FractalDocumentAnalyzer } = await import(
				"../../parsers/markdown/FractalDocumentAnalyzer"
			);
			const { FractalHeadingTagParser } = await import(
				"../../parsers/markdown/FractalHeadingTagParser"
			);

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

/**
 * Feature-Implementation Traceability Validation
 * 기능 정의 문서와 구현 간의 추적성 검증
 */
export async function runFeatureTraceability(
	featurePath: string,
	options: {
		format?: "text" | "json";
		sourceDir?: string;
		testsDir?: string;
	} = {},
): Promise<void> {
	console.log(`\n🔍 Feature Traceability Report\n`);

	try {
		const { FeatureTraceabilityValidator } = await import(
			"../validators/FeatureTraceabilityValidator"
		);
		const validator = new FeatureTraceabilityValidator();

		// 단일 기능 검증
		const result = await validator.validateFeature(featurePath);

		if (options.format === "json") {
			console.log(JSON.stringify(result, null, 2));
		} else {
			// 텍스트 출력
			console.log(`📄 Feature: ${result.id || path.basename(featurePath)}`);
			console.log(`   File: ${featurePath}`);
			if (result.type) console.log(`   Type: ${result.type}`);
			if (result.status) console.log(`   Status: ${result.status}`);
			console.log("");

			console.log(
				`📊 Traceability Score: ${result.score}/100 (${result.grade} - ${getGradeDescription(result.grade)})`,
			);
			console.log("");

			// Implementation links
			if (result.implementations.length > 0) {
				console.log(`✅ Implementation Links (${result.implementations.length}):`);
				result.implementations.forEach((impl, index) => {
					const statusIcon = impl.exists
						? impl.hasTest
							? "✅"
							: "⚠️ "
						: "❌";
					const implPath = path.relative(process.cwd(), impl.path);

					console.log(`   ${index + 1}. ${statusIcon} ${implPath}`);

					if (impl.symbol) {
						console.log(
							`      - Symbol: ${impl.symbol} ${impl.symbolFound ? "✅" : "❌ (not found)"}`,
						);
					}

					if (!impl.exists) {
						console.log("      - File NOT found");
					} else {
						console.log(`      - File exists: ✅`);
						if (impl.hasTest && impl.testFile) {
							console.log(
								`      - Test coverage: ✅ ${path.relative(process.cwd(), impl.testFile)}`,
							);
						} else {
							console.log("      - Test coverage: ❌ No test file found");
						}
					}
				});
				console.log("");
			} else {
				console.log("❌ No implementation links found\n");
			}

			// Test links
			if (result.tests.length > 0) {
				console.log(`🧪 Test Coverage (${result.tests.length}):`);
				result.tests.forEach((test, index) => {
					const statusIcon = test.exists ? "✅" : "❌";
					const testPath = path.relative(process.cwd(), test.path);
					console.log(`   ${index + 1}. ${statusIcon} ${testPath}`);
				});
				console.log("");
			}

			// Issues
			if (result.issues.length > 0) {
				console.log(`🔍 Issues (${result.issues.length}):`);

				const errors = result.issues.filter((i) => i.severity === "error");
				const warnings = result.issues.filter((i) => i.severity === "warning");
				const infos = result.issues.filter((i) => i.severity === "info");

				if (errors.length > 0) {
					console.log(`   ❌ Errors (${errors.length}):`);
					errors.forEach((issue) => {
						console.log(`      [${issue.category}] ${issue.message}`);
					});
				}

				if (warnings.length > 0) {
					console.log(`   ⚠️  Warnings (${warnings.length}):`);
					warnings.forEach((issue) => {
						console.log(`      [${issue.category}] ${issue.message}`);
					});
				}

				if (infos.length > 0) {
					console.log(`   ℹ️  Info (${infos.length}):`);
					infos.forEach((issue) => {
						console.log(`      [${issue.category}] ${issue.message}`);
					});
				}

				console.log("");
			} else {
				console.log("✅ No issues found!\n");
			}

			// Recommendations
			if (result.score < 90) {
				console.log("💡 Recommendations:");

				if (!result.hasImplementsSection) {
					console.log("   - Add #Implements section with implementation references");
				}

				if (!result.hasTestsSection) {
					console.log("   - Add #Tests section with test file references");
				}

				const untestedImpls = result.implementations.filter((i) => !i.hasTest);
				if (untestedImpls.length > 0) {
					console.log(
						`   - Add test files for ${untestedImpls.length} implementation(s)`,
					);
					untestedImpls.forEach((impl) => {
						const fileName = path.basename(impl.path);
						const testName = fileName.replace(/\.ts$/, ".test.ts");
						console.log(`     → tests/${testName}`);
					});
				}

				console.log("");
			}
		}

		// Exit with error if score is too low
		if (result.score < 60) {
			process.exit(1);
		}
	} catch (error) {
		console.error("❌ Feature traceability check failed:", error);
		process.exit(1);
	}
}

/**
 * Batch Feature Traceability Validation
 * 여러 기능 문서의 추적성 검증
 */
export async function runBatchFeatureTraceability(
	featureDir: string,
	options: {
		format?: "text" | "json";
		sourceDir?: string;
		testsDir?: string;
		matrix?: boolean;
	} = {},
): Promise<void> {
	console.log(`\n🔍 Batch Feature Traceability Report\n`);

	try {
		const { FeatureTraceabilityValidator } = await import(
			"../validators/FeatureTraceabilityValidator"
		);
		const validator = new FeatureTraceabilityValidator();

		// Batch validation
		const features = await validator.validateBatch(featureDir);

		if (options.format === "json") {
			const summary = validator.generateBatchSummary(features);
			console.log(
				JSON.stringify(
					{
						features,
						summary,
					},
					null,
					2,
				),
			);
		} else {
			console.log(`Found ${features.length} feature documents\n`);

			// Sort by score (lowest first)
			features.sort((a, b) => a.score - b.score);

			// Results table
			console.log("📊 Traceability Results:\n");
			console.log("─".repeat(80));
			console.log("Score  Grade  Errors  Warnings  Feature".padEnd(80));
			console.log("─".repeat(80));

			for (const feature of features) {
				const scoreStr = feature.score.toString().padStart(3);
				const gradeStr = feature.grade.padEnd(5);
				const errorCount = feature.issues.filter((i) => i.severity === "error")
					.length;
				const warningCount = feature.issues.filter(
					(i) => i.severity === "warning",
				).length;
				const errorStr = errorCount.toString().padStart(6);
				const warningStr = warningCount.toString().padStart(8);
				const icon = feature.score >= 80 ? "✅" : feature.score >= 60 ? "⚠️ " : "❌";
				const fileName = path.basename(feature.featureDoc);

				console.log(
					`${icon} ${scoreStr}  ${gradeStr}  ${errorStr}  ${warningStr}    ${fileName}`,
				);
			}

			console.log("─".repeat(80));

			// Summary
			const summary = validator.generateBatchSummary(features);

			console.log("");
			console.log("📈 Summary:");
			console.log(`   Total Features: ${summary.totalFeatures}`);
			console.log(`   Average Score: ${summary.averageScore.toFixed(1)}/100`);
			console.log("");
			console.log(`   Implementation Coverage: ${(summary.implementationCoverage * 100).toFixed(1)}% (${features.filter(f => f.implementations.length > 0).length}/${summary.totalFeatures} features)`);
			console.log(
				`   Test Coverage: ${(summary.testCoverage * 100).toFixed(1)}% (${features.reduce((sum, f) => sum + f.implementations.filter(i => i.hasTest).length, 0)}/${features.reduce((sum, f) => sum + f.implementations.length, 0)} implementations)`,
			);
			console.log("");
			console.log("   Distribution:");
			console.log(`     A (90-100): ${summary.gradeDistribution.A} features`);
			console.log(`     B (80-89):  ${summary.gradeDistribution.B} features`);
			console.log(`     C (70-79):  ${summary.gradeDistribution.C} features`);
			console.log(`     D (60-69):  ${summary.gradeDistribution.D} features`);
			console.log(`     F (0-59):   ${summary.gradeDistribution.F} features`);
			console.log("");

			// Orphaned implementations check
			if (options.sourceDir) {
				console.log("🔍 Checking for orphaned implementations...\n");
				const orphaned = await validator.findOrphanedImplementations(
					options.sourceDir,
					features,
				);

				if (orphaned.length > 0) {
					console.log(`⚠️  Orphaned Implementations (${orphaned.length}):`);
					orphaned.forEach((file) => {
						const relativePath = path.relative(process.cwd(), file.file);
						console.log(`   - ${relativePath}`);
						console.log(`     Reason: ${file.reason}`);
					});
					console.log("");
				} else {
					console.log("✅ No orphaned implementations found\n");
				}
			}

			// Traceability matrix
			if (options.matrix) {
				console.log("📊 Feature-Implementation-Test Traceability Matrix\n");
				const matrix = validator.generateTraceabilityMatrix(features);

				console.log("┌─────────────────────────┬────────────────────────┬──────────────────────┐");
				console.log("│ Feature                 │ Implementation         │ Tests                │");
				console.log("├─────────────────────────┼────────────────────────┼──────────────────────┤");

				for (const entry of matrix) {
					const featureName = entry.featureId.substring(0, 23).padEnd(23);
					const implName = path
						.basename(entry.implementation)
						.substring(0, 22)
						.padEnd(22);
					const testStatus = entry.testExists
						? `✅ ${path.basename(entry.testFile || "")}`
						: "❌ (no test)";
					const testName = testStatus.substring(0, 20).padEnd(20);

					console.log(`│ ${featureName} │ ${implName} │ ${testName} │`);
				}

				console.log("└─────────────────────────┴────────────────────────┴──────────────────────┘");
				console.log("");
			}

			// Priority actions
			const criticalFeatures = features.filter((f) => f.score < 60);
			const untestedTotal = features.reduce(
				(sum, f) => sum + f.implementations.filter((i) => !i.hasTest).length,
				0,
			);

			if (criticalFeatures.length > 0 || untestedTotal > 0) {
				console.log("💡 Priority Actions:");

				if (criticalFeatures.length > 0) {
					console.log(
						`   1. Fix ${criticalFeatures.length} critical (F-grade) feature(s)`,
					);
				}

				if (untestedTotal > 0) {
					console.log(`   2. Add tests for ${untestedTotal} untested implementation(s)`);
				}

				if (options.sourceDir) {
					const orphaned = await validator.findOrphanedImplementations(
						options.sourceDir,
						features,
					);
					if (orphaned.length > 0) {
						console.log(
							`   3. Document ${orphaned.length} orphaned implementation(s)`,
						);
					}
				}

				console.log("");
			} else {
				console.log("🎉 Excellent! All features have proper traceability.\n");
			}
		}

		// Exit with error if average score is too low
		const summary = validator.generateBatchSummary(features);
		if (summary.averageScore < 75) {
			process.exit(1);
		}
	} catch (error) {
		console.error("❌ Batch feature traceability check failed:", error);
		process.exit(1);
	}
}

/**
 * Get grade description
 */
function getGradeDescription(grade: string): string {
	switch (grade) {
		case "A":
			return "Full traceability";
		case "B":
			return "Good traceability";
		case "C":
			return "Significant gaps";
		case "D":
			return "Poor traceability";
		case "F":
			return "Critical issues";
		default:
			return "";
	}
}

/**
 * Implementation Coverage Report
 * 구현 파일이 문서에 얼마나 참조되어 있는지 분석 (역방향 추적)
 */
export async function runImplementationCoverageReport(
	sourceDir: string,
	featureDir: string,
	options: {
		format?: "text" | "json";
	} = {},
): Promise<void> {
	console.log(`\n📊 Implementation Coverage Analysis\n`);

	try {
		// Import validators
		const { FeatureTraceabilityValidator } = await import(
			"../validators/FeatureTraceabilityValidator"
		);
		const { ImplementationCoverageAnalyzer } = await import(
			"../validators/ImplementationCoverageAnalyzer"
		);

		const featureValidator = new FeatureTraceabilityValidator();
		const coverageAnalyzer = new ImplementationCoverageAnalyzer();

		// 1. Collect all feature traceability data
		console.log(`📂 Scanning features in: ${featureDir}`);
		const features = await featureValidator.validateBatch(featureDir);
		console.log(`   Found ${features.length} feature documents\n`);

		// 2. Analyze implementation coverage
		console.log(`📂 Scanning implementations in: ${sourceDir}`);
		const coverage = await coverageAnalyzer.analyzeCoverage(
			sourceDir,
			features,
		);
		console.log(`   Found ${coverage.totalFiles} implementation files\n`);

		// 3. Generate report
		if (options.format === "json") {
			console.log(coverageAnalyzer.generateJSONReport(coverage));
		} else {
			console.log(coverageAnalyzer.generateReport(coverage));
		}

		// Exit with warning if coverage is low
		if (coverage.coverageRatio < 0.5) {
			console.log("⚠️  Coverage is below 50% - consider improving documentation");
			process.exit(1);
		}
	} catch (error) {
		console.error("❌ Implementation coverage analysis failed:", error);
		process.exit(1);
	}
}

/**
 * Document-Code Connection Strength Analysis
 * 문서와 코드 간의 양방향 연결 강도 분석 (Forward + Reverse + Balance)
 */
export async function runConnectionStrengthAnalysis(
	sourceDir: string,
	featureDir: string,
	options: {
		format?: "text" | "json";
	} = {},
): Promise<void> {
	console.log(`\n🔗 Document-Code Connection Strength Analysis\n`);

	try {
		// Import validators
		const { FeatureTraceabilityValidator } = await import(
			"../validators/FeatureTraceabilityValidator"
		);
		const { ImplementationCoverageAnalyzer } = await import(
			"../validators/ImplementationCoverageAnalyzer"
		);
		const { DocumentCodeConnectionAnalyzer } = await import(
			"../validators/DocumentCodeConnectionAnalyzer"
		);

		const featureValidator = new FeatureTraceabilityValidator();
		const coverageAnalyzer = new ImplementationCoverageAnalyzer();
		const connectionAnalyzer = new DocumentCodeConnectionAnalyzer();

		// 1. Forward traceability (doc → code)
		console.log(`📂 Phase 1: Forward Traceability (doc → code)`);
		console.log(`   Scanning features in: ${featureDir}`);
		const features = await featureValidator.validateBatch(featureDir);
		console.log(`   Found ${features.length} feature documents\n`);

		// 2. Reverse traceability (code → doc)
		console.log(`📂 Phase 2: Reverse Traceability (code → doc)`);
		console.log(`   Scanning implementations in: ${sourceDir}`);
		const coverage = await coverageAnalyzer.analyzeCoverage(
			sourceDir,
			features,
		);
		console.log(`   Found ${coverage.totalFiles} implementation files\n`);

		// 3. Connection strength analysis
		console.log(`🔗 Phase 3: Connection Strength Analysis`);
		const result = connectionAnalyzer.analyzeConnectionStrength(
			features,
			coverage,
		);
		console.log("   Completed bidirectional analysis\n");

		// 4. Generate report
		if (options.format === "json") {
			console.log(connectionAnalyzer.generateJSONReport(result));
		} else {
			console.log(connectionAnalyzer.generateReport(result));
		}

		// Exit with warning if connection score is low
		if (result.metrics.connectionScore < 60) {
			console.log(
				"⚠️  Connection score is below 60 - consider improving documentation and implementation links",
			);
			process.exit(1);
		}
	} catch (error) {
		console.error("❌ Connection strength analysis failed:", error);
		process.exit(1);
	}
}
