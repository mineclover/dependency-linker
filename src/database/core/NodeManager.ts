/**
 * Node Management for Graph Database
 * 그래프 데이터베이스의 노드 관리 기능
 */

import type { Database } from "sqlite3";
import type { GraphNode, GraphQueryOptions } from "./GraphDatabaseCore";

export class NodeManager {
	constructor(private db: Database) {}

	/**
	 * 노드 생성 또는 업데이트
	 */
	async upsertNode(node: GraphNode): Promise<number> {
		const semanticTags = JSON.stringify(node.semanticTags || []);
		const metadata = JSON.stringify(node.metadata || {});

		const sql = `
			INSERT INTO nodes (
				identifier, type, name, source_file, language, 
				semantic_tags, metadata, start_line, start_column, end_line, end_column
			) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
			ON CONFLICT(identifier, type, source_file) DO UPDATE SET
				name = excluded.name,
				language = excluded.language,
				semantic_tags = excluded.semantic_tags,
				metadata = excluded.metadata,
				start_line = excluded.start_line,
				start_column = excluded.start_column,
				end_line = excluded.end_line,
				end_column = excluded.end_column
		`;

		return new Promise((resolve, reject) => {
			this.db.run(
				sql,
				[
					node.identifier,
					node.type,
					node.name,
					node.sourceFile,
					node.language,
					semanticTags,
					metadata,
					node.startLine || null,
					node.startColumn || null,
					node.endLine || null,
					node.endColumn || null,
				],
				function (err: Error | null) {
					if (err) {
						reject(new Error(`Failed to upsert node: ${err.message}`));
					} else {
						resolve(this.lastID);
					}
				},
			);
		});
	}

	/**
	 * 노드 조회
	 */
	async findNodes(options: GraphQueryOptions = {}): Promise<GraphNode[]> {
		let sql = "SELECT * FROM nodes WHERE 1=1";
		const params: any[] = [];

		// ID 필터
		if (options.ids && options.ids.length > 0) {
			sql += ` AND id IN (${options.ids.map(() => "?").join(",")})`;
			params.push(...options.ids);
		}

		// 타입 필터
		if (options.types && options.types.length > 0) {
			sql += ` AND type IN (${options.types.map(() => "?").join(",")})`;
			params.push(...options.types);
		}

		// 식별자 필터
		if (options.identifiers && options.identifiers.length > 0) {
			sql += ` AND identifier IN (${options.identifiers.map(() => "?").join(",")})`;
			params.push(...options.identifiers);
		}

		// 이름 필터
		if (options.names && options.names.length > 0) {
			sql += ` AND name IN (${options.names.map(() => "?").join(",")})`;
			params.push(...options.names);
		}

		// 소스 파일 필터
		if (options.sourceFiles && options.sourceFiles.length > 0) {
			sql += ` AND source_file IN (${options.sourceFiles.map(() => "?").join(",")})`;
			params.push(...options.sourceFiles);
		}

		// 언어 필터
		if (options.languages && options.languages.length > 0) {
			sql += ` AND language IN (${options.languages.map(() => "?").join(",")})`;
			params.push(...options.languages);
		}

		// 시맨틱 태그 필터
		if (options.semanticTags && options.semanticTags.length > 0) {
			for (const tag of options.semanticTags) {
				sql += ` AND semantic_tags LIKE ?`;
				params.push(`%"${tag}"%`);
			}
		}

		// 메타데이터 필터
		if (options.metadata) {
			for (const [key, value] of Object.entries(options.metadata)) {
				sql += ` AND metadata LIKE ?`;
				params.push(`%"${key}":"${value}"%`);
			}
		}

		// 정렬 및 제한
		sql += " ORDER BY id";
		if (options.limit) {
			sql += ` LIMIT ${options.limit}`;
		}
		if (options.offset) {
			sql += ` OFFSET ${options.offset}`;
		}

		return new Promise((resolve, reject) => {
			this.db.all(sql, params, (err: Error | null, rows: any[]) => {
				if (err) {
					reject(new Error(`Failed to find nodes: ${err.message}`));
				} else {
					const nodes: GraphNode[] = rows.map((row) => ({
						id: row.id,
						identifier: row.identifier,
						type: row.type,
						name: row.name,
						sourceFile: row.source_file,
						language: row.language,
						semanticTags: row.semantic_tags
							? JSON.parse(row.semantic_tags)
							: [],
						metadata: row.metadata ? JSON.parse(row.metadata) : {},
						startLine: row.start_line,
						startColumn: row.start_column,
						endLine: row.end_line,
						endColumn: row.end_column,
					}));
					resolve(nodes);
				}
			});
		});
	}

	/**
	 * ID로 노드 조회
	 */
	async getNodesByIds(nodeIds: number[]): Promise<GraphNode[]> {
		if (nodeIds.length === 0) return [];

		const sql = `SELECT * FROM nodes WHERE id IN (${nodeIds.map(() => "?").join(",")})`;

		return new Promise((resolve, reject) => {
			this.db.all(sql, nodeIds, (err: Error | null, rows: any[]) => {
				if (err) {
					reject(new Error(`Failed to get nodes by IDs: ${err.message}`));
				} else {
					const nodes: GraphNode[] = rows.map((row) => ({
						id: row.id,
						identifier: row.identifier,
						type: row.type,
						name: row.name,
						sourceFile: row.source_file,
						language: row.language,
						semanticTags: row.semantic_tags
							? JSON.parse(row.semantic_tags)
							: [],
						metadata: row.metadata ? JSON.parse(row.metadata) : {},
						startLine: row.start_line,
						startColumn: row.start_column,
						endLine: row.end_line,
						endColumn: row.end_column,
					}));
					resolve(nodes);
				}
			});
		});
	}

	/**
	 * 노드 삭제
	 */
	async deleteNode(nodeId: number): Promise<void> {
		const sql = "DELETE FROM nodes WHERE id = ?";

		return new Promise((resolve, reject) => {
			this.db.run(sql, [nodeId], (err: Error | null) => {
				if (err) {
					reject(new Error(`Failed to delete node: ${err.message}`));
				} else {
					resolve();
				}
			});
		});
	}

	/**
	 * 노드 수 조회
	 */
	async getNodeCount(options: GraphQueryOptions = {}): Promise<number> {
		let sql = "SELECT COUNT(*) as count FROM nodes WHERE 1=1";
		const params: any[] = [];

		// 필터 조건 추가 (findNodes와 동일한 로직)
		if (options.types && options.types.length > 0) {
			sql += ` AND type IN (${options.types.map(() => "?").join(",")})`;
			params.push(...options.types);
		}

		if (options.sourceFiles && options.sourceFiles.length > 0) {
			sql += ` AND source_file IN (${options.sourceFiles.map(() => "?").join(",")})`;
			params.push(...options.sourceFiles);
		}

		return new Promise((resolve, reject) => {
			this.db.get(sql, params, (err: Error | null, row: any) => {
				if (err) {
					reject(new Error(`Failed to get node count: ${err.message}`));
				} else {
					resolve(row.count);
				}
			});
		});
	}
}
