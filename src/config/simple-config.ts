/**
 * 단순화된 선언적 설정 관리
 * 핵심 기능만 구현하여 타입 안정성 확보
 */

/**
 * 애플리케이션 기본 설정
 */
export const APP_CONFIG = {
	name: "dependency-linker",
	version: "2.3.0",
	description: "Advanced TypeScript Dependency Analysis Tool",

	// 데이터베이스 설정
	database: {
		defaultPath: "./dependency-graph.db",
		environmentVariable: "DEPENDENCY_LINKER_DB_PATH",
	},

	// 성능 설정
	performance: {
		cacheSize: 1000,
		maxCacheSize: 10000,
		batchSize: 50,
		maxBatchSize: 1000,
		timeout: 30000,
		maxTimeout: 300000,
	},

	// CLI 설정
	cli: {
		commands: {
			analyze: {
				name: "analyze",
				description: "Analyze files for dependencies",
				options: [
					"pattern",
					"directory",
					"recursive",
					"output",
					"format",
					"performance",
					"verbose",
					"database",
				],
			},
			rdf: {
				name: "rdf",
				description: "RDF address operations",
				options: ["query", "stats", "database"],
			},
			dependencies: {
				name: "dependencies",
				description: "심볼 중심 의존성 분석",
				options: ["symbol", "file", "output", "database"],
			},
			inference: {
				name: "inference",
				description: "Run inference on the dependency graph",
				options: ["hierarchical", "transitive", "custom", "database"],
			},
		},
	},
} as const;

/**
 * 환경별 설정 오버라이드
 */
export function getEnvironmentConfig() {
	const env = process.env.NODE_ENV || "development";

	const configs = {
		development: {
			performance: {
				cacheSize: 500,
				batchSize: 25,
				timeout: 15000,
			},
		},
		production: {
			performance: {
				cacheSize: 5000,
				batchSize: 100,
				timeout: 60000,
			},
		},
		test: {
			database: {
				defaultPath: "./test-dependency-graph.db",
			},
			performance: {
				cacheSize: 100,
				batchSize: 10,
				timeout: 5000,
			},
		},
	};

	return configs[env as keyof typeof configs] || {};
}

/**
 * 통합 설정 생성
 */
export function getUnifiedConfig() {
	const envConfig = getEnvironmentConfig();

	return {
		...APP_CONFIG,
		...envConfig,
		performance: {
			...APP_CONFIG.performance,
			...(envConfig.performance || {}),
		},
		database: {
			...APP_CONFIG.database,
			...("database" in envConfig ? envConfig.database : {}),
		},
	} as typeof APP_CONFIG;
}

/**
 * 설정 값 가져오기
 */
export function getConfigValue<T = any>(path: string): T | undefined {
	const keys = path.split(".");
	let value: any = getUnifiedConfig();

	for (const key of keys) {
		if (value && typeof value === "object" && key in value) {
			value = value[key];
		} else {
			return undefined;
		}
	}

	return value as T;
}

/**
 * 설정 검증
 */
export function validateConfig(): { isValid: boolean; errors: string[] } {
	const errors: string[] = [];
	const config = getUnifiedConfig();

	// 기본 검증
	if (!config.name || !config.version) {
		errors.push("Missing required config fields");
	}

	// 데이터베이스 경로 검증
	if (
		!config.database.defaultPath ||
		!config.database.defaultPath.endsWith(".db")
	) {
		errors.push("Invalid database path");
	}

	// 성능 설정 검증
	if (
		config.performance.cacheSize < 1 ||
		config.performance.maxCacheSize < config.performance.cacheSize
	) {
		errors.push("Invalid cache size configuration");
	}

	if (
		config.performance.batchSize < 1 ||
		config.performance.maxBatchSize < config.performance.batchSize
	) {
		errors.push("Invalid batch size configuration");
	}

	return {
		isValid: errors.length === 0,
		errors,
	};
}

/**
 * 설정 정보 출력
 */
export function printConfigInfo(): void {
	const config = getUnifiedConfig();
	const validation = validateConfig();

	console.log("🔧 Configuration Information");
	console.log("=".repeat(50));
	console.log(`📱 Application: ${config.name} v${config.version}`);
	console.log(`📊 Database: ${config.database.defaultPath}`);
	console.log(
		`⚡ Performance: Cache=${config.performance.cacheSize}, Batch=${config.performance.batchSize}`,
	);
	console.log(`🌍 Environment: ${process.env.NODE_ENV || "development"}`);

	if (!validation.isValid) {
		console.log("\n⚠️ Configuration Issues:");
		validation.errors.forEach((error) => console.log(`  - ${error}`));
	}

	console.log("=".repeat(50));
}

/**
 * 설정 백업
 */
export function backupConfig(): Record<string, any> {
	return {
		config: getUnifiedConfig(),
		environment: {
			NODE_ENV: process.env.NODE_ENV,
			platform: process.platform,
			arch: process.arch,
			nodeVersion: process.version,
		},
		timestamp: new Date().toISOString(),
	};
}
