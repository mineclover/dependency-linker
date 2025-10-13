/**
 * RuleValidator - Base interface for all rule validators
 */

import type { RuleViolation, ValidationContext } from "../types";

export interface RuleValidator {
	/** Rule ID this validator handles */
	readonly ruleId: string;

	/**
	 * Validate rule against graph database
	 */
	validate(context: ValidationContext): Promise<RuleViolation[]>;
}
