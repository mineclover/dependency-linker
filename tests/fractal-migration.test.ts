/**
 * Fractal Document Migration Tests
 */

import * as fs from "node:fs/promises";
import * as path from "node:path";
import { FractalDocumentMigrator } from "../src/parsers/markdown/FractalDocumentMigrator";

describe("FractalDocumentMigrator", () => {
	let migrator: FractalDocumentMigrator;
	let tempDir: string;

	beforeEach(async () => {
		tempDir = path.join(__dirname, "temp-migration-test");
		await fs.mkdir(tempDir, { recursive: true });
		migrator = new FractalDocumentMigrator(tempDir);
	});

	afterEach(async () => {
		await fs.rm(tempDir, { recursive: true, force: true });
	});

	describe("Path Calculation", () => {
		test("should calculate new relative paths correctly", async () => {
			// 테스트 파일 생성
			const sourceDir = path.join(tempDir, "docs/old");
			const targetDir = path.join(tempDir, "docs/new/subdir");
			await fs.mkdir(sourceDir, { recursive: true });
			await fs.mkdir(targetDir, { recursive: true });

			const sourceFile = path.join(sourceDir, "guide.md");
			const targetFile = path.join(targetDir, "guide.md");

			const content = `---
id: test-guide
type: guide
---

# Test Guide

# Parent #Parent

* [Parent Doc](../parent.md) @type:guide - Parent document

# Children #Children

* [Child 1](./child1.md) @type:implementation - Child document

# Dependencies #Dependencies

* [Utils](../../shared/utils.md) @type:utility !required - Utility functions
`;

			await fs.writeFile(sourceFile, content, "utf-8");

			// Dry-run 모드로 실행
			const result = await migrator.migrate(sourceFile, targetFile, {
				execute: false,
			});

			expect(result.success).toBe(true);
			expect(result.linksUpdated).toBeGreaterThan(0);
		});
	});

	describe("Document Migration", () => {
		test("should migrate document and update internal paths", async () => {
			const sourceFile = path.join(tempDir, "old-location/doc.md");
			const targetFile = path.join(tempDir, "new-location/doc.md");

			await fs.mkdir(path.dirname(sourceFile), { recursive: true });

			const content = `---
id: test-doc
type: guide
---

# Test Document

# Parent #Parent

* [Parent](../parent.md) @type:guide - Parent document

# Children #Children

* [Child](./child.md) @type:implementation - Child document
`;

			await fs.writeFile(sourceFile, content, "utf-8");

			// Execute mode
			const result = await migrator.migrate(sourceFile, targetFile, {
				execute: true,
				createBackup: false,
			});

			expect(result.success).toBe(true);

			// 대상 파일 존재 확인
			const targetExists = await fs
				.access(targetFile)
				.then(() => true)
				.catch(() => false);
			expect(targetExists).toBe(true);

			// 원본 파일 삭제 확인
			const sourceExists = await fs
				.access(sourceFile)
				.then(() => true)
				.catch(() => false);
			expect(sourceExists).toBe(false);
		});

		test("should create backup when enabled", async () => {
			const sourceFile = path.join(tempDir, "doc.md");
			const targetFile = path.join(tempDir, "moved/doc.md");
			const backupFile = `${sourceFile}.backup`;

			const content = `---
id: test
type: guide
---

# Test

# Parent #Parent

* [Parent](./parent.md) @type:guide - Parent
`;

			await fs.writeFile(sourceFile, content, "utf-8");

			const result = await migrator.migrate(sourceFile, targetFile, {
				execute: true,
				createBackup: true,
			});

			expect(result.success).toBe(true);

			// 백업 파일 존재 확인
			const backupExists = await fs
				.access(backupFile)
				.then(() => true)
				.catch(() => false);
			expect(backupExists).toBe(true);

			// 정리
			await fs.unlink(backupFile);
		});
	});

	describe("Dry Run Mode", () => {
		test("should not modify files in dry-run mode", async () => {
			const sourceFile = path.join(tempDir, "source.md");
			const targetFile = path.join(tempDir, "target.md");

			const content = `---
id: test
type: guide
---

# Test

# Parent #Parent

* [Parent](./parent.md) @type:guide - Parent
`;

			await fs.writeFile(sourceFile, content, "utf-8");

			// Dry-run
			const result = await migrator.migrate(sourceFile, targetFile, {
				execute: false,
			});

			expect(result.success).toBe(true);

			// 원본 파일은 그대로 존재
			const sourceExists = await fs
				.access(sourceFile)
				.then(() => true)
				.catch(() => false);
			expect(sourceExists).toBe(true);

			// 대상 파일은 생성되지 않음
			const targetExists = await fs
				.access(targetFile)
				.then(() => true)
				.catch(() => false);
			expect(targetExists).toBe(false);
		});
	});

	describe("Error Handling", () => {
		test("should fail if source file does not exist", async () => {
			const sourceFile = path.join(tempDir, "nonexistent.md");
			const targetFile = path.join(tempDir, "target.md");

			const result = await migrator.migrate(sourceFile, targetFile, {
				execute: true,
			});

			expect(result.success).toBe(false);
			expect(result.errors.length).toBeGreaterThan(0);
			expect(result.errors[0]).toContain("does not exist");
		});
	});

	describe("Batch Migration", () => {
		test("should migrate multiple files", async () => {
			const migrations = [
				{
					source: path.join(tempDir, "doc1.md"),
					target: path.join(tempDir, "new/doc1.md"),
				},
				{
					source: path.join(tempDir, "doc2.md"),
					target: path.join(tempDir, "new/doc2.md"),
				},
			];

			// 파일 생성
			for (const { source } of migrations) {
				const content = `---
id: test
type: guide
---

# Test

# Parent #Parent

* [Parent](./parent.md) @type:guide - Parent
`;
				await fs.writeFile(source, content, "utf-8");
			}

			// 배치 마이그레이션
			const results = await migrator.migrateBatch(migrations, {
				execute: true,
				createBackup: false,
			});

			expect(results.length).toBe(2);
			expect(results.every((r) => r.success)).toBe(true);
		});
	});

	describe("Folder Migration", () => {
		test("should migrate entire folder with subdirectories", async () => {
			// 원본 폴더 구조 생성
			const sourceFolder = path.join(tempDir, "old-guides");
			const targetFolder = path.join(tempDir, "new-guides");

			await fs.mkdir(path.join(sourceFolder, "basics"), { recursive: true });
			await fs.mkdir(path.join(sourceFolder, "advanced"), { recursive: true });

			// 기본 가이드
			await fs.writeFile(
				path.join(sourceFolder, "basics", "intro.md"),
				`---
id: intro
type: guide
---

# Introduction

# Children #Children

* [Advanced Guide](../advanced/advanced.md) @type:guide - Advanced topics
`,
				"utf-8",
			);

			// 고급 가이드
			await fs.writeFile(
				path.join(sourceFolder, "advanced", "advanced.md"),
				`---
id: advanced
type: guide
---

# Advanced Topics

# Parent #Parent

* [Introduction](../basics/intro.md) @type:guide - Basic introduction
`,
				"utf-8",
			);

			// 폴더 이동
			const result = await migrator.migrateFolder(sourceFolder, targetFolder, {
				execute: true,
				createBackup: false,
				updateReferences: true,
			});

			expect(result.success).toBe(true);
			expect(result.subResults?.length).toBe(2);

			// 새 위치에 파일이 존재하는지 확인
			const newIntro = path.join(targetFolder, "basics", "intro.md");
			const newAdvanced = path.join(targetFolder, "advanced", "advanced.md");

			const introExists = await fs
				.access(newIntro)
				.then(() => true)
				.catch(() => false);
			const advancedExists = await fs
				.access(newAdvanced)
				.then(() => true)
				.catch(() => false);

			expect(introExists).toBe(true);
			expect(advancedExists).toBe(true);

			// 내부 링크가 올바르게 업데이트 되었는지 확인
			const introContent = await fs.readFile(newIntro, "utf-8");
			expect(introContent).toContain("../advanced/advanced.md"); // 폴더 이동했지만 상대 경로 유지

			const advancedContent = await fs.readFile(newAdvanced, "utf-8");
			expect(advancedContent).toContain("../basics/intro.md"); // 폴더 이동했지만 상대 경로 유지
		});

		test("should update external references to moved folder files", async () => {
			// 원본 폴더
			const sourceFolder = path.join(tempDir, "guides");
			const targetFolder = path.join(tempDir, "tutorials");

			await fs.mkdir(sourceFolder, { recursive: true });

			// 가이드 파일
			await fs.writeFile(
				path.join(sourceFolder, "setup.md"),
				`---
id: setup
type: guide
---

# Setup Guide

Setup instructions.
`,
				"utf-8",
			);

			// 외부에서 참조하는 문서
			const externalDoc = path.join(tempDir, "README.md");
			await fs.writeFile(
				externalDoc,
				`---
id: readme
type: document
---

# README

# References #References

* [Setup Guide](./guides/setup.md) @type:guide - Setup instructions
`,
				"utf-8",
			);

			// 폴더 이동
			await migrator.migrateFolder(sourceFolder, targetFolder, {
				execute: true,
				createBackup: false,
				updateReferences: true,
			});

			// 외부 문서의 참조가 업데이트 되었는지 확인
			const externalContent = await fs.readFile(externalDoc, "utf-8");
			expect(externalContent).toContain("./tutorials/setup.md");
			expect(externalContent).not.toContain("./guides/setup.md");
		});

		test("should not update references when updateReferences is false", async () => {
			const sourceFolder = path.join(tempDir, "docs");
			const targetFolder = path.join(tempDir, "documentation");

			await fs.mkdir(sourceFolder, { recursive: true });

			await fs.writeFile(
				path.join(sourceFolder, "guide.md"),
				`---
id: guide
type: guide
---

# Guide
`,
				"utf-8",
			);

			const external = path.join(tempDir, "index.md");
			await fs.writeFile(
				external,
				`# Index\n\n* [Guide](./docs/guide.md)`,
				"utf-8",
			);

			const originalContent = await fs.readFile(external, "utf-8");

			await migrator.migrateFolder(sourceFolder, targetFolder, {
				execute: true,
				createBackup: false,
				updateReferences: false,
			});

			const unchangedContent = await fs.readFile(external, "utf-8");
			expect(unchangedContent).toBe(originalContent);
		});
	});

	describe("Reference Updates", () => {
		test("should update documents that reference the moved file", async () => {
			// 이동할 문서 생성
			const targetDoc = path.join(tempDir, "docs/guide.md");
			await fs.mkdir(path.dirname(targetDoc), { recursive: true });
			await fs.writeFile(
				targetDoc,
				`---
id: guide
type: guide
---

# Guide Document

Content here.
`,
				"utf-8",
			);

			// 참조하는 문서 1
			const referencingDoc1 = path.join(tempDir, "docs/overview.md");
			await fs.writeFile(
				referencingDoc1,
				`---
id: overview
type: guide
---

# Overview

# Children #Children

* [Guide](./guide.md) @type:guide - Guide document
`,
				"utf-8",
			);

			// 참조하는 문서 2
			const referencingDoc2 = path.join(tempDir, "docs/intro/intro.md");
			await fs.mkdir(path.dirname(referencingDoc2), { recursive: true });
			await fs.writeFile(
				referencingDoc2,
				`---
id: intro
type: guide
---

# Introduction

# References #References

* [Guide](../guide.md) @type:guide - Reference to guide
`,
				"utf-8",
			);

			// 문서 이동 (docs/guide.md → docs/tutorials/guide.md)
			const newLocation = path.join(tempDir, "docs/tutorials/guide.md");
			const result = await migrator.migrate(targetDoc, newLocation, {
				execute: true,
				createBackup: false,
				updateReferences: true,
			});

			expect(result.success).toBe(true);

			// 참조하는 문서들의 경로가 업데이트 되었는지 확인
			const updatedDoc1 = await fs.readFile(referencingDoc1, "utf-8");
			expect(updatedDoc1).toContain("./tutorials/guide.md");

			const updatedDoc2 = await fs.readFile(referencingDoc2, "utf-8");
			expect(updatedDoc2).toContain("../tutorials/guide.md");
		});

		test("should not update references when updateReferences is false", async () => {
			// 이동할 문서
			const targetDoc = path.join(tempDir, "doc.md");
			await fs.writeFile(
				targetDoc,
				`---
id: target
type: guide
---

# Target
`,
				"utf-8",
			);

			// 참조하는 문서
			const referencingDoc = path.join(tempDir, "parent.md");
			await fs.writeFile(
				referencingDoc,
				`---
id: parent
type: guide
---

# Parent

# Children #Children

* [Target](./doc.md) @type:guide - Target doc
`,
				"utf-8",
			);

			const originalRef = await fs.readFile(referencingDoc, "utf-8");

			// updateReferences: false로 이동
			const newLocation = path.join(tempDir, "moved/doc.md");
			await migrator.migrate(targetDoc, newLocation, {
				execute: true,
				createBackup: false,
				updateReferences: false,
			});

			// 참조 문서는 변경되지 않아야 함
			const unchangedRef = await fs.readFile(referencingDoc, "utf-8");
			expect(unchangedRef).toBe(originalRef);
		});
	});
});
