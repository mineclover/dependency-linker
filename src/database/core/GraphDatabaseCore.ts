/**
 * Graph Database Core Functionality
 * 그래프 데이터베이스의 핵심 기능을 담당하는 모듈
 */

import { promises as fs } from "node:fs";
import { dirname, join } from "node:path";
import { Database } from "sqlite3";
import type { SupportedLanguage } from "../../core/types";

export interface GraphNode {
	id?: number;
	identifier: string;
	type: string;
	name: string;
	sourceFile: string;
	language: SupportedLanguage;
	semanticTags?: string[];
	metadata?: Record<string, any>;
	startLine?: number;
	startColumn?: number;
	endLine?: number;
	endColumn?: number;
}

export interface GraphRelationship {
	id?: number;
	fromNodeId: number;
	toNodeId: number;
	type: string;
	label?: string;
	metadata?: Record<string, any>;
	weight?: number;
	sourceFile?: string;
}

export interface ProjectInfo {
	id?: number;
	name: string;
	rootPath: string;
	description?: string;
	metadata?: Record<string, any>;
}

export interface AnalysisSession {
	id?: number;
	projectId: number;
	name?: string;
	config?: Record<string, any>;
	startedAt: Date;
	completedAt?: Date;
	status: "running" | "completed" | "failed";
	results?: Record<string, any>;
}

export interface GraphQueryOptions {
	ids?: number[];
	types?: string[];
	identifiers?: string[];
	names?: string[];
	sourceFiles?: string[];
	languages?: SupportedLanguage[];
	semanticTags?: string[];
	metadata?: Record<string, any>;
	limit?: number;
	offset?: number;
}

export interface RelationshipQueryOptions {
	fromNodeIds?: number[];
	toNodeIds?: number[];
	types?: string[];
	labels?: string[];
	metadata?: Record<string, any>;
	limit?: number;
	offset?: number;
}

/**
 * 그래프 데이터베이스 핵심 클래스
 */
export class GraphDatabaseCore {
	protected db: Database | null = null;
	protected initialized = false;

	constructor(protected dbPath: string) {}

	/**
	 * 데이터베이스 초기화
	 */
	async initialize(): Promise<void> {
		if (this.initialized) return;

		await fs.mkdir(dirname(this.dbPath), { recursive: true });

		return new Promise((resolve, reject) => {
			this.db = new Database(this.dbPath, async (err: Error | null) => {
				if (err) {
					reject(new Error(`Failed to open database: ${err.message}`));
					return;
				}

				try {
					await this.createTables();
					this.initialized = true;
					resolve();
				} catch (error) {
					reject(error);
				}
			});
		});
	}

	/**
	 * 스키마 테이블 생성
	 */
	private async createTables(): Promise<void> {
		const schemaPath = join(__dirname, "..", "schema.sql");
		const schema = await fs.readFile(schemaPath, "utf-8");

		return new Promise((resolve, reject) => {
			if (!this.db) {
				reject(new Error("Database not initialized"));
				return;
			}

			this.db.exec(schema, (err: Error | null) => {
				if (err) {
					reject(new Error(`Failed to create tables: ${err.message}`));
				} else {
					resolve();
				}
			});
		});
	}

	/**
	 * 데이터베이스 연결 종료
	 */
	async close(): Promise<void> {
		return new Promise((resolve, reject) => {
			if (!this.db) {
				resolve();
				return;
			}

			this.db.close((err: Error | null) => {
				if (err) {
					reject(new Error(`Failed to close database: ${err.message}`));
				} else {
					this.db = null;
					this.initialized = false;
					resolve();
				}
			});
		});
	}

	/**
	 * 데이터베이스 상태 확인
	 */
	isInitialized(): boolean {
		return this.initialized && this.db !== null;
	}

	/**
	 * 데이터베이스 경로 반환
	 */
	getDatabasePath(): string {
		return this.dbPath;
	}
}
