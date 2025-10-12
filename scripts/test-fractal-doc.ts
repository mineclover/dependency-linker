import { FractalDocumentAnalyzer } from '../src/parsers/markdown/FractalDocumentAnalyzer';
import { readFileSync } from 'fs';

async function test() {
  const analyzer = new FractalDocumentAnalyzer();
  const markdown = readFileSync('./docs/07-specifications/fractal-document-structure.md', 'utf-8');
  
  const result = await analyzer.analyze(markdown, './docs/07-specifications/fractal-document-structure.md');
  
  console.log('\n📄 Document Analysis Result\n');
  console.log(`ID: ${result.id}`);
  console.log(`Type: ${result.type}`);
  console.log(`Status: ${result.status}`);
  console.log('\n📊 Relationships:\n');
  console.log(`Parent: ${result.relationships.parent.length}`);
  console.log(`Dependencies: ${result.relationships.dependencies.length}`);
  console.log(`Children: ${result.relationships.children.length}`);
  console.log(`References: ${result.relationships.references.length}`);
  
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
