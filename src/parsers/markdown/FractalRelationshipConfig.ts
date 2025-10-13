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
	check: (relationships: DocumentRelationships, metadata?: DocumentMetadata) => boolean;
	/** 에러/경고 메시지 */
	message: string;
	/** 심각도 */
	level: "error" | "warning";
	/** 활성화 여부 */
	enabled: boolean;
}

/**
 * 문서 메타데이터 (프론트매터)
 */
export interface DocumentMetadata {
	id?: string;
	type?: string;
	status?: string;
	version?: string;
	root?: boolean;
	tags?: string[];
	[key: string]: unknown;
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
	{
		field: "tests",
		tag: "Tests",
		cardinality: "0..N",
		description: "테스트 파일 및 검증 코드",
		required: false,
	},
	{
		field: "examples",
		tag: "Examples",
		cardinality: "0..N",
		description: "사용 예시 및 데모 코드",
		required: false,
	},
	{
		field: "specifications",
		tag: "Specifications",
		cardinality: "0..N",
		description: "상세 기능 명세 문서",
		required: false,
	},
	{
		field: "useCases",
		tag: "UseCases",
		cardinality: "0..N",
		description: "사용 사례 및 시나리오",
		required: false,
	},
	{
		field: "requirements",
		tag: "Requirements",
		cardinality: "0..N",
		description: "요구사항 문서",
		required: false,
	},
	{
		field: "api",
		tag: "API",
		cardinality: "0..N",
		description: "API 문서 및 인터페이스 명세",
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
	// Parent 관련 규칙
	{
		name: "parent-required",
		check: (relationships, metadata) => {
			// Root 문서는 Parent 필수 아님
			if (metadata?.root === true) {
				return true;
			}
			return relationships.parent.length > 0;
		},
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

	// Children 관련 규칙
	{
		name: "children-parent-consistency",
		check: (relationships) => {
			// Children이 있으면 자식 문서들이 이 문서를 Parent로 참조해야 함 (향후 구현)
			// 현재는 항상 통과 (파일 시스템 접근 필요)
			return true;
		},
		message: "Children documents should reference this document as parent",
		level: "warning",
		enabled: false, // 파일 시스템 접근이 필요하므로 비활성화
	},

	// Dependencies 관련 규칙
	{
		name: "no-circular-dependencies",
		check: (relationships) => {
			// 순환 의존성 검사 (향후 구현)
			// 현재는 항상 통과 (전체 그래프 분석 필요)
			return true;
		},
		message: "Circular dependency detected",
		level: "error",
		enabled: false, // 전체 그래프 분석이 필요하므로 비활성화
	},

	// Feature Specification 관련 규칙
	{
		name: "feature-needs-requirements",
		check: (relationships, metadata) => {
			// type이 "feature"인 문서는 Requirements가 있어야 함
			if (metadata?.type === "feature") {
				return relationships.requirements.length > 0;
			}
			return true;
		},
		message: "Feature documents should have requirements",
		level: "warning",
		enabled: true,
	},
	{
		name: "api-system-needs-docs",
		check: (relationships, metadata) => {
			// tags에 "api-server"가 있는 문서는 API 문서가 있어야 함
			if (metadata?.tags?.includes("api-server") || metadata?.tags?.includes("api-system")) {
				return relationships.api.length > 0;
			}
			return true;
		},
		message: "API systems should have API documentation",
		level: "error",
		enabled: true,
	},
	{
		name: "specification-needs-tests",
		check: (relationships, metadata) => {
			// type이 "specification"인 문서는 Tests가 권장됨
			if (metadata?.type === "specification") {
				return relationships.tests.length > 0;
			}
			return true;
		},
		message: "Specification documents should have tests",
		level: "warning",
		enabled: false, // 권장 사항이므로 기본 비활성화
	},
	{
		name: "implementation-needs-specification",
		check: (relationships, metadata) => {
			// type이 "implementation"인 문서는 Specifications가 있어야 함
			if (metadata?.type === "implementation") {
				return relationships.specifications.length > 0;
			}
			return true;
		},
		message: "Implementation documents should reference specifications",
		level: "warning",
		enabled: true,
	},
	{
		name: "usecase-needs-requirements",
		check: (relationships, metadata) => {
			// UseCases가 있으면 Requirements도 있어야 함 (추적성)
			if (relationships.useCases.length > 0) {
				return relationships.requirements.length > 0;
			}
			return true;
		},
		message: "Documents with use cases should also have requirements for traceability",
		level: "warning",
		enabled: true,
	},

	// 일반 관계 규칙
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
