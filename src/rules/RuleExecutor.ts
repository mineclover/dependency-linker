/**
 * RuleExecutor - Execute rule validation across dependency graph
 */

import type {
	RuleDefinition,
	RuleExecutionResult,
	RuleViolation,
	ValidationContext,
	ValidationOptions,
} from "./types";
import type { RuleValidator } from "./validators/RuleValidator";

export class RuleExecutor {
	private validators: Map<string, RuleValidator>;

	constructor(
		private db: any,
		validators: RuleValidator[],
	) {
		this.validators = new Map(validators.map((v) => [v.ruleId, v]));
	}

	/**
	 * Execute all rules
	 */
	async executeAll(
		rules: RuleDefinition[],
		options: ValidationOptions = {},
	): Promise<RuleExecutionResult> {
		const startTime = performance.now();

		const result: RuleExecutionResult = {
			totalRules: rules.length,
			violations: new Map(),
			totalViolations: 0,
			errorCount: 0,
			warningCount: 0,
			executionTime: 0,
			ruleResults: [],
		};

		for (const rule of rules) {
			const ruleStart = performance.now();

			try {
				const violations = await this.executeRule(rule, options);

				result.violations.set(rule.id, violations);
				result.totalViolations += violations.length;

				for (const v of violations) {
					if (v.severity === "error") result.errorCount++;
					else result.warningCount++;
				}

				result.ruleResults.push({
					ruleId: rule.id,
					status: violations.length > 0 ? "failed" : "passed",
					violationCount: violations.length,
					executionTime: performance.now() - ruleStart,
				});

				// Fail fast
				if (
					options.failFast &&
					violations.length > 0 &&
					rule.severity === "error"
				) {
					break;
				}
			} catch (error) {
				result.ruleResults.push({
					ruleId: rule.id,
					status: "error",
					violationCount: 0,
					executionTime: performance.now() - ruleStart,
					error: error instanceof Error ? error.message : String(error),
				});
			}
		}

		result.executionTime = performance.now() - startTime;
		return result;
	}

	/**
	 * Execute a single rule
	 */
	async executeRule(
		rule: RuleDefinition,
		options: ValidationOptions = {},
	): Promise<RuleViolation[]> {
		const validator = this.validators.get(rule.id);

		if (!validator) {
			throw new Error(`No validator registered for rule: ${rule.id}`);
		}

		const context: ValidationContext = {
			db: this.db,
			rule,
			options,
		};

		const violations = await validator.validate(context);

		// Apply max violations limit
		if (options.maxViolations && violations.length > options.maxViolations) {
			return violations.slice(0, options.maxViolations);
		}

		return violations;
	}

	/**
	 * Execute rules for specific namespace
	 */
	async executeForNamespace(
		namespace: string,
		rules: RuleDefinition[],
		options: ValidationOptions = {},
	): Promise<RuleExecutionResult> {
		// Filter rules by applicability
		const applicableRules = rules.filter((rule) => {
			if (!rule.applicability?.namespaces) return true;
			return rule.applicability.namespaces.includes(namespace);
		});

		// Get namespace files
		const files = await this.getNamespaceFiles(namespace);

		// Execute with namespace context
		const startTime = performance.now();
		const result: RuleExecutionResult = {
			totalRules: applicableRules.length,
			violations: new Map(),
			totalViolations: 0,
			errorCount: 0,
			warningCount: 0,
			executionTime: 0,
			ruleResults: [],
		};

		for (const rule of applicableRules) {
			const ruleStart = performance.now();

			try {
				const validator = this.validators.get(rule.id);
				if (!validator) continue;

				const context: ValidationContext = {
					db: this.db,
					rule,
					options,
					namespace: { name: namespace, files },
				};

				const violations = await validator.validate(context);

				result.violations.set(rule.id, violations);
				result.totalViolations += violations.length;

				for (const v of violations) {
					if (v.severity === "error") result.errorCount++;
					else result.warningCount++;
				}

				result.ruleResults.push({
					ruleId: rule.id,
					status: violations.length > 0 ? "failed" : "passed",
					violationCount: violations.length,
					executionTime: performance.now() - ruleStart,
				});
			} catch (error) {
				result.ruleResults.push({
					ruleId: rule.id,
					status: "error",
					violationCount: 0,
					executionTime: performance.now() - ruleStart,
					error: error instanceof Error ? error.message : String(error),
				});
			}
		}

		result.executionTime = performance.now() - startTime;
		return result;
	}

	/**
	 * Get namespace files from database
	 */
	private async getNamespaceFiles(namespace: string): Promise<string[]> {
		const query = `
      SELECT DISTINCT file_path
      FROM nodes
      WHERE namespace = ?
      ORDER BY file_path
    `;

		const rows = await this.db.all(query, [namespace]);
		return rows.map((row: { file_path: string }) => row.file_path);
	}
}
