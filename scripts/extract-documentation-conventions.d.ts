#!/usr/bin/env ts-node
declare class DocumentationConventionExtractor {
    private projectRoot;
    private sections;
    constructor(projectRoot: string);
    private extractFrontmatter;
    extract(): Promise<string>;
    private extractFromClaude;
    private extractFromDocsReadme;
    private extractFromFractalDocs;
    private extractFromConventionsDocs;
    private extractFromDevelopmentGuide;
    private generateFrontmatterSection;
    private generateBestPracticesSection;
    private generateDocument;
    save(outputPath: string): Promise<void>;
}
export { DocumentationConventionExtractor };
//# sourceMappingURL=extract-documentation-conventions.d.ts.map