/**
 * CLI Handler for dependency rules validation
 */

import { GraphDatabase } from "../../database/GraphDatabase";
import { RuleLoader } from "../../rules/RuleLoader";
import { RuleExecutor } from "../../rules/RuleExecutor";
import type { ValidationOptions } from "../../rules/types";
import { getDatabasePath } from "../../config/database";

export async function runRulesCheck(options: {
	rule?: string;
	namespace?: string;
	format?: "text" | "json";
	failOnError?: boolean;
	verbose?: boolean;
	maxViolations?: number;
}): Promise<void> {
	// Initialize database
	const db = new GraphDatabase(getDatabasePath());
	await db.initialize();

	// Load rules
	const loader = new RuleLoader();
	let rules = await loader.loadAllRules(
		"features/dependency-rules/discovery/rules",
	);

	// Filter by specific rule
	if (options.rule) {
		rules = rules.filter((r) => r.id === options.rule);
		if (rules.length === 0) {
			console.error(`❌ Rule not found: ${options.rule}`);
			process.exit(1);
		}
	}

	// Initialize validators (empty for now, will add in Phase 2.2)
	const validators: any[] = [];
	const executor = new RuleExecutor(db, validators);

	// Execute validation
	const validationOptions: ValidationOptions = {
		verbose: options.verbose,
		maxViolations: options.maxViolations,
	};

	const result = options.namespace
		? await executor.executeForNamespace(
				options.namespace,
				rules,
				validationOptions,
			)
		: await executor.executeAll(rules, validationOptions);

	// Format output
	if (options.format === "json") {
		console.log(
			JSON.stringify(
				{
					summary: {
						totalRules: result.totalRules,
						errors: result.errorCount,
						warnings: result.warningCount,
						executionTime: result.executionTime,
					},
					violations: Array.from(result.violations.entries()).map(
						([ruleId, viols]) => ({
							ruleId,
							violations: viols,
						}),
					),
				},
				null,
				2,
			),
		);
	} else {
		// Text format
		console.log("\n🔍 Rule Validation Report\n");
		console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
		console.log(`Total Rules: ${result.totalRules}`);
		console.log(`Errors: ${result.errorCount}`);
		console.log(`Warnings: ${result.warningCount}`);
		console.log(`Execution Time: ${Math.round(result.executionTime)}ms`);
		console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");

		for (const ruleResult of result.ruleResults) {
			const icon =
				ruleResult.status === "passed"
					? "✅"
					: ruleResult.status === "failed"
						? "❌"
						: "⚠️";
			console.log(
				`${icon} ${ruleResult.ruleId}: ${ruleResult.status} (${ruleResult.violationCount} violations)`,
			);
		}
	}

	// Exit code
	if (options.failOnError && result.errorCount > 0) {
		process.exit(1);
	}

	await db.close();
}
