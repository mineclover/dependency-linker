#!/usr/bin/env node

/**
 * 버전 업데이트 스크립트
 * src/config/version.ts의 버전 정보를 기반으로 모든 관련 파일을 자동 업데이트
 */

const fs = require("fs");
const path = require("path");

// src/config/version.ts에서 버전 정보 읽기
function getVersionFromConfig() {
	const versionPath = path.join(__dirname, "../src/config/version.ts");
	const content = fs.readFileSync(versionPath, "utf8");

	// VERSION_INFO 객체에서 버전 정보 추출
	const majorMatch = content.match(/major:\s*(\d+)/);
	const minorMatch = content.match(/minor:\s*(\d+)/);
	const patchMatch = content.match(/patch:\s*(\d+)/);
	const prereleaseMatch = content.match(/prerelease:\s*([^,\s]+)/);
	const buildMatch = content.match(/build:\s*([^,\s]+)/);

	const major = majorMatch ? parseInt(majorMatch[1]) : 0;
	const minor = minorMatch ? parseInt(minorMatch[1]) : 0;
	const patch = patchMatch ? parseInt(patchMatch[1]) : 0;
	const prerelease =
		prereleaseMatch && prereleaseMatch[1] !== "undefined"
			? prereleaseMatch[1]
			: undefined;
	const build =
		buildMatch && buildMatch[1] !== "undefined" ? buildMatch[1] : undefined;

	let version = `${major}.${minor}.${patch}`;
	if (prerelease) {
		version += `-${prerelease}`;
	}
	if (build) {
		version += `+${build}`;
	}

	return { major, minor, patch, prerelease, build, version };
}

// package.json 업데이트
function updatePackageJson(version) {
	const packagePath = path.join(__dirname, "../package.json");
	const content = fs.readFileSync(packagePath, "utf8");
	const updated = content.replace(
		/"version":\s*"[^"]*"/,
		`"version": "${version}"`,
	);
	fs.writeFileSync(packagePath, updated);
	console.log(`✅ package.json 업데이트: ${version}`);
}

// 테스트 파일들 업데이트
function updateTestFiles(version) {
	const testFiles = [
		"tests/cli/cli-working-commands.test.ts",
		"test-optimization-performance.js",
		"scripts/test-standalone/cli-integration-test.js",
	];

	testFiles.forEach((filePath) => {
		const fullPath = path.join(__dirname, "..", filePath);
		if (fs.existsSync(fullPath)) {
			let content = fs.readFileSync(fullPath, "utf8");

			// 다양한 패턴으로 버전 문자열 찾아서 교체
			const patterns = [
				/"2\.\d+\.\d+"/g,
				/'2\.\d+\.\d+'/g,
				/2\.\d+\.\d+/g,
				/expectedOutput:\s*"2\.\d+\.\d+"/g,
				/expected:\s*"2\.\d+\.\d+"/g,
			];

			patterns.forEach((pattern) => {
				content = content.replace(pattern, (match) => {
					if (match.includes('"')) {
						return `"${version}"`;
					} else if (match.includes("'")) {
						return `'${version}'`;
					} else {
						return version;
					}
				});
			});

			fs.writeFileSync(fullPath, content);
			console.log(`✅ ${filePath} 업데이트: ${version}`);
		}
	});
}

// README.md의 버전 정보 업데이트
function updateReadme(version) {
	const readmePath = path.join(__dirname, "../README.md");
	if (fs.existsSync(readmePath)) {
		let content = fs.readFileSync(readmePath, "utf8");

		// 버전 정보 패턴 찾아서 교체
		const versionPattern = /version\s*[=:]\s*["']?2\.\d+\.\d+["']?/gi;
		content = content.replace(versionPattern, `version = "${version}"`);

		fs.writeFileSync(readmePath, content);
		console.log(`✅ README.md 업데이트: ${version}`);
	}
}

// 메인 실행 함수
function main() {
	console.log("🚀 버전 업데이트 시작...\n");

	try {
		const versionInfo = getVersionFromConfig();
		console.log(`📋 현재 버전 정보:`);
		console.log(`   버전: ${versionInfo.version}`);
		console.log(`   Major: ${versionInfo.major}`);
		console.log(`   Minor: ${versionInfo.minor}`);
		console.log(`   Patch: ${versionInfo.patch}`);
		if (versionInfo.prerelease) {
			console.log(`   Prerelease: ${versionInfo.prerelease}`);
		}
		if (versionInfo.build) {
			console.log(`   Build: ${versionInfo.build}`);
		}
		console.log();

		// 파일들 업데이트
		updatePackageJson(versionInfo.version);
		updateTestFiles(versionInfo.version);
		updateReadme(versionInfo.version);

		console.log("\n🎉 버전 업데이트 완료!");
		console.log(`📦 새 버전: ${versionInfo.version}`);
		console.log("\n💡 다음 단계:");
		console.log("   1. npm run build");
		console.log("   2. npm test");
		console.log(
			'   3. git add . && git commit -m "chore: bump version to ' +
				versionInfo.version +
				'"',
		);
		console.log("   4. git tag v" + versionInfo.version);
		console.log("   5. git push && git push --tags");
	} catch (error) {
		console.error("❌ 버전 업데이트 실패:", error.message);
		process.exit(1);
	}
}

// 스크립트 실행
if (require.main === module) {
	main();
}

module.exports = {
	getVersionFromConfig,
	updatePackageJson,
	updateTestFiles,
	updateReadme,
};
