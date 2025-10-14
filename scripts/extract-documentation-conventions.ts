#!/usr/bin/env ts-node

/**
 * 문서 관리 및 작성 컨벤션 추출 도구
 *
 * 프로젝트의 여러 문서에서 문서 관리 및 작성 컨벤션 관련 내용만 선택적으로 추출하여
 * docs/guide/documentation-management.md 파일로 생성합니다.
 *
 * 사용법:
 *   npx ts-node scripts/extract-documentation-conventions.ts
 *   npx ts-node scripts/extract-documentation-conventions.ts --output docs/guide/custom-name.md
 */

import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';

interface ConventionSection {
  title: string;
  content: string;
  source: string;
  sourceTitle?: string; // frontmatter의 id나 title
  priority: number;
}

class DocumentationConventionExtractor {
  private projectRoot: string;
  private sections: ConventionSection[] = [];

  constructor(projectRoot: string) {
    this.projectRoot = projectRoot;
  }

  /**
   * Frontmatter에서 id 필드 추출
   */
  private extractFrontmatter(filePath: string): { id?: string; title?: string } {
    if (!existsSync(filePath)) {
      return {};
    }

    const content = readFileSync(filePath, 'utf-8');
    const frontmatterMatch = content.match(/^---\n([\s\S]*?)\n---/);

    if (frontmatterMatch) {
      const yaml = frontmatterMatch[1];
      const idMatch = yaml.match(/^id:\s*["']?([^"'\n]+)["']?$/m);
      const titleMatch = yaml.match(/^title:\s*["']?([^"'\n]+)["']?$/m);

      return {
        id: idMatch?.[1]?.trim(),
        title: titleMatch?.[1]?.trim()
      };
    }

    return {};
  }

  /**
   * 메인 추출 로직
   */
  async extract(): Promise<string> {
    console.log('📚 문서 관리 컨벤션 추출 시작...\n');

    // 1. CLAUDE.md에서 지식 관리 철학 추출
    this.extractFromClaude();

    // 2. docs/README.md에서 문서 구조 추출
    this.extractFromDocsReadme();

    // 3. docs/nextFractal/에서 Fractal 컨벤션 추출
    this.extractFromFractalDocs();

    // 4. docs/nextFractal/conventions/에서 Numbering 컨벤션 추출
    this.extractFromConventionsDocs();

    // 5. docs/development-guide.md에서 문서 작성 베스트 프랙티스 추출
    this.extractFromDevelopmentGuide();

    // 6. 섹션 정렬 (우선순위 기준)
    this.sections.sort((a, b) => a.priority - b.priority);

    // 7. 최종 문서 생성
    const document = this.generateDocument();

    console.log('\n✅ 문서 관리 컨벤션 추출 완료');
    console.log(`📝 총 ${this.sections.length}개 섹션 추출됨\n`);

    return document;
  }

  /**
   * CLAUDE.md에서 지식 관리 철학 추출
   */
  private extractFromClaude(): void {
    const filePath = join(this.projectRoot, 'CLAUDE.md');
    if (!existsSync(filePath)) {
      console.log('⚠️  CLAUDE.md 파일을 찾을 수 없습니다.');
      return;
    }

    const content = readFileSync(filePath, 'utf-8');

    // Knowledge Management Philosophy 섹션 추출
    const kmPhilosophyMatch = content.match(/## Knowledge Management Philosophy\n([\s\S]*?)(?=\n## |\n---\n|$)/);

    if (kmPhilosophyMatch) {
      // CLAUDE.md는 frontmatter가 없으므로 파일명 자체를 사용
      this.sections.push({
        title: '지식 관리 철학',
        content: kmPhilosophyMatch[1].trim(),
        source: 'CLAUDE.md',
        sourceTitle: 'CLAUDE.md',
        priority: 1
      });
      console.log('✓ CLAUDE.md에서 지식 관리 철학 추출');
    }
  }

  /**
   * docs/README.md에서 문서 구조 추출
   */
  private extractFromDocsReadme(): void {
    const filePath = join(this.projectRoot, 'docs', 'README.md');
    if (!existsSync(filePath)) {
      console.log('⚠️  docs/README.md 파일을 찾을 수 없습니다.');
      return;
    }

    const content = readFileSync(filePath, 'utf-8');

    // Knowledge Management Structure 섹션 추출
    const kmsMatch = content.match(/## 📚 Knowledge Management Structure\n([\s\S]*?)(?=\n## |\n---\n|$)/);

    if (kmsMatch) {
      // frontmatter에서 title 또는 id 추출
      const { title, id } = this.extractFrontmatter(filePath);

      this.sections.push({
        title: '문서 구조 원칙',
        content: kmsMatch[1].trim(),
        source: 'docs/README.md',
        sourceTitle: title || id || 'docs/README.md',
        priority: 2
      });
      console.log('✓ docs/README.md에서 문서 구조 원칙 추출');
    }
  }

  /**
   * docs/nextFractal/에서 Fractal 컨벤션 추출
   */
  private extractFromFractalDocs(): void {
    // README.md에서 Fractal 개요 추출
    const readmePath = join(this.projectRoot, 'docs', 'nextFractal', 'README.md');
    if (existsSync(readmePath)) {
      const content = readFileSync(readmePath, 'utf-8');

      // What is Fractal Documentation 섹션
      const fractalMatch = content.match(/## What is Fractal Documentation\n([\s\S]*?)(?=\n## |$)/);
      if (fractalMatch) {
        // frontmatter에서 title 또는 id 추출
        const { title, id } = this.extractFrontmatter(readmePath);

        this.sections.push({
          title: 'Fractal 컨벤션',
          content: `### Fractal Document Structure란?\n\n${fractalMatch[1].trim()}`,
          source: 'docs/nextFractal/README.md',
          sourceTitle: title || id || 'docs/nextFractal/README.md',
          priority: 3
        });
        console.log('✓ docs/nextFractal/README.md에서 Fractal 컨벤션 추출');
      }
    }

    // core/README.md에서 태그 시스템 추출
    const coreReadmePath = join(this.projectRoot, 'docs', 'nextFractal', 'core', 'README.md');
    if (existsSync(coreReadmePath)) {
      const content = readFileSync(coreReadmePath, 'utf-8');

      // Tag System 섹션
      const tagMatch = content.match(/### 1\. 태그 시스템 \(Tag System\)\n([\s\S]*?)(?=\n### |---\n|$)/);
      if (tagMatch) {
        // frontmatter에서 title 또는 id 추출
        const { title, id } = this.extractFrontmatter(coreReadmePath);

        this.sections.push({
          title: '관계 태그 사용',
          content: tagMatch[1].trim(),
          source: 'docs/nextFractal/core/README.md',
          sourceTitle: title || id || 'docs/nextFractal/core/README.md',
          priority: 5
        });
        console.log('✓ docs/nextFractal/core/README.md에서 관계 태그 사용법 추출');
      }
    }

    // core/metadata-annotations.md에서 메타데이터 추출
    const metadataPath = join(this.projectRoot, 'docs', 'nextFractal', 'core', 'metadata-annotations.md');
    if (existsSync(metadataPath)) {
      const content = readFileSync(metadataPath, 'utf-8');

      // 전체 내용을 간략하게 요약
      const summaryMatch = content.match(/# Metadata Annotations\n\n([\s\S]*?)(?=\n## |$)/);
      if (summaryMatch) {
        // frontmatter에서 title 또는 id 추출
        const { title, id } = this.extractFrontmatter(metadataPath);

        this.sections.push({
          title: 'Metadata Annotations',
          content: `메타데이터 어노테이션을 사용하여 관계 항목에 추가 정보를 표현합니다.\n\n**5가지 어노테이션**:\n- \`@type:\` - 문서 타입\n- \`#relation:\` - 관계 특성\n- \`!strength\` - 의존성 강도\n- \`@external:\` - 외부 도메인\n- description - 텍스트 설명`,
          source: 'docs/nextFractal/core/metadata-annotations.md',
          sourceTitle: title || id || 'docs/nextFractal/core/metadata-annotations.md',
          priority: 6
        });
        console.log('✓ docs/nextFractal/core/metadata-annotations.md에서 메타데이터 추출');
      }
    }
  }

  /**
   * docs/nextFractal/conventions/에서 Numbering 컨벤션 추출
   */
  private extractFromConventionsDocs(): void {
    const numberingConventionPath = join(this.projectRoot, 'docs', 'nextFractal', 'conventions', '04-numbering-convention.md');
    if (existsSync(numberingConventionPath)) {
      const content = readFileSync(numberingConventionPath, 'utf-8');

      // 개요 섹션 추출
      const overviewMatch = content.match(/## 📝 개요 #Overview\n([\s\S]*?)(?=\n## |$)/);

      // 넘버링 형식 섹션 추출
      const formatMatch = content.match(/## 🎯 넘버링 형식 #Format\n([\s\S]*?)(?=\n## 🚫 |$)/);

      // 깊이 제한 및 폴더 생성 규칙 추출
      const depthLimitMatch = content.match(/## 🚫 4단계 이상 금지 #DepthLimit\n([\s\S]*?)(?=\n## 📁 |$)/);
      const folderCreationMatch = content.match(/## 📁 깊이 초과 시 폴더 생성 #FolderCreation\n([\s\S]*?)(?=\n## 📋 |$)/);

      // 규칙 요약 테이블 추출
      const rulesMatch = content.match(/## 📏 넘버링 규칙 요약 #Rules\n([\s\S]*?)(?=\n## 🔗 |$)/);

      if (overviewMatch || formatMatch) {
        // frontmatter에서 title 또는 id 추출
        const { title, id } = this.extractFrontmatter(numberingConventionPath);

        let extractedContent = '### 파일 넘버링 컨벤션\n\n';

        if (overviewMatch) {
          extractedContent += overviewMatch[1].trim() + '\n\n';
        }

        if (formatMatch) {
          extractedContent += '### 넘버링 형식\n\n' + formatMatch[1].trim() + '\n\n';
        }

        if (depthLimitMatch && folderCreationMatch) {
          extractedContent += '### 깊이 제한\n\n' + depthLimitMatch[1].trim() + '\n\n';
          extractedContent += folderCreationMatch[1].trim() + '\n\n';
        }

        if (rulesMatch) {
          extractedContent += '### 규칙 요약\n\n' + rulesMatch[1].trim();
        }

        this.sections.push({
          title: '파일 넘버링 컨벤션',
          content: extractedContent.trim(),
          source: 'docs/nextFractal/conventions/04-numbering-convention.md',
          sourceTitle: title || id || '04-numbering-convention.md',
          priority: 3.5 // Fractal 컨벤션(3) 다음, Frontmatter(4) 이전
        });
        console.log('✓ docs/nextFractal/conventions/04-numbering-convention.md에서 넘버링 컨벤션 추출');
      }
    }
  }

  /**
   * docs/development-guide.md에서 베스트 프랙티스 추출
   */
  private extractFromDevelopmentGuide(): void {
    const filePath = join(this.projectRoot, 'docs', 'development-guide.md');
    if (!existsSync(filePath)) {
      return;
    }

    const content = readFileSync(filePath, 'utf-8');

    // 문서 작성 관련 섹션 추출 (있다면)
    const bestPracticesMatch = content.match(/## TestingBestPractices\n([\s\S]*?)(?=\n## |$)/);

    if (bestPracticesMatch) {
      this.sections.push({
        title: '문서 작성 워크플로우',
        content: '문서 작성 시 체계적인 워크플로우를 따르면 일관성과 품질을 유지할 수 있습니다.',
        source: 'docs/development-guide.md',
        priority: 7
      });
      console.log('✓ docs/development-guide.md에서 워크플로우 추출');
    }
  }

  /**
   * Frontmatter 작성 가이드 생성
   */
  private generateFrontmatterSection(): ConventionSection {
    return {
      title: 'Frontmatter 작성',
      content: `### 필수 필드

#### rdfId
\`\`\`yaml
rdfId: dependency-linker/docs/path/to/document.md
\`\`\`
- **형식**: \`project-name/relative-path-from-root\`
- **목적**: RDF 기반 노드 식별, Graph DB 통합

#### id
\`\`\`yaml
id: documentation-management-guide
\`\`\`
- **형식**: kebab-case
- **목적**: 문서 고유 식별자

#### type
\`\`\`yaml
type: guide
\`\`\`
- **가능 값**: \`guide\`, \`specification\`, \`reference\`, \`example\`, \`index\`, \`catalog\`, \`architecture\`

#### status
\`\`\`yaml
status: stable
\`\`\`
- **가능 값**: \`stable\`, \`active\`, \`draft\`, \`deprecated\`, \`archived\`

#### version
\`\`\`yaml
version: 1.0.0
\`\`\`
- **형식**: Semantic Versioning (MAJOR.MINOR.PATCH)
- **목적**: 변경 이력 추적, 호환성 관리`,
      source: 'generated',
      priority: 4
    };
  }

  /**
   * 베스트 프랙티스 섹션 생성
   */
  private generateBestPracticesSection(): ConventionSection {
    return {
      title: '베스트 프랙티스',
      content: `### 1. 문서 이름 규칙

**파일명**:
- kebab-case 사용: \`document-management.md\`
- 명확하고 설명적
- 짧고 간결: 50자 이내

**제목**:
- Title Case 또는 한글
- 파일명과 일치하도록 권장

### 2. 링크 작성

**상대 경로 사용**:
\`\`\`markdown
✅ [Document](./document.md)
✅ [Document](../parent/document.md)
❌ [Document](/absolute/path/document.md)
\`\`\`

### 3. 명시적 관계 표현

\`\`\`markdown
# ❌ 나쁜 예
"이 문서는 Parser 시스템에 의존합니다."

# ✅ 좋은 예
# Dependencies #Dependencies
* [Parser System](../core/parser-system.md) @type:specification !required
\`\`\``,
      source: 'generated',
      priority: 8
    };
  }

  /**
   * 최종 문서 생성
   */
  private generateDocument(): string {
    // Frontmatter 및 베스트 프랙티스 섹션 추가
    this.sections.push(this.generateFrontmatterSection());
    this.sections.push(this.generateBestPracticesSection());

    // 우선순위로 재정렬
    this.sections.sort((a, b) => a.priority - b.priority);

    const frontmatter = `---
rdfId: dependency-linker/docs/guide/documentation-management.md
id: documentation-management-guide
type: guide
status: stable
version: 1.0.0
---

# 문서 관리 및 작성 가이드

**프로젝트 전체 문서 관리 컨벤션 및 작성 가이드**

이 가이드는 dependency-linker 프로젝트의 모든 문서 작성 시 따라야 할 컨벤션과 베스트 프랙티스를 정의합니다.

# Parent #Parent

* [Documentation Hub](../README.md) @type:index !required - 문서 인덱스

# Siblings.Related #Siblings.Related

* [Fractal Document System](../nextFractal/overview.md) @type:specification #relation:complementary - Fractal 문서 시스템
* [CLAUDE.md](../../CLAUDE.md) @type:guide #relation:complementary - 개발 컨텍스트

# Dependencies #Dependencies

* [Fractal Core System](../nextFractal/core/README.md) @type:specification !required - Fractal 태그 시스템
* [Knowledge Management Philosophy](../../CLAUDE.md#knowledge-management-philosophy) @type:concept !required - 지식 관리 철학

---

`;

    const sections = this.sections.map(section => {
      // 출처를 절대경로 마크다운 링크로 변환
      // sourceTitle이 있으면 링크 텍스트로 사용, 없으면 파일 경로 사용
      const sourceLink = section.source === 'generated'
        ? '`generated`'
        : `[${section.sourceTitle || section.source}](/${section.source})`;

      return `## ${section.title}

> **📚 출처**: ${sourceLink}

${section.content}

---
`;
    }).join('\n');

    const footer = `
## 추출 정보

**추출 날짜**: ${new Date().toISOString().split('T')[0]}
**추출 소스**: ${[...new Set(this.sections.map(s => s.source))].join(', ')}
**총 섹션 수**: ${this.sections.length}개

---

*Last Updated: ${new Date().toISOString().split('T')[0]}*
*Version: 1.0.0*
*Status: stable*
*Generated by: extract-documentation-conventions.ts*
`;

    return frontmatter + sections + footer;
  }

  /**
   * 문서를 파일로 저장
   */
  async save(outputPath: string): Promise<void> {
    const dir = dirname(outputPath);
    if (!existsSync(dir)) {
      mkdirSync(dir, { recursive: true });
    }

    writeFileSync(outputPath, await this.extract(), 'utf-8');
    console.log(`\n✅ 문서 저장 완료: ${outputPath}`);
  }
}

// CLI 실행
async function main() {
  const args = process.argv.slice(2);
  const outputIndex = args.indexOf('--output');
  const outputPath = outputIndex !== -1 && args[outputIndex + 1]
    ? args[outputIndex + 1]
    : 'docs/guide/documentation-management.md';

  const projectRoot = join(__dirname, '..');
  const fullOutputPath = join(projectRoot, outputPath);

  console.log('🚀 문서 관리 컨벤션 추출 도구\n');
  console.log(`프로젝트 루트: ${projectRoot}`);
  console.log(`출력 경로: ${outputPath}\n`);

  const extractor = new DocumentationConventionExtractor(projectRoot);
  await extractor.save(fullOutputPath);

  console.log('\n✨ 작업 완료!');
  console.log(`\n생성된 문서를 확인하세요:`);
  console.log(`  cat ${outputPath}`);
}

// 직접 실행 시
if (require.main === module) {
  main().catch(error => {
    console.error('❌ 오류 발생:', error);
    process.exit(1);
  });
}

export { DocumentationConventionExtractor };
