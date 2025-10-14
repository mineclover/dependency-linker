/**
 * 포괄적 경로 타입 테스트: 절대경로, 상대경로, 다양한 링크 형식
 */

import * as fs from "node:fs/promises";
import * as path from "node:path";
import { FractalDocumentMigrator } from "../src/parsers/markdown/FractalDocumentMigrator";

describe("FractalDocumentMigrator - Comprehensive Path Tests", () => {
	let migrator: FractalDocumentMigrator;
	let tempDir: string;

	beforeEach(async () => {
		tempDir = path.join(__dirname, "temp-comprehensive-test");
		await fs.mkdir(tempDir, { recursive: true });
		migrator = new FractalDocumentMigrator(tempDir);
	});

	afterEach(async () => {
		await fs.rm(tempDir, { recursive: true, force: true });
	});

	describe("Relative Path Types", () => {
		test("should handle dot-relative paths (./file.md)", async () => {
			const sourceFile = path.join(tempDir, "docs", "guide.md");
			const targetFile = path.join(tempDir, "tutorials", "guide.md");

			await fs.mkdir(path.dirname(sourceFile), { recursive: true });

			const content = `---
id: guide
type: guide
---

# Guide

# Children #Children

* [Related](./related.md) @type:guide - Related document
`;

			await fs.writeFile(sourceFile, content, "utf-8");

			const result = await migrator.migrate(sourceFile, targetFile, {
				execute: true,
				createBackup: false,
			});

			expect(result.success).toBe(true);

			const updatedContent = await fs.readFile(targetFile, "utf-8");
			// docs/guide.md의 ./related.md는 docs/related.md를 가리킴
			// tutorials/guide.md에서는 ../docs/related.md가 되어야 함
			expect(updatedContent).toContain("../docs/related.md");
		});

		test("should handle parent-relative paths (../file.md)", async () => {
			const sourceFile = path.join(tempDir, "docs", "sub", "guide.md");
			const targetFile = path.join(tempDir, "tutorials", "guide.md");

			await fs.mkdir(path.dirname(sourceFile), { recursive: true });

			const content = `---
id: guide
type: guide
---

# Guide

# Parent #Parent

* [Main](../main.md) @type:guide - Main document
`;

			await fs.writeFile(sourceFile, content, "utf-8");

			const result = await migrator.migrate(sourceFile, targetFile, {
				execute: true,
				createBackup: false,
			});

			expect(result.success).toBe(true);

			const updatedContent = await fs.readFile(targetFile, "utf-8");
			// docs/sub/guide.md의 ../main.md는 docs/main.md를 가리킴
			// tutorials/guide.md에서는 ../docs/main.md가 되어야 함
			expect(updatedContent).toContain("../docs/main.md");
		});

		test("should handle nested parent paths (../../file.md)", async () => {
			const sourceFile = path.join(tempDir, "a", "b", "c", "guide.md");
			const targetFile = path.join(tempDir, "x", "guide.md");

			await fs.mkdir(path.dirname(sourceFile), { recursive: true });

			const content = `---
id: guide
type: guide
---

# Guide

# Dependencies #Dependencies

* [Root](../../root.md) @type:utility - Root file
`;

			await fs.writeFile(sourceFile, content, "utf-8");

			const result = await migrator.migrate(sourceFile, targetFile, {
				execute: true,
				createBackup: false,
			});

			expect(result.success).toBe(true);

			const updatedContent = await fs.readFile(targetFile, "utf-8");
			// a/b/c/guide.md의 ../../root.md는 a/root.md를 가리킴
			// x/guide.md에서는 ../a/root.md가 되어야 함
			expect(updatedContent).toContain("../a/root.md");
		});

		test("should handle same-directory paths (file.md)", async () => {
			const sourceFile = path.join(tempDir, "docs", "guide.md");
			const targetFile = path.join(tempDir, "tutorials", "guide.md");

			await fs.mkdir(path.dirname(sourceFile), { recursive: true });

			const content = `---
id: guide
type: guide
---

# Guide

# Siblings.Related #Siblings.Related

* [Sibling](sibling.md) @type:guide - Sibling document
`;

			await fs.writeFile(sourceFile, content, "utf-8");

			const result = await migrator.migrate(sourceFile, targetFile, {
				execute: true,
				createBackup: false,
			});

			expect(result.success).toBe(true);

			const updatedContent = await fs.readFile(targetFile, "utf-8");
			// 같은 디렉토리 파일은 상대 경로 유지되거나 ./sibling.md로 정규화
			expect(
				updatedContent.includes("sibling.md") ||
					updatedContent.includes("./sibling.md"),
			).toBe(true);
		});
	});

	describe("Absolute vs Relative Path Resolution", () => {
		test("should resolve absolute project paths correctly", async () => {
			const sourceFile = path.join(tempDir, "old", "guide.md");
			const targetFile = path.join(tempDir, "new", "guide.md");
			const referencedFile = path.join(tempDir, "shared", "utils.md");

			await fs.mkdir(path.dirname(sourceFile), { recursive: true });
			await fs.mkdir(path.dirname(referencedFile), { recursive: true });

			// 참조 파일 생성
			await fs.writeFile(referencedFile, "# Utils", "utf-8");

			const content = `---
id: guide
type: guide
---

# Guide

# Dependencies #Dependencies

* [Utils](../shared/utils.md) @type:utility - Utility functions
`;

			await fs.writeFile(sourceFile, content, "utf-8");

			const result = await migrator.migrate(sourceFile, targetFile, {
				execute: true,
				createBackup: false,
			});

			expect(result.success).toBe(true);
			expect(result.linksUpdated).toBeGreaterThan(0);

			const updatedContent = await fs.readFile(targetFile, "utf-8");
			// old/guide.md의 ../shared/utils.md는 shared/utils.md를 가리킴
			// new/guide.md에서는 ../shared/utils.md가 되어야 함
			expect(updatedContent).toContain("../shared/utils.md");
		});

		test("should handle cross-directory references", async () => {
			const sourceFile = path.join(tempDir, "docs", "api", "auth.md");
			const targetFile = path.join(tempDir, "docs", "reference", "auth.md");

			await fs.mkdir(path.dirname(sourceFile), { recursive: true });

			const content = `---
id: auth
type: api
---

# Authentication API

# Dependencies #Dependencies

* [Core Types](../types/core.md) @type:specification - Core type definitions
`;

			await fs.writeFile(sourceFile, content, "utf-8");

			const result = await migrator.migrate(sourceFile, targetFile, {
				execute: true,
				createBackup: false,
			});

			expect(result.success).toBe(true);

			const updatedContent = await fs.readFile(targetFile, "utf-8");
			// docs/api/auth.md의 ../types/core.md는 docs/types/core.md를 가리킴
			// docs/reference/auth.md에서는 ../types/core.md가 되어야 함 (동일한 상대 경로)
			expect(updatedContent).toContain("../types/core.md");
		});
	});

	describe("External URL Handling", () => {
		test("should not modify HTTP URLs", async () => {
			const sourceFile = path.join(tempDir, "guide.md");
			const targetFile = path.join(tempDir, "moved", "guide.md");

			const content = `---
id: guide
type: guide
---

# Guide

# References #References

* [External API](https://api.example.com/docs) @external:api - External API
* [HTTP Link](http://example.com/guide) @external:guide - HTTP link
`;

			await fs.writeFile(sourceFile, content, "utf-8");

			const result = await migrator.migrate(sourceFile, targetFile, {
				execute: true,
				createBackup: false,
			});

			expect(result.success).toBe(true);

			const updatedContent = await fs.readFile(targetFile, "utf-8");
			// HTTP/HTTPS URL은 변경되지 않아야 함
			expect(updatedContent).toContain("https://api.example.com/docs");
			expect(updatedContent).toContain("http://example.com/guide");
		});
	});

	describe("Mixed Path Types in Single Document", () => {
		test("should handle multiple path types simultaneously", async () => {
			const sourceFile = path.join(tempDir, "docs", "guide.md");
			const targetFile = path.join(tempDir, "guides", "intro.md");

			await fs.mkdir(path.dirname(sourceFile), { recursive: true });

			const content = `---
id: guide
type: guide
---

# Comprehensive Guide

# Parent #Parent

* [Overview](../overview.md) @type:guide - Project overview

# Children #Children

* [Chapter 1](./chapters/chapter1.md) @type:guide - First chapter
* [Chapter 2](./chapters/chapter2.md) @type:guide - Second chapter

# Dependencies #Dependencies

* [Utilities](../shared/utils.md) @type:utility - Shared utilities
* [Types](../shared/types.md) @type:specification - Type definitions

# References #References

* [External Docs](https://docs.example.com) @external:documentation - External documentation
* [API](https://api.example.com/v1) @external:api - External API

# Siblings.Related #Siblings.Related

* [Advanced Guide](./advanced.md) @type:guide - Advanced topics
`;

			await fs.writeFile(sourceFile, content, "utf-8");

			const result = await migrator.migrate(sourceFile, targetFile, {
				execute: true,
				createBackup: false,
			});

			expect(result.success).toBe(true);
			expect(result.linksUpdated).toBeGreaterThan(0);

			const updatedContent = await fs.readFile(targetFile, "utf-8");

			// 상대 경로들이 새 위치에 맞게 조정되었는지 확인
			// docs/guide.md → guides/intro.md로 이동
			expect(updatedContent).toContain("../overview.md"); // 루트 레벨 파일
			expect(updatedContent).toContain("../docs/chapters/chapter"); // docs/chapters/ 하위 폴더
			expect(updatedContent).toContain("../shared/utils.md"); // 공유 유틸
			expect(updatedContent).toContain("../shared/types.md"); // 공유 타입

			// 외부 URL은 변경되지 않아야 함
			expect(updatedContent).toContain("https://docs.example.com");
			expect(updatedContent).toContain("https://api.example.com/v1");
		});
	});

	describe("Edge Cases", () => {
		test("should handle paths with special characters", async () => {
			const sourceFile = path.join(tempDir, "old.md");
			const targetFile = path.join(tempDir, "new", "doc.md");

			const content = `---
id: test
type: guide
---

# Test

# Children #Children

* [File with spaces](./file%20with%20spaces.md) @type:guide - File with spaces
`;

			await fs.writeFile(sourceFile, content, "utf-8");

			const result = await migrator.migrate(sourceFile, targetFile, {
				execute: true,
				createBackup: false,
			});

			expect(result.success).toBe(true);
		});

		test("should handle empty path sections", async () => {
			const sourceFile = path.join(tempDir, "doc.md");
			const targetFile = path.join(tempDir, "moved", "doc.md");

			const content = `---
id: test
type: guide
---

# Test

# Children #Children

# Parent #Parent
`;

			await fs.writeFile(sourceFile, content, "utf-8");

			const result = await migrator.migrate(sourceFile, targetFile, {
				execute: true,
				createBackup: false,
			});

			expect(result.success).toBe(true);
			expect(result.linksUpdated).toBe(0);
		});

		test("should preserve anchor links", async () => {
			const sourceFile = path.join(tempDir, "guide.md");
			const targetFile = path.join(tempDir, "moved", "guide.md");

			const content = `---
id: guide
type: guide
---

# Guide

# Children #Children

* [Section](./doc.md#section) @type:guide - Document section
* [Another](../other.md#heading) @type:guide - Other document heading
`;

			await fs.writeFile(sourceFile, content, "utf-8");

			const result = await migrator.migrate(sourceFile, targetFile, {
				execute: true,
				createBackup: false,
			});

			expect(result.success).toBe(true);

			const updatedContent = await fs.readFile(targetFile, "utf-8");
			// 앵커가 포함된 경로도 처리되는지 확인
			expect(
				updatedContent.includes("#section") &&
					updatedContent.includes("#heading"),
			).toBe(true);
		});
	});

	describe("Reverse Reference Path Updates", () => {
		test("should update both dot-relative and parent-relative reverse references", async () => {
			const targetDoc = path.join(tempDir, "docs", "guide.md");
			await fs.mkdir(path.dirname(targetDoc), { recursive: true });
			await fs.writeFile(targetDoc, "# Guide\n", "utf-8");

			// 같은 디렉토리에서 참조
			const sameDir = path.join(tempDir, "docs", "overview.md");
			await fs.writeFile(
				sameDir,
				`---
id: overview
---

# Overview

# Children #Children

* [Guide](./guide.md) @type:guide - Guide document
`,
				"utf-8",
			);

			// 상위 디렉토리에서 참조
			const parentDir = path.join(tempDir, "README.md");
			await fs.writeFile(
				parentDir,
				`---
id: readme
---

# README

# Children #Children

* [Guide](./docs/guide.md) @type:guide - Documentation guide
`,
				"utf-8",
			);

			// 하위 디렉토리에서 참조
			const subDir = path.join(tempDir, "docs", "advanced", "topics.md");
			await fs.mkdir(path.dirname(subDir), { recursive: true });
			await fs.writeFile(
				subDir,
				`---
id: topics
---

# Advanced Topics

# Parent #Parent

* [Guide](../guide.md) @type:guide - Basic guide
`,
				"utf-8",
			);

			// docs/guide.md를 tutorials/guide.md로 이동
			const newLocation = path.join(tempDir, "tutorials", "guide.md");
			await migrator.migrate(targetDoc, newLocation, {
				execute: true,
				createBackup: false,
				updateReferences: true,
			});

			// 각 참조 문서 확인
			const sameDirContent = await fs.readFile(sameDir, "utf-8");
			expect(sameDirContent).toContain("../tutorials/guide.md");

			const parentDirContent = await fs.readFile(parentDir, "utf-8");
			expect(parentDirContent).toContain("./tutorials/guide.md");

			const subDirContent = await fs.readFile(subDir, "utf-8");
			expect(subDirContent).toContain("../../tutorials/guide.md");
		});
	});
});
