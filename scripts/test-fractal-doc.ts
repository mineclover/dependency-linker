import { FractalDocumentAnalyzer } from '../src/parsers/markdown/FractalDocumentAnalyzer';
import { readFileSync } from 'fs';

async function test() {
  // Get file path from command line args
  const filePath = process.argv[2] || './docs/07-specifications/fractal-document-structure.md';
  const analyzer = new FractalDocumentAnalyzer();
  const markdown = readFileSync(filePath, 'utf-8');

  const result = await analyzer.analyze(markdown, filePath);

  console.log('\n📄 Document Analysis Result\n');
  console.log(`ID: ${result.id}`);
  console.log(`Type: ${result.type}`);
  console.log(`Status: ${result.status}`);
  console.log('\n📊 Relationships:\n');
  console.log(`Parent: ${result.relationships.parent.length}`);
  console.log(`Dependencies: ${result.relationships.dependencies.length}`);
  console.log(`Children: ${result.relationships.children.length}`);
  console.log(`References: ${result.relationships.references.length}`);
  console.log(`Specifications: ${result.relationships.specifications.length}`);
  console.log(`UseCases: ${result.relationships.useCases.length}`);
  console.log(`Requirements: ${result.relationships.requirements.length}`);
  console.log(`API: ${result.relationships.api.length}`);

  if (result.warnings.length > 0) {
    console.log('\n⚠️  Warnings:');
    result.warnings.forEach((w: string) => console.log(`  - ${w}`));
  }

  if (result.errors.length > 0) {
    console.log('\n❌ Errors:');
    result.errors.forEach((e: string) => console.log(`  - ${e}`));
  }

  console.log('\n📋 Visualization:\n');
  console.log(analyzer.visualizeRelationships(result));
}

test().catch(console.error);
