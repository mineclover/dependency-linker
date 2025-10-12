#!/usr/bin/env node
/**
 * Script to analyze fractal documentation using config-based analyzer selection
 */
import { NamespaceDependencyAnalyzer } from "../src/namespace/NamespaceDependencyAnalyzer";
import { createGraphDatabase } from "../src/database/GraphDatabase";
import * as path from "node:path";

async function main() {
	const projectRoot = process.cwd();
	const configPath = path.join(projectRoot, "docs-fractal-complete-config.json");
	const dbPath = path.join(projectRoot, ".dependency-linker", "graph.db");

	console.log("🔍 Analyzing fractal documentation...");
	console.log(`📁 Project root: ${projectRoot}`);
	console.log(`⚙️  Config: ${configPath}`);
	console.log(`💾 Database: ${dbPath}`);
	console.log();

	const analyzer = new NamespaceDependencyAnalyzer();

	try {
		// Analyze the docs-fractal-complete namespace (using analyzeNamespaceWithGraph for fractal support)
		const { result } = await analyzer.analyzeNamespaceWithGraph(
			"docs-fractal-complete",
			configPath,
			{
				cwd: projectRoot,
				projectRoot,
			},
		);

		console.log("✅ Analysis completed!");
		console.log();
		console.log("📊 Results:");
		console.log(`  Total files: ${result.totalFiles}`);
		console.log(`  Analyzed files: ${result.analyzedFiles}`);
		console.log(`  Errors: ${result.errors.length}`);
		console.log();

		if (result.graphStats) {
			console.log("📈 Graph Statistics:");
			console.log(`  Nodes: ${result.graphStats.nodes}`);
			console.log(`  Edges: ${result.graphStats.edges}`);
			console.log();
		}

		// Display database statistics
		const db = createGraphDatabase(dbPath);
		await db.initialize();
		const stats = await db.getStatistics();

		console.log("💾 Database Statistics:");
		console.log(`  Total nodes: ${stats.totalNodes}`);
		console.log(`  Total relationships: ${stats.totalRelationships}`);
		console.log();
		console.log("  Nodes by type:");
		for (const [type, count] of Object.entries(stats.nodesByType)) {
			console.log(`    ${type}: ${count}`);
		}
		console.log();
		console.log("  Relationships by type:");
		for (const [type, count] of Object.entries(stats.relationshipsByType)) {
			console.log(`    ${type}: ${count}`);
		}
		console.log();

		// Show some example nodes
		const allNodes = await db.findNodes({});
		const fractalNodes = allNodes.filter((n: any) =>
			n.metadata?.fractalId ? true : false,
		);

		if (fractalNodes.length > 0) {
			console.log("📄 Fractal Documents Found:");
			for (const node of fractalNodes.slice(0, 5)) {
				console.log(`  - ${node.metadata?.fractalId} (${node.metadata?.fractalType})`);
			}
			if (fractalNodes.length > 5) {
				console.log(`  ... and ${fractalNodes.length - 5} more`);
			}
			console.log();
		}

		// Show some relationships
		const relationships = await db.findRelationships({});
		const fractalRels = relationships.filter((r: any) =>
			[
				"has-parent",
				"has-child",
				"depends-on",
				"related-to",
				"contains-heading",
			].includes(r.type),
		);

		if (fractalRels.length > 0) {
			console.log("🔗 Fractal Relationships Found:");
			for (const rel of fractalRels.slice(0, 10)) {
				const fromNode = allNodes.find((n: any) => n.id === rel.fromNodeId);
				const toNode = allNodes.find((n: any) => n.id === rel.toNodeId);
				console.log(
					`  ${fromNode?.name || "?"} --[${rel.type}]--> ${toNode?.name || "?"}`,
				);
			}
			if (fractalRels.length > 10) {
				console.log(`  ... and ${fractalRels.length - 10} more`);
			}
		}

		await db.close();

		if (result.errors.length > 0) {
			console.log();
			console.log("❌ Errors:");
			for (const error of result.errors) {
				console.log(`  ${error.file}: ${error.error}`);
			}
		}
	} catch (error) {
		const err = error as Error;
		console.error("❌ Analysis failed:", err.message);
		console.error(err.stack);
		process.exit(1);
	}
}

main();
