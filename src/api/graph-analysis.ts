/**
 * Unified Graph Analysis API
 * 통합 그래프 분석 API - 다양한 그래프 분석 기능을 제공
 */

import * as fs from "node:fs/promises";
import * as path from "node:path";
import { getDatabasePath } from "../config/database";
import type { SupportedLanguage } from "../core/types";
import { GraphDatabase } from "../database/GraphDatabase";
import {
	FileDependencyAnalyzer,
	type ImportSource,
} from "../database/services/FileDependencyAnalyzer";

// ===== BASIC GRAPH ANALYSIS =====

export interface GraphAnalysisResult {
	/** 파일 정보 */
	file: {
		path: string;
		name: string;
		extension: string;
		language: SupportedLanguage;
		size: number;
		lastModified: Date;
	};
	/** Graph DB 기반 의존성 정보 */
	dependencies: {
		/** 직접 의존성 */
		direct: Array<{
			identifier: string;
			type: string;
			name: string;
			relationshipType: string;
		}>;
		/** Graph DB 통계 */
		graphStats: {
			totalNodes: number;
			fileNodes: number;
			libraryNodes: number;
		};
	};
	/** 메타데이터 */
	metadata: {
		analyzedAt: Date;
		analysisTime: number;
		fileHash: string;
		statistics: {
			totalDependencies: number;
			directDependencies: number;
		};
	};
}

export interface GraphAnalysisOptions {
	/** 상세 정보 포함 */
	includeDetails?: boolean;
	/** Graph DB 통계 포함 */
	includeGraphStats?: boolean;
	/** 출력 형식 */
	outputFormat?: "json" | "csv" | "markdown";
}

// ===== ADVANCED GRAPH ANALYSIS =====

export interface AdvancedGraphAnalysisResult extends GraphAnalysisResult {
	/** 고급 분석 결과 */
	advanced: {
		/** 순환 의존성 */
		circularDependencies: Array<{
			cycle: string[];
			length: number;
			severity: "low" | "medium" | "high";
		}>;
		/** 의존성 깊이 */
		dependencyDepth: {
			maxDepth: number;
			averageDepth: number;
			distribution: Record<number, number>;
		};
		/** 영향도 분석 */
		impactAnalysis: {
			affectedFiles: string[];
			impactScore: number;
			riskLevel: "low" | "medium" | "high";
		};
	};
}

export interface AdvancedAnalysisOptions extends GraphAnalysisOptions {
	/** 순환 의존성 검사 */
	detectCircularDependencies?: boolean;
	/** 영향도 분석 */
	performImpactAnalysis?: boolean;
	/** 최대 분석 깊이 */
	maxDepth?: number;
}

// ===== GRAPH DATABASE ANALYSIS =====

export interface GraphDBAnalysisResult {
	/** 데이터베이스 통계 */
	database: {
		totalNodes: number;
		totalEdges: number;
		nodeTypes: Record<string, number>;
		edgeTypes: Record<string, number>;
	};
	/** 파일별 분석 */
	files: Array<{
		path: string;
		dependencies: number;
		dependents: number;
		complexity: number;
	}>;
	/** 프로젝트 통계 */
	project: {
		totalFiles: number;
		averageComplexity: number;
		mostComplexFile: string;
		leastComplexFile: string;
	};
}

export interface GraphDBAnalysisOptions {
	/** 프로젝트 루트 */
	projectRoot: string;
	/** 분석할 파일 패턴 */
	filePattern?: string;
	/** 최대 파일 수 */
	maxFiles?: number;
}

// ===== MAIN FUNCTIONS =====

/**
 * 기본 그래프 분석
 */
export async function analyzeGraph(
	filePath: string,
	projectRoot: string,
	projectName: string = "unknown-project",
	options: GraphAnalysisOptions = {},
): Promise<GraphAnalysisResult> {
	const startTime = Date.now();

	// 파일 정보 수집
	const fileInfo = await getFileInfo(filePath);

	// 데이터베이스 초기화
	const database = new GraphDatabase(getDatabasePath(".dependency-linker/graph.db"));
	await database.initialize();

	// 분석기 초기화
	const analyzer = new FileDependencyAnalyzer(
		database,
		projectRoot,
		projectName,
	);

	// 파일 내용 읽기
	const content = await fs.readFile(filePath, "utf-8");

	// 언어 감지
	const language = detectLanguage(filePath);

	// import 소스 추출
	const importSources: ImportSource[] = [];
	const importRegex = /import\s+.*?\s+from\s+['"](.+?)['"]/g;
	const matches = content.matchAll(importRegex);
	for (const match of matches) {
		importSources.push({
			type: match[1].startsWith(".")
				? "relative"
				: match[1].startsWith("/")
					? "absolute"
					: "library",
			source: match[1],
			imports: [],
			location: { line: 0, column: 0 },
		});
	}

	// 파일 분석 실행
	await analyzer.analyzeFile(filePath, language, importSources);

	// 의존성 정보 조회
	const dependencies = await getDependencies(database, filePath);

	// Graph DB 통계
	const graphStats = await getGraphStats(database);

	// 메타데이터 생성
	const metadata = await generateMetadata(
		filePath,
		content,
		dependencies,
		startTime,
	);

	// 데이터베이스 정리
	await database.close();

	return {
		file: fileInfo,
		dependencies: {
			direct: dependencies,
			graphStats,
		},
		metadata,
	};
}

/**
 * 고급 그래프 분석
 */
export async function analyzeAdvancedGraph(
	filePath: string,
	projectRoot: string,
	projectName: string = "unknown-project",
	options: AdvancedAnalysisOptions = {},
): Promise<AdvancedGraphAnalysisResult> {
	// 기본 분석 실행
	const basicResult = await analyzeGraph(
		filePath,
		projectRoot,
		projectName,
		options,
	);

	// 고급 분석 수행
	const advanced = await performAdvancedAnalysis(
		filePath,
		projectRoot,
		options,
	);

	return {
		...basicResult,
		advanced,
	};
}

/**
 * Graph DB 전체 분석
 */
export async function analyzeGraphDatabase(
	options: GraphDBAnalysisOptions,
): Promise<GraphDBAnalysisResult> {
	const database = new GraphDatabase(getDatabasePath(".dependency-linker/graph.db"));
	await database.initialize();

	try {
		// 데이터베이스 통계
		const dbStats = await getDatabaseStatistics(database);

		// 파일별 분석
		const files = await analyzeAllFiles(database, options);

		// 프로젝트 통계
		const projectStats = await getProjectStatistics(files);

		return {
			database: dbStats,
			files,
			project: projectStats,
		};
	} finally {
		await database.close();
	}
}

// ===== HELPER FUNCTIONS =====

async function getFileInfo(
	filePath: string,
): Promise<GraphAnalysisResult["file"]> {
	const stats = await fs.stat(filePath);
	const parsed = path.parse(filePath);

	return {
		path: filePath,
		name: parsed.name,
		extension: parsed.ext,
		language: detectLanguage(filePath),
		size: stats.size,
		lastModified: stats.mtime,
	};
}

function detectLanguage(filePath: string): SupportedLanguage {
	const ext = path.extname(filePath).toLowerCase();

	switch (ext) {
		case ".ts":
		case ".tsx":
			return "typescript";
		case ".js":
		case ".jsx":
			return "javascript";
		case ".py":
			return "python";
		case ".java":
			return "java";
		case ".md":
		case ".markdown":
			return "markdown";
		default:
			return "typescript";
	}
}

async function getDependencies(
	database: GraphDatabase,
	filePath: string,
): Promise<GraphAnalysisResult["dependencies"]["direct"]> {
	// 파일 노드 찾기
	const fileNodes = await database.findNodes({
		sourceFiles: [filePath],
	});

	if (fileNodes.length === 0) {
		return [];
	}

	const fileNode = fileNodes[0];

	// 의존성 관계 조회
	if (!fileNode.id) {
		throw new Error("File node ID is required");
	}

	const dependencies = await database.findNodeDependencies(fileNode.id, [
		"imports_file",
		"imports_library",
		"uses",
	]);

	return dependencies.map((dep) => ({
		identifier: dep.identifier || dep.name,
		type: dep.type || "unknown",
		name: dep.name,
		relationshipType: "imports", // 기본값으로 설정
	}));
}

async function getGraphStats(
	database: GraphDatabase,
): Promise<GraphAnalysisResult["dependencies"]["graphStats"]> {
	const allNodes = await database.findNodes({});
	const fileNodes = allNodes.filter((node) => node.type === "file");
	const libraryNodes = allNodes.filter((node) => node.type === "library");

	return {
		totalNodes: allNodes.length,
		fileNodes: fileNodes.length,
		libraryNodes: libraryNodes.length,
	};
}

async function generateMetadata(
	filePath: string,
	content: string,
	dependencies: GraphAnalysisResult["dependencies"]["direct"],
	startTime: number,
): Promise<GraphAnalysisResult["metadata"]> {
	// 파일 해시 계산
	const crypto = await import("node:crypto");
	const fileHash = crypto.createHash("sha256").update(content).digest("hex");

	return {
		analyzedAt: new Date(),
		analysisTime: Date.now() - startTime,
		fileHash,
		statistics: {
			totalDependencies: dependencies.length,
			directDependencies: dependencies.length,
		},
	};
}

async function performAdvancedAnalysis(
	filePath: string,
	projectRoot: string,
	options: AdvancedAnalysisOptions,
): Promise<AdvancedGraphAnalysisResult["advanced"]> {
	// 순환 의존성 검사
	const circularDependencies =
		options.detectCircularDependencies !== false
			? await detectCircularDependencies(filePath, projectRoot)
			: [];

	// 의존성 깊이 분석
	const dependencyDepth = await analyzeDependencyDepth(
		filePath,
		projectRoot,
		options.maxDepth,
	);

	// 영향도 분석
	const impactAnalysis =
		options.performImpactAnalysis !== false
			? await performImpactAnalysis(filePath, projectRoot)
			: {
					affectedFiles: [],
					impactScore: 0,
					riskLevel: "low" as const,
				};

	return {
		circularDependencies,
		dependencyDepth,
		impactAnalysis,
	};
}

async function detectCircularDependencies(
	filePath: string,
	projectRoot: string,
): Promise<AdvancedGraphAnalysisResult["advanced"]["circularDependencies"]> {
	// TODO: 순환 의존성 검사 구현
	return [];
}

async function analyzeDependencyDepth(
	filePath: string,
	projectRoot: string,
	maxDepth?: number,
): Promise<AdvancedGraphAnalysisResult["advanced"]["dependencyDepth"]> {
	// TODO: 의존성 깊이 분석 구현
	return {
		maxDepth: 0,
		averageDepth: 0,
		distribution: {},
	};
}

async function performImpactAnalysis(
	filePath: string,
	projectRoot: string,
): Promise<AdvancedGraphAnalysisResult["advanced"]["impactAnalysis"]> {
	// TODO: 영향도 분석 구현
	return {
		affectedFiles: [],
		impactScore: 0,
		riskLevel: "low",
	};
}

async function getDatabaseStatistics(
	database: GraphDatabase,
): Promise<GraphDBAnalysisResult["database"]> {
	const allNodes = await database.findNodes({});
	// TODO: findEdges 메서드가 없으므로 임시로 빈 배열 사용
	const allEdges: any[] = [];

	const nodeTypes: Record<string, number> = {};
	const edgeTypes: Record<string, number> = {};

	for (const node of allNodes) {
		nodeTypes[node.type || "unknown"] =
			(nodeTypes[node.type || "unknown"] || 0) + 1;
	}

	// Edge 관련 메서드가 없으므로 임시로 빈 객체 반환
	// for (const edge of allEdges) {
	// 	edgeTypes[edge.type || "unknown"] =
	// 		(edgeTypes[edge.type || "unknown"] || 0) + 1;
	// }

	return {
		totalNodes: allNodes.length,
		totalEdges: allEdges.length,
		nodeTypes,
		edgeTypes,
	};
}

async function analyzeAllFiles(
	database: GraphDatabase,
	options: GraphDBAnalysisOptions,
): Promise<GraphDBAnalysisResult["files"]> {
	// TODO: 모든 파일 분석 구현
	return [];
}

async function getProjectStatistics(
	files: GraphDBAnalysisResult["files"],
): Promise<GraphDBAnalysisResult["project"]> {
	if (files.length === 0) {
		return {
			totalFiles: 0,
			averageComplexity: 0,
			mostComplexFile: "",
			leastComplexFile: "",
		};
	}

	const complexities = files.map((f) => f.complexity);
	const averageComplexity =
		complexities.reduce((a, b) => a + b, 0) / complexities.length;

	const sortedByComplexity = files.sort((a, b) => b.complexity - a.complexity);

	return {
		totalFiles: files.length,
		averageComplexity,
		mostComplexFile: sortedByComplexity[0]?.path || "",
		leastComplexFile:
			sortedByComplexity[sortedByComplexity.length - 1]?.path || "",
	};
}
