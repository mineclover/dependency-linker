#!/usr/bin/env npx ts-node

import { readdirSync, readFileSync, writeFileSync, statSync } from "node:fs";
import { join } from "node:path";

// 코드 블록 내부의 헤딩 → Fractal 태그 매핑
const HEADING_MAP: Record<string, string> = {
  "## 개요": "## Overview #Overview",
  "## 목적": "## Purpose #Purpose",
  "## 용어 정의": "## Terminology #Terminology",
  "## 기능 명세": "## FunctionalSpecification #FunctionalSpecification",
  "## 기능 요구사항": "## FunctionalRequirements #FunctionalRequirements",
  "## 비기능 요구사항": "## NonFunctionalRequirements #NonFunctionalRequirements",
  "## 성능 요구사항": "## PerformanceRequirements #PerformanceRequirements",
  "## 보안 요구사항": "## SecurityRequirements #SecurityRequirements",
  "## 가용성 요구사항": "## AvailabilityRequirements #AvailabilityRequirements",
  "## 제약사항": "## Constraints #Constraints",
  "## 가정사항": "## Assumptions #Assumptions",
  "## 의존성": "## Dependencies #Dependencies",
  "## 에러 처리": "## ErrorHandling #ErrorHandling",
  "## 추적 가능성 매트릭스": "## TraceabilityMatrix #TraceabilityMatrix",
  "## 구조": "## Structure #Structure",
  "## 예시": "## Example #Example",
};

function findMarkdownFiles(dir: string): string[] {
  const files: string[] = [];

  function traverse(currentDir: string) {
    const entries = readdirSync(currentDir);

    for (const entry of entries) {
      const fullPath = join(currentDir, entry);
      const stat = statSync(fullPath);

      if (stat.isDirectory()) {
        traverse(fullPath);
      } else if (stat.isFile() && entry.endsWith(".md")) {
        files.push(fullPath);
      }
    }
  }

  traverse(dir);
  return files;
}

function convertCodeBlockHeadings(filePath: string): { modified: boolean; conversions: string[] } {
  let content = readFileSync(filePath, "utf-8");
  let modified = false;
  const conversions: string[] = [];

  // 코드 블록 내부만 변환하기 위해 정규식 사용
  const codeBlockPattern = /```markdown\n([\s\S]*?)```/g;

  content = content.replace(codeBlockPattern, (match, codeContent) => {
    let modifiedCode = codeContent;
    let blockModified = false;

    for (const [oldHeading, newHeading] of Object.entries(HEADING_MAP)) {
      // 코드 블록 내에서만 변환 (이미 태그가 있는 경우 제외)
      const pattern = new RegExp(`^${oldHeading}$`, 'gm');
      if (pattern.test(modifiedCode)) {
        modifiedCode = modifiedCode.replace(pattern, newHeading);
        if (!blockModified) {
          conversions.push(`Code block: ${oldHeading} → ${newHeading}`);
          blockModified = true;
          modified = true;
        }
      }
    }

    return `\`\`\`markdown\n${modifiedCode}\`\`\``;
  });

  if (modified) {
    writeFileSync(filePath, content, "utf-8");
  }

  return { modified, conversions };
}

function main() {
  console.log("🔄 Converting headings in code blocks to Fractal tag format...\n");

  const docDir = join(process.cwd(), "docs/nextFractal");
  const files = findMarkdownFiles(docDir);

  let fileCount = 0;
  let conversionCount = 0;

  for (const file of files) {
    const { modified, conversions } = convertCodeBlockHeadings(file);

    if (modified) {
      const relativePath = file.replace(process.cwd() + "/", "");
      console.log(`📝 Converting: ${relativePath}`);
      conversions.forEach((conv) => {
        console.log(`   ✅ ${conv}`);
        conversionCount++;
      });
      console.log("");
      fileCount++;
    }
  }

  console.log("✨ Conversion complete!");
  console.log(`   Files modified: ${fileCount}`);
  console.log(`   Code blocks converted: ${conversionCount}`);
}

main();
