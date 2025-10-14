/**
 * Frontmatter Updater
 * YAML frontmatter 자동 업데이트 유틸리티
 */

import * as fs from "node:fs";

export interface FrontmatterFields {
	rdfId?: string;
	id?: string;
	type?: string;
	status?: string;
	version?: string;
	[key: string]: any;
}

/**
 * YAML frontmatter 업데이트 유틸리티
 */
export class FrontmatterUpdater {
	/**
	 * 마크다운 파일의 frontmatter에 RDF ID 추가/업데이트
	 */
	updateRdfId(filePath: string, rdfId: string): void {
		const content = fs.readFileSync(filePath, "utf-8");
		const updated = this.injectRdfId(content, rdfId);
		fs.writeFileSync(filePath, updated, "utf-8");
	}

	/**
	 * 마크다운 콘텐츠에 RDF ID 주입
	 */
	injectRdfId(markdown: string, rdfId: string): string {
		const hasFrontmatter = markdown.startsWith("---\n");

		if (!hasFrontmatter) {
			// Frontmatter 없으면 생성
			return `---\nrdfId: ${rdfId}\n---\n\n${markdown}`;
		}

		// 기존 frontmatter 파싱
		const frontmatterMatch = markdown.match(/^---\n([\s\S]*?)\n---\n/);
		if (!frontmatterMatch) {
			// 파싱 실패 시 frontmatter 생성
			return `---\nrdfId: ${rdfId}\n---\n\n${markdown}`;
		}

		const frontmatterContent = frontmatterMatch[1];
		const restContent = markdown.slice(frontmatterMatch[0].length);

		// rdfId 필드 존재 확인
		const rdfIdMatch = frontmatterContent.match(/^rdfId:\s*(.+)$/m);

		let updatedFrontmatter: string;
		if (rdfIdMatch) {
			// 기존 rdfId 업데이트
			updatedFrontmatter = frontmatterContent.replace(
				/^rdfId:\s*(.+)$/m,
				`rdfId: ${rdfId}`,
			);
		} else {
			// rdfId 필드 추가 (frontmatter 상단에)
			updatedFrontmatter = `rdfId: ${rdfId}\n${frontmatterContent}`;
		}

		return `---\n${updatedFrontmatter}\n---\n${restContent}`;
	}

	/**
	 * Frontmatter에서 RDF ID 읽기
	 */
	extractRdfId(markdown: string): string | null {
		const frontmatterMatch = markdown.match(/^---\n([\s\S]*?)\n---\n/);
		if (!frontmatterMatch) {
			return null;
		}

		const frontmatterContent = frontmatterMatch[1];
		const rdfIdMatch = frontmatterContent.match(/^rdfId:\s*(.+)$/m);

		return rdfIdMatch ? rdfIdMatch[1].trim() : null;
	}

	/**
	 * Frontmatter 전체 필드 업데이트
	 */
	updateFrontmatter(filePath: string, fields: FrontmatterFields): void {
		const content = fs.readFileSync(filePath, "utf-8");
		const updated = this.injectFrontmatter(content, fields);
		fs.writeFileSync(filePath, updated, "utf-8");
	}

	/**
	 * 마크다운 콘텐츠에 frontmatter 필드 주입
	 */
	injectFrontmatter(markdown: string, fields: FrontmatterFields): string {
		const hasFrontmatter = markdown.startsWith("---\n");

		if (!hasFrontmatter) {
			// Frontmatter 없으면 생성
			const yamlContent = this.serializeYaml(fields);
			return `---\n${yamlContent}---\n\n${markdown}`;
		}

		// 기존 frontmatter 파싱
		const frontmatterMatch = markdown.match(/^---\n([\s\S]*?)\n---\n/);
		if (!frontmatterMatch) {
			const yamlContent = this.serializeYaml(fields);
			return `---\n${yamlContent}---\n\n${markdown}`;
		}

		const existingFrontmatter = this.parseYaml(frontmatterMatch[1]);
		const merged = { ...existingFrontmatter, ...fields };
		const yamlContent = this.serializeYaml(merged);
		const restContent = markdown.slice(frontmatterMatch[0].length);

		return `---\n${yamlContent}---\n${restContent}`;
	}

	/**
	 * 간단한 YAML 파싱 (key: value 형태만 지원)
	 */
	private parseYaml(yamlContent: string): FrontmatterFields {
		const fields: FrontmatterFields = {};
		const lines = yamlContent.split("\n");

		for (const line of lines) {
			const match = line.match(/^(\w+):\s*(.*)$/);
			if (match) {
				const [, key, value] = match;
				fields[key] = value.trim();
			}
		}

		return fields;
	}

	/**
	 * 간단한 YAML 직렬화 (key: value 형태만 지원)
	 */
	private serializeYaml(fields: FrontmatterFields): string {
		const lines: string[] = [];

		// rdfId를 최상단에 배치
		if (fields.rdfId) {
			lines.push(`rdfId: ${fields.rdfId}`);
		}

		// 나머지 필드 (표준 순서: id, type, status, version)
		const standardOrder = ["id", "type", "status", "version"];
		for (const key of standardOrder) {
			if (fields[key] && key !== "rdfId") {
				lines.push(`${key}: ${fields[key]}`);
			}
		}

		// 커스텀 필드
		for (const [key, value] of Object.entries(fields)) {
			if (
				key !== "rdfId" &&
				!standardOrder.includes(key) &&
				value !== undefined
			) {
				lines.push(`${key}: ${value}`);
			}
		}

		return lines.join("\n") + "\n";
	}
}
