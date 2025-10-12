import { FractalHeadingTagParser } from '../src/parsers/markdown/FractalHeadingTagParser';
import { readFileSync } from 'fs';

async function test() {
  const parser = new FractalHeadingTagParser();
  const markdown = readFileSync('./docs/07-specifications/fractal-document-structure.md', 'utf-8');
  
  const headings = await parser.parseHeadingTags(markdown);
  
  console.log('\n📋 All Heading Tags Found:\n');
  headings
    .filter(h => h.tag)
    .forEach(h => {
      console.log(`Line ${h.location.line}: ## ${h.text} #${h.tag}`);
    });
}

test().catch(console.error);
