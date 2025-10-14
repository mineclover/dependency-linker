#!/usr/bin/env ts-node

/**
 * README.md 중심 문서 구조 요약 도구
 *
 * README.md를 기준으로 문서 계층 구조를 분석하고,
 * 각 문서의 핵심 주제만 추출하여 가볍게 스캔할 수 있도록 요약합니다.
 *
 * 사용법:
 *   npx ts-node scripts/summarize-document-structure.ts
 *   npx ts-node scripts/summarize-document-structure.ts --path docs/nextFractal/README.md
 *   npx ts-node scripts/summarize-document-structure.ts --depth 2
 */

import { readFileSync, existsSync } from 'fs';
import { join, dirname, resolve } from 'path';

interface DocumentMetadata {
  rdfId?: string;
  id?: string;
  title?: string;
  type?: string;
  status?: string;
  version?: string;
}

interface DocumentSummary {
  filePath: string;
  metadata: DocumentMetadata;
  description: string;
  children: string[];
  level: number;
}

class DocumentStructureSummarizer {
  private projectRoot: string;
  private summaries: Map<string, DocumentSummary> = new Map();
  private visited: Set<string> = new Set();

  constructor(projectRoot: string) {
    this.projectRoot = projectRoot;
  }

  /**
   * Frontmatter 추출
   */
  private extractFrontmatter(content: string): DocumentMetadata {
    const frontmatterMatch = content.match(/^---\n([\s\S]*?)\n---/);
    if (!frontmatterMatch) return {};

    const yaml = frontmatterMatch[1];
    const metadata: DocumentMetadata = {};

    const fields = ['rdfId', 'id', 'title', 'type', 'status', 'version'];
    for (const field of fields) {
      const match = yaml.match(new RegExp(`^${field}:\\s*["']?([^"'\\n]+)["']?$`, 'm'));
      if (match) {
        metadata[field as keyof DocumentMetadata] = match[1].trim();
      }
    }

    return metadata;
  }

  /**
   * 문서 설명 추출 (첫 번째 설명 문장)
   */
  private extractDescription(content: string): string {
    // frontmatter 제거
    const withoutFrontmatter = content.replace(/^---\n[\s\S]*?\n---\n\n?/, '');

    // 첫 번째 헤딩 아래의 설명 추출
    const lines = withoutFrontmatter.split('\n');
    let description = '';

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();

      // 첫 번째 H1 헤딩 스킵
      if (line.startsWith('# ') && i === 0) continue;

      // 관계 태그 섹션 시작하면 중단
      if (line.match(/^#+.*#(Parent|Children|Dependencies|Siblings)/)) break;

      // 비어있지 않은 설명 라인
      if (line && !line.startsWith('#') && !line.startsWith('*') && !line.startsWith('-')) {
        description = line;
        break;
      }
    }

    return description || 'No description available';
  }

  /**
   * Children 섹션에서 하위 문서 경로 추출
   */
  private extractChildren(content: string, currentDir: string): string[] {
    const children: string[] = [];

    // 두 가지 형식 지원:
    // 1. # Children #Children (nextFractal 스타일)
    // 2. ## #Children (docs/README.md 스타일)
    const childrenMatch = content.match(/(?:^|\n)#{1,2} (?:#)?Children(?: #Children)?\n([\s\S]*?)(?=\n#{1,2} |\n---\n|$)/);
    if (!childrenMatch) return children;

    const childrenSection = childrenMatch[1];

    // 마크다운 링크 추출
    const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
    let match;

    while ((match = linkRegex.exec(childrenSection)) !== null) {
      const linkPath = match[2];

      // 외부 링크나 앵커 링크 제외
      if (linkPath.startsWith('http') || linkPath.startsWith('#')) continue;

      // 상대 경로를 절대 경로로 변환
      const resolvedPath = resolve(currentDir, linkPath);
      children.push(resolvedPath);
    }

    return children;
  }

  /**
   * 문서 분석 (재귀적)
   */
  private analyzeDocument(filePath: string, level: number, maxDepth: number): DocumentSummary | null {
    // 이미 방문했거나 깊이 초과
    if (this.visited.has(filePath) || level > maxDepth) return null;

    // 파일 존재 확인
    if (!existsSync(filePath)) {
      console.warn(`⚠️  파일을 찾을 수 없습니다: ${filePath}`);
      return null;
    }

    this.visited.add(filePath);

    const content = readFileSync(filePath, 'utf-8');
    const metadata = this.extractFrontmatter(content);
    const description = this.extractDescription(content);
    const currentDir = dirname(filePath);
    const children = this.extractChildren(content, currentDir);

    const summary: DocumentSummary = {
      filePath,
      metadata,
      description,
      children,
      level
    };

    this.summaries.set(filePath, summary);

    // 하위 문서 재귀 분석
    for (const childPath of children) {
      this.analyzeDocument(childPath, level + 1, maxDepth);
    }

    return summary;
  }

  /**
   * 요약 생성
   */
  async summarize(startPath: string, maxDepth: number = 3): Promise<string> {
    console.log('📚 문서 구조 분석 시작...\n');
    console.log(`시작 경로: ${startPath}`);
    console.log(`최대 깊이: ${maxDepth}\n`);

    const rootSummary = this.analyzeDocument(startPath, 0, maxDepth);

    if (!rootSummary) {
      return '❌ 문서를 분석할 수 없습니다.';
    }

    console.log(`✅ 분석 완료: ${this.summaries.size}개 문서\n`);

    return this.generateOutput(startPath);
  }

  /**
   * 출력 생성
   */
  private generateOutput(rootPath: string): string {
    let output = '# 문서 구조 요약\n\n';
    output += `**분석 시작**: ${this.getRelativePath(rootPath)}\n`;
    output += `**분석 문서 수**: ${this.summaries.size}개\n\n`;
    output += '---\n\n';

    // 트리 구조로 출력
    output += this.generateTree(rootPath, '', true);

    return output;
  }

  /**
   * 트리 구조 생성 (재귀적)
   */
  private generateTree(filePath: string, prefix: string, isLast: boolean): string {
    const summary = this.summaries.get(filePath);
    if (!summary) return '';

    let output = '';

    // 현재 노드 출력
    const connector = isLast ? '└── ' : '├── ';
    const relativePath = this.getRelativePath(filePath);
    const displayName = summary.metadata.title || summary.metadata.id || relativePath;

    output += `${prefix}${connector}**${displayName}**\n`;

    // 메타데이터 출력
    if (summary.metadata.type || summary.metadata.status) {
      const childPrefix = prefix + (isLast ? '    ' : '│   ');
      const metaInfo = [
        summary.metadata.type && `type: ${summary.metadata.type}`,
        summary.metadata.status && `status: ${summary.metadata.status}`,
        summary.metadata.version && `v${summary.metadata.version}`
      ].filter(Boolean).join(', ');
      output += `${childPrefix}📋 ${metaInfo}\n`;
    }

    // 설명 출력
    if (summary.description) {
      const childPrefix = prefix + (isLast ? '    ' : '│   ');
      output += `${childPrefix}💡 ${summary.description}\n`;
    }

    // 하위 문서 출력
    if (summary.children.length > 0) {
      const childPrefix = prefix + (isLast ? '    ' : '│   ');
      output += `${childPrefix}📂 ${summary.children.length}개 하위 문서\n`;

      for (let i = 0; i < summary.children.length; i++) {
        const child = summary.children[i];
        const childIsLast = i === summary.children.length - 1;
        const childTreePrefix = prefix + (isLast ? '    ' : '│   ');
        output += this.generateTree(child, childTreePrefix, childIsLast);
      }
    }

    output += '\n';
    return output;
  }

  /**
   * 상대 경로 변환
   */
  private getRelativePath(absolutePath: string): string {
    return absolutePath.replace(this.projectRoot + '/', '');
  }

  /**
   * 결과를 파일로 저장
   */
  async saveToFile(outputPath: string, startPath: string, maxDepth: number): Promise<void> {
    const content = await this.summarize(startPath, maxDepth);
    const { writeFileSync, mkdirSync } = await import('fs');
    const dir = dirname(outputPath);

    if (!existsSync(dir)) {
      mkdirSync(dir, { recursive: true });
    }

    writeFileSync(outputPath, content, 'utf-8');
    console.log(`✅ 요약 저장 완료: ${outputPath}`);
  }
}

// CLI 실행
async function main() {
  const args = process.argv.slice(2);

  // 옵션 파싱
  const pathIndex = args.indexOf('--path');
  const depthIndex = args.indexOf('--depth');
  const outputIndex = args.indexOf('--output');

  const projectRoot = join(__dirname, '..');
  const startPath = pathIndex !== -1 && args[pathIndex + 1]
    ? join(projectRoot, args[pathIndex + 1])
    : join(projectRoot, 'docs', 'README.md');

  const maxDepth = depthIndex !== -1 && args[depthIndex + 1]
    ? parseInt(args[depthIndex + 1], 10)
    : 3;

  const outputPath = outputIndex !== -1 && args[outputIndex + 1]
    ? join(projectRoot, args[outputIndex + 1])
    : null;

  console.log('🚀 문서 구조 요약 도구\n');
  console.log(`프로젝트 루트: ${projectRoot}`);
  console.log(`시작 경로: ${startPath}`);
  console.log(`최대 깊이: ${maxDepth}\n`);

  const summarizer = new DocumentStructureSummarizer(projectRoot);

  if (outputPath) {
    await summarizer.saveToFile(outputPath, startPath, maxDepth);
  } else {
    const summary = await summarizer.summarize(startPath, maxDepth);
    console.log('\n' + summary);
  }

  console.log('\n✨ 작업 완료!');
}

// 직접 실행 시
if (require.main === module) {
  main().catch(error => {
    console.error('❌ 오류 발생:', error);
    process.exit(1);
  });
}

export { DocumentStructureSummarizer };
