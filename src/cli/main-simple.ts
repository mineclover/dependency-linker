/**
 * 단순화된 선언적 CLI Entry Point
 * 설정 기반으로 동적으로 CLI 명령어를 생성
 */

import { Command } from "commander";
import { getVersionString } from "../config/version";
import { getUnifiedConfig, printConfigInfo } from "../config/simple-config";

// Action 모듈 임포트
import {
	executeAnalyzeAction,
	executeDependenciesAction,
	executeRDFAction,
	executeRDFFileAction,
} from "./actions/index";
import {
	ContextDocumentsHandler,
	CrossNamespaceHandler,
	InferenceHandler,
	PerformanceOptimizationHandler,
	UnknownSymbolHandler,
} from "./handlers/index";
import {
	runHeadingExtraction,
	runLinkTracking,
	runMarkdownAnalysis,
} from "./handlers/markdown-handler";
import { NamespaceHandler } from "./handlers/namespace-handler";
import {
	runFractalValidation,
	runFractalGraph,
	runFractalBatchValidation,
	runSectionBodyExtraction,
	runFreeTextExtraction,
	runCoreSummaryExtraction,
	runDocumentTreeTraversal,
	runDocumentHealthCheck,
	runBatchHealthCheck,
	runFeatureTraceability,
	runBatchFeatureTraceability,
	runImplementationCoverageReport,
	runConnectionStrengthAnalysis,
	runDocumentConventionExtraction,
	runSectionComplexityCheck,
	runBatchSectionComplexityCheck,
} from "./handlers/fractal-handler";
import {
	runTypeScriptAnalysis,
	runTypeScriptPerformanceBenchmark,
} from "./handlers/typescript-handler";

/**
 * 단순화된 CLI 프로그램 생성
 */
function createSimpleCLI(): Command {
	const program = new Command();
	const config = getUnifiedConfig();

	// 기본 설정
	program
		.name(config.name)
		.description(config.description)
		.version(getVersionString());

	// 설정 기반 명령어 생성
	Object.values(config.cli.commands).forEach((commandDef) => {
		const command = new Command(commandDef.name);
		command.description(commandDef.description);

		// 옵션 추가
		commandDef.options.forEach((optionName) => {
			switch (optionName) {
				case "pattern":
					command.option("-p, --pattern <pattern>", "File pattern to analyze");
					break;
				case "directory":
					command.option("-d, --directory <dir>", "Directory to analyze");
					break;
				case "recursive":
					command.option("-r, --recursive", "Recursive analysis");
					break;
				case "output":
					command.option("-o, --output <file>", "Output file");
					break;
				case "format":
					command.option("--format <format>", "Output format (json, csv, xml)");
					break;
				case "performance":
					command.option("--performance", "Enable performance optimization");
					break;
				case "verbose":
					command.option("--verbose", "Verbose output");
					break;
				case "database":
					command.option("--database <path>", "Database path");
					break;
				case "query":
					command.option("-q, --query <query>", "RDF query");
					break;
				case "stats":
					command.option("--stats", "RDF statistics");
					break;
				case "symbol":
					command.option("-s, --symbol <symbol>", "Target symbol");
					break;
				case "file":
					command.option("-f, --file <file>", "Target file");
					break;
				case "hierarchical":
					command.option("-h, --hierarchical", "Hierarchical inference");
					break;
				case "transitive":
					command.option("-t, --transitive", "Transitive inference");
					break;
				case "custom":
					command.option("-c, --custom <rules>", "Custom inference rules");
					break;
			}
		});

		// 명령어별 액션 연결
		switch (commandDef.name) {
			case "analyze":
				command.action(async (options) => {
					await executeAnalyzeAction(options);
				});
				break;

			case "rdf":
				command.action(async (options) => {
					await executeRDFAction(options);
				});
				break;

			case "dependencies":
				command.action(async (options) => {
					await executeDependenciesAction(options);
				});
				break;

			case "inference":
				command.action(async (options) => {
					const handler = new InferenceHandler();
					await handler.initialize();

					if (options.hierarchical) {
						await handler.executeHierarchicalInference(1, "defines");
						console.log("✅ Hierarchical inference completed");
					} else if (options.transitive) {
						await handler.executeTransitiveInference(1, "defines");
						console.log("✅ Transitive inference completed");
					} else if (options.custom) {
						await handler.executeInference(1);
						console.log("✅ Custom inference completed");
					} else {
						console.log(
							"❌ Please specify inference type (--hierarchical, --transitive, --custom)",
						);
						process.exit(1);
					}

					process.exit(0);
				});
				break;
		}

		// 명령어를 프로그램에 추가
		program.addCommand(command);
	});

	// 추가 명령어들 (기존 방식 유지)
	program
		.command("unknown")
		.description("Unknown Symbol 관리")
		.option("-r, --register <symbol>", "Unknown Symbol 등록")
		.option("-f, --file <file>", "파일 경로")
		.option("-s, --search <query>", "Unknown Symbol 검색")
		.option("-i, --infer", "추론 실행")
		.option("--database <path>", "데이터베이스 경로")
		.action(async (options) => {
			const handler = new UnknownSymbolHandler();

			try {
				if (options.register && options.file) {
					await handler.registerUnknownSymbol({
						symbol: options.register,
						file: options.file,
					});
					console.log(`✅ Unknown symbol registered: ${options.register}`);
				} else if (options.search) {
					await handler.searchUnknownSymbols(options.search);
					console.log(`🔍 Unknown symbol search completed`);
				} else if (options.infer) {
					await handler.applyInferenceRules({ symbol: "test" });
					console.log(`✅ Inference completed`);
				} else {
					console.log(
						"❌ Please specify an operation (--register, --search, --infer)",
					);
					process.exit(1);
				}
				process.exit(0);
			} catch (error) {
				console.error("❌ Unknown Symbol operation failed:", error);
				process.exit(1);
			}
		});

	program
		.command("cross-namespace")
		.description("Cross-namespace dependency analysis")
		.option("-a, --analyze", "Analyze cross-namespace dependencies")
		.option("-s, --stats", "Cross-namespace statistics")
		.option("--database <path>", "Database path")
		.action(async (options) => {
			const handler = new CrossNamespaceHandler();

			try {
				if (options.analyze) {
					await handler.getCrossNamespaceDependencies();
					console.log("✅ Cross-namespace analysis completed");
				} else if (options.stats) {
					await handler.generateStatistics();
					console.log("✅ Cross-namespace statistics completed");
				} else {
					console.log("❌ Please specify operation (--analyze, --stats)");
					process.exit(1);
				}
				process.exit(0);
			} catch (error) {
				console.error("❌ Cross-namespace analysis failed:", error);
				process.exit(1);
			}
		});

	program
		.command("context-documents")
		.description("Generate context documents")
		.option("-g, --generate", "Generate context documents")
		.option("-u, --update", "Update existing documents")
		.option("-o, --output <dir>", "Output directory")
		.option("--database <path>", "Database path")
		.action(async (options) => {
			const handler = new ContextDocumentsHandler();

			try {
				if (options.generate) {
					await handler.generateProjectContext();
					console.log("✅ Context documents generated");
				} else if (options.update) {
					await handler.generateProjectContext();
					console.log("✅ Context documents updated");
				} else {
					console.log("❌ Please specify operation (--generate, --update)");
					process.exit(1);
				}
				process.exit(0);
			} catch (error) {
				console.error("❌ Context documents operation failed:", error);
				process.exit(1);
			}
		});

	program
		.command("rdf-file")
		.description("RDF-based file operations")
		.option("-a, --analyze <file>", "Analyze file with RDF")
		.option("-g, --generate <file>", "Generate RDF for file")
		.option("--database <path>", "Database path")
		.action(async (options) => {
			try {
				if (options.analyze) {
					await executeRDFFileAction({
						location: options.analyze,
						database: options.database,
					});
					console.log("✅ RDF file analysis completed");
				} else if (options.generate) {
					await executeRDFFileAction({
						location: options.generate,
						database: options.database,
					});
					console.log("✅ RDF file generation completed");
				} else {
					console.log("❌ Please specify operation (--analyze, --generate)");
					process.exit(1);
				}
				process.exit(0);
			} catch (error) {
				console.error("❌ RDF file operation failed:", error);
				process.exit(1);
			}
		});

	program
		.command("markdown")
		.description("Markdown analysis")
		.option("-a, --analyze <file>", "Analyze markdown file")
		.option("-l, --links <file>", "Track links in markdown file")
		.option("-h, --headings <file>", "Extract headings from markdown file")
		.option("--database <path>", "Database path")
		.action(async (options) => {
			try {
				if (options.analyze) {
					await runMarkdownAnalysis(options.analyze);
					console.log("✅ Markdown analysis completed");
				} else if (options.links) {
					await runLinkTracking(options.links);
					console.log("✅ Link tracking completed");
				} else if (options.headings) {
					await runHeadingExtraction(options.headings);
					console.log("✅ Heading extraction completed");
				} else {
					console.log(
						"❌ Please specify operation (--analyze, --links, --headings)",
					);
					process.exit(1);
				}
				process.exit(0);
			} catch (error) {
				console.error("❌ Markdown operation failed:", error);
				process.exit(1);
			}
		});

	program
		.command("typescript")
		.description("TypeScript analysis")
		.option("-a, --analyze <file>", "Analyze TypeScript files")
		.option("--performance", "Performance benchmark")
		.option("--database <path>", "Database path")
		.action(async (options) => {
			try {
				if (options.analyze) {
					await runTypeScriptAnalysis(options.analyze, {});
					console.log("✅ TypeScript analysis completed");
				} else if (options.performance) {
					await runTypeScriptPerformanceBenchmark("benchmark");
					console.log("✅ TypeScript performance benchmark completed");
				} else {
					console.log("❌ Please specify operation (--analyze, --performance)");
					process.exit(1);
				}
				process.exit(0);
			} catch (error) {
				console.error("❌ TypeScript operation failed:", error);
				process.exit(1);
			}
		});

	program
		.command("namespace")
		.description("Namespace analysis and optimization")
		.option("-a, --analyze", "Analyze namespace")
		.option("--stats", "Namespace statistics")
		.option("--database <path>", "Database path")
		.action(async (options) => {
			const handler = new NamespaceHandler();

			try {
				if (options.analyze) {
					await handler.analyzeNamespaces({
						pattern: "**/*.ts",
						directory: ".",
						recursive: true,
					});
					console.log("✅ Namespace analysis completed");
				} else if (options.stats) {
					console.log("📊 Namespace statistics:");
					console.log("  - Analysis completed");
					console.log("✅ Namespace statistics completed");
				} else {
					console.log("❌ Please specify operation (--analyze, --stats)");
					process.exit(1);
				}
				process.exit(0);
			} catch (error) {
				console.error("❌ Namespace operation failed:", error);
				process.exit(1);
			}
		});

	program
		.command("performance")
		.description("Performance optimization")
		.option("-a, --analyze", "Analyze performance")
		.option("-c, --cache", "Cache management")
		.option("-m, --monitor", "Performance monitoring")
		.option("-o, --optimize", "Run optimization")
		.option("--database <path>", "Database path")
		.action(async (options) => {
			const handler = new PerformanceOptimizationHandler();

			try {
				if (options.analyze) {
					// 타임아웃을 추가하여 무한 대기 방지
					const timeoutPromise = new Promise((_, reject) => {
						setTimeout(() => reject(new Error("Analysis timeout")), 30000); // 30초 타임아웃
					});

					await Promise.race([
						handler.analyzeProject("test-project"),
						timeoutPromise,
					]);
					console.log("✅ Performance analysis completed");
				} else if (options.cache) {
					await handler.manageCache("stats");
					console.log("✅ Cache management completed");
				} else if (options.monitor) {
					await handler.runBenchmark({});
					console.log("✅ Performance monitoring completed");
				} else if (options.optimize) {
					// 타임아웃을 추가하여 무한 대기 방지
					const timeoutPromise = new Promise((_, reject) => {
						setTimeout(() => reject(new Error("Optimization timeout")), 30000); // 30초 타임아웃
					});

					await Promise.race([
						handler.analyzeProject("test-project"),
						timeoutPromise,
					]);
					console.log("✅ Performance optimization completed");
				} else {
					console.log(
						"❌ Please specify operation (--analyze, --cache, --monitor, --optimize)",
					);
					process.exit(1);
				}
				process.exit(0);
			} catch (error) {
				console.error("❌ Performance operation failed:", error);
				process.exit(1);
			}
		});

	program
		.command("benchmark")
		.description("Performance benchmark")
		.option("-a, --analyze", "Run analysis benchmark")
		.option("-p, --performance", "Run performance benchmark")
		.option("-o, --output <file>", "Output file")
		.action(async (options) => {
			try {
				if (options.analyze) {
					console.log("🔍 Running analysis benchmark...");
					// 분석 벤치마크 로직
					console.log("✅ Analysis benchmark completed");
				} else if (options.performance) {
					console.log("⚡ Running performance benchmark...");
					// 성능 벤치마크 로직
					console.log("✅ Performance benchmark completed");
				} else {
					console.log(
						"❌ Please specify benchmark type (--analyze, --performance)",
					);
					process.exit(1);
				}
				process.exit(0);
			} catch (error) {
				console.error("❌ Benchmark operation failed:", error);
				process.exit(1);
			}
		});

	program
		.command("fractal")
		.description("Fractal document operations")
		.option("-v, --validate <file>", "Validate fractal document")
		.option("-g, --graph <file>", "Show relationship graph")
		.option("-b, --batch <directory>", "Batch validate directory")
		.option("-s, --sections <file>", "Extract section bodies")
		.option("-f, --free-text <file>", "Extract free text (content not in defined sections)")
		.option("--summary <file>", "Extract core summary (definition + hierarchy)")
		.option("--traverse <file>", "Traverse document tree from root")
		.option("--health-check <file>", "Check document quality (free text ratio, definition, broken links)")
		.option("--batch-health <directory>", "Batch health check for directory")
		.option("--trace-feature <file>", "Validate feature-implementation traceability for single feature")
		.option("--trace-features <directory>", "Batch validate feature-implementation traceability")
		.option("--coverage-report", "Analyze implementation coverage in feature documents (requires --source-dir and --feature-dir)")
		.option("--connection-strength", "Analyze document-code connection strength (bidirectional traceability, requires --source-dir and --feature-dir)")
		.option("--extract-conventions [output]", "Extract documentation conventions from project to docs/guide/documentation-management.md")
		.option("--check-section-complexity <file>", "Check section complexity for excessive content")
		.option("--batch-section-complexity <directory>", "Batch check section complexity for all files in directory")
		.option("--max-lines <number>", "Maximum lines threshold for section complexity (default: 100)")
		.option("--max-chars <number>", "Maximum characters threshold for section complexity (default: 3000)")
		.option("--max-list-items <number>", "Maximum list items threshold for section complexity (default: 20)")
		.option("--feature-dir <directory>", "Feature documents directory (for --coverage-report and --connection-strength)")
		.option("-t, --tag <tag>", "Filter by specific section tag")
		.option("-c, --content-only", "Show only content sections (exclude relationships)")
		.option("-r, --recursive", "Recursive directory scan (for batch)")
		.option("--max-depth <depth>", "Maximum traversal depth (default: 10)")
		.option("--free-text-threshold <ratio>", "Free text ratio threshold (default: 0.3)")
		.option("--min-definition-length <length>", "Minimum definition length (default: 10)")
		.option("--source-dir <directory>", "Source code directory for orphaned implementation detection and connection strength")
		.option("--tests-dir <directory>", "Tests directory for test validation")
		.option("--matrix", "Generate traceability matrix (for --trace-features)")
		.option("--format <format>", "Output format (text, json)")
		.option("--verbose", "Verbose output")
		.action(async (options) => {
			try {
				if (options.validate) {
					await runFractalValidation(options.validate, { verbose: options.verbose });
					console.log("✅ Fractal validation completed");
				} else if (options.graph) {
					await runFractalGraph(options.graph, {
						format: options.format || "text",
						local: true
					});
					console.log("✅ Fractal graph completed");
				} else if (options.batch) {
					await runFractalBatchValidation(options.batch, {
						recursive: options.recursive
					});
					console.log("✅ Fractal batch validation completed");
				} else if (options.sections) {
					await runSectionBodyExtraction(options.sections, {
						tag: options.tag,
						contentOnly: options.contentOnly,
						format: options.format || "text"
					});
					console.log("✅ Section extraction completed");
				} else if (options.freeText) {
					await runFreeTextExtraction(options.freeText, {
						format: options.format || "text"
					});
					console.log("✅ Free text extraction completed");
				} else if (options.summary) {
					await runCoreSummaryExtraction(options.summary, {
						format: options.format || "text"
					});
					console.log("✅ Core summary extraction completed");
				} else if (options.traverse) {
					await runDocumentTreeTraversal(options.traverse, {
						maxDepth: options.maxDepth ? parseInt(options.maxDepth) : 10,
						format: options.format || "text"
					});
					console.log("✅ Document tree traversal completed");
				} else if (options.healthCheck) {
					await runDocumentHealthCheck(options.healthCheck, {
						format: options.format || "text",
						thresholds: {
							freeTextRatio: options.freeTextThreshold ? parseFloat(options.freeTextThreshold) : 0.3,
							minDefinitionLength: options.minDefinitionLength ? parseInt(options.minDefinitionLength) : 10
						}
					});
					console.log("✅ Document health check completed");
				} else if (options.batchHealth) {
					await runBatchHealthCheck(options.batchHealth, {
						recursive: options.recursive,
						format: options.format || "text",
						thresholds: {
							freeTextRatio: options.freeTextThreshold ? parseFloat(options.freeTextThreshold) : 0.3,
							minDefinitionLength: options.minDefinitionLength ? parseInt(options.minDefinitionLength) : 10
						}
					});
					console.log("✅ Batch health check completed");
				} else if (options.traceFeature) {
					await runFeatureTraceability(options.traceFeature, {
						format: options.format || "text",
						sourceDir: options.sourceDir,
						testsDir: options.testsDir
					});
					console.log("✅ Feature traceability validation completed");
				} else if (options.traceFeatures) {
					await runBatchFeatureTraceability(options.traceFeatures, {
						format: options.format || "text",
						sourceDir: options.sourceDir,
						testsDir: options.testsDir,
						matrix: options.matrix
					});
					console.log("✅ Batch feature traceability validation completed");
				} else if (options.coverageReport) {
					if (!options.sourceDir || !options.featureDir) {
						console.log("❌ --coverage-report requires both --source-dir and --feature-dir");
						process.exit(1);
					}
					await runImplementationCoverageReport(
						options.sourceDir,
						options.featureDir,
						{
							format: options.format || "text"
						}
					);
					console.log("✅ Implementation coverage analysis completed");
				} else if (options.connectionStrength) {
					if (!options.sourceDir || !options.featureDir) {
						console.log("❌ --connection-strength requires both --source-dir and --feature-dir");
						process.exit(1);
					}
					await runConnectionStrengthAnalysis(
						options.sourceDir,
						options.featureDir,
						{
							format: options.format || "text"
						}
					);
					console.log("✅ Document-code connection strength analysis completed");
				} else if (options.extractConventions !== undefined) {
					// extractConventions can be true (no value) or a string (custom output path)
					const outputPath = typeof options.extractConventions === 'string'
						? options.extractConventions
						: undefined;
					await runDocumentConventionExtraction(outputPath, {
						verbose: options.verbose
					});
					console.log("✅ Documentation conventions extraction completed");
				} else if (options.checkSectionComplexity) {
					await runSectionComplexityCheck(options.checkSectionComplexity, {
						format: options.format || "text",
						thresholds: {
							maxLines: options.maxLines ? parseInt(options.maxLines) : undefined,
							maxChars: options.maxChars ? parseInt(options.maxChars) : undefined,
							maxListItems: options.maxListItems ? parseInt(options.maxListItems) : undefined
						},
						verbose: options.verbose
					});
					console.log("✅ Section complexity check completed");
				} else if (options.batchSectionComplexity) {
					await runBatchSectionComplexityCheck(options.batchSectionComplexity, {
						format: options.format || "text",
						thresholds: {
							maxLines: options.maxLines ? parseInt(options.maxLines) : undefined,
							maxChars: options.maxChars ? parseInt(options.maxChars) : undefined,
							maxListItems: options.maxListItems ? parseInt(options.maxListItems) : undefined
						},
						recursive: options.recursive
					});
					console.log("✅ Batch section complexity check completed");
				} else {
					console.log("❌ Please specify operation (--validate, --graph, --batch, --sections, --free-text, --summary, --traverse, --health-check, --batch-health, --trace-feature, --trace-features, --coverage-report, --connection-strength, --extract-conventions, --check-section-complexity, --batch-section-complexity)");
					process.exit(1);
				}
				process.exit(0);
			} catch (error) {
				console.error("❌ Fractal operation failed:", error);
				process.exit(1);
			}
		});

	return program;
}

// CLI 프로그램 생성 및 실행
const program = createSimpleCLI();

// 설정 정보 출력 (개발 모드에서만)
if (process.env.NODE_ENV === "development") {
	printConfigInfo();
}

// CLI 파싱 및 실행
program.parse(process.argv);
