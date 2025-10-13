#!/usr/bin/env ts-node
/**
 * Concept Propagation Analysis
 * 프랙탈 문서에서 상위 개념이 하위로 올바르게 전파되는지 분석
 */

import * as fs from "node:fs";
import * as path from "node:path";
import { FractalDocumentAnalyzer } from "../src/parsers/markdown/FractalDocumentAnalyzer";
import type { FractalAnalysisResult } from "../src/parsers/markdown/FractalDocumentAnalyzer";

interface DocumentConcepts {
  id: string;
  path: string;
  type?: string;
  status?: string;

  // 개념 추출
  concepts: {
    keywords: string[];      // 키워드 (헤딩, 강조 텍스트)
    tags: string[];          // 명시적 태그
    categories: string[];    // 카테고리 (섹션 헤딩)
    domain: string;          // 도메인 (path 기반)
  };

  // 관계
  parent: string[];
  children: string[];

  // 전파 분석
  propagation: {
    inherited: string[];     // 상위에서 상속받은 개념
    introduced: string[];    // 새로 도입된 개념
    missing: string[];       // 상위에 있지만 누락된 개념
    inconsistent: string[];  // 불일치하는 개념
  };
}

interface PropagationIssue {
  type: "missing" | "inconsistent" | "orphaned";
  document: string;
  concept: string;
  expected: string;
  actual: string;
  severity: "error" | "warning";
  suggestion: string;
}

class ConceptPropagationAnalyzer {
  private documents: Map<string, DocumentConcepts> = new Map();
  private analyzer = new FractalDocumentAnalyzer();

  async analyzeDirectory(dir: string): Promise<void> {
    const files = await this.findMarkdownFiles(dir);
    console.log(`📂 Found ${files.length} markdown files\n`);

    // Phase 1: Extract concepts from all documents
    console.log("📖 Phase 1: Extracting concepts...");
    for (const file of files) {
      await this.extractConcepts(file);
    }

    // Phase 2: Analyze propagation
    console.log("\n🔍 Phase 2: Analyzing propagation...");
    const issues = this.analyzePropagation();

    // Phase 3: Report
    console.log("\n📊 Phase 3: Generating report...\n");
    this.generateReport(issues);
  }

  private async findMarkdownFiles(dir: string): Promise<string[]> {
    const results: string[] = [];
    const files = fs.readdirSync(dir);

    for (const file of files) {
      const filePath = path.join(dir, file);
      const stat = fs.statSync(filePath);

      if (stat.isDirectory()) {
        if (!file.startsWith(".") && file !== "node_modules") {
          results.push(...await this.findMarkdownFiles(filePath));
        }
      } else if (file.endsWith(".md")) {
        results.push(filePath);
      }
    }

    return results;
  }

  private async extractConcepts(filePath: string): Promise<void> {
    const content = fs.readFileSync(filePath, "utf-8");
    const result: FractalAnalysisResult = await this.analyzer.analyze(content, filePath);

    // Normalize parent/children paths to match document keys (relative paths)
    const normalizePathToRelative = (absolutePath: string): string => {
      // If path is already relative (doesn't start with /), return as-is
      if (!absolutePath.startsWith('/')) {
        return absolutePath;
      }

      // Resolve to absolute path from current file location
      const fromDir = path.dirname(filePath);
      const resolvedPath = path.resolve(fromDir, absolutePath);

      // Convert absolute path to relative from cwd
      const cwd = process.cwd();
      if (resolvedPath.startsWith(cwd + path.sep)) {
        return path.relative(cwd, resolvedPath);
      }

      return resolvedPath;
    };

    // Extract basic info
    const doc: DocumentConcepts = {
      id: result.id || path.basename(filePath, ".md"),
      path: filePath,
      type: result.type,
      status: result.status,
      concepts: {
        keywords: [],
        tags: [],
        categories: [],
        domain: this.extractDomain(filePath)
      },
      parent: result.relationships.parent.map(p => normalizePathToRelative(p.path)),
      children: result.relationships.children.map(c => normalizePathToRelative(c.path)),
      propagation: {
        inherited: [],
        introduced: [],
        missing: [],
        inconsistent: []
      }
    };

    // Extract concepts from content
    this.extractKeywords(content, doc.concepts);
    this.extractCategories(content, doc.concepts);
    this.extractTags(result.id, doc.concepts);

    this.documents.set(filePath, doc);
  }

  private extractDomain(filePath: string): string {
    // Extract domain from path: docs/fractal/guides/features -> guides/features
    const parts = filePath.split(path.sep);
    const fractalIndex = parts.indexOf("fractal");

    if (fractalIndex >= 0 && fractalIndex + 1 < parts.length) {
      // Get everything after fractal/, excluding filename
      const domainParts = parts.slice(fractalIndex + 1, -1); // -1 to exclude filename
      return domainParts.join("/") || "root";
    }

    return "unknown";
  }

  private extractKeywords(content: string, concepts: DocumentConcepts["concepts"]): void {
    // Extract from headings (# Heading)
    const headingRegex = /^#{1,6}\s+(.+?)(?:\s+#[\w.-]+)*$/gm;
    let match;

    while ((match = headingRegex.exec(content)) !== null) {
      const heading = match[1].trim();
      // Skip meta headings and tags
      const metaHeadings = ["Parent", "Children", "Dependencies", "Siblings", "Origin", "Implements", "References"];
      const isMetaHeading = metaHeadings.some(meta => heading.startsWith(meta));

      if (!isMetaHeading && !heading.startsWith("#")) {
        // Normalize and add significant words
        const words = heading.toLowerCase()
          .replace(/[^\w\s가-힣]/g, " ")
          .split(/\s+/)
          .filter(w => w.length > 2);

        concepts.keywords.push(...words);
      }
    }

    // Extract from bold/emphasis (**term**, __term__)
    const boldRegex = /\*\*([^*\n]+)\*\*|__([^_\n]+)__/g;
    while ((match = boldRegex.exec(content)) !== null) {
      const term = (match[1] || match[2]).trim();
      if (term.length > 2 && term.length < 40 && !term.includes(":")) {
        const words = term.toLowerCase()
          .replace(/[^\w\s가-힣]/g, " ")
          .split(/\s+/)
          .filter(w => w.length > 2);

        concepts.keywords.push(...words);
      }
    }

    // Deduplicate keywords
    concepts.keywords = Array.from(new Set(concepts.keywords));
  }

  private extractCategories(content: string, concepts: DocumentConcepts["concepts"]): void {
    // Extract section categories (## 카테고리)
    const sectionRegex = /^##\s+(.+?)$/gm;
    let match;

    while ((match = sectionRegex.exec(content)) !== null) {
      const section = match[1].trim();
      concepts.categories.push(section.toLowerCase());
    }
  }

  private extractTags(id: string, concepts: DocumentConcepts["concepts"]): void {
    // Extract tags from ID path (fractal/guides/features/namespace)
    const parts = id.split("/");
    concepts.tags = parts.filter(p => p.length > 0);
  }

  private analyzePropagation(): PropagationIssue[] {
    const issues: PropagationIssue[] = [];

    for (const [filePath, doc] of this.documents.entries()) {
      // Skip if no parent
      if (doc.parent.length === 0) {
        continue;
      }

      // Parent path is already normalized and stored
      const parentPath = doc.parent[0];
      const parent = this.documents.get(parentPath);

      if (!parent) {
        continue; // Parent not in analyzed set
      }

      // Analyze propagation
      this.checkConceptInheritance(doc, parent, issues);
      this.checkDomainConsistency(doc, parent, issues);
      this.checkKeywordPropagation(doc, parent, issues);
    }

    return issues;
  }

  private checkConceptInheritance(
    doc: DocumentConcepts,
    parent: DocumentConcepts,
    issues: PropagationIssue[]
  ): void {
    // Parent의 핵심 개념이 child에 있어야 함
    const parentKeywords = new Set(parent.concepts.keywords.slice(0, 10)); // Top 10 keywords
    const childKeywords = new Set(doc.concepts.keywords);

    for (const keyword of parentKeywords) {
      if (!childKeywords.has(keyword)) {
        doc.propagation.missing.push(keyword);

        issues.push({
          type: "missing",
          document: doc.path,
          concept: keyword,
          expected: `Inherit from parent: ${parent.path}`,
          actual: "Not found in document",
          severity: "warning",
          suggestion: `Consider mentioning "${keyword}" to maintain conceptual consistency`
        });
      } else {
        doc.propagation.inherited.push(keyword);
      }
    }

    // Track introduced concepts
    for (const keyword of childKeywords) {
      if (!parentKeywords.has(keyword)) {
        doc.propagation.introduced.push(keyword);
      }
    }
  }

  private checkDomainConsistency(
    doc: DocumentConcepts,
    parent: DocumentConcepts,
    issues: PropagationIssue[]
  ): void {
    // Domain should be consistent or child should be more specific
    if (doc.concepts.domain === parent.concepts.domain) {
      return; // Same domain is OK
    }

    const parentDomain = parent.concepts.domain;
    const childDomain = doc.concepts.domain;

    // Special case: root can have any top-level children
    if (parentDomain === "root") {
      return; // root → api, root → guides, etc. are all valid
    }

    // Check if child is a valid subdomain of parent
    // Allow: features → features/namespace (child starts with parent/)
    // Disallow: features → systems (completely different domain)
    if (!childDomain.startsWith(parentDomain + "/") && childDomain !== parentDomain) {
      issues.push({
        type: "inconsistent",
        document: doc.path,
        concept: "domain",
        expected: parentDomain,
        actual: childDomain,
        severity: "error",
        suggestion: `Domain mismatch: parent is "${parentDomain}" but child is "${childDomain}"`
      });
    }
  }

  private checkKeywordPropagation(
    doc: DocumentConcepts,
    parent: DocumentConcepts,
    issues: PropagationIssue[]
  ): void {
    // Check if type/status is consistent
    if (parent.type === "catalog" && doc.type !== "guide" && doc.type !== "reference") {
      issues.push({
        type: "inconsistent",
        document: doc.path,
        concept: "type",
        expected: "guide or reference (child of catalog)",
        actual: doc.type || "unknown",
        severity: "warning",
        suggestion: "Children of catalog should be guide or reference"
      });
    }
  }

  private resolveRelativePath(fromPath: string, toPath: string): string {
    const fromDir = path.dirname(fromPath);
    return path.resolve(fromDir, toPath);
  }

  private generateReport(issues: PropagationIssue[]): void {
    console.log("═══════════════════════════════════════════════════════");
    console.log("         CONCEPT PROPAGATION ANALYSIS REPORT");
    console.log("═══════════════════════════════════════════════════════\n");

    // Summary
    const errors = issues.filter(i => i.severity === "error");
    const warnings = issues.filter(i => i.severity === "warning");

    console.log("📊 Summary:");
    console.log(`  Total Documents: ${this.documents.size}`);
    console.log(`  Total Issues: ${issues.length}`);
    console.log(`  Errors: ${errors.length} ❌`);
    console.log(`  Warnings: ${warnings.length} ⚠️\n`);

    // Group by type
    const byType = {
      missing: issues.filter(i => i.type === "missing"),
      inconsistent: issues.filter(i => i.type === "inconsistent"),
      orphaned: issues.filter(i => i.type === "orphaned")
    };

    console.log("📋 Issues by Type:");
    console.log(`  Missing Concepts: ${byType.missing.length}`);
    console.log(`  Inconsistent Concepts: ${byType.inconsistent.length}`);
    console.log(`  Orphaned Concepts: ${byType.orphaned.length}\n`);

    // Top issues
    if (errors.length > 0) {
      console.log("❌ ERRORS (Top 10):");
      errors.slice(0, 10).forEach(issue => {
        console.log(`\n  📄 ${this.shortenPath(issue.document)}`);
        console.log(`     Concept: ${issue.concept}`);
        console.log(`     Expected: ${issue.expected}`);
        console.log(`     Actual: ${issue.actual}`);
        console.log(`     💡 ${issue.suggestion}`);
      });
      console.log();
    }

    if (warnings.length > 0) {
      console.log(`⚠️  WARNINGS: ${warnings.length} (showing top 5):`);
      warnings.slice(0, 5).forEach(issue => {
        console.log(`\n  📄 ${this.shortenPath(issue.document)}`);
        console.log(`     Concept: ${issue.concept}`);
        console.log(`     💡 ${issue.suggestion}`);
      });
      console.log();
    }

    // Propagation stats
    this.generatePropagationStats();

    // Export detailed report
    this.exportDetailedReport(issues);
  }

  private generatePropagationStats(): void {
    console.log("\n📈 Propagation Statistics:");

    let totalInherited = 0;
    let totalIntroduced = 0;
    let totalMissing = 0;

    for (const doc of this.documents.values()) {
      totalInherited += doc.propagation.inherited.length;
      totalIntroduced += doc.propagation.introduced.length;
      totalMissing += doc.propagation.missing.length;
    }

    console.log(`  Inherited Concepts: ${totalInherited}`);
    console.log(`  New Concepts: ${totalIntroduced}`);
    console.log(`  Missing Concepts: ${totalMissing}`);

    const inheritanceRate = totalInherited / (totalInherited + totalMissing) * 100;
    console.log(`  Inheritance Rate: ${inheritanceRate.toFixed(1)}%`);

    if (inheritanceRate < 70) {
      console.log("  ⚠️  Low inheritance rate - concepts not propagating well");
    } else if (inheritanceRate > 90) {
      console.log("  ✅ Good inheritance rate - concepts propagating well");
    }
  }

  private exportDetailedReport(issues: PropagationIssue[]): void {
    const reportPath = "claudedocs/concept-propagation-report.json";

    const report = {
      timestamp: new Date().toISOString(),
      summary: {
        totalDocuments: this.documents.size,
        totalIssues: issues.length,
        errors: issues.filter(i => i.severity === "error").length,
        warnings: issues.filter(i => i.severity === "warning").length
      },
      issues: issues,
      documents: Array.from(this.documents.values()).map(doc => ({
        path: this.shortenPath(doc.path),
        id: doc.id,
        type: doc.type,
        domain: doc.concepts.domain,
        propagation: {
          inherited: doc.propagation.inherited.length,
          introduced: doc.propagation.introduced.length,
          missing: doc.propagation.missing.length
        }
      }))
    };

    fs.writeFileSync(reportPath, JSON.stringify(report, null, 2));
    console.log(`\n📄 Detailed report exported to: ${reportPath}`);
  }

  private shortenPath(filePath: string): string {
    return filePath.replace(process.cwd() + "/", "");
  }
}

// Main execution
async function main() {
  const analyzer = new ConceptPropagationAnalyzer();
  const targetDir = process.argv[2] || "docs/fractal";

  console.log("🔍 Concept Propagation Analysis");
  console.log("════════════════════════════════\n");
  console.log(`Target: ${targetDir}\n`);

  await analyzer.analyzeDirectory(targetDir);
}

main().catch(console.error);
