/**
 * Fractal Document Visualization
 */

import * as fs from "node:fs";
import * as path from "node:path";
import { FractalDocumentAnalyzer } from "../../../parsers/markdown/FractalDocumentAnalyzer";
import { printTextGraph, printTree, extractDefinition } from "./utils";

/**
 * Visualize document relationship graph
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
 * Traverse document tree following Children relationships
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
