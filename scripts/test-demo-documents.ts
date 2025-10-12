import { FractalDocumentAnalyzer } from '../src/parsers/markdown/FractalDocumentAnalyzer';
import { readFileSync, readdirSync, statSync } from 'fs';
import { join } from 'path';

interface TestResult {
  file: string;
  passed: boolean;
  errors: string[];
  warnings: string[];
  relationships: {
    parent: number;
    dependencies: number;
    children: number;
    siblingsBefore: number;
    siblingsAfter: number;
    siblingsRelated: number;
    origin: number;
    implements: number;
    references: number;
  };
}

/**
 * Recursively find all markdown files in a directory
 */
function findMarkdownFiles(dir: string): string[] {
  const files: string[] = [];

  const entries = readdirSync(dir);
  for (const entry of entries) {
    const fullPath = join(dir, entry);
    const stat = statSync(fullPath);

    if (stat.isDirectory()) {
      files.push(...findMarkdownFiles(fullPath));
    } else if (entry.endsWith('.md')) {
      files.push(fullPath);
    }
  }

  return files;
}

/**
 * Test a single fractal document
 */
async function testDocument(filePath: string, analyzer: FractalDocumentAnalyzer): Promise<TestResult> {
  const result: TestResult = {
    file: filePath,
    passed: false,
    errors: [],
    warnings: [],
    relationships: {
      parent: 0,
      dependencies: 0,
      children: 0,
      siblingsBefore: 0,
      siblingsAfter: 0,
      siblingsRelated: 0,
      origin: 0,
      implements: 0,
      references: 0
    }
  };

  try {
    const markdown = readFileSync(filePath, 'utf-8');
    const analysis = await analyzer.analyze(markdown, filePath);

    // Count relationships
    result.relationships.parent = analysis.relationships.parent.length;
    result.relationships.dependencies = analysis.relationships.dependencies.length;
    result.relationships.children = analysis.relationships.children.length;
    result.relationships.siblingsBefore = analysis.relationships.siblingsBefore.length;
    result.relationships.siblingsAfter = analysis.relationships.siblingsAfter.length;
    result.relationships.siblingsRelated = analysis.relationships.siblingsRelated.length;
    result.relationships.origin = analysis.relationships.origin.length;
    result.relationships.implements = analysis.relationships.implements.length;
    result.relationships.references = analysis.relationships.references.length;

    // Check for errors
    if (!analysis.id) {
      result.errors.push('Missing document ID in frontmatter');
    }

    if (!analysis.type) {
      result.errors.push('Missing document type in frontmatter');
    }

    if (!analysis.status) {
      result.errors.push('Missing document status in frontmatter');
    }

    // Validate parent (required for all except root)
    if (!filePath.includes('README.md') && result.relationships.parent === 0) {
      result.errors.push('Missing parent relationship (required for non-root documents)');
    }

    // Collect warnings
    result.warnings = analysis.warnings;

    // Mark as passed if no errors
    result.passed = result.errors.length === 0;

  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    result.errors.push(`Failed to parse document: ${message}`);
  }

  return result;
}

/**
 * Validate relationship network across all documents
 */
function validateRelationshipNetwork(results: TestResult[]): {
  passed: boolean;
  errors: string[];
} {
  const validation = {
    passed: true,
    errors: [] as string[]
  };

  // Expected relationships for demo documents
  const expectedRelationships: Record<string, Partial<Record<keyof TestResult['relationships'], number>>> = {
    'quick-reorder-idea.md': {
      parent: 1, // demos/README.md
      children: 1, // reorder-button-experiment.md
      dependencies: 2, // references
      references: 2, // external references
    },
    'reorder-button-experiment.md': {
      parent: 1, // demos/README.md
      origin: 1, // quick-reorder-idea.md
      dependencies: 2, // testing tool + methodology
      references: 2, // external data
    },
    'quick-reorder-feature.md': {
      parent: 1, // demos/README.md
      dependencies: 5, // experiment + 2 contracts + 2 types
      origin: 1, // quick-reorder-idea.md
      children: 5, // user stories + acceptance criteria
      references: 2, // external resources
    },
    'check-availability-query.md': {
      parent: 1, // demos/README.md
      implements: 2, // actually implements the feature (listed twice)
      dependencies: 3, // type definitions
      children: 2, // pipeline + test suite
      references: 3, // external documentation
    },
    'README.md': {
      children: 4, // all 4 demo documents
      references: 1, // specification document
    }
  };

  // Check each expected relationship
  for (const result of results) {
    const fileName = result.file.split('/').pop() || '';
    const expected = expectedRelationships[fileName];

    if (expected) {
      for (const [relType, count] of Object.entries(expected)) {
        const key = relType as keyof TestResult['relationships'];
        const actual = result.relationships[key];
        if (actual !== count) {
          validation.passed = false;
          validation.errors.push(
            `${fileName}: Expected ${count} ${relType}, got ${actual}`
          );
        }
      }
    }
  }

  return validation;
}

/**
 * Print test results
 */
function printResults(results: TestResult[], networkValidation: { passed: boolean; errors: string[] }) {
  console.log('\n═══════════════════════════════════════════════════════════');
  console.log('  Fractal Document Template System Test Results');
  console.log('═══════════════════════════════════════════════════════════\n');

  let totalPassed = 0;
  let totalFailed = 0;

  for (const result of results) {
    const fileName = result.file.split('/').slice(-2).join('/');
    const status = result.passed ? '✅ PASS' : '❌ FAIL';

    console.log(`${status} ${fileName}`);

    if (result.passed) {
      totalPassed++;
    } else {
      totalFailed++;
    }

    // Show relationship counts
    const rels = result.relationships;
    const totalSiblings = rels.siblingsBefore + rels.siblingsAfter + rels.siblingsRelated;
    const relCounts = [
      rels.parent > 0 ? `Parent: ${rels.parent}` : null,
      rels.dependencies > 0 ? `Dependencies: ${rels.dependencies}` : null,
      rels.children > 0 ? `Children: ${rels.children}` : null,
      totalSiblings > 0 ? `Siblings: ${totalSiblings}` : null,
      rels.origin > 0 ? `Origin: ${rels.origin}` : null,
      rels.implements > 0 ? `Implements: ${rels.implements}` : null,
      rels.references > 0 ? `References: ${rels.references}` : null,
    ].filter(Boolean);

    if (relCounts.length > 0) {
      console.log(`   📊 ${relCounts.join(', ')}`);
    }

    // Show errors
    if (result.errors.length > 0) {
      result.errors.forEach(err => console.log(`   ❌ ${err}`));
    }

    // Show warnings
    if (result.warnings.length > 0) {
      result.warnings.forEach(warn => console.log(`   ⚠️  ${warn}`));
    }

    console.log('');
  }

  // Network validation
  console.log('───────────────────────────────────────────────────────────');
  console.log('Relationship Network Validation');
  console.log('───────────────────────────────────────────────────────────\n');

  if (networkValidation.passed) {
    console.log('✅ All expected relationships validated\n');
  } else {
    console.log('❌ Relationship validation failed:\n');
    networkValidation.errors.forEach(err => console.log(`   ❌ ${err}`));
    console.log('');
  }

  // Summary
  console.log('═══════════════════════════════════════════════════════════');
  console.log(`  Summary: ${totalPassed} passed, ${totalFailed} failed`);
  console.log('═══════════════════════════════════════════════════════════\n');

  return totalFailed === 0 && networkValidation.passed;
}

/**
 * Main test function
 */
async function main() {
  const analyzer = new FractalDocumentAnalyzer();
  const demoDir = './docs/demos';

  console.log('🔍 Finding demo documents...');
  const files = findMarkdownFiles(demoDir);
  console.log(`   Found ${files.length} markdown files\n`);

  console.log('📄 Testing each document...');
  const results: TestResult[] = [];

  for (const file of files) {
    const result = await testDocument(file, analyzer);
    results.push(result);
  }

  // Validate relationship network
  const networkValidation = validateRelationshipNetwork(results);

  // Print results
  const allPassed = printResults(results, networkValidation);

  // Exit with appropriate code
  process.exit(allPassed ? 0 : 1);
}

main().catch(error => {
  console.error('❌ Test execution failed:', error);
  process.exit(1);
});
