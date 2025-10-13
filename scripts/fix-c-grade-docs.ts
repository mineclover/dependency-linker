#!/usr/bin/env ts-node
/**
 * Fix C-Grade Documents Script
 *
 * Focus on fixing broken links in the 51 C-grade documents identified by health check.
 * Strategy: Remove example/placeholder links that don't exist.
 */

import * as fs from "node:fs";
import * as path from "node:path";

const C_GRADE_DOCS = [
	"core/README.md",
	"core/core-principles.md",
	"core/glossary-system.md",
	"core/glossary.md",
	"core/metadata-annotations-validation.md",
	"core/metadata-annotations.md",
	"core/parser/document-analyzer.md",
	"core/parser/heading-tag-parser.md",
	"core/parser/relationship-config.md",
	"core/parser-implementation.md",
	"core/tags/README.md",
	"core/tags/api.md",
	"core/tags/children.md",
	"core/tags/dependencies.md",
	"core/tags/examples.md",
	"core/tags/implements.md",
	"core/tags/origin.md",
	"core/tags/parent.md",
	"core/tags/references.md",
	"core/tags/requirements.md",
	"core/tags/siblings.md",
	"core/tags/specifications.md",
	"core/tags/tests.md",
	"core/tags/usecases.md",
	"core/tags/validation-rules.md",
	"core/template-guide.md",
	"core/template.md",
	"core/workflow.md",
	"glossary/README.md",
	"glossary/core/fractal-document.md",
	"glossary/core/heading-tag.md",
	"glossary/core/relationship-tag.md",
	"glossary/core/root-document.md",
	"glossary/metadata/relation-annotation.md",
	"glossary/metadata/strength-annotation.md",
	"glossary/metadata/type-annotation.md",
	"glossary/tags/api.md",
	"glossary/tags/children.md",
	"glossary/tags/dependencies.md",
	"glossary/tags/examples.md",
	"glossary/tags/implements.md",
	"glossary/tags/parent.md",
	"glossary/tags/requirements.md",
	"glossary/tags/siblings-after.md",
	"glossary/tags/siblings-before.md",
	"glossary/tags/siblings-related.md",
	"glossary/tags/specifications.md",
	"glossary/tags/tests.md",
	"glossary/tags/usecases.md",
	"glossary/validation/bidirectional-consistency.md",
	"glossary/validation/parent-required.md",
];

interface Fix {
	file: string;
	description: string;
	linesRemoved: number;
}

function analyzeBrokenLinksInFile(filePath: string): {
	brokenLinks: string[];
	validLinks: string[];
} {
	const content = fs.readFileSync(filePath, "utf-8");
	const lines = content.split("\n");
	const fileDir = path.dirname(filePath);

	const brokenLinks: string[] = [];
	const validLinks: string[] = [];

	// Extract links: [text](path)
	const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;

	for (let i = 0; i < lines.length; i++) {
		const line = lines[i];
		let match: RegExpExecArray | null;

		while ((match = linkRegex.exec(line)) !== null) {
			const [, , linkPath] = match;

			// Skip external links
			if (linkPath.startsWith("http://") || linkPath.startsWith("https://")) {
				validLinks.push(linkPath);
				continue;
			}

			// Skip anchors
			if (linkPath.startsWith("#")) {
				validLinks.push(linkPath);
				continue;
			}

			// Resolve relative path
			let targetPath = linkPath;
			if (!path.isAbsolute(targetPath)) {
				targetPath = path.resolve(fileDir, targetPath);
			}

			// Check if exists
			if (fs.existsSync(targetPath)) {
				validLinks.push(linkPath);
			} else {
				brokenLinks.push(`Line ${i + 1}: ${linkPath}`);
			}
		}
	}

	return { brokenLinks, validLinks };
}

function removeExampleLinks(filePath: string, dryRun = false): Fix | null {
	const content = fs.readFileSync(filePath, "utf-8");
	const lines = content.split("\n");
	const newLines: string[] = [];
	let linesRemoved = 0;
	let inExampleSection = false;

	// Patterns to identify example/placeholder lines
	const examplePatterns = [
		/\[.*\]\(\.\/examples?\//,  // ./examples/ or ./example/
		/\[.*\]\(\.\/types\.md/,     // ./types.md (common placeholder)
		/\[.*\]\(\.\/sub-feature\.md/, // ./sub-feature.md
		/\[.*\]\(\.\/parser\.md/,    // ./parser.md (when parser/ exists instead)
		/\[.*\]\(\.\/.*test.*\.ts\)/, // test files
		/\[.*\]\(\.\.\/.*test.*\.ts\)/, // test files in parent
		/\[.*\]\(\/src\//,           // absolute src paths
		/\[.*\]\(\/tests?\//,        // absolute test paths
		/\[.*\]\(\.\.\/concepts\.md/, // common placeholder
		/\[.*\]\(\.\.\/overview\.md/, // unless we're in a subdirectory
		/\[.*\]\(\.\.\/README\.md/,   // ../README.md (check if nextFractal README exists)
	];

	for (let i = 0; i < lines.length; i++) {
		const line = lines[i];

		// Detect example section headers
		if (line.includes("#") && (line.toLowerCase().includes("example") || line.toLowerCase().includes("사용 예시"))) {
			inExampleSection = true;
		} else if (line.match(/^#+\s+/)) {
			// Reset on new section
			inExampleSection = false;
		}

		// Check if line matches example patterns
		let isExampleLine = false;
		if (line.trim().startsWith("*") || line.trim().startsWith("-")) {
			for (const pattern of examplePatterns) {
				if (pattern.test(line)) {
					isExampleLine = true;
					break;
				}
			}
		}

		if (isExampleLine) {
			linesRemoved++;
		} else {
			newLines.push(line);
		}
	}

	if (linesRemoved > 0) {
		if (!dryRun) {
			fs.writeFileSync(filePath, newLines.join("\n"), "utf-8");
		}

		return {
			file: filePath,
			description: `Removed ${linesRemoved} example/placeholder links`,
			linesRemoved,
		};
	}

	return null;
}

async function main() {
	const baseDir = path.join(__dirname, "../docs/nextFractal");
	const dryRun = process.argv.includes("--dry-run");

	console.log("🔍 Analyzing 51 C-grade documents...");
	console.log("Mode:", dryRun ? "DRY RUN" : "LIVE FIX");
	console.log();

	const fixes: Fix[] = [];
	let totalBrokenLinks = 0;
	let totalValidLinks = 0;

	// Analyze each C-grade document
	for (const doc of C_GRADE_DOCS) {
		const filePath = path.join(baseDir, doc);

		if (!fs.existsSync(filePath)) {
			console.log(`⚠️  Skipping ${doc} (file not found)`);
			continue;
		}

		const { brokenLinks, validLinks } = analyzeBrokenLinksInFile(filePath);
		totalBrokenLinks += brokenLinks.length;
		totalValidLinks += validLinks.length;

		if (brokenLinks.length > 0) {
			console.log(`\n📄 ${doc}`);
			console.log(`   Broken: ${brokenLinks.length}, Valid: ${validLinks.length}`);

			// Show first 5 broken links
			for (const link of brokenLinks.slice(0, 5)) {
				console.log(`   ❌ ${link}`);
			}
			if (brokenLinks.length > 5) {
				console.log(`   ... and ${brokenLinks.length - 5} more`);
			}

			// Attempt to fix
			const fix = removeExampleLinks(filePath, dryRun);
			if (fix) {
				fixes.push(fix);
			}
		}
	}

	console.log("\n📊 Summary:");
	console.log(`   Total broken links: ${totalBrokenLinks}`);
	console.log(`   Total valid links: ${totalValidLinks}`);
	console.log(`   Files with fixes: ${fixes.length}`);
	console.log(`   Lines removed: ${fixes.reduce((sum, f) => sum + f.linesRemoved, 0)}`);

	if (fixes.length > 0) {
		console.log("\n🔧 Fixes applied:");
		for (const fix of fixes) {
			console.log(`   ✅ ${path.relative(baseDir, fix.file)}: ${fix.description}`);
		}
	}

	if (dryRun) {
		console.log("\n💡 Run without --dry-run to apply fixes");
	} else {
		console.log("\n✅ Fixes applied! Run health check to verify:");
		console.log("   npm run build && node dist/cli/main-simple.js fractal --batch-health docs/nextFractal --recursive");
	}
}

main().catch((error) => {
	console.error("❌ Error:", error);
	process.exit(1);
});
