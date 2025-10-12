/**
 * Markdown Parser
 * 마크다운 파일 파싱 및 심볼 추출
 *
 * ℹ️ 정규식 기반 파싱 사용:
 * - tree-sitter-markdown 0.7.1은 tree-sitter 0.25.0과 호환 안 됨
 * - 2년 이상 업데이트 없는 abandoned 프로젝트
 * - 정규식 파싱이 안정적이고 성능도 충분함
 * - 다른 언어 파서(TypeScript, Java, Python)와 달리 마크다운은 정규식으로 처리
 */

import type { SupportedLanguage } from "../../core/types";
import { BaseParser, type ParseResult, type ParserOptions } from "../base";

// MarkdownParseResult는 더 이상 사용하지 않음 - 기본 ParseResult 사용

// ===== MARKDOWN TYPES =====

/**
 * 마크다운 심볼 타입
 */
export type MarkdownSymbolType =
	| "heading"
	| "link"
	| "image"
	| "code_block"
	| "inline_code"
	| "list_item"
	| "table"
	| "blockquote"
	| "reference"
	| "tag";

/**
 * 마크다운 심볼 정보
 */
export interface MarkdownSymbol {
	/** 심볼 타입 */
	type: MarkdownSymbolType;
	/** 심볼 이름/내용 */
	name: string;
	/** 심볼 레벨 (heading의 경우) */
	level?: number;
	/** 파일 경로 (링크의 경우) */
	filePath?: string;
	/** URL (링크의 경우) */
	url?: string;
	/** 앵커 ID (heading의 경우) */
	anchorId?: string;
	/** 위치 정보 */
	location: {
		line: number;
		column: number;
		endLine?: number;
		endColumn?: number;
	};
	/** 메타데이터 */
	metadata: Record<string, any>;
}

/**
 * 마크다운 파싱 결과
 */
export interface MarkdownParseResult {
	/** Tree-sitter 파싱 결과 */
	tree: any;
	/** 추출된 심볼들 */
	symbols: MarkdownSymbol[];
	/** 링크 정보 */
	links: MarkdownLink[];
	/** 파일 경로 */
	filePath: string;
	/** 프로젝트 이름 */
	projectName: string;
	/** 에러 */
	errors: string[];
	/** 경고 */
	warnings: string[];
	/** 메타데이터 */
	metadata: {
		nodeCount: number;
		headingCount: number;
		linkCount: number;
		tagCount: number;
	};
}

/**
 * 마크다운 링크 정보
 */
export interface MarkdownLink {
	/** 링크 텍스트 */
	text: string;
	/** 링크 URL */
	url: string;
	/** 링크 타입 */
	type: "internal" | "external" | "anchor";
	/** 대상 파일 경로 (내부 링크의 경우) */
	targetPath?: string;
	/** 앵커 ID (앵커 링크의 경우) */
	anchorId?: string;
	/** 위치 정보 */
	location: {
		line: number;
		column: number;
	};
}

// ===== MARKDOWN PARSER =====

/**
 * 마크다운 파서 (정규식 기반)
 */
export class MarkdownParser extends BaseParser {
	protected language: SupportedLanguage = "markdown";
	protected fileExtensions: string[] = ["md", "markdown", "mdx"];

	constructor() {
		super();
	}

	/**
	 * tree-sitter Parser 인스턴스 반환
	 * 마크다운은 tree-sitter를 사용하지 않으므로 에러 발생
	 */
	getParser(): any {
		throw new Error(
			"MarkdownParser does not use tree-sitter. Use regex-based parsing methods instead.",
		);
	}

	/**
	 * 소스 코드 파싱 (정규식 기반)
	 */
	async parse(
		sourceCode: string,
		options: ParserOptions = {},
	): Promise<ParseResult> {
		// 가짜 tree 객체 생성 (호환성을 위해)
		const fakeTree = {
			rootNode: {
				type: "document",
				text: sourceCode,
				startPosition: { row: 0, column: 0 },
				endPosition: { row: sourceCode.split("\n").length - 1, column: 0 },
			},
		} as any;

		return {
			tree: fakeTree,
			context: {
				language: this.language,
				filePath: options.filePath || "",
				sourceCode,
				tree: fakeTree,
			},
			metadata: {
				language: this.language,
				filePath: options.filePath,
				parseTime: 0,
				nodeCount: 1,
			},
		};
	}

	/**
	 * 마크다운 전용 파싱 (심볼 추출 포함)
	 */
	async parseMarkdown(
		source: string,
		filePath: string = "",
		projectName: string = "",
	): Promise<{
		tree: any;
		symbols: MarkdownSymbol[];
		links: MarkdownLink[];
		filePath: string;
		projectName: string;
		errors: never[];
		warnings: never[];
		metadata: {
			nodeCount: number;
			headingCount: number;
			linkCount: number;
			tagCount: number;
		};
	}> {
		try {
			const parseResult = await this.parse(source);
			const symbols = this.extractMarkdownSymbols(source);
			const links = this.extractMarkdownLinks(source);
			const metadata = {
				nodeCount: parseResult.metadata.nodeCount,
				headingCount: symbols.filter((s) => s.type === "heading").length,
				linkCount: symbols.filter((s) => s.type === "link").length,
				tagCount: symbols.filter((s) => s.type === "tag").length,
			};

			return {
				tree: parseResult.tree,
				symbols,
				links,
				filePath,
				projectName,
				errors: [],
				warnings: [],
				metadata,
			};
		} catch (error) {
			throw new Error(`Markdown parsing failed: ${error}`);
		}
	}

	/**
	 * 마크다운 심볼 추출
	 */
	private extractMarkdownSymbols(source: string): MarkdownSymbol[] {
		const symbols: MarkdownSymbol[] = [];

		// 헤딩 추출
		const headingRegex = /^(#{1,6})\s+(.+)$/gm;
		const headingMatches = source.matchAll(headingRegex);
		for (const match of headingMatches) {
			const level = match[1].length;
			const text = match[2].trim();
			symbols.push({
				type: "heading",
				name: text,
				location: {
					line: source.substring(0, match.index || 0).split("\n").length,
					column: 0,
					endLine: source.substring(0, match.index || 0).split("\n").length,
					endColumn: match[0].length,
				},
				metadata: {
					level,
					text,
				},
			});
		}

		// 링크 추출
		const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
		const linkMatches = source.matchAll(linkRegex);
		for (const match of linkMatches) {
			const text = match[1];
			const url = match[2];
			symbols.push({
				type: "link",
				name: text,
				location: {
					line: source.substring(0, match.index || 0).split("\n").length,
					column: 0,
					endLine: source.substring(0, match.index || 0).split("\n").length,
					endColumn: match[0].length,
				},
				metadata: {
					url,
					text,
				},
			});
		}

		// 태그 추출
		const tagRegex = /#[\w가-힣]+/g;
		const tagMatches = source.matchAll(tagRegex);
		for (const match of tagMatches) {
			const tag = match[0];
			symbols.push({
				type: "tag",
				name: tag,
				location: {
					line: source.substring(0, match.index || 0).split("\n").length,
					column: 0,
					endLine: source.substring(0, match.index || 0).split("\n").length,
					endColumn: match[0].length,
				},
				metadata: {
					tag,
				},
			});
		}

		return symbols;
	}

	/**
	 * 마크다운 링크 추출
	 */
	private extractMarkdownLinks(source: string): MarkdownLink[] {
		const links: MarkdownLink[] = [];

		// 링크 추출
		const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
		const linkMatches = source.matchAll(linkRegex);
		for (const match of linkMatches) {
			const text = match[1];
			const url = match[2];
			const linkType = this.determineLinkType(url);

			links.push({
				text,
				url,
				type: linkType,
				targetPath:
					linkType === "internal" ? this.extractInternalPath(url) : undefined,
				anchorId: linkType === "anchor" ? this.extractAnchorId(url) : undefined,
				location: {
					line: source.substring(0, match.index || 0).split("\n").length,
					column: 0,
				},
			});
		}

		return links;
	}

	/**
	 * 링크 타입 결정
	 */
	private determineLinkType(url: string): "internal" | "external" | "anchor" {
		if (url.startsWith("#")) {
			return "anchor";
		} else if (
			url.startsWith("http://") ||
			url.startsWith("https://") ||
			url.startsWith("mailto:")
		) {
			return "external";
		} else {
			return "internal";
		}
	}

	/**
	 * 내부 경로 추출
	 */
	private extractInternalPath(url: string): string {
		// 상대 경로를 절대 경로로 변환하는 로직
		return url;
	}

	/**
	 * 앵커 ID 추출
	 */
	private extractAnchorId(url: string): string {
		return url.substring(1); // # 제거
	}

	/**
	 * 파일 파싱
	 */
	async parseFile(
		filePath: string,
		options: ParserOptions = {},
	): Promise<ParseResult> {
		const fs = await import("node:fs/promises");
		const sourceCode = await fs.readFile(filePath, "utf-8");
		return this.parse(sourceCode, { ...options, filePath });
	}

	/**
	 * 파서 캐시 클리어
	 */
	clearCache(): void {
		// 마크다운 파서는 캐시를 사용하지 않음
	}

	/**
	 * 앵커 ID 생성
	 */
	private generateAnchorId(text: string): string {
		return text
			.toLowerCase()
			.replace(/[^\w\s-]/g, "")
			.replace(/\s+/g, "-")
			.replace(/-+/g, "-")
			.trim();
	}
}
