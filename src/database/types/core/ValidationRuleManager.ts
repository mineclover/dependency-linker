/**
 * Validation Rule Management
 * 검증 규칙 관리 시스템
 */

export interface ValidationRule {
	id: string;
	name: string;
	description: string;
	condition: ValidationCondition;
	action: ValidationAction;
	severity: "error" | "warning" | "info";
	enabled: boolean;
}

export interface ValidationCondition {
	type: "schema" | "constraint" | "pattern" | "custom";
	schema?: Record<string, any>;
	constraints?: ValidationConstraint[];
	pattern?: string;
	customFunction?: string;
	metadata?: Record<string, any>;
}

export interface ValidationConstraint {
	field: string;
	operator:
		| "equals"
		| "not_equals"
		| "contains"
		| "not_contains"
		| "regex"
		| "custom";
	value: any;
	customFunction?: string;
}

export interface ValidationAction {
	type: "reject" | "warn" | "transform" | "custom";
	message?: string;
	transform?: Record<string, any>;
	customFunction?: string;
}

export class ValidationRuleManager {
	private rules: Map<string, ValidationRule> = new Map();

	/**
	 * 검증 규칙 추가
	 */
	addRule(rule: ValidationRule): void {
		this.rules.set(rule.id, rule);
	}

	/**
	 * 검증 규칙 조회
	 */
	getRule(ruleId: string): ValidationRule | undefined {
		return this.rules.get(ruleId);
	}

	/**
	 * 모든 검증 규칙 조회
	 */
	getAllRules(): ValidationRule[] {
		return Array.from(this.rules.values());
	}

	/**
	 * 활성화된 검증 규칙 조회
	 */
	getActiveRules(): ValidationRule[] {
		return Array.from(this.rules.values()).filter((rule) => rule.enabled);
	}

	/**
	 * 특정 심각도별 규칙 조회
	 */
	getRulesBySeverity(severity: "error" | "warning" | "info"): ValidationRule[] {
		return Array.from(this.rules.values()).filter(
			(rule) => rule.enabled && rule.severity === severity,
		);
	}

	/**
	 * 검증 규칙 업데이트
	 */
	updateRule(ruleId: string, updates: Partial<ValidationRule>): boolean {
		const rule = this.rules.get(ruleId);
		if (!rule) return false;

		const updatedRule = { ...rule, ...updates };
		this.rules.set(ruleId, updatedRule);
		return true;
	}

	/**
	 * 검증 규칙 삭제
	 */
	removeRule(ruleId: string): boolean {
		return this.rules.delete(ruleId);
	}

	/**
	 * 검증 규칙 활성화/비활성화
	 */
	toggleRule(ruleId: string, enabled: boolean): boolean {
		return this.updateRule(ruleId, { enabled });
	}

	/**
	 * 데이터 검증 실행
	 */
	validate(data: any, context?: Record<string, any>): ValidationResult {
		const result: ValidationResult = {
			isValid: true,
			errors: [],
			warnings: [],
			info: [],
		};

		const activeRules = this.getActiveRules();

		for (const rule of activeRules) {
			const ruleResult = this.executeValidationRule(rule, data, context);

			if (!ruleResult.isValid) {
				result.isValid = false;

				switch (rule.severity) {
					case "error":
						result.errors.push(...ruleResult.messages);
						break;
					case "warning":
						result.warnings.push(...ruleResult.messages);
						break;
					case "info":
						result.info.push(...ruleResult.messages);
						break;
				}
			}
		}

		return result;
	}

	/**
	 * 개별 검증 규칙 실행
	 */
	private executeValidationRule(
		rule: ValidationRule,
		data: any,
		context?: Record<string, any>,
	): { isValid: boolean; messages: string[] } {
		const messages: string[] = [];
		let isValid = true;

		// 조건 검사
		const conditionResult = this.evaluateCondition(
			rule.condition,
			data,
			context,
		);

		if (!conditionResult) {
			return { isValid: true, messages: [] };
		}

		// 액션 실행
		switch (rule.action.type) {
			case "reject":
				isValid = false;
				messages.push(
					rule.action.message || `Validation failed for rule: ${rule.name}`,
				);
				break;
			case "warn":
				messages.push(
					rule.action.message || `Validation warning for rule: ${rule.name}`,
				);
				break;
			case "transform":
				// 변환 로직은 별도 구현 필요
				break;
			case "custom":
				// 커스텀 함수 실행
				if (rule.action.customFunction) {
					try {
						const customResult = this.executeCustomFunction(
							rule.action.customFunction,
							data,
							context,
						);
						if (!customResult.isValid) {
							isValid = false;
							messages.push(...customResult.messages);
						}
					} catch (error) {
						isValid = false;
						messages.push(`Custom validation function error: ${error}`);
					}
				}
				break;
		}

		return { isValid, messages };
	}

	/**
	 * 조건 평가
	 */
	private evaluateCondition(
		condition: ValidationCondition,
		data: any,
		context?: Record<string, any>,
	): boolean {
		switch (condition.type) {
			case "schema":
				return this.validateSchema(condition.schema, data);
			case "constraint":
				return this.validateConstraints(condition.constraints || [], data);
			case "pattern":
				return this.validatePattern(condition.pattern || "", data);
			case "custom":
				if (condition.customFunction) {
					return this.executeCustomFunction(
						condition.customFunction,
						data,
						context,
					).isValid;
				}
				return true;
			default:
				return true;
		}
	}

	/**
	 * 스키마 검증
	 */
	private validateSchema(
		schema: Record<string, any> | undefined,
		data: any,
	): boolean {
		if (!schema) return true;
		// 간단한 스키마 검증 구현
		return true;
	}

	/**
	 * 제약 조건 검증
	 */
	private validateConstraints(
		constraints: ValidationConstraint[],
		data: any,
	): boolean {
		for (const constraint of constraints) {
			const fieldValue = this.getFieldValue(data, constraint.field);
			if (!this.evaluateConstraint(constraint, fieldValue)) {
				return false;
			}
		}
		return true;
	}

	/**
	 * 패턴 검증
	 */
	private validatePattern(pattern: string, data: any): boolean {
		if (!pattern) return true;
		// 패턴 검증 구현
		return true;
	}

	/**
	 * 필드 값 추출
	 */
	private getFieldValue(data: any, field: string): any {
		const fields = field.split(".");
		let value = data;
		for (const f of fields) {
			value = value?.[f];
		}
		return value;
	}

	/**
	 * 제약 조건 평가
	 */
	private evaluateConstraint(
		constraint: ValidationConstraint,
		value: any,
	): boolean {
		switch (constraint.operator) {
			case "equals":
				return value === constraint.value;
			case "not_equals":
				return value !== constraint.value;
			case "contains":
				return String(value).includes(String(constraint.value));
			case "not_contains":
				return !String(value).includes(String(constraint.value));
			case "regex":
				return new RegExp(constraint.value).test(String(value));
			case "custom":
				if (constraint.customFunction) {
					return this.executeCustomFunction(constraint.customFunction, value)
						.isValid;
				}
				return true;
			default:
				return true;
		}
	}

	/**
	 * 커스텀 함수 실행
	 */
	private executeCustomFunction(
		functionCode: string,
		data: any,
		context?: Record<string, any>,
	): { isValid: boolean; messages: string[] } {
		// 커스텀 함수 실행 로직
		// 실제 구현에서는 보안을 고려한 샌드박스 환경에서 실행해야 함
		return { isValid: true, messages: [] };
	}

	/**
	 * 규칙 통계
	 */
	getStatistics(): {
		totalRules: number;
		activeRules: number;
		rulesBySeverity: Record<string, number>;
		rulesByType: Record<string, number>;
	} {
		const allRules = Array.from(this.rules.values());
		const activeRules = allRules.filter((rule) => rule.enabled);

		const rulesBySeverity: Record<string, number> = {};
		const rulesByType: Record<string, number> = {};

		for (const rule of allRules) {
			rulesBySeverity[rule.severity] =
				(rulesBySeverity[rule.severity] || 0) + 1;
			rulesByType[rule.condition.type] =
				(rulesByType[rule.condition.type] || 0) + 1;
		}

		return {
			totalRules: allRules.length,
			activeRules: activeRules.length,
			rulesBySeverity,
			rulesByType,
		};
	}
}

export interface ValidationResult {
	isValid: boolean;
	errors: string[];
	warnings: string[];
	info: string[];
}
