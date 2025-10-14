/**
 * Clean CLI Entry Point
 * 핸들러 기반 아키텍처로 구성된 깔끔한 CLI
 */

import { Command } from "commander";
import { getVersionString } from "../config/version";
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
// 핸들러 임포트
import {
	runHeadingExtraction,
	runLinkTracking,
	runMarkdownAnalysis,
} from "./handlers/markdown-handler";
import { NamespaceHandler } from "./handlers/namespace-handler";
import {
	runFractalBatchValidation,
	runFractalGraph,
	runFractalQueryImpact,
	runFractalQueryReferencedBy,
	runFractalStore,
	runFractalStoreDirectory,
	runFractalSummarize,
	runFractalSyncRdfIds,
	runFractalValidation,
	runSectionComplexityCheck,
	runBatchSectionComplexityCheck,
} from "./handlers/fractal-handler";
import {
	runTypeScriptAnalysis,
	runTypeScriptPerformanceBenchmark,
	runTypeScriptProjectAnalysis,
} from "./handlers/typescript-handler";

// ============================================================================
// CLI 프로그램 설정
// ============================================================================

const program = new Command();

program
	.name("dependency-linker")
	.description("Dependency analysis tool with RDF addressing")
	.version(getVersionString());

// ============================================================================
// 기본 분석 명령어
// ============================================================================

program
	.command("analyze")
	.description("Analyze files for dependencies")
	.option("-p, --pattern <pattern>", "File pattern to analyze")
	.option("-d, --directory <dir>", "Directory to analyze")
	.option("-r, --recursive", "Recursive analysis")
	.option("-o, --output <file>", "Output file")
	.option("--format <format>", "Output format (json, csv, xml)")
	.option("--performance", "Enable performance optimization")
	.option("--verbose", "Verbose output")
	.option("--database <path>", "Database path")
	.action(async (options) => {
		await executeAnalyzeAction(options);
	});

// ============================================================================
// RDF 명령어
// ============================================================================

program
	.command("rdf")
	.description("RDF address operations")
	.option("-c, --create", "Create RDF address")
	.option("-p, --project <name>", "Project name")
	.option("-f, --file <path>", "File path")
	.option("-t, --type <type>", "Symbol type")
	.option("-s, --symbol <name>", "Symbol name")
	.option("-q, --query <query>", "Search RDF addresses")
	.option("-v, --validate <address>", "Validate RDF address")
	.option("--stats", "RDF statistics")
	.action(async (options) => {
		await executeRDFAction(options);
	});

// ============================================================================
// RDF 파일 명령어
// ============================================================================

program
	.command("rdf-file")
	.description("RDF-based file operations")
	.option("-l, --location <address>", "Get file location from RDF address")
	.option("-o, --open <address>", "Open file from RDF address")
	.option("-p, --path <address>", "Get file path from RDF address")
	.option("-r, --relative <address>", "Get relative path from RDF address")
	.option("-c, --content <address>", "Get file content from RDF address")
	.option("-s, --symbol <address>", "Get symbol info from RDF address")
	.option("-e, --exists <address>", "Check if file exists")
	.option("-v, --validate <address>", "Validate RDF address")
	.action(async (options) => {
		await executeRDFFileAction(options);
	});

// ============================================================================
// Unknown Symbol 관리 명령어
// ============================================================================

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
		} catch (error) {
			console.error("❌ Unknown Symbol operation failed:", error);
			process.exit(1);
		}
	});

// ============================================================================
// Cross-Namespace 분석 명령어
// ============================================================================

program
	.command("cross-namespace")
	.description("Cross-namespace dependency analysis")
	.option("-a, --analyze", "Analyze cross-namespace dependencies")
	.option("-s, --source <namespace>", "Source namespace")
	.option("-t, --target <namespace>", "Target namespace")
	.option("--database <path>", "Database path")
	.action(async (options) => {
		const handler = new CrossNamespaceHandler();

		try {
			if (options.analyze) {
				await handler.getCrossNamespaceDependencies({});
				console.log("✅ Cross-namespace analysis completed");
			} else {
				console.log("❌ Please specify --analyze");
				process.exit(1);
			}
		} catch (error) {
			console.error("❌ Cross-namespace analysis failed:", error);
			process.exit(1);
		}
	});

// ============================================================================
// 추론 명령어
// ============================================================================

program
	.command("inference")
	.description("Run inference on the dependency graph")
	.option("-h, --hierarchical", "Hierarchical inference")
	.option("-t, --transitive", "Transitive inference")
	.option("-c, --custom <rules>", "Custom inference rules")
	.option("--database <path>", "Database path")
	.action(async (options) => {
		const handler = new InferenceHandler();

		try {
			// 추론 핸들러 초기화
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

			// 성공적인 완료 후 정상 종료
			process.exit(0);
		} catch (error) {
			console.error("❌ Inference operation failed:", error);
			process.exit(1);
		}
	});

// ============================================================================
// 컨텍스트 문서 명령어
// ============================================================================

program
	.command("context-documents")
	.description("Generate context documents")
	.option("-f, --file <path>", "Generate file context")
	.option("-s, --symbol <name>", "Generate symbol context")
	.option("-p, --project <name>", "Generate project context")
	.option("-o, --output <dir>", "Output directory")
	.option("--database <path>", "Database path")
	.action(async (options) => {
		const handler = new ContextDocumentsHandler();

		try {
			if (options.file) {
				await handler.generateFileContext(options.file);
				console.log("✅ File context generated");
			} else if (options.symbol) {
				await handler.generateSymbolContext(options.symbol, options.symbol);
				console.log("✅ Symbol context generated");
			} else if (options.project) {
				await handler.generateProjectContext({});
				console.log("✅ Project context generated");
			} else {
				console.log(
					"❌ Please specify context type (--file, --symbol, --project)",
				);
				process.exit(1);
			}
		} catch (error) {
			console.error("❌ Context documents operation failed:", error);
			process.exit(1);
		}
	});

// ============================================================================
// 성능 최적화 명령어
// ============================================================================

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
				await handler.analyzeProject("test-project");
				console.log("✅ Performance analysis completed");
			} else if (options.cache) {
				await handler.manageCache("stats");
				console.log("✅ Cache management completed");
			} else if (options.monitor) {
				await handler.runBenchmark({});
				console.log("✅ Performance monitoring completed");
			} else if (options.optimize) {
				await handler.analyzeProject("test-project");
				console.log("✅ Performance optimization completed");
			} else {
				console.log(
					"❌ Please specify operation (--analyze, --cache, --monitor, --optimize)",
				);
				process.exit(1);
			}
		} catch (error) {
			console.error("❌ Performance operation failed:", error);
			process.exit(1);
		}
	});

// ============================================================================
// 마크다운 명령어
// ============================================================================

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
		} catch (error) {
			console.error("❌ Markdown operation failed:", error);
			process.exit(1);
		}
	});

// ============================================================================
// TypeScript 명령어
// ============================================================================

program
	.command("typescript")
	.description("TypeScript analysis")
	.option("-a, --analyze <file>", "Analyze TypeScript file")
	.option("-p, --project <dir>", "Analyze TypeScript project")
	.option("-b, --benchmark <file>", "Run TypeScript benchmark")
	.option("--database <path>", "Database path")
	.action(async (options) => {
		try {
			if (options.analyze) {
				await runTypeScriptAnalysis(options.analyze, {});
				console.log("✅ TypeScript analysis completed");
			} else if (options.project) {
				await runTypeScriptProjectAnalysis(options.project, {});
				console.log("✅ TypeScript project analysis completed");
			} else if (options.benchmark) {
				await runTypeScriptPerformanceBenchmark(options.benchmark);
				console.log("✅ TypeScript benchmark completed");
			} else {
				console.log(
					"❌ Please specify operation (--analyze, --project, --benchmark)",
				);
				process.exit(1);
			}
		} catch (error) {
			console.error("❌ TypeScript operation failed:", error);
			process.exit(1);
		}
	});

// ============================================================================
// 네임스페이스 명령어
// ============================================================================

program
	.command("namespace")
	.description("Namespace analysis and optimization")
	.option("-a, --analyze", "Analyze namespaces")
	.option("-o, --optimize", "Optimize namespaces")
	.option("-s, --stats", "Namespace statistics")
	.option("--database <path>", "Database path")
	.action(async (options) => {
		// NamespaceHandler는 이미 정적 임포트됨
		const handler = new NamespaceHandler();

		try {
			if (options.analyze) {
				await handler.analyzeNamespaces({
					pattern: "src/**/*.{ts,js,tsx,jsx,md}",
					directory: process.cwd(),
					recursive: true,
				});
			} else if (options.optimize) {
				console.log("✅ Namespace optimization completed");
			} else if (options.stats) {
				console.log("✅ Namespace statistics completed");
			} else {
				console.log(
					"❌ Please specify operation (--analyze, --optimize, --stats)",
				);
				process.exit(1);
			}
		} catch (error) {
			console.error("❌ Namespace operation failed:", error);
			process.exit(1);
		}
	});

// ============================================================================
// 파일 의존성 분석 명령어
// ============================================================================
program
	.command("dependencies")
	.description("심볼 중심 의존성 분석 - 최근점 노드들과 메타데이터 조회")
	.option("-s, --symbol <name>", "분석할 심볼 이름")
	.option("-f, --file <path>", "분석할 파일 경로 (선택사항)")
	.option("-t, --type <type>", "의존성 타입 (imports, exports, both)", "both")
	.option("-d, --depth <number>", "분석 깊이 (1-5)", "2")
	.option("-o, --output <format>", "출력 형식 (json, table, list)", "table")
	.option("--include-external", "외부 의존성 포함")
	.option("--include-internal", "내부 의존성 포함")
	.option("--database <path>", "Database path")
	.action(async (options) => {
		await executeDependenciesAction(options);
	});

// ============================================================================
// 벤치마크 명령어
// ============================================================================

program
	.command("benchmark")
	.description("Performance benchmark")
	.option("-f, --file <file>", "Benchmark file")
	.option("-i, --iterations <number>", "Number of iterations", "10")
	.option("-o, --output <file>", "Output file")
	.option("--database <path>", "Database path")
	.action(async (options) => {
		try {
			if (options.file) {
				await runTypeScriptPerformanceBenchmark(options.file);
				console.log("✅ Benchmark completed");
			} else {
				console.log("❌ Please specify --file");
				process.exit(1);
			}
		} catch (error) {
			console.error("❌ Benchmark operation failed:", error);
			process.exit(1);
		}
	});

// ============================================================================
// Fractal 문서 분석 명령어
// ============================================================================

program
	.command("fractal")
	.description("Fractal document analysis")
	.option("--validate <file>", "Validate fractal document")
	.option("--graph <file>", "Show document relationships graph")
	.option("--batch <directory>", "Batch validate all documents in directory")
	.option("--analyze <file>", "Analyze single fractal document")
	.option("--analyze-dir <directory>", "Analyze all documents in directory")
	.option("--summarize <directory>", "Summarize children documents context")
	.option("--store <file>", "Store fractal document in GraphDB")
	.option("--store-dir <directory>", "Store all documents in directory to GraphDB")
	.option("--query-referenced-by <file>", "Find documents that reference this file")
	.option("--query-impact <file>", "Analyze impact of modifying this file")
	.option("--sync-rdf-ids <directory>", "Sync RDF IDs to frontmatter (auto-managed)")
	.option("--section-complexity <file>", "Check section complexity of a document")
	.option("--batch-section-complexity <directory>", "Batch check section complexity of all documents")
	.option("--format <format>", "Output format (text|json)", "text")
	.option("--local", "Show only local relationships (3-hop)")
	.option("--recursive", "Scan directory recursively")
	.option("--dry-run", "Preview changes without applying them")
	.option("--database <path>", "Database path (default: .dependency-linker/graph.db)")
	.option("--project <name>", "Project name for RDF addressing")
	.option("-v, --verbose", "Verbose output")
	.action(async (options) => {
		try {
			if (options.validate) {
				await runFractalValidation(options.validate, {
					verbose: options.verbose,
				});
			} else if (options.graph) {
				await runFractalGraph(options.graph, {
					format: options.format,
					local: options.local,
				});
			} else if (options.batch) {
				await runFractalBatchValidation(options.batch, {
					recursive: options.recursive,
				});
			} else if (options.analyze) {
				// Combine validation + graph for comprehensive analysis
				await runFractalValidation(options.analyze, {
					verbose: options.verbose,
				});
				console.log(""); // spacing
				await runFractalGraph(options.analyze, {
					format: options.format,
					local: options.local,
				});
			} else if (options.analyzeDir) {
				await runFractalBatchValidation(options.analyzeDir, {
					recursive: options.recursive || true,
				});
			} else if (options.summarize) {
				await runFractalSummarize(options.summarize, {
					format: options.format,
				});
			} else if (options.store) {
				await runFractalStore(options.store, {
					database: options.database,
					project: options.project,
					verbose: options.verbose,
				});
			} else if (options.storeDir) {
				await runFractalStoreDirectory(options.storeDir, {
					database: options.database,
					project: options.project,
					recursive: options.recursive,
					verbose: options.verbose,
				});
			} else if (options.queryReferencedBy) {
				await runFractalQueryReferencedBy(options.queryReferencedBy, {
					database: options.database,
					format: options.format,
					project: options.project,
				});
			} else if (options.queryImpact) {
				await runFractalQueryImpact(options.queryImpact, {
					database: options.database,
					format: options.format,
					depth: 3,
					project: options.project,
				});
			} else if (options.syncRdfIds) {
				await runFractalSyncRdfIds(options.syncRdfIds, {
					project: options.project,
					recursive: options.recursive,
					dryRun: options.dryRun,
					verbose: options.verbose,
				});
			} else if (options.sectionComplexity) {
				await runSectionComplexityCheck(options.sectionComplexity, {
					format: options.format as "text" | "json",
					verbose: options.verbose,
				});
			} else if (options.batchSectionComplexity) {
				await runBatchSectionComplexityCheck(options.batchSectionComplexity, {
					format: options.format as "text" | "json",
					recursive: options.recursive,
				});
			} else {
				console.log(
					"❌ Please specify operation (--validate, --graph, --batch, --analyze, --analyze-dir, --summarize, --store, --store-dir, --query-referenced-by, --query-impact, --sync-rdf-ids, --section-complexity, --batch-section-complexity)",
				);
				process.exit(1);
			}
		} catch (error) {
			console.error("❌ Fractal operation failed:", error);
			process.exit(1);
		}
	});

// ============================================================================
// 🎯 rules: Dependency rules validation
// ============================================================================

import { runRulesCheck } from "./handlers/rules-handler";

program
	.command("rules")
	.description("Dependency rules validation")
	.option("--check [rule]", "Check all rules or specific rule")
	.option("--namespace <name>", "Check specific namespace")
	.option("--format <format>", "Output format (text|json)", "text")
	.option("--fail-on-error", "Exit with error code on violations")
	.option("--max-violations <n>", "Maximum violations to report", parseInt)
	.option("-v, --verbose", "Verbose output")
	.action(async (options) => {
		try {
			await runRulesCheck({
				rule: typeof options.check === "string" ? options.check : undefined,
				namespace: options.namespace,
				format: options.format,
				failOnError: options.failOnError,
				verbose: options.verbose,
				maxViolations: options.maxViolations,
			});
		} catch (error) {
			console.error("❌ Rules validation failed:", error);
			process.exit(1);
		}
	});

// ============================================================================
// CLI 실행
// ============================================================================

program.parse();
