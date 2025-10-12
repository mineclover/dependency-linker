#!/usr/bin/env node

/**
 * Tree-sitter 성능 분석 테스트 스크립트
 * Jest 환경 문제를 우회하여 Tree-sitter 파싱 성능을 독립적으로 테스트
 */

const Parser = require("tree-sitter");
const TypeScript = require("tree-sitter-typescript");
const Markdown = require("tree-sitter-markdown");
const fs = require("fs");
const path = require("path");

console.log("=== Tree-sitter 성능 분석 테스트 스크립트 ===");
console.log(
	"Tree-sitter version:",
	require("tree-sitter/package.json").version,
);
console.log("Node.js version:", process.version);
console.log("Platform:", process.platform);

// 테스트 파일들
const testFiles = [
	{
		name: "TypeScript Config File",
		path: "src/config/version.ts",
		language: "typescript",
		parser: () => {
			const parser = new Parser();
			parser.setLanguage(TypeScript.typescript);
			return parser;
		},
	},
	{
		name: "TypeScript Main File",
		path: "src/cli/main-simple.ts",
		language: "typescript",
		parser: () => {
			const parser = new Parser();
			parser.setLanguage(TypeScript.typescript);
			return parser;
		},
	},
	// Markdown은 별도 처리로 분리
	// {
	// 	name: "Markdown README",
	// 	path: "README.md",
	// 	language: "markdown",
	// 	parser: () => {
	// 		const parser = new Parser();
	// 		// tree-sitter-markdown는 함수 호출로 언어 객체를 가져와야 함
	// 		if (typeof Markdown === "function") {
	// 			parser.setLanguage(Markdown());
	// 		} else {
	// 			// Markdown 객체는 언어 객체가 아니므로 null 반환하여 fallback 사용
	// 			return null;
	// 		}
	// 		return parser;
	// 	},
	// },
	{
		name: "Package.json",
		path: "package.json",
		language: "json",
		parser: () => {
			// JSON은 Tree-sitter 없이 처리
			return null;
		},
	},
];

// 성능 측정 함수
function measurePerformance(fn, label) {
	const startTime = process.hrtime.bigint();
	const result = fn();
	const endTime = process.hrtime.bigint();
	const duration = Number(endTime - startTime) / 1000000; // ms로 변환

	console.log(`  ${label}: ${duration.toFixed(2)}ms`);
	return { result, duration };
}

// Tree-sitter 파싱 테스트
async function testTreeSitterParsing(testFile) {
	console.log(`\n--- ${testFile.name} ---`);

	if (!fs.existsSync(testFile.path)) {
		console.log(`❌ 파일 없음: ${testFile.path}`);
		return { success: false, error: "File not found" };
	}

	try {
		// 파일 읽기 성능 측정
		const { result: sourceCode, duration: readTime } = measurePerformance(
			() => {
				return fs.readFileSync(testFile.path, "utf-8");
			},
			"파일 읽기",
		);

		console.log(`  파일 크기: ${sourceCode.length} 문자`);
		console.log(`  읽기 시간: ${readTime.toFixed(2)}ms`);

		// JSON 파일은 Tree-sitter 없이 처리
		if (testFile.language === "json") {
			try {
				const parsed = JSON.parse(sourceCode);
				console.log(`✅ JSON 파싱 성공`);
				console.log(`  키 개수: ${Object.keys(parsed).length}`);
				return { success: true, duration: readTime };
			} catch (error) {
				console.log(`❌ JSON 파싱 실패: ${error.message}`);
				return { success: false, error: error.message };
			}
		}

		// Tree-sitter 파싱 성능 측정
		const { result: tree, duration: parseTime } = measurePerformance(() => {
			const parser = testFile.parser();
			if (!parser) {
				// parser가 null이면 Tree-sitter를 사용할 수 없음
				return null;
			}
			return parser.parse(sourceCode);
		}, "Tree-sitter 파싱");

		if (!tree) {
			console.log(
				`❌ 파싱 실패: Tree-sitter를 사용할 수 없습니다 (Fallback parser 사용 권장)`,
			);
			return { success: false, error: "Tree-sitter unavailable" };
		}

		console.log(`  파싱 성공: ${!!tree}`);
		console.log(`  rootNode 존재: ${!!tree?.rootNode}`);
		console.log(`  rootNode 타입: ${tree?.rootNode?.type}`);
		console.log(`  자식 노드 수: ${tree?.rootNode?.childCount}`);
		console.log(`  파싱 오류: ${tree?.rootNode?.hasError}`);

		if (tree?.rootNode) {
			console.log(
				`  시작 위치: ${tree.rootNode.startPosition.row}:${tree.rootNode.startPosition.column}`,
			);
			console.log(
				`  끝 위치: ${tree.rootNode.endPosition.row}:${tree.rootNode.endPosition.column}`,
			);
		}

		// 심볼 추출 성능 측정
		const { result: symbols, duration: symbolTime } = measurePerformance(() => {
			if (!tree?.rootNode) return [];

			const symbols = [];
			const traverse = (node) => {
				if (
					node.type === "class_declaration" ||
					node.type === "function_declaration" ||
					node.type === "interface_declaration" ||
					node.type === "variable_declaration"
				) {
					symbols.push({
						type: node.type,
						name: node.childForFieldName("name")?.text || "unnamed",
						start: node.startPosition,
						end: node.endPosition,
					});
				}

				for (let i = 0; i < node.childCount; i++) {
					traverse(node.child(i));
				}
			};

			traverse(tree.rootNode);
			return symbols;
		}, "심볼 추출");

		console.log(`  추출된 심볼 수: ${symbols.length}`);
		if (symbols.length > 0) {
			console.log(
				`  심볼 예시: ${symbols
					.slice(0, 3)
					.map((s) => `${s.type}:${s.name}`)
					.join(", ")}`,
			);
		}

		const totalTime = readTime + parseTime + symbolTime;
		console.log(`  총 처리 시간: ${totalTime.toFixed(2)}ms`);

		return {
			success: true,
			duration: totalTime,
			symbols: symbols.length,
			hasRootNode: !!tree?.rootNode,
		};
	} catch (error) {
		console.log(`❌ 파싱 실패: ${error.message}`);
		return { success: false, error: error.message };
	}
}

// 메인 실행 함수
async function main() {
	console.log("\n=== Tree-sitter 성능 분석 테스트 시작 ===");

	const results = [];
	let totalDuration = 0;
	let totalSymbols = 0;
	let successCount = 0;

	for (const testFile of testFiles) {
		const result = await testTreeSitterParsing(testFile);
		results.push({
			name: testFile.name,
			path: testFile.path,
			language: testFile.language,
			...result,
		});

		if (result.success) {
			successCount++;
			totalDuration += result.duration || 0;
			totalSymbols += result.symbols || 0;
		}
	}

	// 결과 요약
	console.log("\n=== 성능 분석 결과 요약 ===");
	console.log(`총 테스트 파일: ${results.length}`);
	console.log(`성공: ${successCount}`);
	console.log(`실패: ${results.length - successCount}`);
	console.log(`총 처리 시간: ${totalDuration.toFixed(2)}ms`);
	console.log(`총 추출된 심볼: ${totalSymbols}개`);
	console.log(
		`평균 파일당 시간: ${(totalDuration / results.length).toFixed(2)}ms`,
	);

	if (successCount > 0) {
		console.log(
			`평균 심볼 추출 시간: ${(totalDuration / totalSymbols).toFixed(2)}ms/심볼`,
		);
	}

	// 실패한 테스트 상세 정보
	const failures = results.filter((r) => !r.success);
	if (failures.length > 0) {
		console.log("\n실패한 테스트:");
		failures.forEach((f) => {
			console.log(`  - ${f.name}: ${f.error}`);
		});
	}

	// 성공한 테스트 상세 정보
	const successes = results.filter((r) => r.success);
	if (successes.length > 0) {
		console.log("\n성공한 테스트:");
		successes.forEach((s) => {
			console.log(
				`  ✅ ${s.name}: ${s.duration?.toFixed(2)}ms, ${s.symbols || 0}개 심볼`,
			);
		});
	}

	console.log("\n=== 테스트 완료 ===");

	// 모든 테스트가 성공하면 0, 아니면 1
	const exitCode = failures.length > 0 ? 1 : 0;
	process.exit(exitCode);
}

// 실행
main().catch(console.error);
