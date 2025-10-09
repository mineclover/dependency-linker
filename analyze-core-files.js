#!/usr/bin/env node

const fs = require("fs");
const path = require("path");

/**
 * 핵심 파일 분석 및 최적화 대상 선정 스크립트
 */

async function analyzeCoreFiles() {
	console.log("🔍 핵심 파일 분석 시작...\n");

	// 핵심 디렉토리들
	const coreDirs = ["src/core", "src/database", "src/cli", "src/parsers"];

	const allFiles = [];

	for (const dir of coreDirs) {
		if (fs.existsSync(dir)) {
			const files = getFilesRecursively(dir);
			allFiles.push(...files);
		}
	}

	console.log(`📁 총 ${allFiles.length}개 핵심 파일 발견\n`);

	// 파일별 분석
	const fileAnalysis = new Map();

	for (const file of allFiles) {
		const filePath = path.join(file, "");
		const content = fs.readFileSync(filePath, "utf-8");

		const analysis = {
			name: path.basename(file),
			path: file,
			size: content.length,
			lines: content.split("\n").length,
			exports: extractExports(content),
			imports: extractImports(content),
			functions: extractFunctions(content),
			classes: extractClasses(content),
			interfaces: extractInterfaces(content),
			complexity: calculateComplexity(content),
			dependencies: extractDependencies(content),
			isCore: isCoreFile(file),
			priority: calculatePriority(file, content),
		};

		fileAnalysis.set(file, analysis);
	}

	// 우선순위별 정렬
	const sortedFiles = Array.from(fileAnalysis.entries()).sort(
		(a, b) => b[1].priority - a[1].priority,
	);

	console.log("📊 핵심 파일 분석 결과:");
	console.log("=".repeat(80));

	// 상위 20개 파일 표시
	for (let i = 0; i < Math.min(20, sortedFiles.length); i++) {
		const [filePath, analysis] = sortedFiles[i];
		console.log(`\n${i + 1}. 📄 ${analysis.name}`);
		console.log(`   경로: ${filePath}`);
		console.log(`   크기: ${analysis.size} bytes (${analysis.lines} lines)`);
		console.log(`   복잡도: ${analysis.complexity}`);
		console.log(`   우선순위: ${analysis.priority}`);
		console.log(`   Export: ${analysis.exports.length}개`);
		console.log(`   Import: ${analysis.imports.length}개`);
		console.log(`   함수: ${analysis.functions.length}개`);
		console.log(`   클래스: ${analysis.classes.length}개`);
		console.log(`   인터페이스: ${analysis.interfaces.length}개`);
		console.log(`   의존성: ${analysis.dependencies.length}개`);
		console.log(`   핵심 파일: ${analysis.isCore ? "✅" : "❌"}`);
	}

	// 최적화 대상 15개 선정
	console.log("\n🎯 최적화 대상 15개 파일:");
	console.log("=".repeat(80));

	const optimizationTargets = sortedFiles.slice(0, 15);

	for (let i = 0; i < optimizationTargets.length; i++) {
		const [filePath, analysis] = optimizationTargets[i];
		console.log(`\n${i + 1}. ${analysis.name}`);
		console.log(`   경로: ${filePath}`);
		console.log(`   우선순위: ${analysis.priority}`);
		console.log(`   복잡도: ${analysis.complexity}`);
		console.log(`   개선 포인트:`);

		if (analysis.complexity > 50) {
			console.log(`     - 복잡도 감소 필요 (현재: ${analysis.complexity})`);
		}
		if (analysis.dependencies.length > 10) {
			console.log(
				`     - 의존성 정리 필요 (현재: ${analysis.dependencies.length}개)`,
			);
		}
		if (analysis.functions.length > 20) {
			console.log(
				`     - 함수 분리 고려 (현재: ${analysis.functions.length}개)`,
			);
		}
		if (analysis.size > 10000) {
			console.log(
				`     - 파일 크기 최적화 필요 (현재: ${analysis.size} bytes)`,
			);
		}
	}

	// 최적화 전략
	console.log("\n💡 최적화 전략:");
	console.log("=".repeat(80));
	console.log("1. **복잡도 감소**: 복잡한 함수들을 작은 단위로 분리");
	console.log("2. **의존성 정리**: 불필요한 import 제거 및 최적화");
	console.log("3. **성능 개선**: 비효율적인 코드 패턴 개선");
	console.log("4. **타입 안전성**: any 타입 제거 및 명시적 타입 지정");
	console.log("5. **코드 중복 제거**: 공통 로직 추출 및 재사용");
}

function getFilesRecursively(dir) {
	const files = [];
	const items = fs.readdirSync(dir);

	for (const item of items) {
		const fullPath = path.join(dir, item);
		const stat = fs.statSync(fullPath);

		if (stat.isDirectory()) {
			files.push(...getFilesRecursively(fullPath));
		} else if (item.endsWith(".ts") && !item.endsWith(".d.ts")) {
			files.push(fullPath);
		}
	}

	return files;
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

function extractClasses(content) {
	const classes = [];
	const classRegex = /(?:export\s+)?class\s+(\w+)/g;
	let match;
	while ((match = classRegex.exec(content)) !== null) {
		classes.push(match[1]);
	}
	return classes;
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

function calculateComplexity(content) {
	let complexity = 0;

	// 순환 복잡도 계산 (간단한 버전)
	const ifRegex = /if\s*\(/g;
	const whileRegex = /while\s*\(/g;
	const forRegex = /for\s*\(/g;
	const switchRegex = /switch\s*\(/g;
	const catchRegex = /catch\s*\(/g;
	const ternaryRegex = /\?.*:/g;

	complexity += (content.match(ifRegex) || []).length;
	complexity += (content.match(whileRegex) || []).length;
	complexity += (content.match(forRegex) || []).length;
	complexity += (content.match(switchRegex) || []).length;
	complexity += (content.match(catchRegex) || []).length;
	complexity += (content.match(ternaryRegex) || []).length;

	return complexity;
}

function extractDependencies(content) {
	const dependencies = [];
	const importRegex =
		/import\s+(?:{[^}]*}|\*\s+as\s+\w+|\w+)\s+from\s+['"]([^'"]+)['"]/g;
	let match;
	while ((match = importRegex.exec(content)) !== null) {
		dependencies.push(match[1]);
	}
	return dependencies;
}

function isCoreFile(filePath) {
	const corePatterns = [
		"GraphDatabase",
		"RDFIntegratedGraphDatabase",
		"QueryEngine",
		"Parser",
		"Analyzer",
		"Handler",
		"Manager",
		"Engine",
	];

	return corePatterns.some((pattern) => filePath.includes(pattern));
}

function calculatePriority(filePath, content) {
	let priority = 0;

	// 파일 크기 (큰 파일일수록 높은 우선순위)
	priority += Math.min(content.length / 1000, 50);

	// 복잡도
	priority += calculateComplexity(content);

	// 핵심 파일 여부
	if (isCoreFile(filePath)) {
		priority += 30;
	}

	// 의존성 수
	const dependencies = extractDependencies(content);
	priority += Math.min(dependencies.length, 20);

	// Export 수
	const exports = extractExports(content);
	priority += Math.min(exports.length, 15);

	return Math.round(priority);
}

// 스크립트 실행
analyzeCoreFiles().catch(console.error);
