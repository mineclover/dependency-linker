/**
 * Glossary Term Parsing Test
 * glossary 네임스페이스가 잘 파싱되는지 테스트
 */

import { readFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { FractalDocumentAnalyzer } from '../src/parsers/markdown/FractalDocumentAnalyzer';

interface GlossaryFrontmatter {
  id: string;
  type: string;
  glossary?: {
    nature: 'concept' | 'code' | 'rule';
    domain: 'core' | 'tag' | 'parser' | 'validation' | 'metadata';
    importance: 'essential' | 'important' | 'reference';
    aliases: string[];
  };
}

async function findGlossaryFiles(dir: string): Promise<string[]> {
  const files: string[] = [];
  
  async function scan(currentDir: string) {
    const entries = await readdir(currentDir, { withFileTypes: true });
    
    for (const entry of entries) {
      const fullPath = join(currentDir, entry.name);
      
      if (entry.isDirectory()) {
        await scan(fullPath);
      } else if (entry.isFile() && entry.name.endsWith('.md') && entry.name !== 'README.md') {
        files.push(fullPath);
      }
    }
  }
  
  await scan(dir);
  return files;
}

async function testGlossaryParsing() {
  const analyzer = new FractalDocumentAnalyzer();
  const glossaryDir = join(process.cwd(), 'docs/nextFractal/glossary');
  
  console.log('🔍 Scanning glossary directory...\n');
  
  const files = await findGlossaryFiles(glossaryDir);
  console.log(`Found ${files.length} glossary term files\n`);
  
  let successCount = 0;
  let failCount = 0;
  const issues: string[] = [];
  
  // 통계
  const stats = {
    nature: { concept: 0, code: 0, rule: 0 },
    domain: { core: 0, tag: 0, parser: 0, validation: 0, metadata: 0 },
    importance: { essential: 0, important: 0, reference: 0 },
  };
  
  for (const file of files) {
    const relativePath = file.replace(process.cwd() + '/', '');
    const content = await readFile(file, 'utf-8');
    
    try {
      const result = await analyzer.analyze(content, file);
      
      // Frontmatter에서 glossary 추출
      const frontmatterMatch = content.match(/^---\s*\n([\s\S]*?)\n---/);
      if (!frontmatterMatch) {
        issues.push(`${relativePath}: No frontmatter found`);
        failCount++;
        continue;
      }
      
      // YAML 파싱 (간단히 js-yaml 사용)
      const yaml = require('js-yaml');
      const frontmatter = yaml.load(frontmatterMatch[1]) as GlossaryFrontmatter;
      
      // glossary 네임스페이스 확인
      if (!frontmatter.glossary) {
        issues.push(`${relativePath}: Missing 'glossary' namespace`);
        failCount++;
        continue;
      }
      
      // 필수 필드 확인
      const { nature, domain, importance, aliases } = frontmatter.glossary;
      
      if (!nature) {
        issues.push(`${relativePath}: Missing 'glossary.nature'`);
        failCount++;
        continue;
      }
      
      if (!domain) {
        issues.push(`${relativePath}: Missing 'glossary.domain'`);
        failCount++;
        continue;
      }
      
      if (!importance) {
        issues.push(`${relativePath}: Missing 'glossary.importance'`);
        failCount++;
        continue;
      }
      
      if (!aliases || !Array.isArray(aliases) || aliases.length === 0) {
        issues.push(`${relativePath}: Missing or empty 'glossary.aliases'`);
        failCount++;
        continue;
      }
      
      // 통계 수집
      stats.nature[nature]++;
      stats.domain[domain]++;
      stats.importance[importance]++;
      
      successCount++;
      console.log(`✅ ${relativePath}`);
      console.log(`   nature: ${nature}, domain: ${domain}, importance: ${importance}`);
      console.log(`   aliases: ${aliases.length} (${aliases[0]})`);
      console.log(`   relationships: ${Object.values(result.relationships).flat().length} items`);
      
    } catch (error: any) {
      issues.push(`${relativePath}: Parse error - ${error.message}`);
      failCount++;
      console.log(`❌ ${relativePath}: ${error.message}`);
    }
  }
  
  console.log('\n' + '='.repeat(60));
  console.log('📊 RESULTS');
  console.log('='.repeat(60));
  console.log(`Total files: ${files.length}`);
  console.log(`✅ Success: ${successCount}`);
  console.log(`❌ Failed: ${failCount}`);
  
  console.log('\n📈 STATISTICS');
  console.log('Nature:');
  console.log(`  concept: ${stats.nature.concept}`);
  console.log(`  code: ${stats.nature.code}`);
  console.log(`  rule: ${stats.nature.rule}`);
  
  console.log('\nDomain:');
  console.log(`  core: ${stats.domain.core}`);
  console.log(`  tag: ${stats.domain.tag}`);
  console.log(`  parser: ${stats.domain.parser}`);
  console.log(`  validation: ${stats.domain.validation}`);
  console.log(`  metadata: ${stats.domain.metadata}`);
  
  console.log('\nImportance:');
  console.log(`  essential: ${stats.importance.essential}`);
  console.log(`  important: ${stats.importance.important}`);
  console.log(`  reference: ${stats.importance.reference}`);
  
  if (issues.length > 0) {
    console.log('\n⚠️  ISSUES:');
    issues.forEach(issue => console.log(`  - ${issue}`));
  }
  
  console.log('\n' + (successCount === files.length ? '🎉 All tests passed!' : '⚠️  Some tests failed'));
}

testGlossaryParsing().catch(console.error);
