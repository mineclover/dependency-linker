#!/usr/bin/env node

const fs = require("fs");
const path = require("path");

/**
 * API 파일 중복 분석 스크립트
 */

async function analyzeAPIFiles() {
	console.log("🔍 API 파일 중복 분석 시작...\n");

	const apiDir = "src/api";
	const files = fs.readdirSync(apiDir).filter((f) => f.endsWith(".ts"));

	console.log(`📁 총 ${files.length}개 API 파일 발견\n`);

	// 파일별 분석
	const fileAnalysis = new Map();

	for (const file of files) {
		const filePath = path.join(apiDir, file);
		const content = fs.readFileSync(filePath, "utf-8");

		const analysis = {
			name: file,
			path: filePath,
			size: content.length,
			exports: extractExports(content),
			imports: extractImports(content),
			functions: extractFunctions(content),
			interfaces: extractInterfaces(content),
			classes: extractClasses(content),
		};

		fileAnalysis.set(file, analysis);
	}

	// 중복 분석
	console.log("📊 파일별 분석 결과:");
	console.log("=".repeat(80));

	for (const [fileName, analysis] of fileAnalysis) {
		console.log(`\n📄 ${fileName}`);
		console.log(`   크기: ${analysis.size} bytes`);
		console.log(`   Export: ${analysis.exports.length}개`);
		console.log(`   Import: ${analysis.imports.length}개`);
		console.log(`   함수: ${analysis.functions.length}개`);
		console.log(`   인터페이스: ${analysis.interfaces.length}개`);
		console.log(`   클래스: ${analysis.classes.length}개`);

		if (analysis.exports.length > 0) {
			console.log(
				`   Export 목록: ${analysis.exports.slice(0, 3).join(", ")}${analysis.exports.length > 3 ? "..." : ""}`,
			);
		}
	}

	// 중복 패턴 찾기
	console.log("\n🔍 중복 패턴 분석:");
	console.log("=".repeat(80));

	// Single file analysis 관련 파일들
	const singleFileFiles = files.filter((f) => f.includes("single-file"));
	if (singleFileFiles.length > 0) {
		console.log(
			`\n📁 Single File Analysis 관련 파일들 (${singleFileFiles.length}개):`,
		);
		singleFileFiles.forEach((f) => console.log(`   - ${f}`));
	}

	// Graph analysis 관련 파일들
	const graphFiles = files.filter((f) => f.includes("graph"));
	if (graphFiles.length > 0) {
		console.log(`\n📁 Graph Analysis 관련 파일들 (${graphFiles.length}개):`);
		graphFiles.forEach((f) => console.log(`   - ${f}`));
	}

	// RDF 관련 파일들
	const rdfFiles = files.filter((f) => f.includes("rdf"));
	if (rdfFiles.length > 0) {
		console.log(`\n📁 RDF 관련 파일들 (${rdfFiles.length}개):`);
		rdfFiles.forEach((f) => console.log(`   - ${f}`));
	}

	// 통합 권장사항
	console.log("\n💡 통합 권장사항:");
	console.log("=".repeat(80));

	if (singleFileFiles.length > 1) {
		console.log(
			`\n🔄 Single File Analysis 통합 (${singleFileFiles.length}개 → 1개):`,
		);
		console.log(`   - ${singleFileFiles.join(", ")}`);
		console.log(`   → src/api/single-file-analysis.ts (통합)`);
	}

	if (graphFiles.length > 1) {
		console.log(`\n🔄 Graph Analysis 통합 (${graphFiles.length}개 → 1개):`);
		console.log(`   - ${graphFiles.join(", ")}`);
		console.log(`   → src/api/graph-analysis.ts (통합)`);
	}

	if (rdfFiles.length > 1) {
		console.log(`\n🔄 RDF Analysis 통합 (${rdfFiles.length}개 → 1개):`);
		console.log(`   - ${rdfFiles.join(", ")}`);
		console.log(`   → src/api/rdf-analysis.ts (통합)`);
	}

	// 삭제 가능한 파일들
	const deletableFiles = files.filter(
		(f) =>
			f.includes("improved") ||
			f.includes("fixed") ||
			f.includes("simple") ||
			f.includes("advanced") ||
			f.includes("performance"),
	);

	if (deletableFiles.length > 0) {
		console.log(`\n🗑️ 삭제 가능한 파일들 (${deletableFiles.length}개):`);
		deletableFiles.forEach((f) => console.log(`   - ${f}`));
	}
}

function extractExports(content) {
	const exports = [];
	const exportRegex =
		/export\s+(?:default\s+)?(?:function|class|const|let|var|interface|type)\s+(\w+)/g;
	let match;
	while ((match = exportRegex.exec(content)) !== null) {
		exports.push(match[1]);
	}
	return exports;
}

function extractImports(content) {
	const imports = [];
	const importRegex =
		/import\s+(?:{[^}]*}|\*\s+as\s+\w+|\w+)\s+from\s+['"]([^'"]+)['"]/g;
	let match;
	while ((match = importRegex.exec(content)) !== null) {
		imports.push(match[1]);
	}
	return imports;
}

function extractFunctions(content) {
	const functions = [];
	const functionRegex = /(?:export\s+)?(?:async\s+)?function\s+(\w+)/g;
	let match;
	while ((match = functionRegex.exec(content)) !== null) {
		functions.push(match[1]);
	}
	return functions;
}

function extractInterfaces(content) {
	const interfaces = [];
	const interfaceRegex = /(?:export\s+)?interface\s+(\w+)/g;
	let match;
	while ((match = interfaceRegex.exec(content)) !== null) {
		interfaces.push(match[1]);
	}
	return interfaces;
}

function extractClasses(content) {
	const classes = [];
	const classRegex = /(?:export\s+)?class\s+(\w+)/g;
	let match;
	while ((match = classRegex.exec(content)) !== null) {
		classes.push(match[1]);
	}
	return classes;
}

// 스크립트 실행
analyzeAPIFiles().catch(console.error);
