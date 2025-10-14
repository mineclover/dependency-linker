/**
 * Fractal Handler Utilities
 */

import * as fs from "node:fs";
import * as path from "node:path";

/**
 * Find all markdown files in directory
 */
export function findMarkdownFiles(
	directory: string,
	recursive: boolean,
): string[] {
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
 * Visualize document relationships as text graph
 */
export function printTextGraph(result: any, localOnly: boolean): void {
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
 * Extract definition from document sections
 */
export function extractDefinition(result: any): string | null {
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
 * Print document tree with hierarchical indentation
 */
export function printTree(node: any, prefix: string, isLast: boolean): void {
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
 * Resolve relative path from source file
 */
export function resolveRelativePath(
	fromFile: string,
	targetPath: string,
): string {
	const fromDir = path.dirname(fromFile);
	return path.resolve(fromDir, targetPath);
}

/**
 * Get grade description
 */
export function getGradeDescription(grade: string): string {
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
