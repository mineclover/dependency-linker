/**
 * Optimized Graph Database
 * 최적화된 그래프 데이터베이스 - 모듈화된 구조로 성능과 유지보수성 향상
 */

import { GraphDatabaseCore } from "./core/GraphDatabaseCore";
import { NodeManager } from "./core/NodeManager";
import { RelationshipManager } from "./core/RelationshipManager";
import { ProjectManager } from "./core/ProjectManager";
import { EdgeTypeManager } from "./core/EdgeTypeManager";
import type {
	GraphNode,
	GraphRelationship,
	ProjectInfo,
	AnalysisSession,
	GraphQueryOptions,
	RelationshipQueryOptions,
} from "./core/GraphDatabaseCore";
import type { EdgeTypeDefinition } from "./core/EdgeTypeManager";

/**
 * 최적화된 그래프 데이터베이스 클래스
 */
export class OptimizedGraphDatabase extends GraphDatabaseCore {
	private nodeManager!: NodeManager;
	private relationshipManager!: RelationshipManager;
	private projectManager!: ProjectManager;
	private edgeTypeManager!: EdgeTypeManager;

	constructor(dbPath: string) {
		super(dbPath);
	}

	/**
	 * 데이터베이스 초기화 (오버라이드)
	 */
	override async initialize(): Promise<void> {
		await super.initialize();

		if (this.db) {
			this.nodeManager = new NodeManager(this.db);
			this.relationshipManager = new RelationshipManager(this.db);
			this.projectManager = new ProjectManager(this.db);
			this.edgeTypeManager = new EdgeTypeManager(this.db);

			// 기본 Edge Type들 초기화
			await this.edgeTypeManager.initializeDefaultEdgeTypes();
		}
	}

	// ===== NODE MANAGEMENT =====

	/**
	 * 노드 생성 또는 업데이트
	 */
	async upsertNode(node: GraphNode): Promise<number> {
		return this.nodeManager.upsertNode(node);
	}

	/**
	 * 노드 조회
	 */
	async findNodes(options: GraphQueryOptions = {}): Promise<GraphNode[]> {
		return this.nodeManager.findNodes(options);
	}

	/**
	 * ID로 노드 조회
	 */
	async getNodesByIds(nodeIds: number[]): Promise<GraphNode[]> {
		return this.nodeManager.getNodesByIds(nodeIds);
	}

	/**
	 * 노드 삭제
	 */
	async deleteNode(nodeId: number): Promise<void> {
		return this.nodeManager.deleteNode(nodeId);
	}

	/**
	 * 노드 수 조회
	 */
	async getNodeCount(options: GraphQueryOptions = {}): Promise<number> {
		return this.nodeManager.getNodeCount(options);
	}

	// ===== RELATIONSHIP MANAGEMENT =====

	/**
	 * 관계 생성 또는 업데이트
	 */
	async upsertRelationship(relationship: GraphRelationship): Promise<number> {
		return this.relationshipManager.upsertRelationship(relationship);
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
		return this.relationshipManager.upsertRDFRelationship(
			fromRdfAddress,
			toRdfAddress,
			relationshipType,
			metadata,
		);
	}

	/**
	 * 관계 조회
	 */
	async findRelationships(
		options: RelationshipQueryOptions = {},
	): Promise<GraphRelationship[]> {
		return this.relationshipManager.findRelationships(options);
	}

	/**
	 * ID로 관계 조회
	 */
	async getRelationshipsByIds(
		relationshipIds: number[],
	): Promise<GraphRelationship[]> {
		return this.relationshipManager.getRelationshipsByIds(relationshipIds);
	}

	/**
	 * 노드 의존성 조회
	 */
	async findNodeDependencies(
		nodeId: number,
		relationshipTypes: string[] = [],
	): Promise<GraphRelationship[]> {
		return this.relationshipManager.findNodeDependencies(
			nodeId,
			relationshipTypes,
		);
	}

	/**
	 * 노드 의존자 조회
	 */
	async findNodeDependents(
		nodeId: number,
		relationshipTypes: string[] = [],
	): Promise<GraphRelationship[]> {
		return this.relationshipManager.findNodeDependents(
			nodeId,
			relationshipTypes,
		);
	}

	/**
	 * 의존성 경로 조회
	 */
	async findDependencyPath(
		fromNodeId: number,
		toNodeId: number,
		maxDepth: number = 10,
	): Promise<GraphRelationship[]> {
		return this.relationshipManager.findDependencyPath(
			fromNodeId,
			toNodeId,
			maxDepth,
		);
	}

	/**
	 * 관계 삭제
	 */
	async deleteRelationship(relationshipId: number): Promise<void> {
		return this.relationshipManager.deleteRelationship(relationshipId);
	}

	/**
	 * 관계 수 조회
	 */
	async getRelationshipCount(
		options: RelationshipQueryOptions = {},
	): Promise<number> {
		return this.relationshipManager.getRelationshipCount(options);
	}

	// ===== PROJECT MANAGEMENT =====

	/**
	 * 프로젝트 생성 또는 업데이트
	 */
	async upsertProject(project: ProjectInfo): Promise<number> {
		return this.projectManager.upsertProject(project);
	}

	/**
	 * 프로젝트 조회
	 */
	async findProjects(name?: string, rootPath?: string): Promise<ProjectInfo[]> {
		return this.projectManager.findProjects(name, rootPath);
	}

	/**
	 * 프로젝트 삭제
	 */
	async deleteProject(projectId: number): Promise<void> {
		return this.projectManager.deleteProject(projectId);
	}

	/**
	 * 분석 세션 생성
	 */
	async createSession(session: AnalysisSession): Promise<number> {
		return this.projectManager.createSession(session);
	}

	/**
	 * 분석 세션 업데이트
	 */
	async updateSession(
		sessionId: number,
		updates: Partial<AnalysisSession>,
	): Promise<void> {
		return this.projectManager.updateSession(sessionId, updates);
	}

	/**
	 * 분석 세션 조회
	 */
	async findSessions(
		projectId?: number,
		status?: string,
		limit?: number,
	): Promise<AnalysisSession[]> {
		return this.projectManager.findSessions(projectId, status, limit);
	}

	/**
	 * 분석 세션 삭제
	 */
	async deleteSession(sessionId: number): Promise<void> {
		return this.projectManager.deleteSession(sessionId);
	}

	/**
	 * 프로젝트 통계 조회
	 */
	async getProjectStatistics(projectId: number): Promise<{
		nodeCount: number;
		relationshipCount: number;
		sessionCount: number;
		lastAnalysisDate?: Date;
	}> {
		return this.projectManager.getProjectStatistics(projectId);
	}

	// ===== EDGE TYPE MANAGEMENT =====

	/**
	 * Edge Type 생성
	 */
	async createEdgeType(definition: EdgeTypeDefinition): Promise<void> {
		return this.edgeTypeManager.createEdgeType(definition);
	}

	/**
	 * Edge Type 업데이트
	 */
	async updateEdgeType(
		type: string,
		updates: Partial<EdgeTypeDefinition>,
	): Promise<void> {
		return this.edgeTypeManager.updateEdgeType(type, updates);
	}

	/**
	 * Edge Type 삭제
	 */
	async deleteEdgeType(type: string): Promise<void> {
		return this.edgeTypeManager.deleteEdgeType(type);
	}

	/**
	 * Edge Type 조회
	 */
	async findEdgeType(type: string): Promise<EdgeTypeDefinition | null> {
		return this.edgeTypeManager.findEdgeType(type);
	}

	/**
	 * 모든 Edge Type 조회
	 */
	async findAllEdgeTypes(): Promise<EdgeTypeDefinition[]> {
		return this.edgeTypeManager.findAllEdgeTypes();
	}

	/**
	 * Edge Type 존재 여부 확인
	 */
	async edgeTypeExists(type: string): Promise<boolean> {
		return this.edgeTypeManager.edgeTypeExists(type);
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
		return this.edgeTypeManager.getEdgeTypeStatistics();
	}

	// ===== UTILITY METHODS =====

	/**
	 * 데이터베이스 통계 조회
	 */
	async getDatabaseStatistics(): Promise<{
		nodeCount: number;
		relationshipCount: number;
		projectCount: number;
		sessionCount: number;
		edgeTypeCount: number;
	}> {
		const [
			nodeCount,
			relationshipCount,
			projectCount,
			sessionCount,
			edgeTypeStats,
		] = await Promise.all([
			this.getNodeCount(),
			this.getRelationshipCount(),
			this.projectManager.findProjects().then((projects) => projects.length),
			this.projectManager.findSessions().then((sessions) => sessions.length),
			this.getEdgeTypeStatistics(),
		]);

		return {
			nodeCount,
			relationshipCount,
			projectCount,
			sessionCount,
			edgeTypeCount: edgeTypeStats.totalTypes,
		};
	}

	/**
	 * 데이터베이스 정리
	 */
	async cleanup(): Promise<void> {
		// 고아 관계 삭제
		await this.cleanupOrphanedRelationships();

		// 고아 노드 삭제
		await this.cleanupOrphanedNodes();
	}

	/**
	 * 고아 관계 정리
	 */
	private async cleanupOrphanedRelationships(): Promise<void> {
		if (!this.db) return;

		const sql = `
			DELETE FROM relationships 
			WHERE from_node_id NOT IN (SELECT id FROM nodes) 
			OR to_node_id NOT IN (SELECT id FROM nodes)
		`;

		return new Promise((resolve, reject) => {
			this.db!.run(sql, [], (err: Error | null) => {
				if (err) {
					reject(
						new Error(
							`Failed to cleanup orphaned relationships: ${err.message}`,
						),
					);
				} else {
					resolve();
				}
			});
		});
	}

	/**
	 * 고아 노드 정리
	 */
	private async cleanupOrphanedNodes(): Promise<void> {
		if (!this.db) return;

		const sql = `
			DELETE FROM nodes 
			WHERE id NOT IN (
				SELECT DISTINCT from_node_id FROM relationships 
				UNION 
				SELECT DISTINCT to_node_id FROM relationships
			)
		`;

		return new Promise((resolve, reject) => {
			this.db!.run(sql, [], (err: Error | null) => {
				if (err) {
					reject(new Error(`Failed to cleanup orphaned nodes: ${err.message}`));
				} else {
					resolve();
				}
			});
		});
	}
}
