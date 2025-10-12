#!/usr/bin/env node

/**
 * Markdown 파싱 전용 테스트 스크립트
 * Tree-sitter와 Fallback 파서 모두 테스트
 */

const fs = require("fs");
const path = require("path");

console.log("=== Markdown 파싱 전용 테스트 스크립트 ===");
console.log("Node.js version:", process.version);
console.log("Platform:", process.platform);

// 성능 측정 함수
function measurePerformance(fn, operation) {
	const start = process.hrtime.bigint();
	const result = fn();
	const end = process.hrtime.bigint();
	const duration = Number(end - start) / 1000000; // ms로 변환
	return { result, duration };
}

// Markdown 파일들
const markdownFiles = [
	{
		name: "README.md",
		path: "README.md",
	},
	{
		name: "docs/README.md",
		path: "docs/README.md",
	},
	{
		name: "docs/01-getting-started/README.md",
		path: "docs/01-getting-started/README.md",
	},
];

// Tree-sitter Markdown 파서 테스트
async function testTreeSitterMarkdown() {
	console.log("\n=== Tree-sitter Markdown 파서 테스트 ===");

	try {
		const Parser = require("tree-sitter");
		const Markdown = require("tree-sitter-markdown");

		console.log("Tree-sitter Markdown 패키지 로드 성공");
		console.log("Markdown 객체 타입:", typeof Markdown);
		console.log("Markdown 객체 키:", Object.keys(Markdown));

		// 언어 객체 확인
		let language = null;
		if (typeof Markdown === "function") {
			language = Markdown();
			console.log("✅ 함수 호출로 언어 객체 획득");
		} else if (Markdown.markdown) {
			language = Markdown.markdown;
			console.log("✅ markdown 속성으로 언어 객체 획득");
		} else {
			console.log("❌ 언어 객체를 찾을 수 없음");
			return false;
		}

		if (!language) {
			console.log("❌ 언어 객체가 null");
			return false;
		}

		console.log("언어 객체 타입:", typeof language);
		console.log("언어 객체 키:", Object.keys(language));

		// 파서 생성 및 테스트
		const parser = new Parser();
		parser.setLanguage(language);
		console.log("✅ 파서 생성 및 언어 설정 성공");

		// 간단한 마크다운 파싱 테스트
		const testMarkdown = "# Test\n\nThis is a **test** markdown.";
		const tree = parser.parse(testMarkdown);

		if (tree && tree.rootNode) {
			console.log("✅ 파싱 성공");
			console.log("  rootNode 타입:", tree.rootNode.type);
			console.log("  자식 노드 수:", tree.rootNode.childCount);
			console.log("  파싱 오류:", tree.rootNode.hasError);
			return true;
		} else {
			console.log("❌ 파싱 실패");
			return false;
		}
	} catch (error) {
		console.log("❌ Tree-sitter Markdown 테스트 실패:", error.message);
		return false;
	}
}

// Fallback Markdown 파서 테스트
function testFallbackMarkdown() {
	console.log("\n=== Fallback Markdown 파서 테스트 ===");

	try {
		// 간단한 정규식 기반 마크다운 파서
		const testMarkdown =
			"# Test\n\nThis is a **test** markdown with [link](url).";

		const { result: parsed, duration } = measurePerformance(() => {
			const headings = [];
			const links = [];
			const bold = [];

			// 헤딩 추출
			const headingRegex = /^(#{1,6})\s+(.+)$/gm;
			let match;
			while ((match = headingRegex.exec(testMarkdown)) !== null) {
				headings.push({
					level: match[1].length,
					text: match[2].trim(),
				});
			}

			// 링크 추출
			const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
			while ((match = linkRegex.exec(testMarkdown)) !== null) {
				links.push({
					text: match[1],
					url: match[2],
				});
			}

			// 볼드 텍스트 추출
			const boldRegex = /\*\*([^*]+)\*\*/g;
			while ((match = boldRegex.exec(testMarkdown)) !== null) {
				bold.push(match[1]);
			}

			return { headings, links, bold };
		}, "Fallback 파싱");

		console.log(`✅ Fallback 파싱 성공 (${duration.toFixed(2)}ms)`);
		console.log("  추출된 헤딩:", parsed.headings.length);
		console.log("  추출된 링크:", parsed.links.length);
		console.log("  추출된 볼드:", parsed.bold.length);

		return true;
	} catch (error) {
		console.log("❌ Fallback 파싱 실패:", error.message);
		return false;
	}
}

// 실제 파일 테스트
async function testRealMarkdownFiles() {
	console.log("\n=== 실제 Markdown 파일 테스트 ===");

	let successCount = 0;
	let totalCount = 0;

	for (const file of markdownFiles) {
		totalCount++;
		console.log(`\n--- ${file.name} ---`);

		try {
			if (!fs.existsSync(file.path)) {
				console.log(`❌ 파일이 존재하지 않음: ${file.path}`);
				continue;
			}

			const { result: content, duration: readTime } = measurePerformance(() => {
				return fs.readFileSync(file.path, "utf8");
			}, "파일 읽기");

			console.log(`  파일 크기: ${content.length} 문자`);
			console.log(`  읽기 시간: ${readTime.toFixed(2)}ms`);

			// Fallback 파서로 분석
			const { result: analysis, duration: parseTime } = measurePerformance(
				() => {
					const headings = [];
					const links = [];
					const images = [];

					// 헤딩 추출
					const headingRegex = /^(#{1,6})\s+(.+)$/gm;
					let match;
					while ((match = headingRegex.exec(content)) !== null) {
						headings.push({
							level: match[1].length,
							text: match[2].trim(),
						});
					}

					// 링크 추출
					const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
					while ((match = linkRegex.exec(content)) !== null) {
						links.push({
							text: match[1],
							url: match[2],
						});
					}

					// 이미지 추출
					const imageRegex = /!\[([^\]]*)\]\(([^)]+)\)/g;
					while ((match = imageRegex.exec(content)) !== null) {
						images.push({
							alt: match[1],
							src: match[2],
						});
					}

					return { headings, links, images };
				},
				"Fallback 파싱",
			);

			console.log(`✅ 분석 완료 (${parseTime.toFixed(2)}ms)`);
			console.log(`  헤딩: ${analysis.headings.length}개`);
			console.log(`  링크: ${analysis.links.length}개`);
			console.log(`  이미지: ${analysis.images.length}개`);

			successCount++;
		} catch (error) {
			console.log(`❌ 파일 처리 실패: ${error.message}`);
		}
	}

	console.log(`\n=== 실제 파일 테스트 결과 ===`);
	console.log(`총 파일: ${totalCount}개`);
	console.log(`성공: ${successCount}개`);
	console.log(`실패: ${totalCount - successCount}개`);

	return successCount === totalCount;
}

// 메인 테스트 실행
async function runMarkdownTests() {
	console.log("\n=== Markdown 파싱 테스트 시작 ===");

	const results = {
		treeSitter: false,
		fallback: false,
		realFiles: false,
	};

	// Tree-sitter 테스트
	results.treeSitter = await testTreeSitterMarkdown();

	// Fallback 테스트
	results.fallback = testFallbackMarkdown();

	// 실제 파일 테스트
	results.realFiles = await testRealMarkdownFiles();

	// 결과 요약
	console.log("\n=== 테스트 결과 요약 ===");
	console.log(
		`Tree-sitter 파서: ${results.treeSitter ? "✅ 성공" : "❌ 실패"}`,
	);
	console.log(`Fallback 파서: ${results.fallback ? "✅ 성공" : "❌ 실패"}`);
	console.log(`실제 파일 테스트: ${results.realFiles ? "✅ 성공" : "❌ 실패"}`);

	const allSuccess =
		results.treeSitter && results.fallback && results.realFiles;
	console.log(
		`\n전체 결과: ${allSuccess ? "✅ 모든 테스트 성공" : "❌ 일부 테스트 실패"}`,
	);

	return allSuccess;
}

// 스크립트 실행
if (require.main === module) {
	runMarkdownTests()
		.then((success) => {
			process.exit(success ? 0 : 1);
		})
		.catch((error) => {
			console.error("❌ 테스트 실행 중 오류:", error);
			process.exit(1);
		});
}

module.exports = { runMarkdownTests };
