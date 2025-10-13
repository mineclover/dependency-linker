/**
 * Document-Code Connection Strength Analyzer
 *
 * 문서와 코드 간의 연결 강도를 양방향으로 분석합니다.
 *
 * 연결 강도 측정:
 * - Forward Strength: 문서 → 코드 (feature documents reference implementations)
 * - Reverse Strength: 코드 → 문서 (implementations are documented)
 * - Connection Score: 양방향 연결의 균형도 및 품질
 *
 * 핵심 메트릭:
 * - Documentation Completeness: 문서가 구현을 얼마나 잘 참조하는가
 * - Implementation Coverage: 구현이 문서에 얼마나 잘 기록되어 있는가
 * - Connection Balance: 양방향 연결의 균형도
 * - Link Quality: 링크의 정확도 (broken links, symbol references)
 */

import type {
	FeatureTraceability,
	ImplementationRef,
} from "./FeatureTraceabilityValidator";
import type {
	CoverageAnalysisResult,
	ImplementationFile,
} from "./ImplementationCoverageAnalyzer";

/**
 * 연결 강도 메트릭
 */
export interface ConnectionStrengthMetrics {
	/** Forward strength (문서 → 코드): 0-100 */
	forwardStrength: number;
	/** Reverse strength (코드 → 문서): 0-100 */
	reverseStrength: number;
	/** Overall connection score (종합 점수): 0-100 */
	connectionScore: number;
	/** 양방향 연결 균형도: 0-100 */
	balanceScore: number;
	/** 링크 품질 점수: 0-100 */
	linkQualityScore: number;
}

/**
 * 파일별 연결 강도
 */
export interface FileConnectionStrength {
	/** 파일 경로 */
	path: string;
	/** 상대 경로 */
	relativePath: string;
	/** 참조하는 문서 수 */
	referencingDocuments: number;
	/** 문서 목록 */
	documents: string[];
	/** 우선순위 점수 (ImplementationCoverageAnalyzer 기준) */
	priorityScore: number;
	/** 연결 강도 점수: 0-100 */
	connectionStrength: number;
	/** 연결 품질 (excellent, good, fair, poor, none) */
	connectionQuality: "excellent" | "good" | "fair" | "poor" | "none";
}

/**
 * 문서별 연결 강도
 */
export interface DocumentConnectionStrength {
	/** 문서 경로 */
	path: string;
	/** 문서 이름 */
	name: string;
	/** 참조하는 구현 파일 수 */
	implementationCount: number;
	/** 테스트 파일 수 */
	testCount: number;
	/** Traceability 점수 */
	traceabilityScore: number;
	/** 구현 링크 상태 */
	brokenLinks: number;
	/** 연결 강도 점수: 0-100 */
	connectionStrength: number;
	/** 연결 품질 */
	connectionQuality: "excellent" | "good" | "fair" | "poor" | "none";
}

/**
 * 연결 강도 분석 결과
 */
export interface ConnectionStrengthResult {
	/** 종합 메트릭 */
	metrics: ConnectionStrengthMetrics;
	/** 파일별 연결 강도 (우선순위 정렬) */
	fileStrengths: FileConnectionStrength[];
	/** 문서별 연결 강도 */
	documentStrengths: DocumentConnectionStrength[];
	/** 강한 연결 (excellent + good) */
	strongConnections: {
		files: number;
		documents: number;
	};
	/** 약한 연결 (fair + poor) */
	weakConnections: {
		files: number;
		documents: number;
	};
	/** 연결 없음 */
	noConnections: {
		files: number;
		documents: number;
	};
	/** 개선 권장사항 */
	recommendations: string[];
}

/**
 * Document-Code Connection Strength Analyzer
 */
export class DocumentCodeConnectionAnalyzer {
	/**
	 * 연결 강도 분석
	 *
	 * @param features Feature traceability results (문서 → 코드)
	 * @param coverage Implementation coverage results (코드 → 문서)
	 * @returns Connection strength analysis
	 */
	analyzeConnectionStrength(
		features: FeatureTraceability[],
		coverage: CoverageAnalysisResult,
	): ConnectionStrengthResult {
		// 1. 파일별 연결 강도 계산
		const fileStrengths = this.calculateFileStrengths(coverage.files);

		// 2. 문서별 연결 강도 계산
		const documentStrengths = this.calculateDocumentStrengths(features);

		// 3. 종합 메트릭 계산
		const metrics = this.calculateOverallMetrics(
			features,
			coverage,
			fileStrengths,
			documentStrengths,
		);

		// 4. 연결 품질 분류
		const strongConnections = {
			files: fileStrengths.filter(
				(f) => f.connectionQuality === "excellent" || f.connectionQuality === "good",
			).length,
			documents: documentStrengths.filter(
				(d) => d.connectionQuality === "excellent" || d.connectionQuality === "good",
			).length,
		};

		const weakConnections = {
			files: fileStrengths.filter(
				(f) => f.connectionQuality === "fair" || f.connectionQuality === "poor",
			).length,
			documents: documentStrengths.filter(
				(d) => d.connectionQuality === "fair" || d.connectionQuality === "poor",
			).length,
		};

		const noConnections = {
			files: fileStrengths.filter((f) => f.connectionQuality === "none").length,
			documents: documentStrengths.filter((d) => d.connectionQuality === "none")
				.length,
		};

		// 5. 개선 권장사항 생성
		const recommendations = this.generateRecommendations(
			metrics,
			fileStrengths,
			documentStrengths,
		);

		return {
			metrics,
			fileStrengths: fileStrengths.sort((a, b) => b.priorityScore - a.priorityScore),
			documentStrengths: documentStrengths.sort(
				(a, b) => b.traceabilityScore - a.traceabilityScore,
			),
			strongConnections,
			weakConnections,
			noConnections,
			recommendations,
		};
	}

	/**
	 * 파일별 연결 강도 계산
	 */
	private calculateFileStrengths(
		files: ImplementationFile[],
	): FileConnectionStrength[] {
		return files.map((file) => {
			const referencingDocuments = file.referencedBy.length;

			// 연결 강도 점수 계산
			let connectionStrength = 0;

			// 1. 참조 문서 수 (max 60점)
			connectionStrength += Math.min(referencingDocuments * 20, 60);

			// 2. 우선순위 보정 (max 40점)
			// 높은 우선순위 파일이면서 문서화되지 않은 경우 감점
			if (file.priority >= 70) {
				connectionStrength += referencingDocuments > 0 ? 40 : 0;
			} else if (file.priority >= 50) {
				connectionStrength += referencingDocuments > 0 ? 30 : 10;
			} else {
				connectionStrength += referencingDocuments > 0 ? 20 : 15;
			}

			// 연결 품질 결정
			let connectionQuality: FileConnectionStrength["connectionQuality"];
			if (connectionStrength >= 80) {
				connectionQuality = "excellent";
			} else if (connectionStrength >= 60) {
				connectionQuality = "good";
			} else if (connectionStrength >= 40) {
				connectionQuality = "fair";
			} else if (connectionStrength >= 20) {
				connectionQuality = "poor";
			} else {
				connectionQuality = "none";
			}

			return {
				path: file.path,
				relativePath: file.relativePath,
				referencingDocuments,
				documents: file.referencedBy,
				priorityScore: file.priority,
				connectionStrength: Math.min(connectionStrength, 100),
				connectionQuality,
			};
		});
	}

	/**
	 * 문서별 연결 강도 계산
	 */
	private calculateDocumentStrengths(
		features: FeatureTraceability[],
	): DocumentConnectionStrength[] {
		return features.map((feature) => {
			const implementationCount = feature.implementations.length;
			const testCount = feature.tests.length;
			const traceabilityScore = feature.score;

			// 연결 강도 점수 계산
			let connectionStrength = 0;

			// 1. Traceability 점수 기반 (max 50점)
			connectionStrength += traceabilityScore / 2;

			// 2. 구현 파일 수 (max 30점)
			connectionStrength += Math.min(implementationCount * 10, 30);

			// 3. 테스트 커버리지 (max 20점)
			if (implementationCount > 0) {
				const testCoverage = testCount / implementationCount;
				connectionStrength += Math.min(testCoverage * 20, 20);
			}

			// Broken links count
			const brokenLinks = feature.issues.filter((issue) =>
				issue.category.includes("broken") || issue.message.includes("broken"),
			).length;

			// 연결 품질 결정
			let connectionQuality: DocumentConnectionStrength["connectionQuality"];
			if (connectionStrength >= 80 && brokenLinks === 0) {
				connectionQuality = "excellent";
			} else if (connectionStrength >= 60 && brokenLinks <= 1) {
				connectionQuality = "good";
			} else if (connectionStrength >= 40 && brokenLinks <= 2) {
				connectionQuality = "fair";
			} else if (connectionStrength >= 20) {
				connectionQuality = "poor";
			} else {
				connectionQuality = "none";
			}

			return {
				path: feature.featureDoc,
				name: feature.id,
				implementationCount,
				testCount,
				traceabilityScore,
				brokenLinks,
				connectionStrength: Math.min(connectionStrength, 100),
				connectionQuality,
			};
		});
	}

	/**
	 * 종합 메트릭 계산
	 */
	private calculateOverallMetrics(
		features: FeatureTraceability[],
		coverage: CoverageAnalysisResult,
		fileStrengths: FileConnectionStrength[],
		documentStrengths: DocumentConnectionStrength[],
	): ConnectionStrengthMetrics {
		// Forward strength (문서 → 코드)
		// 평균 traceability 점수
		const avgTraceabilityScore =
			features.length > 0
				? features.reduce((sum, f) => sum + f.score, 0) / features.length
				: 0;
		const forwardStrength = avgTraceabilityScore;

		// Reverse strength (코드 → 문서)
		// Implementation coverage ratio
		const reverseStrength = coverage.coverageRatio * 100;

		// Balance score (양방향 균형도)
		// 두 방향의 차이가 적을수록 높은 점수
		const diff = Math.abs(forwardStrength - reverseStrength);
		const balanceScore = Math.max(0, 100 - diff);

		// Link quality score (링크 품질)
		// Broken links, missing symbols 등
		const totalFeatures = features.length;
		const featuresWithIssues = features.filter((f) => f.issues.length > 0).length;
		const linkQualityScore =
			totalFeatures > 0 ? ((totalFeatures - featuresWithIssues) / totalFeatures) * 100 : 100;

		// Overall connection score (종합 점수)
		// Forward 30% + Reverse 30% + Balance 20% + Quality 20%
		const connectionScore =
			forwardStrength * 0.3 +
			reverseStrength * 0.3 +
			balanceScore * 0.2 +
			linkQualityScore * 0.2;

		return {
			forwardStrength: Math.round(forwardStrength * 10) / 10,
			reverseStrength: Math.round(reverseStrength * 10) / 10,
			connectionScore: Math.round(connectionScore * 10) / 10,
			balanceScore: Math.round(balanceScore * 10) / 10,
			linkQualityScore: Math.round(linkQualityScore * 10) / 10,
		};
	}

	/**
	 * 개선 권장사항 생성
	 */
	private generateRecommendations(
		metrics: ConnectionStrengthMetrics,
		fileStrengths: FileConnectionStrength[],
		documentStrengths: DocumentConnectionStrength[],
	): string[] {
		const recommendations: string[] = [];

		// 1. Forward strength 개선
		if (metrics.forwardStrength < 70) {
			recommendations.push(
				"📝 Improve forward traceability: Add more #Implements and #Tests sections to feature documents",
			);
		}

		// 2. Reverse strength 개선
		if (metrics.reverseStrength < 50) {
			recommendations.push(
				"📊 Improve reverse coverage: Create feature documents for high-priority undocumented files",
			);
		}

		// 3. Balance 개선
		if (metrics.balanceScore < 70) {
			if (metrics.forwardStrength > metrics.reverseStrength) {
				recommendations.push(
					"⚖️ Balance improvement: Many feature documents exist, but implementation coverage is low. Document more implementation files.",
				);
			} else {
				recommendations.push(
					"⚖️ Balance improvement: Many implementations are documented, but feature documents need better traceability. Add more #Implements references.",
				);
			}
		}

		// 4. Link quality 개선
		if (metrics.linkQualityScore < 80) {
			recommendations.push(
				"🔗 Fix broken links: Review and update broken implementation references in feature documents",
			);
		}

		// 5. 우선순위 파일 개선
		const highPriorityUndocumented = fileStrengths.filter(
			(f) => f.priorityScore >= 70 && f.connectionQuality === "none",
		).length;
		if (highPriorityUndocumented > 0) {
			recommendations.push(
				`🚨 Priority action: ${highPriorityUndocumented} high-priority files lack documentation. Start with these files.`,
			);
		}

		// 6. 약한 연결 개선
		const weakFiles = fileStrengths.filter(
			(f) => f.connectionQuality === "poor" || f.connectionQuality === "fair",
		).length;
		if (weakFiles > 10) {
			recommendations.push(
				`⚠️ Weak connections: ${weakFiles} files have weak documentation links. Strengthen connections by adding more references.`,
			);
		}

		// 7. 전체 품질 개선
		if (metrics.connectionScore >= 80) {
			recommendations.push(
				"✅ Excellent connection strength! Maintain this quality and continue documenting new code.",
			);
		} else if (metrics.connectionScore >= 60) {
			recommendations.push(
				"👍 Good connection strength. Focus on balancing forward and reverse traceability.",
			);
		} else if (metrics.connectionScore >= 40) {
			recommendations.push(
				"📈 Moderate connection strength. Systematic documentation improvement needed.",
			);
		} else {
			recommendations.push(
				"🔴 Low connection strength. Urgent action needed to establish documentation baseline.",
			);
		}

		return recommendations;
	}

	/**
	 * 텍스트 리포트 생성
	 */
	generateReport(result: ConnectionStrengthResult): string {
		const lines: string[] = [];

		lines.push("🔗 Document-Code Connection Strength Analysis");
		lines.push("");
		lines.push("═".repeat(80));
		lines.push("");

		// 종합 메트릭
		lines.push("📊 Overall Metrics:");
		lines.push("");
		lines.push(
			`   Connection Score: ${result.metrics.connectionScore.toFixed(1)}/100 ${this.getScoreEmoji(result.metrics.connectionScore)}`,
		);
		lines.push(
			`   Forward Strength (Doc→Code): ${result.metrics.forwardStrength.toFixed(1)}/100`,
		);
		lines.push(
			`   Reverse Strength (Code→Doc): ${result.metrics.reverseStrength.toFixed(1)}/100`,
		);
		lines.push(
			`   Balance Score: ${result.metrics.balanceScore.toFixed(1)}/100`,
		);
		lines.push(
			`   Link Quality: ${result.metrics.linkQualityScore.toFixed(1)}/100`,
		);
		lines.push("");

		// Visual bar
		const barLength = 50;
		const filledLength = Math.round((result.metrics.connectionScore / 100) * barLength);
		const bar = "█".repeat(filledLength) + "░".repeat(barLength - filledLength);
		lines.push(`   [${bar}] ${result.metrics.connectionScore.toFixed(1)}%`);
		lines.push("");
		lines.push("─".repeat(80));
		lines.push("");

		// 연결 분포
		lines.push("📈 Connection Distribution:");
		lines.push("");
		lines.push(`   🟢 Strong Connections:`);
		lines.push(`      Files: ${result.strongConnections.files}`);
		lines.push(`      Documents: ${result.strongConnections.documents}`);
		lines.push("");
		lines.push(`   🟡 Weak Connections:`);
		lines.push(`      Files: ${result.weakConnections.files}`);
		lines.push(`      Documents: ${result.weakConnections.documents}`);
		lines.push("");
		lines.push(`   🔴 No Connections:`);
		lines.push(`      Files: ${result.noConnections.files}`);
		lines.push(`      Documents: ${result.noConnections.documents}`);
		lines.push("");
		lines.push("─".repeat(80));
		lines.push("");

		// Top 10 strongest file connections
		const topFiles = result.fileStrengths.slice(0, 10);
		if (topFiles.length > 0) {
			lines.push("⭐ Top 10 Strongest File Connections:");
			lines.push("");
			for (const file of topFiles) {
				const qualityEmoji = this.getQualityEmoji(file.connectionQuality);
				lines.push(
					`   ${qualityEmoji} ${file.connectionStrength.toFixed(0)}/100 - ${file.relativePath}`,
				);
				lines.push(
					`      Referenced by: ${file.referencingDocuments} document(s) | Priority: ${file.priorityScore}/100`,
				);
			}
			lines.push("");
			lines.push("─".repeat(80));
			lines.push("");
		}

		// Top 10 weakest high-priority files
		const weakHighPriority = result.fileStrengths
			.filter((f) => f.priorityScore >= 60 && f.connectionStrength < 40)
			.slice(0, 10);
		if (weakHighPriority.length > 0) {
			lines.push("🚨 Top 10 High-Priority Files Needing Documentation:");
			lines.push("");
			for (const file of weakHighPriority) {
				const qualityEmoji = this.getQualityEmoji(file.connectionQuality);
				lines.push(
					`   ${qualityEmoji} Priority ${file.priorityScore}/100 - ${file.relativePath}`,
				);
				lines.push(
					`      Connection: ${file.connectionStrength.toFixed(0)}/100 | Referenced: ${file.referencingDocuments} times`,
				);
			}
			lines.push("");
			lines.push("─".repeat(80));
			lines.push("");
		}

		// Top 10 strongest document connections
		const topDocs = result.documentStrengths
			.filter((d) => d.connectionStrength > 0)
			.slice(0, 10);
		if (topDocs.length > 0) {
			lines.push("📚 Top 10 Strongest Document Connections:");
			lines.push("");
			for (const doc of topDocs) {
				const qualityEmoji = this.getQualityEmoji(doc.connectionQuality);
				lines.push(
					`   ${qualityEmoji} ${doc.connectionStrength.toFixed(0)}/100 - ${doc.name}`,
				);
				lines.push(
					`      Implementations: ${doc.implementationCount} | Tests: ${doc.testCount} | Score: ${doc.traceabilityScore}/100`,
				);
			}
			lines.push("");
			lines.push("─".repeat(80));
			lines.push("");
		}

		// 권장사항
		lines.push("💡 Recommendations:");
		lines.push("");
		for (const recommendation of result.recommendations) {
			lines.push(`   ${recommendation}`);
		}
		lines.push("");

		return lines.join("\n");
	}

	/**
	 * JSON 리포트 생성
	 */
	generateJSONReport(result: ConnectionStrengthResult): string {
		return JSON.stringify(
			{
				overallMetrics: result.metrics,
				distribution: {
					strongConnections: result.strongConnections,
					weakConnections: result.weakConnections,
					noConnections: result.noConnections,
				},
				topFiles: result.fileStrengths.slice(0, 20),
				topDocuments: result.documentStrengths.slice(0, 20),
				weakHighPriorityFiles: result.fileStrengths
					.filter((f) => f.priorityScore >= 60 && f.connectionStrength < 40)
					.slice(0, 20),
				recommendations: result.recommendations,
			},
			null,
			2,
		);
	}

	/**
	 * 점수 이모지
	 */
	private getScoreEmoji(score: number): string {
		if (score >= 80) return "🟢";
		if (score >= 60) return "🟡";
		if (score >= 40) return "🟠";
		return "🔴";
	}

	/**
	 * 품질 이모지
	 */
	private getQualityEmoji(quality: string): string {
		switch (quality) {
			case "excellent":
				return "🟢";
			case "good":
				return "🟢";
			case "fair":
				return "🟡";
			case "poor":
				return "🟠";
			case "none":
				return "🔴";
			default:
				return "⚪";
		}
	}
}
