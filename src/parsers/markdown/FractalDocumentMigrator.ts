/**
 * Fractal Document Migrator
 * 프랙탈 문서 이동 시 내부 경로 자동 보정
 */

import * as fs from "node:fs/promises";
import * as path from "node:path";
import { FractalDocumentAnalyzer } from "./FractalDocumentAnalyzer";
import type {
	RelationshipItem,
	DocumentRelationships,
} from "./FractalDocumentAnalyzer";
import type { GraphDatabase } from "../../database/GraphDatabase";

export interface MigrationResult {
	/** 성공 여부 */
	success: boolean;
	/** 원본 경로 */
	sourcePath: string;
	/** 대상 경로 */
	targetPath: string;
	/** 수정된 내부 링크 수 */
	linksUpdated: number;
	/** 발견된 문제 */
	warnings: string[];
	/** 에러 */
	errors: string[];
	/** 폴더 마이그레이션인 경우 하위 파일 결과 */
	subResults?: MigrationResult[];
}

export interface MigrationOptions {
	/** 실제로 파일을 이동할지 여부 (false면 dry-run) */
	execute?: boolean;
	/** 백업 생성 여부 */
	createBackup?: boolean;
	/** 관련 문서도 함께 업데이트할지 여부 */
	updateReferences?: boolean;
	/** 기본 프로젝트 루트 */
	projectRoot?: string;
	/** GraphDB 시스템 (역참조 찾기 최적화) */
	graphDB?: GraphDatabase;
}

/**
 * Fractal Document Migrator
 *
 * 프랙탈 문서를 이동하면서 내부 경로를 자동으로 보정합니다.
 */
export class FractalDocumentMigrator {
	private analyzer: FractalDocumentAnalyzer;
	private projectRoot: string;
	private graphDB?: GraphDatabase;

	constructor(projectRoot: string = process.cwd(), graphDB?: GraphDatabase) {
		this.analyzer = new FractalDocumentAnalyzer();
		this.projectRoot = projectRoot;
		this.graphDB = graphDB;
	}

	/**
	 * 문서 이동 및 경로 보정
	 */
	async migrate(
		sourcePath: string,
		targetPath: string,
		options: MigrationOptions = {},
	): Promise<MigrationResult> {
		const result: MigrationResult = {
			success: false,
			sourcePath,
			targetPath,
			linksUpdated: 0,
			warnings: [],
			errors: [],
		};

		const {
			execute = false,
			createBackup = true,
			updateReferences = true,
			graphDB,
		} = options;

		// 옵션으로 전달된 graphDB 사용 (없으면 constructor의 것 사용)
		const activeGraphDB = graphDB || this.graphDB;

		try {
			// 1. 원본 파일 존재 확인
			const sourceExists = await this.fileExists(sourcePath);
			if (!sourceExists) {
				result.errors.push(`Source file does not exist: ${sourcePath}`);
				return result;
			}

			// 2. 대상 경로 디렉토리 확인
			const targetDir = path.dirname(targetPath);
			const targetDirExists = await this.fileExists(targetDir);
			if (!targetDirExists && execute) {
				await fs.mkdir(targetDir, { recursive: true });
				result.warnings.push(`Created target directory: ${targetDir}`);
			}

			// 3. 원본 문서 읽기 및 분석
			const sourceContent = await fs.readFile(sourcePath, "utf-8");
			const analysis = await this.analyzer.analyze(sourceContent, sourcePath);

			// 4. 경로 변경 계산
			const pathChanges = this.calculatePathChanges(
				sourcePath,
				targetPath,
				analysis.relationships,
			);

			// 5. 문서 내용 업데이트
			const updatedContent = this.updateDocumentPaths(
				sourceContent,
				pathChanges,
				sourcePath,
			);
			result.linksUpdated = pathChanges.length;

			// 6. Dry-run 출력
			if (!execute) {
				console.log("\n=== DRY RUN MODE ===");
				console.log(`Would move: ${sourcePath} → ${targetPath}`);
				console.log(`Links to update: ${pathChanges.length}`);
				pathChanges.forEach((change) => {
					console.log(`  - ${change.oldPath} → ${change.newPath}`);
				});
				result.success = true;
				return result;
			}

			// 7. 백업 생성 (execute 모드)
			if (createBackup) {
				const backupPath = `${sourcePath}.backup`;
				await fs.copyFile(sourcePath, backupPath);
				result.warnings.push(`Created backup: ${backupPath}`);
			}

			// 8. 대상 경로에 새 파일 작성
			await fs.writeFile(targetPath, updatedContent, "utf-8");

			// 9. 원본 파일 삭제
			await fs.unlink(sourcePath);

			// 10. 참조하는 다른 문서들 업데이트 (선택적)
			if (updateReferences) {
				console.log("\n🔍 Scanning for referencing documents...");
				if (activeGraphDB) {
					console.log("   Using GraphDB for optimized lookup");
				}
				const referencingDocs = await this.findReferencingDocuments(sourcePath, activeGraphDB);

				if (referencingDocs.length > 0) {
					console.log(`\n📝 Found ${referencingDocs.length} documents referencing this file:`);
					referencingDocs.forEach((doc) => {
						console.log(`   - ${path.relative(this.projectRoot, doc)}`);
					});

					console.log("\n🔧 Updating references...");
					for (const docPath of referencingDocs) {
						await this.updateReferencingDocument(docPath, sourcePath, targetPath);
					}

					result.warnings.push(
						`Updated ${referencingDocs.length} referencing documents`,
					);
				} else {
					console.log("   No referencing documents found.");
				}
			}

			result.success = true;
			console.log(`\n✅ Successfully migrated: ${sourcePath} → ${targetPath}`);
			console.log(`   Links updated: ${result.linksUpdated}`);

		} catch (error) {
			result.errors.push(`Migration failed: ${(error as Error).message}`);
		}

		return result;
	}

	/**
	 * 경로 변경 계산
	 */
	private calculatePathChanges(
		sourcePath: string,
		targetPath: string,
		relationships: DocumentRelationships,
	): Array<{ oldPath: string; newPath: string }> {
		const changes: Array<{ oldPath: string; newPath: string }> = [];

		// 모든 관계 항목 수집
		const allItems = this.collectAllRelationshipItems(relationships);

		for (const item of allItems) {
			// 외부 URL은 건너뜀
			if (item.path.startsWith("http://") || item.path.startsWith("https://")) {
				continue;
			}

			// 현재 경로 (sourcePath 기준 상대 경로)
			const oldAbsolutePath = item.path;

			// 새 경로 (targetPath 기준 상대 경로로 재계산)
			const newRelativePath = this.calculateNewRelativePath(
				oldAbsolutePath,
				sourcePath,
				targetPath,
			);

			if (oldAbsolutePath !== newRelativePath) {
				changes.push({
					oldPath: oldAbsolutePath,
					newPath: newRelativePath,
				});
			}
		}

		return changes;
	}

	/**
	 * 새 상대 경로 계산
	 */
	private calculateNewRelativePath(
		targetAbsolutePath: string,
		oldSourcePath: string,
		newSourcePath: string,
	): string {
		// targetAbsolutePath는 이미 절대 경로 (FractalDocumentAnalyzer가 resolve함)
		// 새 source 위치에서 target까지의 상대 경로 계산

		const newSourceDir = path.dirname(newSourcePath);
		const relativePath = path.relative(newSourceDir, targetAbsolutePath);

		// 상대 경로가 없으면 현재 디렉토리
		if (!relativePath.startsWith(".")) {
			return `./${relativePath}`;
		}

		return relativePath;
	}

	/**
	 * 문서 내용에서 경로 업데이트
	 */
	private updateDocumentPaths(
		content: string,
		pathChanges: Array<{ oldPath: string; newPath: string }>,
		sourcePath: string,
	): string {
		let updatedContent = content;

		// 원본 마크다운에서 실제 경로 추출
		const originalPaths = this.extractOriginalPaths(content);
		const sourceDir = path.dirname(sourcePath);

		for (const change of pathChanges) {
			// change.oldPath는 절대 경로 (FractalDocumentAnalyzer가 resolve함)
			// 원본 마크다운에 실제로 적혀있는 상대 경로를 찾아야 함

			const originalPath = originalPaths.find((p) => {
				// 원본 경로를 절대 경로로 변환하여 비교
				const resolvedOriginal = path.resolve(sourceDir, p);
				return resolvedOriginal === change.oldPath;
			});

			if (originalPath) {
				// 원본 경로 → 새 경로로 치환
				const linkPattern = new RegExp(
					`(\\[[^\\]]+\\]\\()${this.escapeRegex(originalPath)}(\\))`,
					"g",
				);
				updatedContent = updatedContent.replace(
					linkPattern,
					`$1${change.newPath}$2`,
				);
			}
		}

		return updatedContent;
	}

	/**
	 * 원본 마크다운에서 실제 경로 추출
	 */
	private extractOriginalPaths(content: string): string[] {
		const paths: string[] = [];
		const linkPattern = /\[([^\]]+)\]\(([^)]+)\)/g;
		let match: RegExpExecArray | null;

		while ((match = linkPattern.exec(content)) !== null) {
			const linkPath = match[2];
			// 외부 URL 제외
			if (!linkPath.startsWith("http://") && !linkPath.startsWith("https://")) {
				paths.push(linkPath);
			}
		}

		return paths;
	}

	/**
	 * 정규식 이스케이프
	 */
	private escapeRegex(str: string): string {
		return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
	}

	/**
	 * 모든 관계 항목 수집
	 */
	private collectAllRelationshipItems(
		relationships: DocumentRelationships,
	): RelationshipItem[] {
		return [
			...relationships.parent,
			...relationships.children,
			...relationships.dependencies,
			...relationships.siblingsBefore,
			...relationships.siblingsAfter,
			...relationships.siblingsRelated,
			...relationships.origin,
			...relationships.implements,
			...relationships.references,
			...relationships.tests,
			...relationships.examples,
			...relationships.specifications,
			...relationships.useCases,
			...relationships.requirements,
			...relationships.api,
		];
	}

	/**
	 * 이 문서를 참조하는 다른 문서들 찾기
	 */
	private async findReferencingDocuments(
		targetPath: string,
		graphDB?: GraphDatabase,
	): Promise<string[]> {
		// GraphDB가 있으면 우선 사용 (훨씬 빠름)
		if (graphDB) {
			return this.findReferencingDocumentsFromGraphDB(targetPath, graphDB);
		}

		// GraphDB가 없으면 전체 스캔
		const referencingDocs: string[] = [];
		const targetAbsolutePath = path.resolve(targetPath);

		// 프로젝트 루트에서 모든 마크다운 파일 찾기
		const allMarkdownFiles = await this.findAllMarkdownFiles(this.projectRoot);

		for (const docPath of allMarkdownFiles) {
			// 이동하려는 파일 자신은 제외
			if (path.resolve(docPath) === targetAbsolutePath) {
				continue;
			}

			try {
				const content = await fs.readFile(docPath, "utf-8");

				// 이 문서가 targetPath를 참조하는지 확인
				if (await this.documentReferencesTarget(content, docPath, targetPath)) {
					referencingDocs.push(docPath);
				}
			} catch (error) {
				// 파일 읽기 실패는 무시
				continue;
			}
		}

		return referencingDocs;
	}

	/**
	 * GraphDB를 사용하여 역참조 찾기 (최적화)
	 */
	private async findReferencingDocumentsFromGraphDB(
		targetPath: string,
		graphDB: GraphDatabase,
	): Promise<string[]> {
		try {
			const targetAbsolutePath = path.resolve(targetPath);

			// GraphDB에서 이 파일을 타겟으로 하는 모든 엣지 찾기
			const query = `
				SELECT DISTINCT e.source_file
				FROM edges e
				JOIN nodes n ON e.end_node_id = n.id
				WHERE n.source_file = ?
			`;

			const rows = await graphDB.runQuery(query, [targetAbsolutePath]);
			return rows.map((row: any) => row.source_file).filter((file: string) => file);
		} catch (error) {
			console.warn("GraphDB query failed, falling back to full scan:", (error as Error).message);
			// GraphDB 실패 시 전체 스캔으로 폴백
			return this.findReferencingDocuments(targetPath, undefined);
		}
	}

	/**
	 * 프로젝트 루트에서 모든 마크다운 파일 찾기
	 */
	private async findAllMarkdownFiles(rootDir: string): Promise<string[]> {
		const markdownFiles: string[] = [];

		async function scanDirectory(dir: string): Promise<void> {
			try {
				const entries = await fs.readdir(dir, { withFileTypes: true });

				for (const entry of entries) {
					const fullPath = path.join(dir, entry.name);

					// node_modules, .git 등 제외
					if (entry.name === "node_modules" || entry.name === ".git" || entry.name === "dist") {
						continue;
					}

					if (entry.isDirectory()) {
						await scanDirectory(fullPath);
					} else if (entry.isFile() && entry.name.endsWith(".md")) {
						markdownFiles.push(fullPath);
					}
				}
			} catch (error) {
				// 디렉토리 접근 실패는 무시
			}
		}

		await scanDirectory(rootDir);
		return markdownFiles;
	}

	/**
	 * 문서가 특정 타겟을 참조하는지 확인
	 */
	private async documentReferencesTarget(
		content: string,
		docPath: string,
		targetPath: string,
	): Promise<boolean> {
		try {
			// 문서 분석
			const analysis = await this.analyzer.analyze(content, docPath);
			const allItems = this.collectAllRelationshipItems(analysis.relationships);

			// targetPath의 절대 경로
			const targetAbsolutePath = path.resolve(targetPath);

			// 각 관계 항목이 targetPath를 가리키는지 확인
			for (const item of allItems) {
				// 외부 URL은 건너뜀
				if (item.path.startsWith("http://") || item.path.startsWith("https://")) {
					continue;
				}

				// item.path는 이미 절대 경로 (FractalDocumentAnalyzer가 resolve함)
				const itemAbsolutePath = path.resolve(item.path);

				if (itemAbsolutePath === targetAbsolutePath) {
					return true;
				}
			}

			return false;
		} catch (error) {
			return false;
		}
	}

	/**
	 * 참조하는 문서 업데이트
	 */
	private async updateReferencingDocument(
		docPath: string,
		oldTargetPath: string,
		newTargetPath: string,
	): Promise<void> {
		const content = await fs.readFile(docPath, "utf-8");

		// 원본 마크다운에서 실제 경로 추출
		const originalPaths = this.extractOriginalPaths(content);
		let updatedContent = content;
		let hasChanges = false;

		const docDir = path.dirname(docPath);
		const oldTargetAbsolute = path.resolve(oldTargetPath);

		for (const originalPath of originalPaths) {
			// 원본 경로를 절대 경로로 변환
			const resolvedPath = path.resolve(docDir, originalPath);

			// oldTargetPath를 가리키는지 확인
			if (resolvedPath === oldTargetAbsolute) {
				// 새 위치로의 상대 경로 계산
				const newRelativePath = path.relative(docDir, newTargetPath);

				// 상대 경로가 .으로 시작하지 않으면 ./를 붙임
				const normalizedNewPath = newRelativePath.startsWith(".")
					? newRelativePath
					: `./${newRelativePath}`;

				// 경로 치환
				const linkPattern = new RegExp(
					`(\\[[^\\]]+\\]\\()${this.escapeRegex(originalPath)}(\\))`,
					"g",
				);
				updatedContent = updatedContent.replace(
					linkPattern,
					`$1${normalizedNewPath}$2`,
				);
				hasChanges = true;

				console.log(
					`  Updated in ${path.relative(this.projectRoot, docPath)}: ${originalPath} → ${normalizedNewPath}`,
				);
			}
		}

		if (hasChanges) {
			await fs.writeFile(docPath, updatedContent, "utf-8");
		}
	}

	/**
	 * 파일 존재 확인
	 */
	private async fileExists(filePath: string): Promise<boolean> {
		try {
			await fs.access(filePath);
			return true;
		} catch {
			return false;
		}
	}

	/**
	 * 배치 마이그레이션
	 */
	async migrateBatch(
		migrations: Array<{ source: string; target: string }>,
		options: MigrationOptions = {},
	): Promise<MigrationResult[]> {
		const results: MigrationResult[] = [];

		for (const { source, target } of migrations) {
			const result = await this.migrate(source, target, options);
			results.push(result);
		}

		return results;
	}

	/**
	 * 디렉토리인지 확인
	 */
	private async isDirectory(filePath: string): Promise<boolean> {
		try {
			const stats = await fs.stat(filePath);
			return stats.isDirectory();
		} catch {
			return false;
		}
	}

	/**
	 * 폴더 이동 및 경로 보정
	 * 하위의 모든 마크다운 파일을 재귀적으로 이동하고 경로를 보정합니다.
	 */
	async migrateFolder(
		sourceFolder: string,
		targetFolder: string,
		options: MigrationOptions = {},
	): Promise<MigrationResult> {
		const result: MigrationResult = {
			success: false,
			sourcePath: sourceFolder,
			targetPath: targetFolder,
			linksUpdated: 0,
			warnings: [],
			errors: [],
			subResults: [],
		};

		const { execute = false, createBackup = true, updateReferences = true } =
			options;

		try {
			// 1. 원본 폴더 존재 확인
			const sourceFolderExists = await this.fileExists(sourceFolder);
			if (!sourceFolderExists) {
				result.errors.push(`Source folder does not exist: ${sourceFolder}`);
				return result;
			}

			const isDir = await this.isDirectory(sourceFolder);
			if (!isDir) {
				result.errors.push(
					`Source path is not a directory: ${sourceFolder}`,
				);
				return result;
			}

			// 2. 하위의 모든 마크다운 파일 찾기
			const markdownFiles = await this.findMarkdownFilesInFolder(sourceFolder);

			if (markdownFiles.length === 0) {
				result.warnings.push(
					`No markdown files found in folder: ${sourceFolder}`,
				);
				result.success = true;
				return result;
			}

			console.log(
				`\n📁 Migrating folder: ${sourceFolder} → ${targetFolder}`,
			);
			console.log(`   Found ${markdownFiles.length} markdown files\n`);

			// 3. Dry-run 모드 출력
			if (!execute) {
				console.log("=== DRY RUN MODE ===");
				console.log(`Would migrate ${markdownFiles.length} files:\n`);
				for (const file of markdownFiles) {
					const relativePath = path.relative(sourceFolder, file);
					const targetFilePath = path.join(targetFolder, relativePath);
					console.log(`  ${file} → ${targetFilePath}`);
				}
				result.success = true;
				return result;
			}

			// 4. 대상 폴더 생성
			await fs.mkdir(targetFolder, { recursive: true });

			// 5. 각 파일을 새 위치로 이동
			// Phase 1: 먼저 모든 파일의 내부 경로를 보정하여 이동
			for (const file of markdownFiles) {
				const relativePath = path.relative(sourceFolder, file);
				const targetFilePath = path.join(targetFolder, relativePath);

				const fileResult = await this.migrate(file, targetFilePath, {
					execute: true,
					createBackup,
					updateReferences: false, // 개별 파일 이동 시에는 역참조 업데이트 미루기
					graphDB: options.graphDB,
				});

				result.subResults?.push(fileResult);

				if (fileResult.success) {
					result.linksUpdated += fileResult.linksUpdated;
				} else {
					result.warnings.push(
						`Failed to migrate ${file}: ${fileResult.errors.join(", ")}`,
					);
				}
			}

			// Phase 2: 폴더 이동 완료 후, 외부에서 이 폴더 내 파일을 참조하는 문서들 일괄 업데이트
			if (updateReferences) {
				console.log(
					"\n🔍 Scanning for external documents referencing moved files...",
				);

				// 이동한 각 파일에 대해 역참조 찾기
				const allReferencingDocs = new Set<string>();

				for (const file of markdownFiles) {
					const relativePath = path.relative(sourceFolder, file);
					const targetFilePath = path.join(targetFolder, relativePath);

					const referencingDocs = await this.findReferencingDocuments(
						file,
						options.graphDB || this.graphDB,
					);

					// 이동한 폴더 내부의 파일은 제외 (이미 Phase 1에서 처리됨)
					for (const doc of referencingDocs) {
						if (!doc.startsWith(sourceFolder)) {
							allReferencingDocs.add(doc);
						}
					}
				}

				if (allReferencingDocs.size > 0) {
					console.log(
						`\n📝 Found ${allReferencingDocs.size} external documents with references:`,
					);
					allReferencingDocs.forEach((doc) => {
						console.log(`   - ${path.relative(this.projectRoot, doc)}`);
					});

					console.log("\n🔧 Updating external references...");

					// 각 외부 문서에서 이동한 파일들에 대한 참조 업데이트
					for (const docPath of allReferencingDocs) {
						for (const file of markdownFiles) {
							const relativePath = path.relative(sourceFolder, file);
							const targetFilePath = path.join(targetFolder, relativePath);

							await this.updateReferencingDocument(
								docPath,
								file,
								targetFilePath,
							);
						}
					}

					result.warnings.push(
						`Updated ${allReferencingDocs.size} external referencing documents`,
					);
				} else {
					console.log("   No external referencing documents found.");
				}
			}

			// 6. 원본 폴더가 비어있으면 삭제
			const remainingFiles = await fs.readdir(sourceFolder);
			if (remainingFiles.length === 0) {
				await fs.rmdir(sourceFolder);
				console.log(`\n🗑️  Removed empty source folder: ${sourceFolder}`);
			} else {
				result.warnings.push(
					`Source folder not empty, skipped removal: ${sourceFolder}`,
				);
			}

			result.success = true;
			console.log(
				`\n✅ Successfully migrated folder with ${markdownFiles.length} files`,
			);
			console.log(`   Total links updated: ${result.linksUpdated}`);
		} catch (error) {
			result.errors.push(`Folder migration failed: ${(error as Error).message}`);
		}

		return result;
	}

	/**
	 * 특정 폴더 내의 모든 마크다운 파일 찾기
	 */
	private async findMarkdownFilesInFolder(
		folderPath: string,
	): Promise<string[]> {
		const markdownFiles: string[] = [];

		async function scanDirectory(dir: string): Promise<void> {
			try {
				const entries = await fs.readdir(dir, { withFileTypes: true });

				for (const entry of entries) {
					const fullPath = path.join(dir, entry.name);

					if (entry.isDirectory()) {
						await scanDirectory(fullPath);
					} else if (entry.isFile() && entry.name.endsWith(".md")) {
						markdownFiles.push(fullPath);
					}
				}
			} catch (error) {
				// 디렉토리 접근 실패는 무시
			}
		}

		await scanDirectory(folderPath);
		return markdownFiles;
	}
}
