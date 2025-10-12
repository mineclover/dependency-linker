/**
 * Fractal Graph Adapter
 * Converts Fractal Document Analysis results to GraphDatabase format
 */

import type { GraphDatabase } from "../../database/GraphDatabase";
import type {
	FractalAnalysisResult,
	RelationshipItem,
} from "./FractalDocumentAnalyzer";
import { NodeIdentifier } from "../../database/core/NodeIdentifier";
import type { NodeContext } from "../../database/core/NodeIdentifier";

/**
 * Adapter for storing Fractal document relationships in GraphDatabase
 */
export class FractalGraphAdapter {
	constructor(
		private database: GraphDatabase,
		private projectRoot: string,
		private projectName?: string,
	) {}

	/**
	 * Store fractal document analysis result in graph database
	 */
	async storeFractalDocument(
		filePath: string,
		result: FractalAnalysisResult,
	): Promise<{
		nodesCreated: number;
		edgesCreated: number;
	}> {
		let nodesCreated = 0;
		let edgesCreated = 0;

		// 1. Create file node with fractal document metadata
		const fileNodeId = await this.createFractalFileNode(filePath, result);
		nodesCreated++;

		// 2. Create relationship edges
		const relationships = [
			{
				items: result.relationships.parent,
				edgeType: "fractal-parent",
				description: "Parent document (exactly 1 required)",
			},
			{
				items: result.relationships.dependencies,
				edgeType: "fractal-depends-on",
				description: "Dependency relationships",
			},
			{
				items: result.relationships.siblingsBefore,
				edgeType: "fractal-sibling-before",
				description: "Previous step in sequence",
			},
			{
				items: result.relationships.siblingsAfter,
				edgeType: "fractal-sibling-after",
				description: "Next step in sequence",
			},
			{
				items: result.relationships.siblingsRelated,
				edgeType: "fractal-sibling-related",
				description: "Related documents at same level",
			},
			{
				items: result.relationships.children,
				edgeType: "fractal-child",
				description: "Child documents",
			},
			{
				items: result.relationships.origin,
				edgeType: "fractal-origin",
				description: "Original source document",
			},
			{
				items: result.relationships.implements,
				edgeType: "fractal-implements",
				description: "Implementation of this specification",
			},
			{
				items: result.relationships.references,
				edgeType: "fractal-reference",
				description: "External references",
			},
		];

		// Ensure edge types exist
		await this.ensureFractalEdgeTypes();

		// Create edges for each relationship type
		for (const rel of relationships) {
			const created = await this.createRelationshipEdges(
				fileNodeId,
				rel.items,
				rel.edgeType,
			);
			edgesCreated += created;
		}

		return { nodesCreated, edgesCreated };
	}

	/**
	 * Create file node with fractal document metadata
	 */
	private async createFractalFileNode(
		filePath: string,
		result: FractalAnalysisResult,
	): Promise<string> {
		const context: NodeContext = {
			language: "markdown",
			sourceFile: filePath,
			projectRoot: this.projectRoot,
			projectName: this.projectName,
		};

		const nodeIdentifier = new NodeIdentifier(this.projectRoot);
		const nodeId = nodeIdentifier.createIdentifier("file", filePath, context);

		// Upsert node (create or update)
		await this.database.upsertNode({
			identifier: nodeId,
			type: "file",
			name: result.id || filePath,
			sourceFile: filePath,
			language: "markdown",
			metadata: {
				fractalId: result.id,
				fractalType: result.type,
				fractalStatus: result.status,
				sectionsCount: result.sections.length,
				hasErrors: result.errors.length > 0,
				hasWarnings: result.warnings.length > 0,
				isFractalDocument: true,
			},
		});

		return nodeId;
	}

	/**
	 * Create relationship edges between documents
	 */
	private async createRelationshipEdges(
		sourceNodeId: string,
		items: RelationshipItem[],
		edgeType: string,
	): Promise<number> {
		let created = 0;

		for (const item of items) {
			// Resolve target path (relative to source file or absolute)
			const targetPath = this.resolveTargetPath(
				this.getFilePathFromNodeId(sourceNodeId),
				item.path,
			);

			// Skip external URLs (http://, https://)
			if (targetPath.startsWith("http://") || targetPath.startsWith("https://")) {
				continue;
			}

			// Create or get target node
			const targetNodeId = await this.ensureTargetNode(targetPath, item);

			// Create edge using RDF relationship
			try {
				await this.database.upsertRDFRelationship(
					sourceNodeId,
					targetNodeId,
					edgeType,
					item.metadata || {},
				);
				created++;
			} catch (error) {
				// Edge might already exist, skip
				const err = error as Error;
				console.warn(`Failed to create edge ${edgeType}:`, err.message);
			}
		}

		return created;
	}

	/**
	 * Ensure target node exists (create if not)
	 */
	private async ensureTargetNode(
		targetPath: string,
		item: RelationshipItem,
	): Promise<string> {
		const context: NodeContext = {
			language: "markdown",
			sourceFile: targetPath,
			projectRoot: this.projectRoot,
			projectName: this.projectName,
		};

		const nodeIdentifier = new NodeIdentifier(this.projectRoot);
		const nodeId = nodeIdentifier.createIdentifier("file", targetPath, context);

		// Upsert placeholder node (will be replaced when file is actually analyzed)
		await this.database.upsertNode({
			identifier: nodeId,
			type: "file",
			name: item.title,
			sourceFile: targetPath,
			language: "markdown",
			metadata: {
				isPlaceholder: true,
				linkedFrom: item.metadata,
			},
		});

		return nodeId;
	}

	/**
	 * Resolve target path relative to source file
	 */
	private resolveTargetPath(sourcePath: string, targetPath: string): string {
		// If starts with http:// or https://, return as-is (external URL)
		if (targetPath.startsWith("http://") || targetPath.startsWith("https://")) {
			return targetPath;
		}

		// If absolute path, return as-is
		if (targetPath.startsWith("/")) {
			return targetPath;
		}

		// Resolve relative path
		const path = require("node:path");
		const sourceDir = path.dirname(sourcePath);
		return path.resolve(sourceDir, targetPath);
	}

	/**
	 * Extract file path from node identifier
	 */
	private getFilePathFromNodeId(nodeId: string): string {
		// NodeIdentifier format: project-name/file-path#Type:Name
		// We need to extract the file-path part
		const match = nodeId.match(/^[^/]+\/(.+?)#/);
		return match ? match[1] : nodeId;
	}

	/**
	 * Ensure fractal edge types exist in database
	 */
	private async ensureFractalEdgeTypes(): Promise<void> {
		const edgeTypes = [
			{
				name: "fractal-parent",
				description: "Parent document relationship (exactly 1 required)",
				transitive: false,
				hierarchical: true,
			},
			{
				name: "fractal-child",
				description: "Child document relationship",
				transitive: false,
				hierarchical: true,
			},
			{
				name: "fractal-depends-on",
				description: "Dependency relationship",
				transitive: true,
				hierarchical: false,
			},
			{
				name: "fractal-sibling-before",
				description: "Previous step in sequence",
				transitive: false,
				hierarchical: false,
			},
			{
				name: "fractal-sibling-after",
				description: "Next step in sequence",
				transitive: false,
				hierarchical: false,
			},
			{
				name: "fractal-sibling-related",
				description: "Related documents at same level",
				transitive: false,
				hierarchical: false,
			},
			{
				name: "fractal-origin",
				description: "Original source document",
				transitive: false,
				hierarchical: false,
			},
			{
				name: "fractal-implements",
				description: "Implementation of specification",
				transitive: false,
				hierarchical: false,
			},
			{
				name: "fractal-reference",
				description: "External reference",
				transitive: false,
				hierarchical: false,
			},
		];

		for (const edgeType of edgeTypes) {
			try {
				await this.database.createEdgeType({
					name: edgeType.name,
					description: edgeType.description,
					parent: undefined,
					transitive: edgeType.transitive,
					hierarchical: edgeType.hierarchical,
					inheritable: false,
				});
			} catch (error) {
				// Edge type might already exist, ignore
			}
		}
	}
}
