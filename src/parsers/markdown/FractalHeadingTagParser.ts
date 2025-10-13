/**
 * Fractal Heading Tag Parser
 * 프랙탈 문서 구조의 헤딩 태그 파싱
 *
 * ℹ️ 정규식 기반 파싱을 사용하는 이유:
 * 1. tree-sitter-markdown 호환성 문제
 *    - tree-sitter-markdown 0.7.1은 tree-sitter 0.25.0과 호환 안 됨
 *    - 2년 이상 업데이트 없는 abandoned 프로젝트
 *
 * 2. MarkdownHeadingExtractor의 한계
 *    - 기존 MarkdownHeadingExtractor는 태그를 제거함 (removeTagsFromText)
 *    - 프랙탈 문서는 태그 정보가 핵심 (#Parent, #Dependencies 등)
 *
 * 3. 정규식 파싱의 장점
 *    - 안정적이고 예측 가능함
 *    - 태그 정보 보존 가능
 *    - 성능 충분히 빠름 (마크다운은 단순한 구조)
 *    - tree-sitter 의존성 없음
 *
 * 결론: MarkdownParser도 실제로는 fallback 정규식을 사용하므로 일관된 접근 방식
 */

/**
 * 헤딩 태그 정보
 */
export interface HeadingTag {
	/** 헤딩 텍스트 (태그 제외) */
	text: string;
	/** 태그 (예: "Parent", "Dependencies") */
	tag?: string;
	/** 헤딩 레벨 */
	level: number;
	/** 위치 정보 */
	location: {
		line: number;
		column: number;
		endLine?: number;
		endColumn?: number;
	};
	/** 앵커 ID */
	anchorId: string;
}

/**
 * 섹션 정보 (헤딩 + 내용)
 */
export interface Section {
	/** 헤딩 정보 */
	heading: HeadingTag;
	/** 섹션 내용 */
	content: string;
	/** 다음 섹션까지의 원본 텍스트 */
	rawContent: string;
	/** 시작 라인 */
	startLine: number;
	/** 종료 라인 */
	endLine: number;
}

/**
 * 프랙탈 헤딩 태그 파서
 */
export class FractalHeadingTagParser {
	constructor() {}

	/**
	 * 마크다운에서 헤딩 태그 추출
	 * MarkdownHeadingExtractor를 사용하지 않고 직접 파싱
	 * (MarkdownHeadingExtractor는 태그를 제거하기 때문)
	 */
	async parseHeadingTags(markdown: string): Promise<HeadingTag[]> {
		const headings: HeadingTag[] = [];
		const lines = markdown.split("\n");

		// Track code fence state to skip headings inside code blocks
		let inCodeBlock = false;
		let codeFenceMarker = '';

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

			// Skip headings inside code blocks
			if (inCodeBlock) continue;

			// ATX 헤딩 (# ## ###)
			const atxMatch = /^(#{1,6})\s+(.+)$/.exec(line);
			if (atxMatch) {
				const level = atxMatch[1].length;
				const fullText = atxMatch[2].trim();

				// 태그 파싱
				const tagPattern = /#([\w.-]+)\s*$/;
				const tagMatch = fullText.match(tagPattern);

				let text: string;
				let tag: string | undefined;

				if (tagMatch) {
					tag = tagMatch[1];
					text = fullText.replace(tagPattern, "").trim();
				} else {
					text = fullText;
					tag = undefined;
				}

				const anchorId = this.generateAnchorId(text);

				headings.push({
					level,
					text,
					tag,
					anchorId,
					location: {
						line: i + 1,
						column: 0,
						endLine: i + 1,
						endColumn: line.length,
					},
				});
			}
		}

		return headings;
	}

	/**
	 * 앵커 ID 생성
	 */
	private generateAnchorId(text: string): string {
		return text
			.toLowerCase()
			.replace(/[^\w\s-]/g, "") // 특수문자 제거
			.replace(/\s+/g, "-") // 공백을 하이픈으로
			.replace(/-+/g, "-") // 연속된 하이픈을 하나로
			.replace(/^-|-$/g, ""); // 앞뒤 하이픈 제거
	}

	/**
	 * 특정 태그를 가진 섹션 추출
	 */
	async extractSectionByTag(
		markdown: string,
		tag: string,
	): Promise<Section | null> {
		const headingTags = await this.parseHeadingTags(markdown);
		const targetHeading = headingTags.find((h) => h.tag === tag);

		if (!targetHeading) return null;

		// 다음 같은 레벨의 헤딩 찾기
		const nextHeading = headingTags.find(
			(h) =>
				h.level <= targetHeading.level &&
				h.location.line > targetHeading.location.line,
		);

		// 섹션 범위 결정 (heading.location.line is 1-indexed, convert to 0-indexed)
		const startLine = targetHeading.location.line - 1;
		const endLine = nextHeading ? nextHeading.location.line - 1 : -1;

		// 내용 추출
		const lines = markdown.split("\n");
		const sectionLines =
			endLine === -1 ? lines.slice(startLine) : lines.slice(startLine, endLine);

		const rawContent = sectionLines.join("\n");
		const content = this.extractSectionContent(sectionLines);

		return {
			heading: targetHeading,
			content,
			rawContent,
			startLine,
			endLine: endLine === -1 ? lines.length : endLine,
		};
	}

	/**
	 * 섹션 내용 추출 (헤딩 제외)
	 */
	private extractSectionContent(lines: string[]): string {
		// 첫 줄(헤딩) 제거
		const contentLines = lines.slice(1);
		return contentLines.join("\n").trim();
	}

	/**
	 * 모든 섹션 추출
	 */
	async extractAllSections(markdown: string): Promise<Section[]> {
		const headingTags = await this.parseHeadingTags(markdown);
		const sections: Section[] = [];
		const lines = markdown.split("\n");

		for (let i = 0; i < headingTags.length; i++) {
			const heading = headingTags[i];

			// 다음 같은 레벨 이상의 헤딩 찾기 (subsections 포함)
			const nextHeading = headingTags.find(
				(h) =>
					h.level <= heading.level && h.location.line > heading.location.line,
			);

			// heading.location.line is 1-indexed, convert to 0-indexed for array slicing
			const startLine = heading.location.line - 1;
			const endLine = nextHeading
				? nextHeading.location.line - 1
				: lines.length;

			const sectionLines = lines.slice(startLine, endLine);
			const rawContent = sectionLines.join("\n");
			const content = this.extractSectionContent(sectionLines);

			sections.push({
				heading,
				content,
				rawContent,
				startLine,
				endLine,
			});
		}

		return sections;
	}

	/**
	 * 태그별 섹션 그룹화
	 */
	async groupSectionsByTag(
		markdown: string,
	): Promise<Map<string, Section[]>> {
		const sections = await this.extractAllSections(markdown);
		const grouped = new Map<string, Section[]>();

		for (const section of sections) {
			if (section.heading.tag) {
				const tag = section.heading.tag;
				if (!grouped.has(tag)) {
					grouped.set(tag, []);
				}
				grouped.get(tag)!.push(section);
			}
		}

		return grouped;
	}

	/**
	 * 정의된 섹션에 속하지 않은 자유 텍스트 추출
	 * (프론트매터와 헤딩으로 구획되지 않은 임의의 텍스트)
	 *
	 * 알고리즘:
	 * 1. 프론트매터 영역 제외
	 * 2. 모든 헤딩 위치 파악 (레벨 상관없이)
	 * 3. 헤딩과 헤딩 사이의 텍스트만 추출
	 * 4. 마지막 헤딩 이후의 텍스트도 추출
	 */
	async extractFreeText(markdown: string): Promise<Array<{
		content: string;
		startLine: number;
		endLine: number;
	}>> {
		const lines = markdown.split("\n");
		const headingTags = await this.parseHeadingTags(markdown);
		const freeTexts: Array<{
			content: string;
			startLine: number;
			endLine: number;
		}> = [];

		// 프론트매터 영역 찾기
		let frontmatterEnd = 0;
		if (lines[0]?.trim() === "---") {
			for (let i = 1; i < lines.length; i++) {
				if (lines[i]?.trim() === "---") {
					frontmatterEnd = i + 1;
					break;
				}
			}
		}

		// 헤딩이 없으면 전체가 자유 텍스트
		if (headingTags.length === 0) {
			const content = lines.slice(frontmatterEnd).join("\n").trim();
			if (content.length > 0) {
				freeTexts.push({
					content,
					startLine: frontmatterEnd,
					endLine: lines.length - 1,
				});
			}
			return freeTexts;
		}

		// 헤딩 위치 (0-indexed)
		const headingLines = headingTags.map(h => h.location.line - 1).sort((a, b) => a - b);

		// 프론트매터 끝부터 첫 헤딩 전까지
		const firstHeadingLine = headingLines[0];
		if (frontmatterEnd < firstHeadingLine) {
			const segmentLines = lines.slice(frontmatterEnd, firstHeadingLine);
			const content = segmentLines.join("\n").trim();
			if (content.length > 0) {
				freeTexts.push({
					content,
					startLine: frontmatterEnd,
					endLine: firstHeadingLine - 1,
				});
			}
		}

		// 헤딩과 헤딩 사이의 간격
		for (let i = 0; i < headingLines.length - 1; i++) {
			const currentHeadingLine = headingLines[i];
			const nextHeadingLine = headingLines[i + 1];

			// 현재 헤딩의 다음 줄부터 다음 헤딩 전까지
			const start = currentHeadingLine + 1;
			const end = nextHeadingLine;

			if (start < end) {
				const segmentLines = lines.slice(start, end);
				const content = segmentLines.join("\n").trim();
				if (content.length > 0) {
					freeTexts.push({
						content,
						startLine: start,
						endLine: end - 1,
					});
				}
			}
		}

		// 마지막 헤딩 이후
		const lastHeadingLine = headingLines[headingLines.length - 1];
		const start = lastHeadingLine + 1;
		if (start < lines.length) {
			const segmentLines = lines.slice(start);
			const content = segmentLines.join("\n").trim();
			if (content.length > 0) {
				freeTexts.push({
					content,
					startLine: start,
					endLine: lines.length - 1,
				});
			}
		}

		return freeTexts;
	}
}
