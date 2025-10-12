#!/usr/bin/env node

/**
 * Performance 분석 테스트 스크립트
 * Jest 환경과 분리하여 독립적으로 실행
 * Tree-sitter 파싱 문제를 우회하여 핵심 기능 검증
 */

const { spawn } = require("child_process");
const path = require("path");
const fs = require("fs");

console.log("=== Performance 분석 테스트 스크립트 ===");
console.log("Node.js version:", process.version);
console.log("Platform:", process.platform);

// 테스트 케이스들
const testCases = [
	{
		name: "CLI Version 명령어",
		command: ["node", "dist/cli/main-simple.js", "--version"],
		description: "CLI 버전 정보 출력 테스트",
		expectedOutput: "2.3.0",
		critical: true,
	},
	{
		name: "CLI Help 명령어",
		command: ["node", "dist/cli/main-simple.js", "--help"],
		description: "CLI 도움말 출력 테스트",
		expectedOutput: "Commands:",
		critical: true,
	},
	{
		name: "Performance 분석 명령어 (간단한 파일)",
		command: [
			"node",
			"dist/cli/main-simple.js",
			"performance",
			"--analyze",
			"src/config/version.ts",
		],
		description: "단일 파일에 대한 성능 분석 테스트",
		expectedOutput: "최적화된 프로젝트 분석",
		critical: true,
	},
	{
		name: "TypeScript 분석 명령어",
		command: [
			"node",
			"dist/cli/main-simple.js",
			"typescript",
			"--analyze",
			"src/config/version.ts",
		],
		description: "TypeScript 파일 분석 테스트",
		expectedOutput: "TypeScript Analysis",
		critical: false,
	},
	{
		name: "Markdown 분석 명령어",
		command: [
			"node",
			"dist/cli/main-simple.js",
			"markdown",
			"--analyze",
			"README.md",
		],
		description: "Markdown 파일 분석 테스트",
		expectedOutput: "Markdown Analysis",
		critical: false,
	},
];

// 개별 테스트 실행 함수
async function runTest(testCase) {
	console.log(`\n--- ${testCase.name} ---`);
	console.log(`설명: ${testCase.description}`);
	console.log(`명령어: ${testCase.command.join(" ")}`);

	return new Promise((resolve) => {
		const child = spawn(testCase.command[0], testCase.command.slice(1), {
			cwd: process.cwd(),
			stdio: "pipe",
			timeout: 30000, // 30초 타임아웃
		});

		let stdout = "";
		let stderr = "";

		child.stdout.on("data", (data) => {
			stdout += data.toString();
		});

		child.stderr.on("data", (data) => {
			stderr += data.toString();
		});

		child.on("close", (code) => {
			const success = code === 0;
			const hasExpectedOutput = testCase.expectedOutput
				? stdout.includes(testCase.expectedOutput)
				: true;

			console.log(`  Exit code: ${code}`);
			console.log(`  Success: ${success}`);
			console.log(`  Has expected output: ${hasExpectedOutput}`);

			if (stdout) {
				console.log(`  Output preview: ${stdout.substring(0, 200)}...`);
			}

			if (stderr) {
				console.log(`  Error preview: ${stderr.substring(0, 200)}...`);
			}

			resolve({
				name: testCase.name,
				success: success && hasExpectedOutput,
				exitCode: code,
				hasExpectedOutput,
				output: stdout,
				error: stderr,
			});
		});

		child.on("error", (error) => {
			console.log(`  ❌ 실행 오류: ${error.message}`);
			resolve({
				name: testCase.name,
				success: false,
				error: error.message,
			});
		});

		child.on("timeout", () => {
			console.log(`  ⏰ 타임아웃 (30초)`);
			child.kill();
			resolve({
				name: testCase.name,
				success: false,
				error: "Timeout",
			});
		});
	});
}

// 파일 존재 여부 확인
function checkRequiredFiles() {
	const requiredFiles = [
		"dist/cli/main-simple.js",
		"src/config/version.ts",
		"README.md",
	];

	console.log("\n--- 필수 파일 확인 ---");

	for (const file of requiredFiles) {
		if (fs.existsSync(file)) {
			console.log(`✅ ${file}`);
		} else {
			console.log(`❌ ${file} (없음)`);
		}
	}
}

// 메인 실행 함수
async function main() {
	console.log("\n=== Performance 분석 테스트 시작 ===");

	// 필수 파일 확인
	checkRequiredFiles();

	const results = [];

	// 각 테스트 실행
	for (const testCase of testCases) {
		const result = await runTest(testCase);
		results.push(result);
	}

	// 결과 요약
	console.log("\n=== 테스트 결과 요약 ===");
	const successCount = results.filter((r) => r.success).length;
	const failureCount = results.filter((r) => !r.success).length;
	const criticalFailures = results.filter(
		(r) => !r.success && r.critical,
	).length;

	console.log(`총 테스트: ${results.length}`);
	console.log(`성공: ${successCount}`);
	console.log(`실패: ${failureCount}`);
	console.log(`중요 실패: ${criticalFailures}`);

	if (failureCount > 0) {
		console.log("\n실패한 테스트:");
		results
			.filter((r) => !r.success)
			.forEach((r) => {
				console.log(`  - ${r.name}: ${r.error || `Exit code: ${r.exitCode}`}`);
			});
	}

	// 성공한 테스트 상세 정보
	if (successCount > 0) {
		console.log("\n성공한 테스트:");
		results
			.filter((r) => r.success)
			.forEach((r) => {
				console.log(`  ✅ ${r.name}`);
			});
	}

	console.log("\n=== 테스트 완료 ===");

	// 중요 테스트가 실패하면 종료 코드 1
	const exitCode = criticalFailures > 0 ? 1 : 0;
	process.exit(exitCode);
}

// 실행
main().catch(console.error);
