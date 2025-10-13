/**
 * RuleLoader - Load rule definitions from Fractal documents
 */

import * as fs from "node:fs";
import * as path from "node:path";
import * as yaml from "js-yaml";
import { glob } from "glob";
import type { RuleDefinition } from "./types";

export class RuleLoader {
	/**
	 * Load a single rule from Fractal document
	 */
	async loadRule(ruleFile: string): Promise<RuleDefinition> {
		const content = fs.readFileSync(ruleFile, "utf-8");

		// Parse YAML frontmatter
		const frontmatterMatch = content.match(/^---\n([\s\S]*?)\n---/);
		if (!frontmatterMatch) {
			throw new Error(`No frontmatter found in ${ruleFile}`);
		}

		const frontmatter = yaml.load(frontmatterMatch[1]) as Record<
			string,
			unknown
		>;
		const ruleId = frontmatter.id as string;

		if (!ruleId) {
			throw new Error(`Rule ID missing in frontmatter: ${ruleFile}`);
		}

		// Parse sections
		const sections = this.parseSections(content);

		// Build rule definition
		const rule: RuleDefinition = {
			id: ruleId,
			name: this.extractRuleName(content),
			description:
				sections.Description ||
				sections["📝 개요 #Overview"] ||
				this.extractDescription(content),
			severity: this.extractSeverity(
				sections.Severity || sections["⚠️ 심각도 #Severity"],
			),
			rationale:
				sections.Rationale ||
				sections["💡 근거 #Rationale"] ||
				sections["📝 개요 #Overview"] ||
				"",
			detectionStrategy:
				sections["Detection Strategy"] ||
				sections["🔍 검출 전략 #Detection"] ||
				"Graph-based analysis",
			configuration: this.parseConfiguration(sections.Configuration),
			applicability: this.parseApplicability(sections.Applicability),
			relatedRules: this.parseRelatedRules(sections["Related Rules"]),
		};

		// Validate
		this.validateRuleDefinition(rule);

		return rule;
	}

	/**
	 * Load all rules from directory
	 */
	async loadAllRules(directory: string): Promise<RuleDefinition[]> {
		const ruleFiles = await glob(`${directory}/**/*.rule.md`);

		const rules: RuleDefinition[] = [];
		const errors: Array<{ file: string; error: string }> = [];

		for (const file of ruleFiles) {
			try {
				const rule = await this.loadRule(file);
				rules.push(rule);
			} catch (error) {
				errors.push({
					file,
					error: error instanceof Error ? error.message : String(error),
				});
			}
		}

		if (errors.length > 0) {
			console.error("❌ Failed to load some rules:");
			for (const { file, error } of errors) {
				console.error(`   ${file}: ${error}`);
			}
		}

		return rules;
	}

	/**
	 * Parse document sections
	 */
	private parseSections(content: string): Record<string, string> {
		const sections: Record<string, string> = {};

		// Remove frontmatter
		const withoutFrontmatter = content.replace(/^---\n[\s\S]*?\n---\n/, "");

		// Split by H2 headings
		const h2Regex = /^## (.+)$/gm;
		let match: RegExpExecArray | null;
		let lastIndex = 0;
		let lastHeading = "";

		while ((match = h2Regex.exec(withoutFrontmatter)) !== null) {
			if (lastHeading) {
				sections[lastHeading] = withoutFrontmatter
					.slice(lastIndex, match.index)
					.trim();
			}
			lastHeading = match[1];
			lastIndex = h2Regex.lastIndex;
		}

		// Add last section
		if (lastHeading) {
			sections[lastHeading] = withoutFrontmatter.slice(lastIndex).trim();
		}

		return sections;
	}

	/**
	 * Extract rule name from H1
	 */
	private extractRuleName(content: string): string {
		const h1Match = content.match(/^# (.+)$/m);
		if (!h1Match) {
			throw new Error("No H1 heading found");
		}
		return h1Match[1].trim();
	}

	/**
	 * Extract description from quote block or first paragraph
	 */
	private extractDescription(content: string): string {
		// Try quote block first (> description)
		const quoteMatch = content.match(/^>\s*(.+)$/m);
		if (quoteMatch) {
			return quoteMatch[1].trim();
		}

		// Try first paragraph after H1
		const paragraphMatch = content.match(/^# .+\n\n(.+?)(\n\n|$)/s);
		if (paragraphMatch) {
			return paragraphMatch[1].trim();
		}

		return "";
	}

	/**
	 * Extract severity from section
	 */
	private extractSeverity(content: string | undefined): "error" | "warning" {
		if (!content) return "warning";

		const normalized = content.toLowerCase();
		if (
			normalized.includes("🔴") ||
			normalized.includes("critical") ||
			normalized.includes("error")
		) {
			return "error";
		}
		return "warning";
	}

	/**
	 * Parse JSON configuration
	 */
	private parseConfiguration(
		content: string | undefined,
	): Record<string, unknown> | undefined {
		if (!content) return undefined;

		try {
			const jsonMatch = content.match(/```json\n([\s\S]*?)\n```/);
			if (jsonMatch) {
				return JSON.parse(jsonMatch[1]);
			}
		} catch (error) {
			console.warn("Failed to parse configuration:", error);
		}

		return undefined;
	}

	/**
	 * Parse applicability section
	 */
	private parseApplicability(
		content: string | undefined,
	): RuleDefinition["applicability"] {
		if (!content) return undefined;

		const namespaceMatch = content.match(/namespaces?:\s*\[(.*?)\]/i);
		const namespaces = namespaceMatch
			? namespaceMatch[1]
					.split(",")
					.map((n) => n.trim().replace(/['"]/g, ""))
			: undefined;

		return namespaces ? { namespaces } : undefined;
	}

	/**
	 * Parse related rules
	 */
	private parseRelatedRules(content: string | undefined): string[] | undefined {
		if (!content) return undefined;

		const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
		const ruleIds: string[] = [];

		let match: RegExpExecArray | null;
		while ((match = linkRegex.exec(content)) !== null) {
			const fileName = path.basename(match[2], ".rule.md");
			ruleIds.push(fileName);
		}

		return ruleIds.length > 0 ? ruleIds : undefined;
	}

	/**
	 * Validate rule definition
	 */
	private validateRuleDefinition(rule: RuleDefinition): void {
		const required: (keyof RuleDefinition)[] = [
			"id",
			"name",
			"description",
			"severity",
			"rationale",
			"detectionStrategy",
		];

		for (const field of required) {
			if (!rule[field]) {
				throw new Error(`Required field missing: ${field}`);
			}
		}

		if (!["error", "warning"].includes(rule.severity)) {
			throw new Error(`Invalid severity: ${rule.severity}`);
		}
	}
}
