/**
 * Fractal Relationship Configuration
 * 관계 타입에 대한 설정 기반 확장 시스템
 */

/**
 * 관계 타입 설정
 */
export interface RelationshipTypeConfig {
	/** 관계 필드 이름 (예: "parent", "dependencies") */
	field: keyof DocumentRelationships;
	/** 헤딩 태그 이름 (예: "Parent", "Dependencies") */
	tag: string;
	/** 카디널리티 */
	cardinality: "1" | "N" | "0..1" | "0..N";
	/** 설명 */
	description: string;
	/** 필수 여부 */
	required?: boolean;
}

/**
 * 메타데이터 파서 플러그인
 */
export interface MetadataParser {
	/** 파서 이름 */
	name: string;
	/** 정규식 패턴 */
	pattern: RegExp;
	/** 우선순위 (높을수록 먼저 실행) */
	priority: number;
	/** 메타데이터 추출 함수 */
	extract: (match: RegExpExecArray) => Partial<RelationshipMetadata>;
}

/**
 * 검증 규칙
 */
export interface ValidationRule {
	/** 규칙 이름 */
	name: string;
	/** 검증 함수 */
	check: (relationships: DocumentRelationships) => boolean;
	/** 에러/경고 메시지 */
	message: string;
	/** 심각도 */
	level: "error" | "warning";
	/** 활성화 여부 */
	enabled: boolean;
}

/**
 * DocumentRelationships 타입 (재사용을 위한 import)
 */
import type { DocumentRelationships, RelationshipMetadata } from "./FractalDocumentAnalyzer";

/**
 * 기본 관계 타입 설정
 */
export const DEFAULT_RELATIONSHIP_TYPES: RelationshipTypeConfig[] = [
	{
		field: "parent",
		tag: "Parent",
		cardinality: "1",
		description: "상위 문서 (1개 필수)",
		required: true,
	},
	{
		field: "dependencies",
		tag: "Dependencies",
		cardinality: "0..N",
		description: "의존 문서 (선택적, 복수)",
		required: false,
	},
	{
		field: "siblingsBefore",
		tag: "Siblings.Before",
		cardinality: "0..N",
		description: "이전 단계 형제 문서",
		required: false,
	},
	{
		field: "siblingsAfter",
		tag: "Siblings.After",
		cardinality: "0..N",
		description: "다음 단계 형제 문서",
		required: false,
	},
	{
		field: "siblingsRelated",
		tag: "Siblings.Related",
		cardinality: "0..N",
		description: "관련 형제 문서",
		required: false,
	},
	{
		field: "children",
		tag: "Children",
		cardinality: "0..N",
		description: "하위 문서",
		required: false,
	},
	{
		field: "origin",
		tag: "Origin",
		cardinality: "0..N",
		description: "출처 문서",
		required: false,
	},
	{
		field: "implements",
		tag: "Implements",
		cardinality: "0..N",
		description: "구현 문서",
		required: false,
	},
	{
		field: "references",
		tag: "References",
		cardinality: "0..N",
		description: "참조 문서",
		required: false,
	},
];

/**
 * 기본 메타데이터 파서
 */
export const DEFAULT_METADATA_PARSERS: MetadataParser[] = [
	{
		name: "external",
		pattern: /^@external:([\w-]+)/,
		priority: 100, // 가장 높은 우선순위 (@type보다 먼저 매칭)
		extract: (match) => ({ external: match[1] }),
	},
	{
		name: "type",
		pattern: /^@(\w+)/,
		priority: 90,
		extract: (match) => ({ type: match[1] }),
	},
	{
		name: "relation",
		pattern: /^#([\w-]+)/,
		priority: 80,
		extract: (match) => ({ relation: match[1] }),
	},
	{
		name: "strength",
		pattern: /^!(required|recommended|optional)/,
		priority: 70,
		extract: (match) => ({ strength: match[1] as "required" | "recommended" | "optional" }),
	},
];

/**
 * 기본 검증 규칙
 */
export const DEFAULT_VALIDATION_RULES: ValidationRule[] = [
	{
		name: "parent-required",
		check: (relationships) => relationships.parent.length > 0,
		message: "Missing parent document (required for non-root documents)",
		level: "warning",
		enabled: true,
	},
	{
		name: "parent-single",
		check: (relationships) => relationships.parent.length <= 1,
		message: "Multiple parent documents found (should have only one)",
		level: "warning",
		enabled: true,
	},
	{
		name: "no-empty-relationships",
		check: (relationships) => {
			// 모든 관계가 비어있으면 경고
			const allEmpty = Object.values(relationships).every((items) => items.length === 0);
			return !allEmpty;
		},
		message: "Document has no relationships defined",
		level: "warning",
		enabled: false, // 기본적으로 비활성화 (너무 엄격함)
	},
];

/**
 * Fractal 관계 설정 관리자
 */
export class FractalRelationshipConfigManager {
	private relationshipTypes: RelationshipTypeConfig[];
	private metadataParsers: MetadataParser[];
	private validationRules: ValidationRule[];

	constructor(
		relationshipTypes: RelationshipTypeConfig[] = DEFAULT_RELATIONSHIP_TYPES,
		metadataParsers: MetadataParser[] = DEFAULT_METADATA_PARSERS,
		validationRules: ValidationRule[] = DEFAULT_VALIDATION_RULES,
	) {
		this.relationshipTypes = [...relationshipTypes];
		// 우선순위 내림차순으로 정렬
		this.metadataParsers = [...metadataParsers].sort((a, b) => b.priority - a.priority);
		this.validationRules = [...validationRules];
	}

	/**
	 * 관계 타입 설정 가져오기
	 */
	getRelationshipTypes(): RelationshipTypeConfig[] {
		return this.relationshipTypes;
	}

	/**
	 * 관계 타입 추가
	 */
	addRelationshipType(config: RelationshipTypeConfig): void {
		// 중복 체크
		const existing = this.relationshipTypes.find((rt) => rt.field === config.field || rt.tag === config.tag);
		if (existing) {
			throw new Error(`Relationship type already exists: ${config.field} (tag: ${config.tag})`);
		}
		this.relationshipTypes.push(config);
	}

	/**
	 * 메타데이터 파서 가져오기
	 */
	getMetadataParsers(): MetadataParser[] {
		return this.metadataParsers;
	}

	/**
	 * 메타데이터 파서 추가
	 */
	addMetadataParser(parser: MetadataParser): void {
		this.metadataParsers.push(parser);
		// 우선순위 재정렬
		this.metadataParsers.sort((a, b) => b.priority - a.priority);
	}

	/**
	 * 검증 규칙 가져오기 (활성화된 것만)
	 */
	getValidationRules(): ValidationRule[] {
		return this.validationRules.filter((rule) => rule.enabled);
	}

	/**
	 * 검증 규칙 추가
	 */
	addValidationRule(rule: ValidationRule): void {
		this.validationRules.push(rule);
	}

	/**
	 * 검증 규칙 활성화/비활성화
	 */
	setRuleEnabled(name: string, enabled: boolean): void {
		const rule = this.validationRules.find((r) => r.name === name);
		if (rule) {
			rule.enabled = enabled;
		}
	}

	/**
	 * 태그로 관계 타입 찾기
	 */
	findRelationshipTypeByTag(tag: string): RelationshipTypeConfig | undefined {
		return this.relationshipTypes.find((rt) => rt.tag === tag);
	}

	/**
	 * 필드로 관계 타입 찾기
	 */
	findRelationshipTypeByField(field: string): RelationshipTypeConfig | undefined {
		return this.relationshipTypes.find((rt) => rt.field === field);
	}
}

/**
 * 전역 기본 설정 인스턴스
 */
export const globalFractalConfig = new FractalRelationshipConfigManager();
