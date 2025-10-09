/**
 * Edge Type Management for Graph Database
 * 그래프 데이터베이스의 Edge Type 관리 기능
 */

import type { Database } from "sqlite3";

export interface EdgeTypeDefinition {
	type: string;
	description: string;
	schema: Record<string, any>;
	isDirected: boolean;
	isTransitive: boolean;
	isInheritable: boolean;
	priority: number;
}

export class EdgeTypeManager {
	constructor(private db: Database) {}

	/**
	 * Edge Type 생성
	 */
	async createEdgeType(definition: EdgeTypeDefinition): Promise<void> {
		const schema = JSON.stringify(definition.schema);

		const sql = `
			INSERT INTO edge_types (
				type, description, schema, is_directed, is_transitive, is_inheritable, priority
			) VALUES (?, ?, ?, ?, ?, ?, ?)
			ON CONFLICT(type) DO UPDATE SET
				description = excluded.description,
				schema = excluded.schema,
				is_directed = excluded.is_directed,
				is_transitive = excluded.is_transitive,
				is_inheritable = excluded.is_inheritable,
				priority = excluded.priority
		`;

		return new Promise((resolve, reject) => {
			this.db.run(
				sql,
				[
					definition.type,
					definition.description,
					schema,
					definition.isDirected ? 1 : 0,
					definition.isTransitive ? 1 : 0,
					definition.isInheritable ? 1 : 0,
					definition.priority,
				],
				(err: Error | null) => {
					if (err) {
						reject(new Error(`Failed to create edge type: ${err.message}`));
					} else {
						resolve();
					}
				},
			);
		});
	}

	/**
	 * Edge Type 업데이트
	 */
	async updateEdgeType(
		type: string,
		updates: Partial<EdgeTypeDefinition>,
	): Promise<void> {
		const updateFields: string[] = [];
		const params: any[] = [];

		if (updates.description !== undefined) {
			updateFields.push("description = ?");
			params.push(updates.description);
		}

		if (updates.schema !== undefined) {
			updateFields.push("schema = ?");
			params.push(JSON.stringify(updates.schema));
		}

		if (updates.isDirected !== undefined) {
			updateFields.push("is_directed = ?");
			params.push(updates.isDirected ? 1 : 0);
		}

		if (updates.isTransitive !== undefined) {
			updateFields.push("is_transitive = ?");
			params.push(updates.isTransitive ? 1 : 0);
		}

		if (updates.isInheritable !== undefined) {
			updateFields.push("is_inheritable = ?");
			params.push(updates.isInheritable ? 1 : 0);
		}

		if (updates.priority !== undefined) {
			updateFields.push("priority = ?");
			params.push(updates.priority);
		}

		if (updateFields.length === 0) {
			return; // 업데이트할 필드가 없음
		}

		const sql = `UPDATE edge_types SET ${updateFields.join(", ")} WHERE type = ?`;
		params.push(type);

		return new Promise((resolve, reject) => {
			this.db.run(sql, params, (err: Error | null) => {
				if (err) {
					reject(new Error(`Failed to update edge type: ${err.message}`));
				} else {
					resolve();
				}
			});
		});
	}

	/**
	 * Edge Type 삭제
	 */
	async deleteEdgeType(type: string): Promise<void> {
		const sql = "DELETE FROM edge_types WHERE type = ?";

		return new Promise((resolve, reject) => {
			this.db.run(sql, [type], (err: Error | null) => {
				if (err) {
					reject(new Error(`Failed to delete edge type: ${err.message}`));
				} else {
					resolve();
				}
			});
		});
	}

	/**
	 * Edge Type 조회
	 */
	async findEdgeType(type: string): Promise<EdgeTypeDefinition | null> {
		const sql = "SELECT * FROM edge_types WHERE type = ?";

		return new Promise((resolve, reject) => {
			this.db.get(sql, [type], (err: Error | null, row: any) => {
				if (err) {
					reject(new Error(`Failed to find edge type: ${err.message}`));
				} else if (row) {
					resolve({
						type: row.type,
						description: row.description,
						schema: JSON.parse(row.schema),
						isDirected: row.is_directed === 1,
						isTransitive: row.is_transitive === 1,
						isInheritable: row.is_inheritable === 1,
						priority: row.priority,
					});
				} else {
					resolve(null);
				}
			});
		});
	}

	/**
	 * 모든 Edge Type 조회
	 */
	async findAllEdgeTypes(): Promise<EdgeTypeDefinition[]> {
		const sql = "SELECT * FROM edge_types ORDER BY priority DESC, type";

		return new Promise((resolve, reject) => {
			this.db.all(sql, [], (err: Error | null, rows: any[]) => {
				if (err) {
					reject(new Error(`Failed to find all edge types: ${err.message}`));
				} else {
					const edgeTypes: EdgeTypeDefinition[] = rows.map((row) => ({
						type: row.type,
						description: row.description,
						schema: JSON.parse(row.schema),
						isDirected: row.is_directed === 1,
						isTransitive: row.is_transitive === 1,
						isInheritable: row.is_inheritable === 1,
						priority: row.priority,
					}));
					resolve(edgeTypes);
				}
			});
		});
	}

	/**
	 * Edge Type 존재 여부 확인
	 */
	async edgeTypeExists(type: string): Promise<boolean> {
		const sql = "SELECT 1 FROM edge_types WHERE type = ? LIMIT 1";

		return new Promise((resolve, reject) => {
			this.db.get(sql, [type], (err: Error | null, row: any) => {
				if (err) {
					reject(
						new Error(`Failed to check edge type existence: ${err.message}`),
					);
				} else {
					resolve(!!row);
				}
			});
		});
	}

	/**
	 * Edge Type 통계 조회
	 */
	async getEdgeTypeStatistics(): Promise<{
		totalTypes: number;
		directedTypes: number;
		transitiveTypes: number;
		inheritableTypes: number;
	}> {
		const sql = `
			SELECT 
				COUNT(*) as total_types,
				SUM(CASE WHEN is_directed = 1 THEN 1 ELSE 0 END) as directed_types,
				SUM(CASE WHEN is_transitive = 1 THEN 1 ELSE 0 END) as transitive_types,
				SUM(CASE WHEN is_inheritable = 1 THEN 1 ELSE 0 END) as inheritable_types
			FROM edge_types
		`;

		return new Promise((resolve, reject) => {
			this.db.get(sql, [], (err: Error | null, row: any) => {
				if (err) {
					reject(
						new Error(`Failed to get edge type statistics: ${err.message}`),
					);
				} else {
					resolve({
						totalTypes: row.total_types,
						directedTypes: row.directed_types,
						transitiveTypes: row.transitive_types,
						inheritableTypes: row.inheritable_types,
					});
				}
			});
		});
	}

	/**
	 * 기본 Edge Type들 초기화
	 */
	async initializeDefaultEdgeTypes(): Promise<void> {
		const defaultTypes: EdgeTypeDefinition[] = [
			{
				type: "imports",
				description: "Import relationship (A imports B)",
				schema: {},
				isDirected: true,
				isTransitive: false,
				isInheritable: true,
				priority: 1,
			},
			{
				type: "exports",
				description: "Export relationship (A exports B)",
				schema: {},
				isDirected: true,
				isTransitive: false,
				isInheritable: true,
				priority: 1,
			},
			{
				type: "defines",
				description: "Symbol defines relationship (A defines B)",
				schema: {},
				isDirected: true,
				isTransitive: false,
				isInheritable: true,
				priority: 0,
			},
			{
				type: "uses",
				description: "Usage relationship (A uses B)",
				schema: {},
				isDirected: true,
				isTransitive: true,
				isInheritable: true,
				priority: 2,
			},
			{
				type: "extends",
				description: "Inheritance relationship (A extends B)",
				schema: {},
				isDirected: true,
				isTransitive: true,
				isInheritable: true,
				priority: 0,
			},
		];

		for (const edgeType of defaultTypes) {
			await this.createEdgeType(edgeType);
		}
	}
}
