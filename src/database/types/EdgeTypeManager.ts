/**
 * Optimized Edge Type Manager
 * 최적화된 Edge Type 관리자 - 모듈화된 구조로 성능과 유지보수성 향상
 */

// Re-export from OptimizedEdgeTypeManager for backward compatibility
export { OptimizedEdgeTypeManager as EdgeTypeManager } from "./OptimizedEdgeTypeManager";
export type { EdgeTypeDefinition } from "./core/EdgeTypeCore";
export type { InferenceRule } from "./core/InferenceRuleManager";
export type { ValidationRule } from "./core/ValidationRuleManager";
