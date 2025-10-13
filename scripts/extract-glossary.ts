#!/usr/bin/env ts-node
/**
 * Glossary Extraction & Concept Compression
 * 개념 추출, 빈도 분석, 유사 개념 그룹화, 용어집 생성
 */

import * as fs from "node:fs";
import * as path from "node:path";
import { FractalDocumentAnalyzer } from "../src/parsers/markdown/FractalDocumentAnalyzer";
import type { FractalAnalysisResult } from "../src/parsers/markdown/FractalDocumentAnalyzer";

interface ConceptFrequency {
  concept: string;
  frequency: number;
  documents: string[];
  contexts: string[]; // 나타난 문맥 (헤딩 또는 문단)
}

interface ConceptGroup {
  canonical: string; // 대표 용어
  variants: string[]; // 변형들 (한영, 동의어)
  totalFrequency: number;
  documents: Set<string>;
  definition?: string; // 자동 추출된 정의
}

interface GlossaryEntry {
  term: string;
  variants: string[];
  frequency: number;
  documents: number;
  definition: string;
  category: string;
}

class GlossaryExtractor {
  private analyzer = new FractalDocumentAnalyzer();
  private conceptFrequency: Map<string, ConceptFrequency> = new Map();
  private conceptGroups: ConceptGroup[] = [];

  async analyzeDirectory(dir: string): Promise<void> {
    const files = await this.findMarkdownFiles(dir);
    console.log(`📂 Found ${files.length} markdown files\n`);

    // Phase 1: Extract concepts with frequency
    console.log("📖 Phase 1: Extracting concepts and frequency...");
    for (const file of files) {
      await this.extractConceptsWithContext(file);
    }

    console.log(`\n✅ Extracted ${this.conceptFrequency.size} unique concepts\n`);

    // Phase 2: Group similar concepts
    console.log("🔗 Phase 2: Grouping similar concepts...");
    this.groupSimilarConcepts();

    console.log(`\n✅ Created ${this.conceptGroups.length} concept groups\n`);

    // Phase 3: Generate glossary
    console.log("📚 Phase 3: Generating glossary...");
    this.generateGlossary();

    // Phase 4: Export reports
    console.log("\n📊 Phase 4: Exporting reports...");
    this.exportReports();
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

  private async extractConceptsWithContext(filePath: string): Promise<void> {
    const content = fs.readFileSync(filePath, "utf-8");
    const shortPath = this.shortenPath(filePath);

    // Extract keywords from headings with context
    const headingRegex = /^#{1,6}\s+(.+?)(?:\s+#[\w.-]+)*$/gm;
    let match;

    while ((match = headingRegex.exec(content)) !== null) {
      const heading = match[1].trim();
      const metaHeadings = ["Parent", "Children", "Dependencies", "Siblings", "Origin", "Implements", "References"];
      const isMetaHeading = metaHeadings.some(meta => heading.startsWith(meta));

      if (!isMetaHeading && !heading.startsWith("#")) {
        // Extract words from heading
        const words = heading.toLowerCase()
          .replace(/[^\w\s가-힣]/g, " ")
          .split(/\s+/)
          .filter(w => w.length > 2);

        for (const word of words) {
          this.addConcept(word, shortPath, heading);
        }
      }
    }

    // Extract from bold text
    const boldRegex = /\*\*([^*\n]+)\*\*|__([^_\n]+)__/g;
    while ((match = boldRegex.exec(content)) !== null) {
      const term = (match[1] || match[2]).trim();
      if (term.length > 2 && term.length < 40 && !term.includes(":")) {
        const words = term.toLowerCase()
          .replace(/[^\w\s가-힣]/g, " ")
          .split(/\s+/)
          .filter(w => w.length > 2);

        for (const word of words) {
          // Find surrounding context (up to 100 chars before and after)
          const index = match.index;
          const contextStart = Math.max(0, index - 100);
          const contextEnd = Math.min(content.length, index + 100);
          const context = content.substring(contextStart, contextEnd).replace(/\n/g, " ");

          this.addConcept(word, shortPath, context);
        }
      }
    }
  }

  private addConcept(concept: string, document: string, context: string): void {
    if (!this.conceptFrequency.has(concept)) {
      this.conceptFrequency.set(concept, {
        concept,
        frequency: 0,
        documents: [],
        contexts: []
      });
    }

    const entry = this.conceptFrequency.get(concept)!;
    entry.frequency++;

    if (!entry.documents.includes(document)) {
      entry.documents.push(document);
    }

    // Store unique contexts (max 3)
    if (entry.contexts.length < 3 && !entry.contexts.some(c => c.includes(context.substring(0, 50)))) {
      entry.contexts.push(context);
    }
  }

  private groupSimilarConcepts(): void {
    const concepts = Array.from(this.conceptFrequency.values())
      .sort((a, b) => b.frequency - a.frequency);

    // Korean-English pairs
    const korEngPairs: { [key: string]: string } = {
      "프랙탈": "fractal",
      "문서": "document",
      "구조": "structure",
      "시스템": "system",
      "분석": "analysis",
      "파서": "parser",
      "쿼리": "query",
      "타입": "type",
      "노드": "node",
      "관계": "relationship",
      "의존성": "dependency",
      "네임스페이스": "namespace",
      "설정": "config",
      "가이드": "guide",
      "예제": "example",
      "참조": "reference",
      "구현": "implementation",
      "인터페이스": "interface",
      "컨텍스트": "context",
      "결과": "result"
    };

    // Synonyms
    const synonymGroups: string[][] = [
      ["documentation", "docs", "문서"],
      ["configuration", "config", "설정"],
      ["example", "sample", "예제"],
      ["reference", "ref", "참조"],
      ["implementation", "impl", "구현"],
      ["interface", "api", "인터페이스"],
      ["analysis", "analyze", "분석"],
      ["structure", "구조"],
      ["system", "시스템"],
      ["parser", "파서"],
      ["query", "쿼리"],
      ["type", "타입"],
      ["node", "노드"],
      ["relationship", "relation", "관계"],
      ["dependency", "의존성"],
      ["namespace", "네임스페이스"],
      ["guide", "가이드"],
      ["context", "ctx", "컨텍스트"],
      ["result", "output", "결과"]
    ];

    const grouped = new Set<string>();

    // Group by synonym sets
    for (const synonyms of synonymGroups) {
      const variants: string[] = [];
      let totalFreq = 0;
      const allDocs = new Set<string>();
      let canonicalTerm = "";
      let maxFreq = 0;

      for (const synonym of synonyms) {
        const entry = this.conceptFrequency.get(synonym);
        if (entry) {
          variants.push(synonym);
          totalFreq += entry.frequency;
          entry.documents.forEach(d => allDocs.add(d));
          grouped.add(synonym);

          if (entry.frequency > maxFreq) {
            maxFreq = entry.frequency;
            canonicalTerm = synonym;
          }
        }
      }

      if (variants.length > 0) {
        this.conceptGroups.push({
          canonical: canonicalTerm || variants[0],
          variants,
          totalFrequency: totalFreq,
          documents: allDocs
        });
      }
    }

    // Group remaining high-frequency concepts (frequency >= 5)
    for (const entry of concepts) {
      if (!grouped.has(entry.concept) && entry.frequency >= 5) {
        this.conceptGroups.push({
          canonical: entry.concept,
          variants: [entry.concept],
          totalFrequency: entry.frequency,
          documents: new Set(entry.documents)
        });
      }
    }

    // Sort by total frequency
    this.conceptGroups.sort((a, b) => b.totalFrequency - a.totalFrequency);
  }

  private generateGlossary(): void {
    const glossaryEntries: GlossaryEntry[] = [];

    for (const group of this.conceptGroups) {
      // Try to extract definition from contexts
      const allContexts: string[] = [];
      for (const variant of group.variants) {
        const entry = this.conceptFrequency.get(variant);
        if (entry) {
          allContexts.push(...entry.contexts);
        }
      }

      // Simple heuristic: look for patterns like "X is...", "X: ...", "X (definition)"
      let definition = this.extractDefinition(group.canonical, allContexts);
      if (!definition) {
        definition = `Appears in ${group.documents.size} documents with ${group.totalFrequency} mentions.`;
      }

      glossaryEntries.push({
        term: group.canonical,
        variants: group.variants.filter(v => v !== group.canonical),
        frequency: group.totalFrequency,
        documents: group.documents.size,
        definition,
        category: this.categorize(group.canonical)
      });
    }

    this.writeGlossaryMarkdown(glossaryEntries);
  }

  private extractDefinition(term: string, contexts: string[]): string {
    for (const context of contexts) {
      // Pattern: "term is ..." or "term: ..."
      const patterns = [
        new RegExp(`${term}\\s+is\\s+([^.]+)`, 'i'),
        new RegExp(`${term}\\s*:\\s*([^.]+)`, 'i'),
        new RegExp(`${term}\\s*\\(([^)]+)\\)`, 'i')
      ];

      for (const pattern of patterns) {
        const match = context.match(pattern);
        if (match && match[1]) {
          return match[1].trim().substring(0, 200); // Limit to 200 chars
        }
      }
    }

    return "";
  }

  private categorize(term: string): string {
    const categories = {
      "Architecture": ["system", "structure", "architecture", "시스템", "구조", "아키텍처", "pipeline", "파이프라인"],
      "Analysis": ["analysis", "query", "search", "분석", "쿼리", "검색", "inference", "추론"],
      "Documentation": ["documentation", "docs", "guide", "문서", "가이드", "reference", "참조"],
      "Parser": ["parser", "ast", "tree", "파서", "트리", "parsing", "파싱"],
      "Data Types": ["type", "node", "edge", "타입", "노드", "엣지", "relationship", "관계"],
      "Configuration": ["config", "namespace", "설정", "네임스페이스", "option", "옵션"],
      "Development": ["implementation", "interface", "api", "구현", "인터페이스", "code", "코드"]
    };

    for (const [category, keywords] of Object.entries(categories)) {
      if (keywords.some(kw => term.toLowerCase().includes(kw) || kw.includes(term.toLowerCase()))) {
        return category;
      }
    }

    return "General";
  }

  private writeGlossaryMarkdown(entries: GlossaryEntry[]): void {
    const glossaryPath = "docs/GLOSSARY.md";

    let content = `# Glossary

**Generated**: ${new Date().toISOString().split('T')[0]}
**Total Terms**: ${entries.length}

This glossary contains key concepts extracted from the documentation with their frequencies and definitions.

`;

    // Group by category
    const byCategory = new Map<string, GlossaryEntry[]>();
    for (const entry of entries) {
      if (!byCategory.has(entry.category)) {
        byCategory.set(entry.category, []);
      }
      byCategory.get(entry.category)!.push(entry);
    }

    // Sort categories
    const sortedCategories = Array.from(byCategory.keys()).sort();

    for (const category of sortedCategories) {
      const categoryEntries = byCategory.get(category)!;
      content += `## ${category}\n\n`;

      for (const entry of categoryEntries) {
        content += `### ${entry.term}\n\n`;

        if (entry.variants.length > 0) {
          content += `**Also known as**: ${entry.variants.join(", ")}\n\n`;
        }

        content += `**Usage**: ${entry.frequency} mentions across ${entry.documents} documents\n\n`;
        content += `${entry.definition}\n\n`;
        content += `---\n\n`;
      }
    }

    fs.writeFileSync(glossaryPath, content);
    console.log(`\n📚 Glossary written to: ${glossaryPath}`);
  }

  private exportReports(): void {
    // Export concept frequency report
    const freqReport = {
      timestamp: new Date().toISOString(),
      totalConcepts: this.conceptFrequency.size,
      totalGroups: this.conceptGroups.length,
      topConcepts: Array.from(this.conceptFrequency.values())
        .sort((a, b) => b.frequency - a.frequency)
        .slice(0, 100)
        .map(c => ({
          concept: c.concept,
          frequency: c.frequency,
          documents: c.documents.length
        })),
      groups: this.conceptGroups.map(g => ({
        canonical: g.canonical,
        variants: g.variants,
        frequency: g.totalFrequency,
        documents: g.documents.size
      }))
    };

    fs.writeFileSync("claudedocs/concept-frequency-report.json", JSON.stringify(freqReport, null, 2));
    console.log(`📊 Concept frequency report: claudedocs/concept-frequency-report.json`);

    // Export compression suggestions
    const compressionReport = {
      timestamp: new Date().toISOString(),
      totalGroups: this.conceptGroups.length,
      potentialCompression: this.conceptGroups.filter(g => g.variants.length > 1).length,
      suggestions: this.conceptGroups
        .filter(g => g.variants.length > 1)
        .map(g => ({
          canonical: g.canonical,
          compress: g.variants.filter(v => v !== g.canonical),
          impact: `${g.totalFrequency} mentions in ${g.documents.size} docs`
        }))
    };

    fs.writeFileSync("claudedocs/concept-compression-suggestions.json", JSON.stringify(compressionReport, null, 2));
    console.log(`🗜️  Compression suggestions: claudedocs/concept-compression-suggestions.json`);
  }

  private shortenPath(filePath: string): string {
    return filePath.replace(process.cwd() + "/", "");
  }
}

// Main execution
async function main() {
  const extractor = new GlossaryExtractor();
  const targetDir = process.argv[2] || "docs/fractal";

  console.log("📚 Glossary Extraction & Concept Compression");
  console.log("════════════════════════════════════════════\n");
  console.log(`Target: ${targetDir}\n`);

  await extractor.analyzeDirectory(targetDir);

  console.log("\n✅ Glossary extraction complete!");
}

main().catch(console.error);
