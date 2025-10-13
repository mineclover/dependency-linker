/**
 * Fractal Validation Context
 * 검증 규칙 실행을 위한 컨텍스트 (파일 시스템, 그래프 분석)
 */

import type { DocumentRelationships, RelationshipItem } from "./FractalDocumentAnalyzer";
import type { DocumentMetadata } from "./FractalRelationshipConfig";

/**
 * 검증 컨텍스트 인터페이스
 * 고급 검증 규칙에 필요한 추가 정보 제공
 */
export interface ValidationContext {
	/** 현재 문서 경로 */
	currentFilePath: string;
	/** 현재 문서 관계 */
	currentRelationships: DocumentRelationships;
	/** 현재 문서 메타데이터 */
	currentMetadata?: DocumentMetadata;
	/** 문서 로더 함수 (파일 경로 → 관계 + 메타데이터) */
	documentLoader?: DocumentLoader;
	/** 전체 문서 그래프 (순환 검증용) */
	documentGraph?: Map<string, DocumentNode>;
}

/**
 * 문서 노드 (그래프 구조)
 */
export interface DocumentNode {
	filePath: string;
	relationships: DocumentRelationships;
	metadata?: DocumentMetadata;
}

/**
 * 문서 로더 함수 타입
 */
export type DocumentLoader = (
	filePath: string,
) => Promise<{ relationships: DocumentRelationships; metadata?: DocumentMetadata } | null>;

/**
 * 양방향 일관성 검증
 * Children-Parent 관계 일관성 확인
 */
export async function validateBidirectionalConsistency(
	context: ValidationContext,
): Promise<{ valid: boolean; issues: string[] }> {
	const issues: string[] = [];

	// documentLoader가 없으면 검증 불가
	if (!context.documentLoader) {
		return { valid: true, issues: [] }; // Skip validation
	}

	const { currentFilePath, currentRelationships } = context;

	// 1. Children → Parent 일관성 검증
	for (const child of currentRelationships.children) {
		try {
			const childDoc = await context.documentLoader(child.path);

			if (!childDoc) {
				issues.push(`Child document not found: ${child.path}`);
				continue;
			}

			// 자식 문서가 현재 문서를 Parent로 참조하는지 확인
			const hasParentReference = childDoc.relationships.parent.some(
				(parent) => parent.path === currentFilePath,
			);

			if (!hasParentReference) {
				issues.push(
					`Child "${child.title}" (${child.path}) does not reference this document as parent`,
				);
			}
		} catch (error) {
			issues.push(`Failed to load child document: ${child.path} - ${error}`);
		}
	}

	// 2. Parent → Children 일관성 검증
	for (const parent of currentRelationships.parent) {
		try {
			const parentDoc = await context.documentLoader(parent.path);

			if (!parentDoc) {
				issues.push(`Parent document not found: ${parent.path}`);
				continue;
			}

			// 부모 문서가 현재 문서를 Children으로 참조하는지 확인
			const hasChildReference = parentDoc.relationships.children.some(
				(child) => child.path === currentFilePath,
			);

			if (!hasChildReference) {
				issues.push(
					`Parent "${parent.title}" (${parent.path}) does not list this document as child`,
				);
			}
		} catch (error) {
			issues.push(`Failed to load parent document: ${parent.path} - ${error}`);
		}
	}

	return {
		valid: issues.length === 0,
		issues,
	};
}

/**
 * 순환 의존성 검증 (DFS 기반)
 * Dependencies 관계에서 순환 참조 검출
 */
export function detectCircularDependencies(context: ValidationContext): {
	valid: boolean;
	cycles: string[][];
} {
	const cycles: string[][] = [];

	// documentGraph가 없으면 검증 불가
	if (!context.documentGraph) {
		return { valid: true, cycles: [] }; // Skip validation
	}

	const { currentFilePath, documentGraph } = context;

	// DFS로 순환 검출
	const visited = new Set<string>();
	const recursionStack = new Set<string>();
	const currentPath: string[] = [];

	function dfs(filePath: string): boolean {
		visited.add(filePath);
		recursionStack.add(filePath);
		currentPath.push(filePath);

		const node = documentGraph.get(filePath);
		if (!node) {
			currentPath.pop();
			recursionStack.delete(filePath);
			return false;
		}

		// 모든 Dependencies 순회
		for (const dep of node.relationships.dependencies) {
			// 이미 recursion stack에 있으면 순환!
			if (recursionStack.has(dep.path)) {
				// 순환 경로 추출
				const cycleStart = currentPath.indexOf(dep.path);
				const cycle = [...currentPath.slice(cycleStart), dep.path];
				cycles.push(cycle);
				continue;
			}

			// 아직 방문하지 않았으면 DFS 계속
			if (!visited.has(dep.path)) {
				if (dfs(dep.path)) {
					return true; // 순환 발견
				}
			}
		}

		currentPath.pop();
		recursionStack.delete(filePath);
		return false;
	}

	// 현재 문서부터 DFS 시작
	dfs(currentFilePath);

	return {
		valid: cycles.length === 0,
		cycles,
	};
}

/**
 * Parent-Children 순환 검증
 * Parent → Children 관계에서 순환 참조 검출
 */
export function detectParentChildrenCycles(context: ValidationContext): {
	valid: boolean;
	cycles: string[][];
} {
	const cycles: string[][] = [];

	// documentGraph가 없으면 검증 불가
	if (!context.documentGraph) {
		return { valid: true, cycles: [] };
	}

	const { currentFilePath, documentGraph } = context;
	const visited = new Set<string>();
	const recursionStack = new Set<string>();
	const currentPath: string[] = [];

	function dfs(filePath: string): boolean {
		visited.add(filePath);
		recursionStack.add(filePath);
		currentPath.push(filePath);

		const node = documentGraph.get(filePath);
		if (!node) {
			currentPath.pop();
			recursionStack.delete(filePath);
			return false;
		}

		// Parent 관계 순회 (역방향)
		for (const parent of node.relationships.parent) {
			if (recursionStack.has(parent.path)) {
				const cycleStart = currentPath.indexOf(parent.path);
				const cycle = [...currentPath.slice(cycleStart), parent.path];
				cycles.push(cycle);
				continue;
			}

			if (!visited.has(parent.path)) {
				dfs(parent.path);
			}
		}

		currentPath.pop();
		recursionStack.delete(filePath);
		return false;
	}

	dfs(currentFilePath);

	return {
		valid: cycles.length === 0,
		cycles,
	};
}

/**
 * 문서 그래프 빌더
 * 여러 문서에서 그래프 구축
 */
export class DocumentGraphBuilder {
	private graph = new Map<string, DocumentNode>();

	/**
	 * 문서 추가
	 */
	addDocument(
		filePath: string,
		relationships: DocumentRelationships,
		metadata?: DocumentMetadata,
	): void {
		this.graph.set(filePath, {
			filePath,
			relationships,
			metadata,
		});
	}

	/**
	 * 그래프 가져오기
	 */
	getGraph(): Map<string, DocumentNode> {
		return this.graph;
	}

	/**
	 * 통계 정보
	 */
	getStats(): {
		totalDocuments: number;
		totalDependencies: number;
		totalParentChildLinks: number;
	} {
		let totalDependencies = 0;
		let totalParentChildLinks = 0;

		for (const node of this.graph.values()) {
			totalDependencies += node.relationships.dependencies.length;
			totalParentChildLinks += node.relationships.parent.length + node.relationships.children.length;
		}

		return {
			totalDocuments: this.graph.size,
			totalDependencies,
			totalParentChildLinks,
		};
	}
}
