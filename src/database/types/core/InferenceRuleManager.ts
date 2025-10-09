/**
 * Inference Rule Management
 * 추론 규칙 관리 시스템
 */

export interface InferenceRule {
	id: string;
	name: string;
	description: string;
	condition: InferenceCondition;
	action: InferenceAction;
	priority: number;
	enabled: boolean;
}

export interface InferenceCondition {
	type: "path" | "pattern" | "custom";
	pattern?: string;
	nodeTypeConstraints?: string[];
	edgeTypeConstraints?: string[];
	customFunction?: string;
	metadata?: Record<string, any>;
}

export interface InferenceAction {
	type: "create_edge" | "update_metadata" | "aggregate" | "custom";
	targetEdgeType: string;
	metadataTransform?: Record<string, any>;
	aggregationMethod?: "count" | "sum" | "max" | "min" | "avg";
	customFunction?: string;
}

export class InferenceRuleManager {
	private rules: Map<string, InferenceRule> = new Map();
	private ruleExecutionOrder: string[] = [];

	/**
	 * 추론 규칙 추가
	 */
	addRule(rule: InferenceRule): void {
		this.rules.set(rule.id, rule);
		this.updateExecutionOrder();
	}

	/**
	 * 추론 규칙 조회
	 */
	getRule(ruleId: string): InferenceRule | undefined {
		return this.rules.get(ruleId);
	}

	/**
	 * 모든 추론 규칙 조회
	 */
	getAllRules(): InferenceRule[] {
		return Array.from(this.rules.values());
	}

	/**
	 * 활성화된 추론 규칙 조회
	 */
	getActiveRules(): InferenceRule[] {
		return Array.from(this.rules.values()).filter((rule) => rule.enabled);
	}

	/**
	 * 추론 규칙 업데이트
	 */
	updateRule(ruleId: string, updates: Partial<InferenceRule>): boolean {
		const rule = this.rules.get(ruleId);
		if (!rule) return false;

		const updatedRule = { ...rule, ...updates };
		this.rules.set(ruleId, updatedRule);
		this.updateExecutionOrder();
		return true;
	}

	/**
	 * 추론 규칙 삭제
	 */
	removeRule(ruleId: string): boolean {
		const removed = this.rules.delete(ruleId);
		if (removed) {
			this.updateExecutionOrder();
		}
		return removed;
	}

	/**
	 * 추론 규칙 활성화/비활성화
	 */
	toggleRule(ruleId: string, enabled: boolean): boolean {
		return this.updateRule(ruleId, { enabled });
	}

	/**
	 * 실행 순서 업데이트
	 */
	private updateExecutionOrder(): void {
		this.ruleExecutionOrder = Array.from(this.rules.values())
			.filter((rule) => rule.enabled)
			.sort((a, b) => b.priority - a.priority)
			.map((rule) => rule.id);
	}

	/**
	 * 실행 순서별 규칙 조회
	 */
	getRulesByExecutionOrder(): InferenceRule[] {
		return this.ruleExecutionOrder
			.map((ruleId) => this.rules.get(ruleId))
			.filter(Boolean) as InferenceRule[];
	}

	/**
	 * 특정 Edge Type에 대한 규칙 조회
	 */
	getRulesForEdgeType(edgeType: string): InferenceRule[] {
		return Array.from(this.rules.values()).filter(
			(rule) => rule.enabled && rule.action.targetEdgeType === edgeType,
		);
	}

	/**
	 * 규칙 통계
	 */
	getStatistics(): {
		totalRules: number;
		activeRules: number;
		rulesByType: Record<string, number>;
		rulesByAction: Record<string, number>;
	} {
		const allRules = Array.from(this.rules.values());
		const activeRules = allRules.filter((rule) => rule.enabled);

		const rulesByType: Record<string, number> = {};
		const rulesByAction: Record<string, number> = {};

		for (const rule of allRules) {
			rulesByType[rule.condition.type] =
				(rulesByType[rule.condition.type] || 0) + 1;
			rulesByAction[rule.action.type] =
				(rulesByAction[rule.action.type] || 0) + 1;
		}

		return {
			totalRules: allRules.length,
			activeRules: activeRules.length,
			rulesByType,
			rulesByAction,
		};
	}

	/**
	 * 규칙 검증
	 */
	validateRule(rule: InferenceRule): { isValid: boolean; errors: string[] } {
		const errors: string[] = [];

		if (!rule.id || rule.id.trim() === "") {
			errors.push("Rule ID is required");
		}

		if (!rule.name || rule.name.trim() === "") {
			errors.push("Rule name is required");
		}

		if (!rule.condition) {
			errors.push("Rule condition is required");
		} else {
			if (!rule.condition.type) {
				errors.push("Condition type is required");
			}
		}

		if (!rule.action) {
			errors.push("Rule action is required");
		} else {
			if (!rule.action.type) {
				errors.push("Action type is required");
			}
			if (!rule.action.targetEdgeType) {
				errors.push("Target edge type is required");
			}
		}

		if (rule.priority < 0) {
			errors.push("Priority must be non-negative");
		}

		return {
			isValid: errors.length === 0,
			errors,
		};
	}
}
