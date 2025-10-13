#!/usr/bin/env ts-node
/**
 * Fix Broken Links Script
 *
 * Analyzes all C-grade documents and fixes broken links:
 * 1. Directory links → add /README.md
 * 2. Non-existent files → report for manual review
 */

import * as fs from "node:fs";
import * as path from "node:path";

interface BrokenLink {
	file: string;
	line: number;
	linkText: string;
	linkPath: string;
	reason: "directory" | "not-found";
	suggestedFix?: string;
}

interface AnalysisResult {
	totalFiles: number;
	totalBrokenLinks: number;
	directoryLinks: BrokenLink[];
	notFoundLinks: BrokenLink[];
}

/**
 * Find all markdown files recursively
 */
function findMarkdownFiles(dir: string): string[] {
	const results: string[] = [];

	const items = fs.readdirSync(dir);
	for (const item of items) {
		const fullPath = path.join(dir, item);
		const stat = fs.statSync(fullPath);

		if (stat.isDirectory()) {
			results.push(...findMarkdownFiles(fullPath));
		} else if (item.endsWith(".md")) {
			results.push(fullPath);
		}
	}

	return results;
}

/**
 * Extract markdown links from content
 */
function extractLinks(content: string): Array<{
	text: string;
	path: string;
	line: number;
}> {
	const links: Array<{ text: string; path: string; line: number }> = [];
	const lines = content.split("\n");

	// Match markdown links: [text](path)
	const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;

	for (let i = 0; i < lines.length; i++) {
		const line = lines[i];
		let match: RegExpExecArray | null;

		while ((match = linkRegex.exec(line)) !== null) {
			const [, text, linkPath] = match;

			// Skip external links
			if (linkPath.startsWith("http://") || linkPath.startsWith("https://")) {
				continue;
			}

			// Skip anchors
			if (linkPath.startsWith("#")) {
				continue;
			}

			links.push({
				text,
				path: linkPath,
				line: i + 1,
			});
		}
	}

	return links;
}

/**
 * Analyze broken links in a file
 */
function analyzeFile(filePath: string): BrokenLink[] {
	const brokenLinks: BrokenLink[] = [];
	const content = fs.readFileSync(filePath, "utf-8");
	const links = extractLinks(content);
	const fileDir = path.dirname(filePath);

	for (const link of links) {
		// Resolve relative path
		let targetPath = link.path;
		if (!path.isAbsolute(targetPath)) {
			targetPath = path.resolve(fileDir, targetPath);
		}

		// Check if exists
		if (!fs.existsSync(targetPath)) {
			// Check if it's a directory (common mistake)
			if (fs.existsSync(targetPath) && fs.statSync(targetPath).isDirectory()) {
				const readmePath = path.join(targetPath, "README.md");
				brokenLinks.push({
					file: filePath,
					line: link.line,
					linkText: link.text,
					linkPath: link.path,
					reason: "directory",
					suggestedFix: `${link.path}/README.md`,
				});
			} else {
				brokenLinks.push({
					file: filePath,
					line: link.line,
					linkText: link.text,
					linkPath: link.path,
					reason: "not-found",
				});
			}
		}
	}

	return brokenLinks;
}

/**
 * Analyze all files and categorize broken links
 */
function analyzeBrokenLinks(docsDir: string): AnalysisResult {
	const files = findMarkdownFiles(docsDir);
	const result: AnalysisResult = {
		totalFiles: files.length,
		totalBrokenLinks: 0,
		directoryLinks: [],
		notFoundLinks: [],
	};

	for (const file of files) {
		const brokenLinks = analyzeFile(file);

		for (const link of brokenLinks) {
			result.totalBrokenLinks++;

			if (link.reason === "directory") {
				result.directoryLinks.push(link);
			} else {
				result.notFoundLinks.push(link);
			}
		}
	}

	return result;
}

/**
 * Fix directory links by adding /README.md
 */
function fixDirectoryLinks(links: BrokenLink[], dryRun = false): number {
	const fileChanges = new Map<string, string>();
	let fixedCount = 0;

	// Group links by file
	for (const link of links) {
		if (!fileChanges.has(link.file)) {
			fileChanges.set(link.file, fs.readFileSync(link.file, "utf-8"));
		}

		let content = fileChanges.get(link.file)!;

		// Replace the link
		const oldLink = `](${link.linkPath})`;
		const newLink = `](${link.suggestedFix})`;

		if (content.includes(oldLink)) {
			content = content.replace(oldLink, newLink);
			fileChanges.set(link.file, content);
			fixedCount++;
		}
	}

	// Write changes
	if (!dryRun) {
		for (const [file, content] of fileChanges) {
			fs.writeFileSync(file, content, "utf-8");
		}
	}

	return fixedCount;
}

/**
 * Main execution
 */
async function main() {
	const docsDir = path.join(__dirname, "../docs/nextFractal");
	const dryRun = process.argv.includes("--dry-run");

	console.log("🔍 Analyzing broken links in:", docsDir);
	console.log("Mode:", dryRun ? "DRY RUN" : "LIVE FIX");
	console.log();

	// Analyze
	const result = analyzeBrokenLinks(docsDir);

	console.log("📊 Analysis Results:");
	console.log(`   Total files: ${result.totalFiles}`);
	console.log(`   Total broken links: ${result.totalBrokenLinks}`);
	console.log(`   Directory links (auto-fixable): ${result.directoryLinks.length}`);
	console.log(`   Not found links (manual review): ${result.notFoundLinks.length}`);
	console.log();

	// Fix directory links
	if (result.directoryLinks.length > 0) {
		console.log("🔧 Fixing directory links...");
		const fixed = fixDirectoryLinks(result.directoryLinks, dryRun);
		console.log(`   Fixed: ${fixed} links`);
		console.log();
	}

	// Report not-found links
	if (result.notFoundLinks.length > 0) {
		console.log("⚠️  Links requiring manual review:");
		console.log();

		// Group by file
		const byFile = new Map<string, BrokenLink[]>();
		for (const link of result.notFoundLinks) {
			if (!byFile.has(link.file)) {
				byFile.set(link.file, []);
			}
			byFile.get(link.file)!.push(link);
		}

		for (const [file, links] of byFile) {
			const relativePath = path.relative(docsDir, file);
			console.log(`   📄 ${relativePath}`);
			for (const link of links) {
				console.log(`      Line ${link.line}: [${link.linkText}](${link.linkPath})`);
			}
			console.log();
		}
	}

	// Summary
	console.log("✅ Analysis complete!");
	if (dryRun) {
		console.log("   Run without --dry-run to apply fixes");
	} else {
		console.log("   Changes written to files");
		console.log("   Run health check to verify: npm run build && node dist/cli/main-simple.js fractal --batch-health docs/nextFractal --recursive");
	}
}

main().catch((error) => {
	console.error("❌ Error:", error);
	process.exit(1);
});
