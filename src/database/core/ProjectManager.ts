/**
 * Project and Session Management for Graph Database
 * 그래프 데이터베이스의 프로젝트 및 세션 관리 기능
 */

import type { Database } from "sqlite3";
import type { ProjectInfo, AnalysisSession } from "./GraphDatabaseCore";

export class ProjectManager {
	constructor(private db: Database) {}

	/**
	 * 프로젝트 생성 또는 업데이트
	 */
	async upsertProject(project: ProjectInfo): Promise<number> {
		const metadata = JSON.stringify(project.metadata || {});

		const sql = `
			INSERT INTO projects (name, root_path, description, metadata)
			VALUES (?, ?, ?, ?)
			ON CONFLICT(name, root_path) DO UPDATE SET
				description = excluded.description,
				metadata = excluded.metadata
		`;

		return new Promise((resolve, reject) => {
			this.db.run(
				sql,
				[project.name, project.rootPath, project.description || null, metadata],
				function (err: Error | null) {
					if (err) {
						reject(new Error(`Failed to upsert project: ${err.message}`));
					} else {
						resolve(this.lastID);
					}
				},
			);
		});
	}

	/**
	 * 프로젝트 조회
	 */
	async findProjects(name?: string, rootPath?: string): Promise<ProjectInfo[]> {
		let sql = "SELECT * FROM projects WHERE 1=1";
		const params: any[] = [];

		if (name) {
			sql += " AND name = ?";
			params.push(name);
		}

		if (rootPath) {
			sql += " AND root_path = ?";
			params.push(rootPath);
		}

		sql += " ORDER BY id";

		return new Promise((resolve, reject) => {
			this.db.all(sql, params, (err: Error | null, rows: any[]) => {
				if (err) {
					reject(new Error(`Failed to find projects: ${err.message}`));
				} else {
					const projects: ProjectInfo[] = rows.map((row) => ({
						id: row.id,
						name: row.name,
						rootPath: row.root_path,
						description: row.description,
						metadata: row.metadata ? JSON.parse(row.metadata) : {},
					}));
					resolve(projects);
				}
			});
		});
	}

	/**
	 * 프로젝트 삭제
	 */
	async deleteProject(projectId: number): Promise<void> {
		const sql = "DELETE FROM projects WHERE id = ?";

		return new Promise((resolve, reject) => {
			this.db.run(sql, [projectId], (err: Error | null) => {
				if (err) {
					reject(new Error(`Failed to delete project: ${err.message}`));
				} else {
					resolve();
				}
			});
		});
	}

	/**
	 * 분석 세션 생성
	 */
	async createSession(session: AnalysisSession): Promise<number> {
		const config = JSON.stringify(session.config || {});
		const results = JSON.stringify(session.results || {});

		const sql = `
			INSERT INTO analysis_sessions (
				project_id, name, config, started_at, completed_at, status, results
			) VALUES (?, ?, ?, ?, ?, ?, ?)
		`;

		return new Promise((resolve, reject) => {
			this.db.run(
				sql,
				[
					session.projectId,
					session.name || null,
					config,
					session.startedAt.toISOString(),
					session.completedAt?.toISOString() || null,
					session.status,
					results,
				],
				function (err: Error | null) {
					if (err) {
						reject(new Error(`Failed to create session: ${err.message}`));
					} else {
						resolve(this.lastID);
					}
				},
			);
		});
	}

	/**
	 * 분석 세션 업데이트
	 */
	async updateSession(
		sessionId: number,
		updates: Partial<AnalysisSession>,
	): Promise<void> {
		const updateFields: string[] = [];
		const params: any[] = [];

		if (updates.name !== undefined) {
			updateFields.push("name = ?");
			params.push(updates.name);
		}

		if (updates.config !== undefined) {
			updateFields.push("config = ?");
			params.push(JSON.stringify(updates.config));
		}

		if (updates.completedAt !== undefined) {
			updateFields.push("completed_at = ?");
			params.push(updates.completedAt?.toISOString() || null);
		}

		if (updates.status !== undefined) {
			updateFields.push("status = ?");
			params.push(updates.status);
		}

		if (updates.results !== undefined) {
			updateFields.push("results = ?");
			params.push(JSON.stringify(updates.results));
		}

		if (updateFields.length === 0) {
			return; // 업데이트할 필드가 없음
		}

		const sql = `UPDATE analysis_sessions SET ${updateFields.join(", ")} WHERE id = ?`;
		params.push(sessionId);

		return new Promise((resolve, reject) => {
			this.db.run(sql, params, (err: Error | null) => {
				if (err) {
					reject(new Error(`Failed to update session: ${err.message}`));
				} else {
					resolve();
				}
			});
		});
	}

	/**
	 * 분석 세션 조회
	 */
	async findSessions(
		projectId?: number,
		status?: string,
		limit?: number,
	): Promise<AnalysisSession[]> {
		let sql = "SELECT * FROM analysis_sessions WHERE 1=1";
		const params: any[] = [];

		if (projectId) {
			sql += " AND project_id = ?";
			params.push(projectId);
		}

		if (status) {
			sql += " AND status = ?";
			params.push(status);
		}

		sql += " ORDER BY started_at DESC";

		if (limit) {
			sql += ` LIMIT ${limit}`;
		}

		return new Promise((resolve, reject) => {
			this.db.all(sql, params, (err: Error | null, rows: any[]) => {
				if (err) {
					reject(new Error(`Failed to find sessions: ${err.message}`));
				} else {
					const sessions: AnalysisSession[] = rows.map((row) => ({
						id: row.id,
						projectId: row.project_id,
						name: row.name,
						config: row.config ? JSON.parse(row.config) : {},
						startedAt: new Date(row.started_at),
						completedAt: row.completed_at
							? new Date(row.completed_at)
							: undefined,
						status: row.status,
						results: row.results ? JSON.parse(row.results) : {},
					}));
					resolve(sessions);
				}
			});
		});
	}

	/**
	 * 분석 세션 삭제
	 */
	async deleteSession(sessionId: number): Promise<void> {
		const sql = "DELETE FROM analysis_sessions WHERE id = ?";

		return new Promise((resolve, reject) => {
			this.db.run(sql, [sessionId], (err: Error | null) => {
				if (err) {
					reject(new Error(`Failed to delete session: ${err.message}`));
				} else {
					resolve();
				}
			});
		});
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
		const sql = `
			SELECT 
				(SELECT COUNT(*) FROM nodes WHERE source_file LIKE ?) as node_count,
				(SELECT COUNT(*) FROM relationships) as relationship_count,
				(SELECT COUNT(*) FROM analysis_sessions WHERE project_id = ?) as session_count,
				(SELECT MAX(started_at) FROM analysis_sessions WHERE project_id = ?) as last_analysis_date
		`;

		return new Promise((resolve, reject) => {
			this.db.get(
				sql,
				[projectId, projectId, projectId],
				(err: Error | null, row: any) => {
					if (err) {
						reject(
							new Error(`Failed to get project statistics: ${err.message}`),
						);
					} else {
						resolve({
							nodeCount: row.node_count,
							relationshipCount: row.relationship_count,
							sessionCount: row.session_count,
							lastAnalysisDate: row.last_analysis_date
								? new Date(row.last_analysis_date)
								: undefined,
						});
					}
				},
			);
		});
	}
}
