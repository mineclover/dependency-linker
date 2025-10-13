/**
 * Fractal Document Analyzer
 * 프랙탈 문서 구조의 관계 분석
 */

import * as path from "node:path";
import * as yaml from "js-yaml";
import { FractalHeadingTagParser, type Section } from "./FractalHeadingTagParser";
import {
	FractalRelationshipConfigManager,
	globalFractalConfig,
} from "./FractalRelationshipConfig";
import type { ValidationContext, DocumentLoader } from "./FractalValidationContext";
import {
	validateBidirectionalConsistency,
	detectCircularDependencies,
} from "./FractalValidationContext";

/**
 * 관계 메타데이터
 */
export interface RelationshipMetadata {
	/** 타입 (예: "feature", "rule", "catalog") */
	type?: string;
	/** 관계 (예: "uses", "requires", "derived-from") */
	relation?: string;
	/** 강도 (required, recommended, optional) */
	strength?: "required" | "recommended" | "optional";
	/** 외부 도메인 */
	external?: string;
	/** 설명 */
	description?: string;
}

/**
 * 관계 항목
 */
export interface RelationshipItem {
	/** 제목 */
	title: string;
	/** 경로 또는 URL */
	path: string;
	/** 메타데이터 */
	metadata: RelationshipMetadata;
	/** 원본 라인 (디버깅용) */
	sourceLine?: number;
}

/**
 * 문서 관계
 */
export interface DocumentRelationships {
	/** 상위 문서 (1개) */
	parent: RelationshipItem[];
	/** 의존성 */
	dependencies: RelationshipItem[];
	/** 이전 단계 (Siblings.Before) */
	siblingsBefore: RelationshipItem[];
	/** 다음 단계 (Siblings.After) */
	siblingsAfter: RelationshipItem[];
	/** 관련 문서 (Siblings.Related) */
	siblingsRelated: RelationshipItem[];
	/** 하위 문서 */
	children: RelationshipItem[];
	/** 출처 */
	origin: RelationshipItem[];
	/** 구현체 */
	implements: RelationshipItem[];
	/** 참조 */
	references: RelationshipItem[];
	/** 테스트 */
	tests: RelationshipItem[];
	/** 예시 */
	examples: RelationshipItem[];
	/** 기능 명세 */
	specifications: RelationshipItem[];
	/** 사용 사례 */
	useCases: RelationshipItem[];
	/** 요구사항 */
	requirements: RelationshipItem[];
	/** API 문서 */
	api: RelationshipItem[];
}

/**
 * 분석 결과
 */
export interface FractalAnalysisResult {
	/** 문서 ID */
	id: string;
	/** 문서 타입 */
	type?: string;
	/** 상태 */
	status?: string;
	/** 관계 */
	relationships: DocumentRelationships;
	/** 섹션들 */
	sections: Section[];
	/** 에러 */
	errors: string[];
	/** 경고 */
	warnings: string[];
}

/**
 * 프랙탈 문서 분석기
 */
export class FractalDocumentAnalyzer {
	private parser: FractalHeadingTagParser;
	private config: FractalRelationshipConfigManager;
	private documentLoader?: DocumentLoader;

	constructor(
		config: FractalRelationshipConfigManager = globalFractalConfig,
		documentLoader?: DocumentLoader,
	) {
		this.parser = new FractalHeadingTagParser();
		this.config = config;
		this.documentLoader = documentLoader;
	}

	/**
	 * 문서 로더 설정
	 */
	setDocumentLoader(loader: DocumentLoader): void {
		this.documentLoader = loader;
	}

	/**
	 * 마크다운 문서 분석
	 */
	async analyze(
		markdown: string,
		filePath: string,
	): Promise<FractalAnalysisResult> {
		const errors: string[] = [];
		const warnings: string[] = [];

		// 프론트매터 추출
		const frontmatter = this.extractFrontmatter(markdown);

		// 모든 섹션 추출
		const sections = await this.parser.extractAllSections(markdown);

		// 관계 파싱
		const relationships = await this.parseRelationships(markdown, filePath);

		// 검증 (메타데이터 전달) - async로 변경
		await this.validate(filePath, relationships, frontmatter, warnings, errors);

		return {
			id: frontmatter.id || this.inferIdFromPath(filePath),
			type: frontmatter.type,
			status: frontmatter.status,
			relationships,
			sections,
			errors,
			warnings,
		};
	}

	/**
	 * 프론트매터 추출 (js-yaml 기반)
	 */
	private extractFrontmatter(markdown: string): Record<string, any> {
		const frontmatterPattern = /^---\s*\n([\s\S]*?)\n---/;
		const match = markdown.match(frontmatterPattern);

		if (!match) return {};

		try {
			// Parse YAML using js-yaml library for full YAML 1.2 compliance
			const parsed = yaml.load(match[1], {
				// Safe mode: only load standard YAML types
				schema: yaml.CORE_SCHEMA,
				// Return plain objects
				json: false,
			});

			// Ensure we have an object
			if (typeof parsed === "object" && parsed !== null && !Array.isArray(parsed)) {
				return parsed as Record<string, any>;
			}

			return {};
		} catch (error) {
			// Fallback to empty object on parse error
			console.warn("Failed to parse YAML frontmatter:", error);
			return {};
		}
	}

	/**
	 * 파일 경로에서 ID 추론
	 */
	private inferIdFromPath(filePath: string): string {
		// features/dependency-rules/discovery/rules/no-circular.rule.md
		// → dependency-rules/discovery/rules/no-circular
		const relativePath = filePath.replace(/^.*\/features\//, "");
		return relativePath.replace(/\.(rule|md)$/g, "");
	}

	/**
	 * 관계 파싱 (설정 기반)
	 */
	async parseRelationships(
		markdown: string,
		filePath: string,
	): Promise<DocumentRelationships> {
		const relationships: DocumentRelationships = {
			parent: [],
			dependencies: [],
			siblingsBefore: [],
			siblingsAfter: [],
			siblingsRelated: [],
			children: [],
			origin: [],
			implements: [],
			references: [],
			tests: [],
			examples: [],
			specifications: [],
			useCases: [],
			requirements: [],
			api: [],
		};

		// 태그별 섹션 그룹화
		const sectionsByTag = await this.parser.groupSectionsByTag(markdown);

		// 설정된 관계 타입에 대해 처리
		const relationshipTypes = this.config.getRelationshipTypes();
		for (const relationshipType of relationshipTypes) {
			const tag = relationshipType.tag;
			if (sectionsByTag.has(tag)) {
				const sections = sectionsByTag.get(tag)!;
				relationships[relationshipType.field] = this.parseSection(
					sections[0],
					filePath,
				);
			}
		}

		return relationships;
	}

	/**
	 * 섹션에서 관계 항목 파싱
	 *
	 * ⚠️ 중요: 코드 블록 내부의 링크는 건너뜀 (예시 코드의 false positive 방지)
	 */
	private parseSection(section: Section, filePath: string): RelationshipItem[] {
		const items: RelationshipItem[] = [];
		const lines = section.content.split("\n");

		// Track code fence state to skip links inside code blocks
		let inCodeBlock = false;
		let codeFenceMarker = '';
		let currentItem: Partial<RelationshipItem> | null = null;

		for (let i = 0; i < lines.length; i++) {
			const line = lines[i];

			// Check for code fence (``` or ````) with optional indentation
			const fenceMatch = /^\s*(`{3,4})/.exec(line);
			if (fenceMatch) {
				if (!inCodeBlock) {
					// Entering code block
					inCodeBlock = true;
					codeFenceMarker = fenceMatch[1];
				} else if (fenceMatch[1] === codeFenceMarker) {
					// Exiting code block (fence must match opening fence)
					inCodeBlock = false;
					codeFenceMarker = '';
				}
				continue;
			}

			// Skip all content inside code blocks (including links in examples)
			if (inCodeBlock) continue;

			// 링크 라인: * [Title](path) @type:value !strength #relation - description
			const linkMatch = /^\s*\*\s+\[([^\]]+)\]\(([^)]+)\)(.*)/.exec(line);
			if (linkMatch) {
				// 이전 항목 저장
				if (currentItem && currentItem.title && currentItem.path) {
					items.push(currentItem as RelationshipItem);
				}

				// 새 항목 시작
				currentItem = {
					title: linkMatch[1].trim(),
					path: this.resolveRelativePath(filePath, linkMatch[2].trim()),
					metadata: {},
					sourceLine: section.startLine + i + 1,
				};

				// 같은 라인의 메타데이터 파싱
				const remainder = linkMatch[3].trim();
				if (remainder) {
					this.parseInlineMetadata(remainder, currentItem.metadata!);
				}

				continue;
			}

			// 메타데이터 라인 (들여쓰기된 *)
			if (currentItem && /^\s+\*\s+/.test(line)) {
				this.parseMetadataLine(line, currentItem.metadata!);
			}
		}

		// 마지막 항목 저장
		if (currentItem && currentItem.title && currentItem.path) {
			items.push(currentItem as RelationshipItem);
		}

		return items;
	}

	/**
	 * 인라인 메타데이터 파싱 (링크와 같은 라인)
	 * 예: @type:interface !required #relation:complementary - description
	 */
	private parseInlineMetadata(
		text: string,
		metadata: RelationshipMetadata,
	): void {
		// @external:domain 파싱 (가장 먼저 - 우선순위 높음)
		const externalMatch = /@external:([\w-]+)/.exec(text);
		if (externalMatch) {
			metadata.external = externalMatch[1];
		}

		// @type:value 또는 @value 파싱 (하이픈 허용)
		const typeMatch = /@type:([\w-]+)/.exec(text) || /@([\w-]+)/.exec(text);
		if (typeMatch) {
			metadata.type = typeMatch[1];
		}

		// !strength 파싱
		const strengthMatch = /!(required|recommended|optional)/.exec(text);
		if (strengthMatch) {
			metadata.strength = strengthMatch[1] as "required" | "recommended" | "optional";
		}

		// #relation:value 파싱
		const relationMatch = /#relation:([\w-]+)/.exec(text) || /#([\w-]+)/.exec(text);
		if (relationMatch) {
			metadata.relation = relationMatch[1];
		}

		// 설명 파싱 (- 이후 텍스트)
		const descMatch = /\s+-\s+(.+)$/.exec(text);
		if (descMatch) {
			metadata.description = descMatch[1].trim();
		}
	}

	/**
	 * 메타데이터 라인 파싱 (들여쓰기 형식 지원)
	 *
	 * 들여쓰기 형식:
	 *   * @type:interface
	 *   * !required
	 *   * description text
	 */
	private parseMetadataLine(
		line: string,
		metadata: RelationshipMetadata,
	): void {
		const trimmed = line.trim().replace(/^\*\s+/, "");

		// 1. 인라인 어노테이션 파싱 (들여쓰기 형식에서도 동일한 문법 사용)

		// @external:domain (가장 먼저 체크 - 우선순위 높음)
		const externalMatch = /@external:([\w-]+)/.exec(trimmed);
		if (externalMatch) {
			metadata.external = externalMatch[1];
			return;
		}

		// @type:value 또는 @value (하이픈 허용)
		const typeMatch = /@type:([\w-]+)/.exec(trimmed) || /^@([\w-]+)$/.exec(trimmed);
		if (typeMatch) {
			metadata.type = typeMatch[1];
			return; // 한 라인에 하나의 어노테이션만
		}

		// !strength
		const strengthMatch = /^!(required|recommended|optional)$/.exec(trimmed);
		if (strengthMatch) {
			metadata.strength = strengthMatch[1] as "required" | "recommended" | "optional";
			return;
		}

		// #relation:value 또는 #value
		const relationMatch = /#relation:([\w-]+)/.exec(trimmed) || /^#([\w-]+)$/.exec(trimmed);
		if (relationMatch) {
			metadata.relation = relationMatch[1];
			return;
		}

		// 2. 설정된 메타데이터 파서로 파싱 (플러그인 기반 - 우선순위 순서대로)
		const parsers = this.config.getMetadataParsers();
		for (const parser of parsers) {
			const match = parser.pattern.exec(trimmed);
			if (match) {
				const extracted = parser.extract(match);
				Object.assign(metadata, extracted);
				return; // 첫 번째 매칭된 파서만 적용
			}
		}

		// 3. 설명 (plain text) - 어떤 파서에도 매칭되지 않은 경우
		if (!metadata.description && !trimmed.startsWith("@") && !trimmed.startsWith("#") && !trimmed.startsWith("!")) {
			metadata.description = trimmed;
		}
	}

	/**
	 * 상대 경로 해결
	 */
	private resolveRelativePath(fromPath: string, toPath: string): string {
		if (toPath.startsWith("http://") || toPath.startsWith("https://")) {
			return toPath; // 외부 URL
		}

		const fromDir = path.dirname(fromPath);
		const resolved = path.resolve(fromDir, toPath);
		return resolved;
	}

	/**
	 * 검증 (규칙 기반)
	 */
	private async validate(
		filePath: string,
		relationships: DocumentRelationships,
		metadata: Record<string, unknown>,
		warnings: string[],
		errors: string[],
	): Promise<void> {
		// 기본 검증 규칙 실행
		const rules = this.config.getValidationRules();
		for (const rule of rules) {
			const passed = rule.check(relationships, metadata);
			if (!passed) {
				if (rule.level === "error") {
					errors.push(rule.message);
				} else {
					warnings.push(rule.message);
				}
			}
		}

		// 고급 검증 (ValidationContext 필요)
		if (this.documentLoader) {
			const context: ValidationContext = {
				currentFilePath: filePath,
				currentRelationships: relationships,
				currentMetadata: metadata,
				documentLoader: this.documentLoader,
			};

			// 양방향 일관성 검증 (children-parent-consistency 규칙이 활성화된 경우)
			const consistencyRule = rules.find((r) => r.name === "children-parent-consistency");
			if (consistencyRule && consistencyRule.enabled) {
				const result = await validateBidirectionalConsistency(context);
				if (!result.valid) {
					for (const issue of result.issues) {
						warnings.push(`Bidirectional consistency: ${issue}`);
					}
				}
			}

			// 순환 의존성 검증 (no-circular-dependencies 규칙이 활성화된 경우)
			const circularRule = rules.find((r) => r.name === "no-circular-dependencies");
			if (circularRule && circularRule.enabled && context.documentGraph) {
				const result = detectCircularDependencies(context);
				if (!result.valid) {
					for (const cycle of result.cycles) {
						errors.push(`Circular dependency: ${cycle.join(" → ")}`);
					}
				}
			}
		}
	}

	/**
	 * 관계 시각화 (간단한 텍스트 출력)
	 */
	visualizeRelationships(result: FractalAnalysisResult): string {
		const lines: string[] = [];

		lines.push(`Document: ${result.id}`);
		lines.push(`Type: ${result.type || "unknown"}`);
		lines.push(`Status: ${result.status || "unknown"}`);
		lines.push("");

		const { relationships } = result;

		if (relationships.parent.length > 0) {
			lines.push("🔼 Parent:");
			relationships.parent.forEach((item) => {
				lines.push(`  - ${item.title} (${item.path})`);
			});
			lines.push("");
		}

		if (relationships.dependencies.length > 0) {
			lines.push("🔗 Dependencies:");
			relationships.dependencies.forEach((item) => {
				const strength = item.metadata.strength
					? ` [${item.metadata.strength}]`
					: "";
				lines.push(`  - ${item.title}${strength}`);
			});
			lines.push("");
		}

		if (relationships.children.length > 0) {
			lines.push("📦 Children:");
			relationships.children.forEach((item) => {
				lines.push(`  - ${item.title}`);
			});
			lines.push("");
		}

		if (
			relationships.siblingsBefore.length > 0 ||
			relationships.siblingsAfter.length > 0 ||
			relationships.siblingsRelated.length > 0
		) {
			lines.push("👥 Siblings:");
			relationships.siblingsBefore.forEach((item) => {
				lines.push(`  ← ${item.title} (before)`);
			});
			relationships.siblingsAfter.forEach((item) => {
				lines.push(`  → ${item.title} (after)`);
			});
			relationships.siblingsRelated.forEach((item) => {
				lines.push(`  ↔ ${item.title} (related)`);
			});
			lines.push("");
		}

		if (result.warnings.length > 0) {
			lines.push("⚠️  Warnings:");
			result.warnings.forEach((warning) => {
				lines.push(`  - ${warning}`);
			});
			lines.push("");
		}

		if (result.errors.length > 0) {
			lines.push("❌ Errors:");
			result.errors.forEach((error) => {
				lines.push(`  - ${error}`);
			});
			lines.push("");
		}

		return lines.join("\n");
	}
}
