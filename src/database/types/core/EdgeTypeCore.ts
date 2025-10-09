/**
 * Edge Type Core Definitions
 * Edge Type의 핵심 정의 및 기본 기능
 */

export interface EdgeTypeDefinition {
	type: string;
	description: string;
	schema: Record<string, any>;
	isDirected: boolean;
	parentType?: string;
	isTransitive: boolean;
	isInheritable: boolean;
	priority: number;
}

export interface EdgeTypeRegistry {
	types: Map<string, EdgeTypeDefinition>;
	parentChildMap: Map<string, string[]>;
	priorityQueue: EdgeTypeDefinition[];
}

export class EdgeTypeCore {
	protected registry: EdgeTypeRegistry;

	constructor() {
		this.registry = {
			types: new Map(),
			parentChildMap: new Map(),
			priorityQueue: [],
		};
	}

	/**
	 * Edge Type 등록
	 */
	registerEdgeType(definition: EdgeTypeDefinition): void {
		this.registry.types.set(definition.type, definition);
		this.updateParentChildMap(definition);
		this.updatePriorityQueue(definition);
	}

	/**
	 * Edge Type 조회
	 */
	getEdgeType(type: string): EdgeTypeDefinition | undefined {
		return this.registry.types.get(type);
	}

	/**
	 * 모든 Edge Type 조회
	 */
	getAllEdgeTypes(): EdgeTypeDefinition[] {
		return Array.from(this.registry.types.values());
	}

	/**
	 * Edge Type 삭제
	 */
	removeEdgeType(type: string): boolean {
		const definition = this.registry.types.get(type);
		if (!definition) return false;

		// 자식 타입들도 함께 삭제
		const children = this.registry.parentChildMap.get(type) || [];
		for (const childType of children) {
			this.removeEdgeType(childType);
		}

		this.registry.types.delete(type);
		this.updateParentChildMap(definition, true);
		this.updatePriorityQueue(definition, true);

		return true;
	}

	/**
	 * Edge Type 존재 여부 확인
	 */
	hasEdgeType(type: string): boolean {
		return this.registry.types.has(type);
	}

	/**
	 * 부모-자식 관계 업데이트
	 */
	private updateParentChildMap(
		definition: EdgeTypeDefinition,
		isRemoval = false,
	): void {
		if (definition.parentType) {
			if (isRemoval) {
				const children =
					this.registry.parentChildMap.get(definition.parentType) || [];
				const index = children.indexOf(definition.type);
				if (index > -1) {
					children.splice(index, 1);
				}
				this.registry.parentChildMap.set(definition.parentType, children);
			} else {
				const children =
					this.registry.parentChildMap.get(definition.parentType) || [];
				if (!children.includes(definition.type)) {
					children.push(definition.type);
				}
				this.registry.parentChildMap.set(definition.parentType, children);
			}
		}
	}

	/**
	 * 우선순위 큐 업데이트
	 */
	private updatePriorityQueue(
		definition: EdgeTypeDefinition,
		isRemoval = false,
	): void {
		if (isRemoval) {
			const index = this.registry.priorityQueue.findIndex(
				(t) => t.type === definition.type,
			);
			if (index > -1) {
				this.registry.priorityQueue.splice(index, 1);
			}
		} else {
			const existingIndex = this.registry.priorityQueue.findIndex(
				(t) => t.type === definition.type,
			);
			if (existingIndex > -1) {
				this.registry.priorityQueue[existingIndex] = definition;
			} else {
				this.registry.priorityQueue.push(definition);
			}
			// 우선순위별 정렬
			this.registry.priorityQueue.sort((a, b) => b.priority - a.priority);
		}
	}

	/**
	 * 우선순위별 Edge Type 조회
	 */
	getEdgeTypesByPriority(): EdgeTypeDefinition[] {
		return [...this.registry.priorityQueue];
	}

	/**
	 * 자식 Edge Type 조회
	 */
	getChildEdgeTypes(parentType: string): EdgeTypeDefinition[] {
		const childTypes = this.registry.parentChildMap.get(parentType) || [];
		return childTypes
			.map((type) => this.registry.types.get(type))
			.filter(Boolean) as EdgeTypeDefinition[];
	}

	/**
	 * Edge Type 통계
	 */
	getStatistics(): {
		totalTypes: number;
		directedTypes: number;
		transitiveTypes: number;
		inheritableTypes: number;
		parentChildRelations: number;
	} {
		const types = Array.from(this.registry.types.values());
		return {
			totalTypes: types.length,
			directedTypes: types.filter((t) => t.isDirected).length,
			transitiveTypes: types.filter((t) => t.isTransitive).length,
			inheritableTypes: types.filter((t) => t.isInheritable).length,
			parentChildRelations: Array.from(
				this.registry.parentChildMap.values(),
			).reduce((sum, children) => sum + children.length, 0),
		};
	}
}
