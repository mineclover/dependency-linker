/**
 * Fractal Handler Exports
 */

// Validation handlers
export {
	runFractalValidation,
	runFractalBatchValidation,
} from "./validation-handler";

// Quality handlers
export {
	runDocumentHealthCheck,
	runBatchHealthCheck,
} from "./quality-handler";

// Extraction handlers
export {
	runCoreSummaryExtraction,
	runFreeTextExtraction,
	runSectionBodyExtraction,
} from "./extraction-handler";

// Visualization handlers
export {
	runFractalGraph,
	runDocumentTreeTraversal,
} from "./visualization-handler";

// Traceability handlers
// export {
// 	runFeatureTraceability,
// 	runBatchFeatureTraceability,
// } from "./traceability-handler";

// Coverage handlers
// export {
// 	runImplementationCoverageReport,
// 	runConnectionStrengthAnalysis,
// } from "./coverage-handler";

// Utility functions
export {
	findMarkdownFiles,
	printTextGraph,
	extractDefinition,
	printTree,
	resolveRelativePath,
	getGradeDescription,
} from "./utils";
