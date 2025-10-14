#!/usr/bin/env node
/**
 * Fractal Document Migration CLI
 * 프랙탈 문서 이동 및 경로 자동 보정
 */

import { FractalDocumentMigrator } from "../src/parsers/markdown/FractalDocumentMigrator";
import * as path from "node:path";
import * as fs from "node:fs";

interface MigrationArgs {
	source: string;
	target: string;
	dryRun: boolean;
	noBackup: boolean;
	updateReferences: boolean;
	projectRoot: string;
	folder: boolean;
}

function parseArgs(): MigrationArgs | null {
	const args = process.argv.slice(2);

	if (args.length === 0 || args.includes("--help") || args.includes("-h")) {
		printHelp();
		return null;
	}

	let source = "";
	let target = "";
	let dryRun = false;
	let noBackup = false;
	let updateReferences = true;
	let projectRoot = process.cwd();
	let folder = false;

	for (let i = 0; i < args.length; i++) {
		const arg = args[i];

		switch (arg) {
			case "--dry-run":
			case "-d":
				dryRun = true;
				break;
			case "--no-backup":
				noBackup = true;
				break;
			case "--no-update-refs":
				updateReferences = false;
				break;
			case "--project-root":
			case "-p":
				projectRoot = args[++i];
				break;
			case "--folder":
			case "-f":
				folder = true;
				break;
			default:
				if (!source) {
					source = arg;
				} else if (!target) {
					target = arg;
				}
				break;
		}
	}

	if (!source || !target) {
		console.error("❌ Error: Both source and target paths are required\n");
		printHelp();
		return null;
	}

	return {
		source,
		target,
		dryRun,
		noBackup,
		updateReferences,
		projectRoot,
		folder,
	};
}

function printHelp(): void {
	console.log(`
Fractal Document Migration Tool

USAGE:
  fractal-migrate <source> <target> [options]

ARGUMENTS:
  <source>    Source file or folder path
  <target>    Target file or folder path

OPTIONS:
  -d, --dry-run           Preview changes without executing (default: false)
  -f, --folder            Migrate entire folder recursively (default: false)
  --no-backup             Don't create backup file (default: creates .backup)
  --no-update-refs        Don't update referencing documents (default: updates)
  -p, --project-root      Set project root directory (default: current directory)
  -h, --help              Show this help message

EXAMPLES:
  # Dry run (preview only)
  fractal-migrate docs/old/guide.md docs/new/guide.md --dry-run

  # Execute migration with backup
  fractal-migrate docs/old/guide.md docs/new/guide.md

  # Execute without backup
  fractal-migrate docs/old/guide.md docs/new/guide.md --no-backup

  # Move file without updating references
  fractal-migrate docs/old/guide.md docs/new/guide.md --no-update-refs

  # Migrate entire folder (all markdown files recursively)
  fractal-migrate docs/old-guides docs/new-guides --folder

  # Folder migration with dry-run
  fractal-migrate docs/old-guides docs/new-guides --folder --dry-run

FEATURES:
  • File Migration:
    - Automatically adjusts internal relative paths
    - Updates links in: Parent, Children, Dependencies, Siblings, References
    - Creates backup file before migration (optional)
    - Updates referencing documents (optional)

  • Folder Migration:
    - Recursively migrates all markdown files in folder
    - Preserves folder structure
    - Updates internal links between moved files
    - Updates external references to moved files
    - Removes empty source folder after migration

  • Dry-run mode for safe preview (both file and folder)

OUTPUT:
  ✅ Success: File/Folder migrated, paths updated
  ⚠️  Warnings: Non-critical issues
  ❌ Errors: Migration failed

BACKUP:
  Backup files are created as: <source>.backup
  Remove manually after verifying migration success
`);
}

async function main(): Promise<void> {
	const args = parseArgs();
	if (!args) {
		process.exit(1);
	}

	console.log("\n🚀 Fractal Document Migration");
	console.log("================================\n");

	// 경로 정규화
	const sourcePath = path.resolve(args.projectRoot, args.source);
	const targetPath = path.resolve(args.projectRoot, args.target);

	// 자동 폴더 감지 (--folder 플래그가 없어도)
	let isFolder = args.folder;
	if (!isFolder && fs.existsSync(sourcePath)) {
		const stats = fs.statSync(sourcePath);
		isFolder = stats.isDirectory();
		if (isFolder) {
			console.log("📁 Auto-detected folder migration");
		}
	}

	console.log(`Source: ${sourcePath}`);
	console.log(`Target: ${targetPath}`);
	console.log(`Type: ${isFolder ? "FOLDER" : "FILE"}`);
	console.log(`Mode: ${args.dryRun ? "DRY RUN" : "EXECUTE"}`);
	console.log(`Backup: ${args.noBackup ? "NO" : "YES"}`);
	console.log(`Update References: ${args.updateReferences ? "YES" : "NO"}`);
	console.log("");

	// Migrator 생성
	const migrator = new FractalDocumentMigrator(args.projectRoot);

	// Migration 실행
	const result = isFolder
		? await migrator.migrateFolder(sourcePath, targetPath, {
				execute: !args.dryRun,
				createBackup: !args.noBackup,
				updateReferences: args.updateReferences,
				projectRoot: args.projectRoot,
		  })
		: await migrator.migrate(sourcePath, targetPath, {
				execute: !args.dryRun,
				createBackup: !args.noBackup,
				updateReferences: args.updateReferences,
				projectRoot: args.projectRoot,
		  });

	// 결과 출력
	console.log("\n📊 Migration Result");
	console.log("===================\n");

	if (result.success) {
		console.log(`✅ Status: SUCCESS`);
		console.log(`📝 Total Links Updated: ${result.linksUpdated}`);
		if (result.subResults && result.subResults.length > 0) {
			console.log(`📄 Files Migrated: ${result.subResults.length}`);
			const successCount = result.subResults.filter((r) => r.success).length;
			console.log(`   - Successful: ${successCount}`);
			console.log(
				`   - Failed: ${result.subResults.length - successCount}`,
			);
		}
	} else {
		console.log(`❌ Status: FAILED`);
	}

	if (result.warnings.length > 0) {
		console.log(`\n⚠️  Warnings (${result.warnings.length}):`);
		result.warnings.forEach((warning) => {
			console.log(`   - ${warning}`);
		});
	}

	if (result.errors.length > 0) {
		console.log(`\n❌ Errors (${result.errors.length}):`);
		result.errors.forEach((error) => {
			console.log(`   - ${error}`);
		});
		process.exit(1);
	}

	console.log("");
	process.exit(0);
}

main().catch((error) => {
	console.error("\n❌ Fatal Error:", error.message);
	process.exit(1);
});
