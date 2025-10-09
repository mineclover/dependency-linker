/**
 * Relationship Management for Graph Database
 * 그래프 데이터베이스의 관계 관리 기능
 */

import type { Database } from "sqlite3";
import type {
	GraphRelationship,
	RelationshipQueryOptions,
} from "./GraphDatabaseCore";

export class RelationshipManager {
	constructor(private db: Database) {}

	/**
	 * 관계 생성 또는 업데이트
	 */
	async upsertRelationship(relationship: GraphRelationship): Promise<number> {
		const metadata = JSON.stringify(relationship.metadata || {});

		const sql = `
			INSERT INTO relationships (
				from_node_id, to_node_id, type, label, metadata, weight, source_file
			) VALUES (?, ?, ?, ?, ?, ?, ?)
			ON CONFLICT(from_node_id, to_node_id, type) DO UPDATE SET
				label = excluded.label,
				metadata = excluded.metadata,
				weight = excluded.weight,
				source_file = excluded.source_file
		`;

		return new Promise((resolve, reject) => {
			this.db.run(
				sql,
				[
					relationship.fromNodeId,
					relationship.toNodeId,
					relationship.type,
					relationship.label || null,
					metadata,
					relationship.weight || null,
					relationship.sourceFile || null,
				],
				function (err: Error | null) {
					if (err) {
						reject(new Error(`Failed to upsert relationship: ${err.message}`));
					} else {
						resolve(this.lastID);
					}
				},
			);
		});
	}

	/**
	 * RDF 관계 생성 또는 업데이트
	 */
	async upsertRDFRelationship(
		fromRdfAddress: string,
		toRdfAddress: string,
		relationshipType: string,
		metadata?: Record<string, any>,
	): Promise<number> {
		const metadataJson = JSON.stringify(metadata || {});

		const sql = `
			INSERT INTO rdf_relationships (
				from_rdf_address, to_rdf_address, relationship_type, metadata
			) VALUES (?, ?, ?, ?)
			ON CONFLICT(from_rdf_address, to_rdf_address, relationship_type) DO UPDATE SET
				metadata = excluded.metadata
		`;

		return new Promise((resolve, reject) => {
			this.db.run(
				sql,
				[fromRdfAddress, toRdfAddress, relationshipType, metadataJson],
				function (err: Error | null) {
					if (err) {
						reject(
							new Error(`Failed to upsert RDF relationship: ${err.message}`),
						);
					} else {
						resolve(this.lastID);
					}
				},
			);
		});
	}

	/**
	 * 관계 조회
	 */
	async findRelationships(
		options: RelationshipQueryOptions = {},
	): Promise<GraphRelationship[]> {
		let sql = "SELECT * FROM relationships WHERE 1=1";
		const params: any[] = [];

		// 시작 노드 필터
		if (options.fromNodeIds && options.fromNodeIds.length > 0) {
			sql += ` AND from_node_id IN (${options.fromNodeIds.map(() => "?").join(",")})`;
			params.push(...options.fromNodeIds);
		}

		// 종료 노드 필터
		if (options.toNodeIds && options.toNodeIds.length > 0) {
			sql += ` AND to_node_id IN (${options.toNodeIds.map(() => "?").join(",")})`;
			params.push(...options.toNodeIds);
		}

		// 타입 필터
		if (options.types && options.types.length > 0) {
			sql += ` AND type IN (${options.types.map(() => "?").join(",")})`;
			params.push(...options.types);
		}

		// 라벨 필터
		if (options.labels && options.labels.length > 0) {
			sql += ` AND label IN (${options.labels.map(() => "?").join(",")})`;
			params.push(...options.labels);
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
					reject(new Error(`Failed to find relationships: ${err.message}`));
				} else {
					const relationships: GraphRelationship[] = rows.map((row) => ({
						id: row.id,
						fromNodeId: row.from_node_id,
						toNodeId: row.to_node_id,
						type: row.type,
						label: row.label,
						metadata: row.metadata ? JSON.parse(row.metadata) : {},
						weight: row.weight,
						sourceFile: row.source_file,
					}));
					resolve(relationships);
				}
			});
		});
	}

	/**
	 * ID로 관계 조회
	 */
	async getRelationshipsByIds(
		relationshipIds: number[],
	): Promise<GraphRelationship[]> {
		if (relationshipIds.length === 0) return [];

		const sql = `SELECT * FROM relationships WHERE id IN (${relationshipIds.map(() => "?").join(",")})`;

		return new Promise((resolve, reject) => {
			this.db.all(sql, relationshipIds, (err: Error | null, rows: any[]) => {
				if (err) {
					reject(
						new Error(`Failed to get relationships by IDs: ${err.message}`),
					);
				} else {
					const relationships: GraphRelationship[] = rows.map((row) => ({
						id: row.id,
						fromNodeId: row.from_node_id,
						toNodeId: row.to_node_id,
						type: row.type,
						label: row.label,
						metadata: row.metadata ? JSON.parse(row.metadata) : {},
						weight: row.weight,
						sourceFile: row.source_file,
					}));
					resolve(relationships);
				}
			});
		});
	}

	/**
	 * 노드 의존성 조회
	 */
	async findNodeDependencies(
		nodeId: number,
		relationshipTypes: string[] = [],
	): Promise<GraphRelationship[]> {
		let sql = "SELECT * FROM relationships WHERE from_node_id = ?";
		const params: any[] = [nodeId];

		if (relationshipTypes.length > 0) {
			sql += ` AND type IN (${relationshipTypes.map(() => "?").join(",")})`;
			params.push(...relationshipTypes);
		}

		sql += " ORDER BY id";

		return new Promise((resolve, reject) => {
			this.db.all(sql, params, (err: Error | null, rows: any[]) => {
				if (err) {
					reject(new Error(`Failed to find node dependencies: ${err.message}`));
				} else {
					const relationships: GraphRelationship[] = rows.map((row) => ({
						id: row.id,
						fromNodeId: row.from_node_id,
						toNodeId: row.to_node_id,
						type: row.type,
						label: row.label,
						metadata: row.metadata ? JSON.parse(row.metadata) : {},
						weight: row.weight,
						sourceFile: row.source_file,
					}));
					resolve(relationships);
				}
			});
		});
	}

	/**
	 * 노드 의존자 조회
	 */
	async findNodeDependents(
		nodeId: number,
		relationshipTypes: string[] = [],
	): Promise<GraphRelationship[]> {
		let sql = "SELECT * FROM relationships WHERE to_node_id = ?";
		const params: any[] = [nodeId];

		if (relationshipTypes.length > 0) {
			sql += ` AND type IN (${relationshipTypes.map(() => "?").join(",")})`;
			params.push(...relationshipTypes);
		}

		sql += " ORDER BY id";

		return new Promise((resolve, reject) => {
			this.db.all(sql, params, (err: Error | null, rows: any[]) => {
				if (err) {
					reject(new Error(`Failed to find node dependents: ${err.message}`));
				} else {
					const relationships: GraphRelationship[] = rows.map((row) => ({
						id: row.id,
						fromNodeId: row.from_node_id,
						toNodeId: row.to_node_id,
						type: row.type,
						label: row.label,
						metadata: row.metadata ? JSON.parse(row.metadata) : {},
						weight: row.weight,
						sourceFile: row.source_file,
					}));
					resolve(relationships);
				}
			});
		});
	}

	/**
	 * 의존성 경로 조회
	 */
	async findDependencyPath(
		fromNodeId: number,
		toNodeId: number,
		maxDepth: number = 10,
	): Promise<GraphRelationship[]> {
		const sql = `
			WITH RECURSIVE dependency_path AS (
				SELECT * FROM relationships 
				WHERE from_node_id = ?
				UNION ALL
				SELECT r.* FROM relationships r
				JOIN dependency_path dp ON r.from_node_id = dp.to_node_id
				WHERE dp.depth < ?
			)
			SELECT * FROM dependency_path 
			WHERE to_node_id = ?
			LIMIT 1
		`;

		return new Promise((resolve, reject) => {
			this.db.all(
				sql,
				[fromNodeId, maxDepth, toNodeId],
				(err: Error | null, rows: any[]) => {
					if (err) {
						reject(new Error(`Failed to find dependency path: ${err.message}`));
					} else {
						const relationships: GraphRelationship[] = rows.map((row) => ({
							id: row.id,
							fromNodeId: row.from_node_id,
							toNodeId: row.to_node_id,
							type: row.type,
							label: row.label,
							metadata: row.metadata ? JSON.parse(row.metadata) : {},
							weight: row.weight,
							sourceFile: row.source_file,
						}));
						resolve(relationships);
					}
				},
			);
		});
	}

	/**
	 * 관계 삭제
	 */
	async deleteRelationship(relationshipId: number): Promise<void> {
		const sql = "DELETE FROM relationships WHERE id = ?";

		return new Promise((resolve, reject) => {
			this.db.run(sql, [relationshipId], (err: Error | null) => {
				if (err) {
					reject(new Error(`Failed to delete relationship: ${err.message}`));
				} else {
					resolve();
				}
			});
		});
	}

	/**
	 * 관계 수 조회
	 */
	async getRelationshipCount(
		options: RelationshipQueryOptions = {},
	): Promise<number> {
		let sql = "SELECT COUNT(*) as count FROM relationships WHERE 1=1";
		const params: any[] = [];

		// 필터 조건 추가
		if (options.types && options.types.length > 0) {
			sql += ` AND type IN (${options.types.map(() => "?").join(",")})`;
			params.push(...options.types);
		}

		return new Promise((resolve, reject) => {
			this.db.get(sql, params, (err: Error | null, row: any) => {
				if (err) {
					reject(new Error(`Failed to get relationship count: ${err.message}`));
				} else {
					resolve(row.count);
				}
			});
		});
	}
}
