/**
 * Fractal Configuration Extensibility Tests
 * 설정 기반 확장성 테스트
 */

import { describe, it, expect, beforeEach } from "@jest/globals";
import {
	FractalRelationshipConfigManager,
	DEFAULT_RELATIONSHIP_TYPES,
	DEFAULT_METADATA_PARSERS,
	DEFAULT_VALIDATION_RULES,
	type RelationshipTypeConfig,
	type MetadataParser,
	type ValidationRule,
} from "../src/parsers/markdown/FractalRelationshipConfig";
import { FractalDocumentAnalyzer } from "../src/parsers/markdown/FractalDocumentAnalyzer";

describe("FractalRelationshipConfigManager", () => {
	let config: FractalRelationshipConfigManager;

	beforeEach(() => {
		config = new FractalRelationshipConfigManager();
	});

	describe("관계 타입 관리", () => {
		it("기본 관계 타입을 로드해야 함", () => {
			const types = config.getRelationshipTypes();
			expect(types.length).toBe(15);
			expect(types.map((t) => t.field)).toContain("parent");
			expect(types.map((t) => t.field)).toContain("dependencies");
			expect(types.map((t) => t.field)).toContain("children");
			expect(types.map((t) => t.field)).toContain("tests");
			expect(types.map((t) => t.field)).toContain("api");
		});

		it("새로운 관계 타입을 추가할 수 있어야 함", () => {
			const newType: RelationshipTypeConfig = {
				field: "extends" as any,
				tag: "Extends",
				cardinality: "0..N",
				description: "확장 문서",
				required: false,
			};

			config.addRelationshipType(newType);
			const types = config.getRelationshipTypes();
			expect(types.length).toBe(16);
			expect(types.map((t) => t.field)).toContain("extends");
		});

		it("중복된 관계 타입 추가 시 에러를 발생시켜야 함", () => {
			const duplicateType: RelationshipTypeConfig = {
				field: "parent",
				tag: "Parent",
				cardinality: "1",
				description: "중복",
			};

			expect(() => config.addRelationshipType(duplicateType)).toThrow();
		});

		it("태그로 관계 타입을 찾을 수 있어야 함", () => {
			const type = config.findRelationshipTypeByTag("Parent");
			expect(type).toBeDefined();
			expect(type?.field).toBe("parent");
			expect(type?.cardinality).toBe("1");
		});
	});

	describe("메타데이터 파서 관리", () => {
		it("기본 메타데이터 파서를 로드해야 함", () => {
			const parsers = config.getMetadataParsers();
			expect(parsers.length).toBe(4);
			expect(parsers.map((p) => p.name)).toContain("external");
			expect(parsers.map((p) => p.name)).toContain("type");
			expect(parsers.map((p) => p.name)).toContain("relation");
			expect(parsers.map((p) => p.name)).toContain("strength");
		});

		it("메타데이터 파서가 우선순위 순으로 정렬되어야 함", () => {
			const parsers = config.getMetadataParsers();
			for (let i = 0; i < parsers.length - 1; i++) {
				expect(parsers[i].priority).toBeGreaterThanOrEqual(parsers[i + 1].priority);
			}
		});

		it("새로운 메타데이터 파서를 추가할 수 있어야 함", () => {
			const newParser: MetadataParser = {
				name: "custom",
				pattern: /^%custom:(.+)/,
				priority: 50,
				extract: (match) => ({ description: `Custom: ${match[1]}` }),
			};

			config.addMetadataParser(newParser);
			const parsers = config.getMetadataParsers();
			expect(parsers.length).toBe(5);
			expect(parsers.map((p) => p.name)).toContain("custom");
		});

		it("파서 추가 후 우선순위가 재정렬되어야 함", () => {
			const highPriorityParser: MetadataParser = {
				name: "urgent",
				pattern: /^!!/,
				priority: 200,
				extract: () => ({ type: "urgent" }),
			};

			config.addMetadataParser(highPriorityParser);
			const parsers = config.getMetadataParsers();
			expect(parsers[0].name).toBe("urgent");
			expect(parsers[0].priority).toBe(200);
		});
	});

	describe("검증 규칙 관리", () => {
		it("기본 검증 규칙을 로드해야 함", () => {
			const rules = config.getValidationRules();
			expect(rules.length).toBeGreaterThanOrEqual(2);
			expect(rules.map((r) => r.name)).toContain("parent-required");
			expect(rules.map((r) => r.name)).toContain("parent-single");
		});

		it("활성화된 규칙만 반환해야 함", () => {
			const allRules = DEFAULT_VALIDATION_RULES;
			const enabledRules = config.getValidationRules();
			expect(enabledRules.length).toBeLessThanOrEqual(allRules.length);
			expect(enabledRules.every((r) => r.enabled)).toBe(true);
		});

		it("새로운 검증 규칙을 추가할 수 있어야 함", () => {
			const newRule: ValidationRule = {
				name: "custom-check",
				check: (relationships) => relationships.children.length > 0,
				message: "Document should have children",
				level: "warning",
				enabled: true,
			};

			config.addValidationRule(newRule);
			const rules = config.getValidationRules();
			expect(rules.map((r) => r.name)).toContain("custom-check");
		});

		it("검증 규칙을 활성화/비활성화할 수 있어야 함", () => {
			config.setRuleEnabled("parent-required", false);
			const rules = config.getValidationRules();
			expect(rules.map((r) => r.name)).not.toContain("parent-required");

			config.setRuleEnabled("parent-required", true);
			const rulesAfter = config.getValidationRules();
			expect(rulesAfter.map((r) => r.name)).toContain("parent-required");
		});
	});
});

describe("FractalDocumentAnalyzer with Custom Configuration", () => {
	it("커스텀 관계 타입으로 문서를 분석할 수 있어야 함", async () => {
		const customConfig = new FractalRelationshipConfigManager();
		customConfig.addRelationshipType({
			field: "supersedes" as any,
			tag: "Supersedes",
			cardinality: "0..N",
			description: "대체하는 문서",
			required: false,
		});

		const analyzer = new FractalDocumentAnalyzer(customConfig);

		const markdown = `---
id: "test/doc"
type: "guide"
status: "active"
---

# Test Document

# Parent #Parent
* [Parent Doc](./parent.md)

# Supersedes #Supersedes
* [Old Doc](./old.md) - 이 문서를 대체함
`;

		const result = await analyzer.analyze(markdown, "/test/doc.md");
		expect(result.id).toBe("test/doc");
		expect(result.relationships.parent.length).toBe(1);

		// 커스텀 관계 타입은 기본 DocumentRelationships에 없으므로 타입 단언 필요
		const customRelationships = result.relationships as any;
		expect(customRelationships.supersedes).toBeDefined();
		expect(customRelationships.supersedes.length).toBe(1);
		expect(customRelationships.supersedes[0].title).toBe("Old Doc");
	});

	it("커스텀 메타데이터 파서로 메타데이터를 추출할 수 있어야 함", async () => {
		const customConfig = new FractalRelationshipConfigManager();
		customConfig.addMetadataParser({
			name: "version",
			pattern: /^@version:(\d+\.\d+\.\d+)/,
			priority: 95, // @type(90)보다 높은 우선순위
			extract: (match) => ({ type: "version", description: match[1] }),
		});

		const analyzer = new FractalDocumentAnalyzer(customConfig);

		const markdown = `---
id: "test/doc"
---

# Test Document

# Dependencies #Dependencies
* [API Doc](./api.md)
  * @version:2.0.0
`;

		const result = await analyzer.analyze(markdown, "/test/doc.md");
		expect(result.relationships.dependencies.length).toBe(1);
		expect(result.relationships.dependencies[0].metadata.type).toBe("version");
		expect(result.relationships.dependencies[0].metadata.description).toBe("2.0.0");
	});

	it("커스텀 검증 규칙으로 문서를 검증할 수 있어야 함", async () => {
		const customConfig = new FractalRelationshipConfigManager();
		customConfig.addValidationRule({
			name: "children-required",
			check: (relationships) => relationships.children.length > 0,
			message: "Document must have at least one child",
			level: "error",
			enabled: true,
		});

		const analyzer = new FractalDocumentAnalyzer(customConfig);

		const markdown = `---
id: "test/doc"
---

# Test Document

# Parent #Parent
* [Parent Doc](./parent.md)
`;

		const result = await analyzer.analyze(markdown, "/test/doc.md");
		expect(result.errors.length).toBeGreaterThan(0);
		expect(result.errors).toContain("Document must have at least one child");
	});

	it("기본 설정으로도 정상 동작해야 함 (하위 호환성)", async () => {
		const analyzer = new FractalDocumentAnalyzer(); // 기본 설정 사용

		const markdown = `---
id: "test/doc"
type: "guide"
status: "active"
---

# Test Document

# Parent #Parent
* [Parent Doc](./parent.md)

# Dependencies #Dependencies
* [Required Doc](./required.md)
  * @type:api
  * !required

# Children #Children
* [Child 1](./child1.md)
* [Child 2](./child2.md)
`;

		const result = await analyzer.analyze(markdown, "/test/doc.md");

		expect(result.id).toBe("test/doc");
		expect(result.type).toBe("guide");
		expect(result.status).toBe("active");
		expect(result.relationships.parent.length).toBe(1);
		expect(result.relationships.dependencies.length).toBe(1);
		expect(result.relationships.children.length).toBe(2);

		// 메타데이터 파싱 확인
		const dep = result.relationships.dependencies[0];
		expect(dep.metadata.type).toBe("type"); // @type 파서가 매칭됨
		expect(dep.metadata.strength).toBe("required");

		// 기본 검증 규칙 확인
		expect(result.warnings.length).toBe(0); // parent가 있으므로 경고 없음
		expect(result.errors.length).toBe(0);
	});
});
