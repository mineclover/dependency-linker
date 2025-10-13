#!/usr/bin/env ts-node
/**
 * Fractal Documentation Structure Analysis
 * docs/ 디렉토리의 프랙탈 구조를 분석하고 연결 상태를 검증
 */

import * as fs from "node:fs";
import * as path from "node:path";
import { FractalDocumentAnalyzer } from "../src/parsers/markdown/FractalDocumentAnalyzer";
import type { FractalAnalysisResult } from "../src/parsers/markdown/FractalDocumentAnalyzer";

interface DocumentNode {
  id: string;
  path: string;
  type?: string;
  status?: string;
  parent: string[];
  children: string[];
  dependencies: string[];
  siblings: string[];
  errors: string[];
  warnings: string[];
}

async function findMarkdownFiles(dir: string): Promise<string[]> {
  const results: string[] = [];
  const files = fs.readdirSync(dir);
  
  for (const file of files) {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    
    if (stat.isDirectory()) {
      if (!file.startsWith(".") && file !== "node_modules") {
        results.push(...await findMarkdownFiles(filePath));
      }
    } else if (file.endsWith(".md")) {
      results.push(filePath);
    }
  }
  
  return results;
}

async function analyzeDocument(
  filePath: string,
  analyzer: FractalDocumentAnalyzer
): Promise<DocumentNode> {
  const content = fs.readFileSync(filePath, "utf-8");
  const result: FractalAnalysisResult = await analyzer.analyze(content, filePath);
  
  return {
    id: result.id,
    path: filePath,
    type: result.type,
    status: result.status,
    parent: result.relationships.parent.map(p => p.title),
    children: result.relationships.children.map(c => c.title),
    dependencies: result.relationships.dependencies.map(d => d.title),
    siblings: [
      ...result.relationships.siblingsBefore.map(s => s.title),
      ...result.relationships.siblingsAfter.map(s => s.title),
      ...result.relationships.siblingsRelated.map(s => s.title),
    ],
    errors: result.errors,
    warnings: result.warnings,
  };
}

async function main() {
  console.log("🔍 Analyzing Fractal Documentation Structure...\n");

  // CLI 인자로 디렉토리 지정 가능 (기본값: docs/)
  const targetDir = process.argv[2] || path.join(__dirname, "../docs");
  const docsDir = path.isAbsolute(targetDir) ? targetDir : path.join(__dirname, "..", targetDir);

  console.log(`📁 Target directory: ${path.relative(path.join(__dirname, ".."), docsDir)}\n`);

  const analyzer = new FractalDocumentAnalyzer();
  
  // Find all markdown files
  console.log("📂 Scanning for markdown files...");
  const files = await findMarkdownFiles(docsDir);
  console.log(`   Found ${files.length} markdown files\n`);
  
  // Analyze each document
  console.log("📖 Analyzing documents...");
  const docs = new Map<string, DocumentNode>();
  let errorCount = 0;
  let warningCount = 0;
  
  for (const file of files) {
    try {
      const doc = await analyzeDocument(file, analyzer);
      docs.set(file, doc);
      errorCount += doc.errors.length;
      warningCount += doc.warnings.length;
      
      if (doc.errors.length > 0) {
        console.log(`   ❌ ${path.relative(docsDir, file)}: ${doc.errors[0]}`);
      }
    } catch (error) {
      console.log(`   ⚠️  Failed to parse: ${path.relative(docsDir, file)}`);
      errorCount++;
    }
  }

  console.log(`   Completed with ${errorCount} errors, ${warningCount} warnings\n`);
  
  // Calculate statistics
  console.log("📊 Document Statistics:");
  console.log(`  Total Documents: ${docs.size}`);

  const byType: Record<string, number> = {};
  const byStatus: Record<string, number> = {};
  const orphans: string[] = [];
  const roots: string[] = [];

  for (const doc of docs.values()) {
    if (doc.type) byType[doc.type] = (byType[doc.type] || 0) + 1;
    if (doc.status) byStatus[doc.status] = (byStatus[doc.status] || 0) + 1;

    if (doc.parent.length === 0 && doc.children.length === 0) {
      orphans.push(doc.id);
    } else if (doc.parent.length === 0) {
      roots.push(doc.id);
    }
  }

  console.log("  By Type:");
  for (const [type, count] of Object.entries(byType)) {
    console.log(`    - ${type}: ${count}`);
  }

  console.log("  By Status:");
  for (const [status, count] of Object.entries(byStatus)) {
    console.log(`    - ${status}: ${count}`);
  }

  console.log(`\n🔗 Connectivity:`);
  console.log(`  Root Documents: ${roots.length}`);
  console.log(`  Orphaned Documents: ${orphans.length}`);

  if (orphans.length > 0) {
    console.log("  ⚠️  Orphaned:");
    orphans.forEach(id => console.log(`    - ${id}`));
  }
  
  // Calculate average children
  const childCounts = Array.from(docs.values()).map(d => d.children.length);
  const avgChildren = childCounts.reduce((a, b) => a + b, 0) / childCounts.length;
  
  // Fractal Dimension: D = log(N) / log(S)
  const fractalDim = avgChildren > 0 ? Math.log(avgChildren) / Math.log(2) : 0;

  console.log(`\n📐 Fractal Metrics:`);
  console.log(`  Average Children: ${avgChildren.toFixed(2)}`);
  console.log(`  Fractal Dimension: ${fractalDim.toFixed(3)}`);

  if (fractalDim >= 1.5 && fractalDim <= 2.0) {
    console.log("  ✅ Optimal range (1.5 - 2.0)");
  } else if (fractalDim > 2.5) {
    console.log("  ⚠️  Too complex (> 2.5)");
  } else {
    console.log("  ⚠️  Too linear (< 1.5)");
  }

  console.log();
}

main().catch(error => {
  console.error("❌ Analysis failed:", error);
  process.exit(1);
});
