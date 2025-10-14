#!/usr/bin/env ts-node
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DocumentationConventionExtractor = void 0;
const fs_1 = require("fs");
const path_1 = require("path");
class DocumentationConventionExtractor {
    constructor(projectRoot) {
        this.sections = [];
        this.projectRoot = projectRoot;
    }
    extractFrontmatter(filePath) {
        if (!(0, fs_1.existsSync)(filePath)) {
            return {};
        }
        const content = (0, fs_1.readFileSync)(filePath, 'utf-8');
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
    async extract() {
        console.log('📚 문서 관리 컨벤션 추출 시작...\n');
        this.extractFromClaude();
        this.extractFromDocsReadme();
        this.extractFromFractalDocs();
        this.extractFromConventionsDocs();
        this.extractFromDevelopmentGuide();
        this.sections.sort((a, b) => a.priority - b.priority);
        const document = this.generateDocument();
        console.log('\n✅ 문서 관리 컨벤션 추출 완료');
        console.log(`📝 총 ${this.sections.length}개 섹션 추출됨\n`);
        return document;
    }
    extractFromClaude() {
        const filePath = (0, path_1.join)(this.projectRoot, 'CLAUDE.md');
        if (!(0, fs_1.existsSync)(filePath)) {
            console.log('⚠️  CLAUDE.md 파일을 찾을 수 없습니다.');
            return;
        }
        const content = (0, fs_1.readFileSync)(filePath, 'utf-8');
        const kmPhilosophyMatch = content.match(/## Knowledge Management Philosophy\n([\s\S]*?)(?=\n## |\n---\n|$)/);
        if (kmPhilosophyMatch) {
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
    extractFromDocsReadme() {
        const filePath = (0, path_1.join)(this.projectRoot, 'docs', 'README.md');
        if (!(0, fs_1.existsSync)(filePath)) {
            console.log('⚠️  docs/README.md 파일을 찾을 수 없습니다.');
            return;
        }
        const content = (0, fs_1.readFileSync)(filePath, 'utf-8');
        const kmsMatch = content.match(/## 📚 Knowledge Management Structure\n([\s\S]*?)(?=\n## |\n---\n|$)/);
        if (kmsMatch) {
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
    extractFromFractalDocs() {
        const readmePath = (0, path_1.join)(this.projectRoot, 'docs', 'nextFractal', 'README.md');
        if ((0, fs_1.existsSync)(readmePath)) {
            const content = (0, fs_1.readFileSync)(readmePath, 'utf-8');
            const fractalMatch = content.match(/## What is Fractal Documentation\n([\s\S]*?)(?=\n## |$)/);
            if (fractalMatch) {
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
        const coreReadmePath = (0, path_1.join)(this.projectRoot, 'docs', 'nextFractal', 'core', 'README.md');
        if ((0, fs_1.existsSync)(coreReadmePath)) {
            const content = (0, fs_1.readFileSync)(coreReadmePath, 'utf-8');
            const tagMatch = content.match(/### 1\. 태그 시스템 \(Tag System\)\n([\s\S]*?)(?=\n### |---\n|$)/);
            if (tagMatch) {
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
        const metadataPath = (0, path_1.join)(this.projectRoot, 'docs', 'nextFractal', 'core', 'metadata-annotations.md');
        if ((0, fs_1.existsSync)(metadataPath)) {
            const content = (0, fs_1.readFileSync)(metadataPath, 'utf-8');
            const summaryMatch = content.match(/# Metadata Annotations\n\n([\s\S]*?)(?=\n## |$)/);
            if (summaryMatch) {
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
    extractFromConventionsDocs() {
        const numberingConventionPath = (0, path_1.join)(this.projectRoot, 'docs', 'nextFractal', 'conventions', '04-numbering-convention.md');
        if ((0, fs_1.existsSync)(numberingConventionPath)) {
            const content = (0, fs_1.readFileSync)(numberingConventionPath, 'utf-8');
            const overviewMatch = content.match(/## 📝 개요 #Overview\n([\s\S]*?)(?=\n## |$)/);
            const formatMatch = content.match(/## 🎯 넘버링 형식 #Format\n([\s\S]*?)(?=\n## 🚫 |$)/);
            const depthLimitMatch = content.match(/## 🚫 4단계 이상 금지 #DepthLimit\n([\s\S]*?)(?=\n## 📁 |$)/);
            const folderCreationMatch = content.match(/## 📁 깊이 초과 시 폴더 생성 #FolderCreation\n([\s\S]*?)(?=\n## 📋 |$)/);
            const rulesMatch = content.match(/## 📏 넘버링 규칙 요약 #Rules\n([\s\S]*?)(?=\n## 🔗 |$)/);
            if (overviewMatch || formatMatch) {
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
                    priority: 3.5
                });
                console.log('✓ docs/nextFractal/conventions/04-numbering-convention.md에서 넘버링 컨벤션 추출');
            }
        }
    }
    extractFromDevelopmentGuide() {
        const filePath = (0, path_1.join)(this.projectRoot, 'docs', 'development-guide.md');
        if (!(0, fs_1.existsSync)(filePath)) {
            return;
        }
        const content = (0, fs_1.readFileSync)(filePath, 'utf-8');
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
    generateFrontmatterSection() {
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
    generateBestPracticesSection() {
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
    generateDocument() {
        this.sections.push(this.generateFrontmatterSection());
        this.sections.push(this.generateBestPracticesSection());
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
    async save(outputPath) {
        const dir = (0, path_1.dirname)(outputPath);
        if (!(0, fs_1.existsSync)(dir)) {
            (0, fs_1.mkdirSync)(dir, { recursive: true });
        }
        (0, fs_1.writeFileSync)(outputPath, await this.extract(), 'utf-8');
        console.log(`\n✅ 문서 저장 완료: ${outputPath}`);
    }
}
exports.DocumentationConventionExtractor = DocumentationConventionExtractor;
async function main() {
    const args = process.argv.slice(2);
    const outputIndex = args.indexOf('--output');
    const outputPath = outputIndex !== -1 && args[outputIndex + 1]
        ? args[outputIndex + 1]
        : 'docs/guide/documentation-management.md';
    const projectRoot = (0, path_1.join)(__dirname, '..');
    const fullOutputPath = (0, path_1.join)(projectRoot, outputPath);
    console.log('🚀 문서 관리 컨벤션 추출 도구\n');
    console.log(`프로젝트 루트: ${projectRoot}`);
    console.log(`출력 경로: ${outputPath}\n`);
    const extractor = new DocumentationConventionExtractor(projectRoot);
    await extractor.save(fullOutputPath);
    console.log('\n✨ 작업 완료!');
    console.log(`\n생성된 문서를 확인하세요:`);
    console.log(`  cat ${outputPath}`);
}
if (require.main === module) {
    main().catch(error => {
        console.error('❌ 오류 발생:', error);
        process.exit(1);
    });
}
//# sourceMappingURL=extract-documentation-conventions.js.map