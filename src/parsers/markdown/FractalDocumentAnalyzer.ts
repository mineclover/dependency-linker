/**
 * Fractal Document Analyzer
 * 프랙탈 문서 구조의 관계 분석
 */

import * as path from "node:path";
import * as yaml from "js-yaml";
import { FractalHeadingTagParser, type Section } from "./FractalHeadingTagParser";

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

	constructor() {
		this.parser = new FractalHeadingTagParser();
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

		// 검증
		this.validate(relationships, warnings, errors);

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
	 * 관계 파싱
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
		};

		// 태그별 섹션 그룹화
		const sectionsByTag = await this.parser.groupSectionsByTag(markdown);

		// 각 태그에 대해 처리
		if (sectionsByTag.has("Parent")) {
			relationships.parent = this.parseSection(
				sectionsByTag.get("Parent")![0],
				filePath,
			);
		}

		if (sectionsByTag.has("Dependencies")) {
			relationships.dependencies = this.parseSection(
				sectionsByTag.get("Dependencies")![0],
				filePath,
			);
		}

		if (sectionsByTag.has("Siblings.Before")) {
			relationships.siblingsBefore = this.parseSection(
				sectionsByTag.get("Siblings.Before")![0],
				filePath,
			);
		}

		if (sectionsByTag.has("Siblings.After")) {
			relationships.siblingsAfter = this.parseSection(
				sectionsByTag.get("Siblings.After")![0],
				filePath,
			);
		}

		if (sectionsByTag.has("Siblings.Related")) {
			relationships.siblingsRelated = this.parseSection(
				sectionsByTag.get("Siblings.Related")![0],
				filePath,
			);
		}

		if (sectionsByTag.has("Children")) {
			relationships.children = this.parseSection(
				sectionsByTag.get("Children")![0],
				filePath,
			);
		}

		if (sectionsByTag.has("Origin")) {
			relationships.origin = this.parseSection(
				sectionsByTag.get("Origin")![0],
				filePath,
			);
		}

		if (sectionsByTag.has("Implements")) {
			relationships.implements = this.parseSection(
				sectionsByTag.get("Implements")![0],
				filePath,
			);
		}

		if (sectionsByTag.has("References")) {
			relationships.references = this.parseSection(
				sectionsByTag.get("References")![0],
				filePath,
			);
		}

		return relationships;
	}

	/**
	 * 섹션에서 관계 항목 파싱
	 */
	private parseSection(section: Section, filePath: string): RelationshipItem[] {
		const items: RelationshipItem[] = [];
		const lines = section.content.split("\n");

		let currentItem: Partial<RelationshipItem> | null = null;

		for (let i = 0; i < lines.length; i++) {
			const line = lines[i];

			// 링크 라인: * [Title](path)
			const linkMatch = /^\s*\*\s+\[([^\]]+)\]\(([^)]+)\)/.exec(line);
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
	 * 메타데이터 라인 파싱
	 */
	private parseMetadataLine(
		line: string,
		metadata: RelationshipMetadata,
	): void {
		const trimmed = line.trim().replace(/^\*\s+/, "");

		// @external:domain (check before @type to avoid conflict)
		const externalMatch = /^@external:([\w-]+)/.exec(trimmed);
		if (externalMatch) {
			metadata.external = externalMatch[1];
			return;
		}

		// @type
		const typeMatch = /^@(\w+)/.exec(trimmed);
		if (typeMatch) {
			metadata.type = typeMatch[1];
			return;
		}

		// #relation
		const relationMatch = /^#([\w-]+)/.exec(trimmed);
		if (relationMatch) {
			metadata.relation = relationMatch[1];
			return;
		}

		// !strength
		const strengthMatch = /^!(required|recommended|optional)/.exec(trimmed);
		if (strengthMatch) {
			metadata.strength = strengthMatch[1] as any;
			return;
		}

		// 설명 (plain text)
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
	 * 검증
	 */
	private validate(
		relationships: DocumentRelationships,
		warnings: string[],
		errors: string[],
	): void {
		// Parent 검증 (1개 필수, 루트 제외)
		if (relationships.parent.length === 0) {
			warnings.push("Missing parent document (required for non-root documents)");
		}

		if (relationships.parent.length > 1) {
			warnings.push("Multiple parent documents found (should have only one)");
		}

		// 링크 유효성은 파일 시스템 체크 필요 (나중에)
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
