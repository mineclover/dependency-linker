/**
 * Dependency Rules System - Type Definitions
 *
 * Core types for rule validation and violation reporting
 */

/**
 * Rule definition from Fractal document format
 */
export interface RuleDefinition {
	/** Rule ID from YAML frontmatter */
	id: string;

	/** Rule name from H1 heading */
	name: string;

	/** Rule description */
	description: string;

	/** Severity level */
	severity: "error" | "warning";

	/** Why this rule exists */
	rationale: string;

	/** How to detect violations */
	detectionStrategy: string;

	/** Optional configuration */
	configuration?: Record<string, unknown>;

	/** When rule applies */
	applicability?: {
		namespaces?: string[];
		filePatterns?: string[];
		symbolTypes?: string[];
	};

	/** Related rules */
	relatedRules?: string[];
}

/**
 * Single rule violation
 */
export interface RuleViolation {
	/** Rule that was violated */
	ruleId: string;

	/** Severity */
	severity: "error" | "warning";

	/** Human-readable message */
	message: string;

	/** Source node (RDF address) */
	sourceNode: string;

	/** Target node (RDF address) */
	targetNode?: string;

	/** Violation-specific details */
	details: ViolationDetails;
}

/**
 * Violation details (discriminated union)
 */
export type ViolationDetails =
	| CircularDependencyDetails
	| LayerViolationDetails
	| NamespaceIsolationDetails;

/**
 * Circular dependency violation
 */
export interface CircularDependencyDetails {
	type: "circular";
	cycle: string[];
	cycleLength: number;
	edges: Array<{
		from: string;
		to: string;
		edgeType: string;
	}>;
}

/**
 * Layer direction violation
 */
export interface LayerViolationDetails {
	type: "layer";
	sourceLayer: string;
	targetLayer: string;
	expectedDirection: "down" | "none";
	actualDirection: "up" | "down";
	hierarchy: string[];
}

/**
 * Namespace isolation violation
 */
export interface NamespaceIsolationDetails {
	type: "namespace";
	sourceNamespace: string;
	targetNamespace: string;
	violatedRule: string;
	allowedDependencies: string[];
}

/**
 * Validation context passed to validators
 */
export interface ValidationContext {
	/** Graph database instance */
	db: any; // GraphDatabase type from existing code

	/** Rule being validated */
	rule: RuleDefinition;

	/** Validation options */
	options: ValidationOptions;

	/** Namespace context (if filtering) */
	namespace?: {
		name: string;
		files: string[];
	};
}

/**
 * Validation options
 */
export interface ValidationOptions {
	/** Verbose output */
	verbose?: boolean;

	/** Max violations per rule */
	maxViolations?: number;

	/** Include fix suggestions */
	includeFixes?: boolean;

	/** Fail on first error */
	failFast?: boolean;
}

/**
 * Rule execution result
 */
export interface RuleExecutionResult {
	/** Total rules executed */
	totalRules: number;

	/** Violations by rule ID */
	violations: Map<string, RuleViolation[]>;

	/** Total violation count */
	totalViolations: number;

	/** Error count */
	errorCount: number;

	/** Warning count */
	warningCount: number;

	/** Execution time (ms) */
	executionTime: number;

	/** Per-rule results */
	ruleResults: Array<{
		ruleId: string;
		status: "passed" | "failed" | "error";
		violationCount: number;
		executionTime: number;
		error?: string;
	}>;
}
