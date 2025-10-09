/**
 * Optimized Edge Type Manager
 * 최적화된 Edge Type 관리자 - 모듈화된 구조로 성능과 유지보수성 향상
 */

import { EdgeTypeCore } from "./core/EdgeTypeCore";
import { InferenceRuleManager } from "./core/InferenceRuleManager";
import { ValidationRuleManager } from "./core/ValidationRuleManager";
import type { EdgeTypeDefinition } from "./core/EdgeTypeCore";
import type { InferenceRule } from "./core/InferenceRuleManager";
import type { ValidationRule } from "./core/ValidationRuleManager";

/**
 * 최적화된 Edge Type 관리자
 */
export class OptimizedEdgeTypeManager {
	private edgeTypeCore: EdgeTypeCore;
	private inferenceRuleManager: InferenceRuleManager;
	private validationRuleManager: ValidationRuleManager;

	constructor() {
		this.edgeTypeCore = new EdgeTypeCore();
		this.inferenceRuleManager = new InferenceRuleManager();
		this.validationRuleManager = new ValidationRuleManager();
	}

	// ===== EDGE TYPE MANAGEMENT =====

	/**
	 * Edge Type 등록
	 */
	registerEdgeType(definition: EdgeTypeDefinition): void {
		this.edgeTypeCore.registerEdgeType(definition);
	}

	/**
	 * Edge Type 조회
	 */
	getEdgeType(type: string): EdgeTypeDefinition | undefined {
		return this.edgeTypeCore.getEdgeType(type);
	}

	/**
	 * 모든 Edge Type 조회
	 */
	getAllEdgeTypes(): EdgeTypeDefinition[] {
		return this.edgeTypeCore.getAllEdgeTypes();
	}

	/**
	 * Edge Type 삭제
	 */
	removeEdgeType(type: string): boolean {
		return this.edgeTypeCore.removeEdgeType(type);
	}

	/**
	 * Edge Type 존재 여부 확인
	 */
	hasEdgeType(type: string): boolean {
		return this.edgeTypeCore.hasEdgeType(type);
	}

	/**
	 * 우선순위별 Edge Type 조회
	 */
	getEdgeTypesByPriority(): EdgeTypeDefinition[] {
		return this.edgeTypeCore.getEdgeTypesByPriority();
	}

	/**
	 * 자식 Edge Type 조회
	 */
	getChildEdgeTypes(parentType: string): EdgeTypeDefinition[] {
		return this.edgeTypeCore.getChildEdgeTypes(parentType);
	}

	/**
	 * Edge Type 생성 (별칭)
	 */
	createEdgeType(definition: EdgeTypeDefinition): void {
		this.registerEdgeType(definition);
	}

	/**
	 * Edge Type 업데이트
	 */
	updateEdgeType(type: string, updates: Partial<EdgeTypeDefinition>): boolean {
		const existing = this.getEdgeType(type);
		if (!existing) return false;

		const updated = { ...existing, ...updates };
		this.removeEdgeType(type);
		this.registerEdgeType(updated);
		return true;
	}

	/**
	 * Edge Type 삭제 (별칭)
	 */
	deleteEdgeType(type: string): boolean {
		return this.removeEdgeType(type);
	}

	/**
	 * Edge Type 계층 구조 조회
	 */
	getEdgeTypeHierarchy(): Record<string, string[]> {
		const hierarchy: Record<string, string[]> = {};
		const allTypes = this.getAllEdgeTypes();

		for (const type of allTypes) {
			if (type.parentType) {
				if (!hierarchy[type.parentType]) {
					hierarchy[type.parentType] = [];
				}
				hierarchy[type.parentType].push(type.type);
			}
		}

		return hierarchy;
	}

	/**
	 * 사용 가능한 Edge Type 조회 (별칭)
	 */
	getAvailableEdgeTypes(): EdgeTypeDefinition[] {
		return this.getAllEdgeTypes();
	}

	// ===== INFERENCE RULE MANAGEMENT =====

	/**
	 * 추론 규칙 추가
	 */
	addInferenceRule(rule: InferenceRule): void {
		this.inferenceRuleManager.addRule(rule);
	}

	/**
	 * 추론 규칙 조회
	 */
	getInferenceRule(ruleId: string): InferenceRule | undefined {
		return this.inferenceRuleManager.getRule(ruleId);
	}

	/**
	 * 모든 추론 규칙 조회
	 */
	getAllInferenceRules(): InferenceRule[] {
		return this.inferenceRuleManager.getAllRules();
	}

	/**
	 * 활성화된 추론 규칙 조회
	 */
	getActiveInferenceRules(): InferenceRule[] {
		return this.inferenceRuleManager.getActiveRules();
	}

	/**
	 * 추론 규칙 업데이트
	 */
	updateInferenceRule(
		ruleId: string,
		updates: Partial<InferenceRule>,
	): boolean {
		return this.inferenceRuleManager.updateRule(ruleId, updates);
	}

	/**
	 * 추론 규칙 삭제
	 */
	removeInferenceRule(ruleId: string): boolean {
		return this.inferenceRuleManager.removeRule(ruleId);
	}

	/**
	 * 추론 규칙 활성화/비활성화
	 */
	toggleInferenceRule(ruleId: string, enabled: boolean): boolean {
		return this.inferenceRuleManager.toggleRule(ruleId, enabled);
	}

	// ===== VALIDATION RULE MANAGEMENT =====

	/**
	 * 검증 규칙 추가
	 */
	addValidationRule(rule: ValidationRule): void {
		this.validationRuleManager.addRule(rule);
	}

	/**
	 * 검증 규칙 조회
	 */
	getValidationRule(ruleId: string): ValidationRule | undefined {
		return this.validationRuleManager.getRule(ruleId);
	}

	/**
	 * 모든 검증 규칙 조회
	 */
	getAllValidationRules(): ValidationRule[] {
		return this.validationRuleManager.getAllRules();
	}

	/**
	 * 활성화된 검증 규칙 조회
	 */
	getActiveValidationRules(): ValidationRule[] {
		return this.validationRuleManager.getActiveRules();
	}

	/**
	 * 검증 규칙 업데이트
	 */
	updateValidationRule(
		ruleId: string,
		updates: Partial<ValidationRule>,
	): boolean {
		return this.validationRuleManager.updateRule(ruleId, updates);
	}

	/**
	 * 검증 규칙 삭제
	 */
	removeValidationRule(ruleId: string): boolean {
		return this.validationRuleManager.removeRule(ruleId);
	}

	/**
	 * 검증 규칙 활성화/비활성화
	 */
	toggleValidationRule(ruleId: string, enabled: boolean): boolean {
		return this.validationRuleManager.toggleRule(ruleId, enabled);
	}

	// ===== UTILITY METHODS =====

	/**
	 * Edge Type 통계
	 */
	getEdgeTypeStatistics(): {
		totalTypes: number;
		directedTypes: number;
		transitiveTypes: number;
		inheritableTypes: number;
		parentChildRelations: number;
	} {
		return this.edgeTypeCore.getStatistics();
	}

	/**
	 * 추론 규칙 통계
	 */
	getInferenceRuleStatistics(): {
		totalRules: number;
		activeRules: number;
		rulesByType: Record<string, number>;
		rulesByAction: Record<string, number>;
	} {
		return this.inferenceRuleManager.getStatistics();
	}

	/**
	 * 검증 규칙 통계
	 */
	getValidationRuleStatistics(): {
		totalRules: number;
		activeRules: number;
		rulesBySeverity: Record<string, number>;
		rulesByType: Record<string, number>;
	} {
		return this.validationRuleManager.getStatistics();
	}

	/**
	 * 전체 통계
	 */
	getOverallStatistics() {
		return {
			edgeTypes: this.getEdgeTypeStatistics(),
			inferenceRules: this.getInferenceRuleStatistics(),
			validationRules: this.getValidationRuleStatistics(),
		};
	}

	/**
	 * 데이터 검증
	 */
	validate(data: any, context?: Record<string, any>) {
		return this.validationRuleManager.validate(data, context);
	}

	/**
	 * 추론 규칙 검증
	 */
	validateInferenceRule(rule: InferenceRule): {
		isValid: boolean;
		errors: string[];
	} {
		return this.inferenceRuleManager.validateRule(rule);
	}

	/**
	 * 초기화
	 */
	initialize(): void {
		// 기본 Edge Type들 등록
		this.registerDefaultEdgeTypes();

		// 기본 추론 규칙들 등록
		this.registerDefaultInferenceRules();

		// 기본 검증 규칙들 등록
		this.registerDefaultValidationRules();
	}

	/**
	 * 기본 Edge Type들 등록
	 */
	private registerDefaultEdgeTypes(): void {
		const defaultTypes: EdgeTypeDefinition[] = [
			{
				type: "imports",
				description: "Import relationship (A imports B)",
				schema: {},
				isDirected: true,
				isTransitive: false,
				isInheritable: true,
				priority: 1,
			},
			{
				type: "exports",
				description: "Export relationship (A exports B)",
				schema: {},
				isDirected: true,
				isTransitive: false,
				isInheritable: true,
				priority: 1,
			},
			{
				type: "defines",
				description: "Symbol defines relationship (A defines B)",
				schema: {},
				isDirected: true,
				isTransitive: false,
				isInheritable: true,
				priority: 0,
			},
		];

		for (const edgeType of defaultTypes) {
			this.registerEdgeType(edgeType);
		}
	}

	/**
	 * 기본 추론 규칙들 등록
	 */
	private registerDefaultInferenceRules(): void {
		// 기본 추론 규칙들은 필요에 따라 추가
	}

	/**
	 * 기본 검증 규칙들 등록
	 */
	private registerDefaultValidationRules(): void {
		// 기본 검증 규칙들은 필요에 따라 추가
	}
}
