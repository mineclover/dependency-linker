#!/usr/bin/env npx ts-node

import { readdirSync, readFileSync, writeFileSync, statSync } from "node:fs";
import { join } from "node:path";

// Emoji 헤딩 → Fractal 태그 매핑
const EMOJI_MAP: Record<string, string> = {
  "📋 개요": "Overview #Overview",
  "📋 핵심 아이디어": "CoreIdeas #CoreIdeas",
  "🔧 명세": "Specification #Specification",
  "🔧 API": "API #API",
  "💡 사용 예시": "Examples #Examples",
  "💡 핵심 가치": "CoreValues #CoreValues",
  "💡 모범 사례": "BestPractices #BestPractices",
  "💡 해결하는 문제": "ProblemsSolved #ProblemsSolved",
  "📐 검증 규칙": "ValidationRules #ValidationRules",
  "📐 관계 메타데이터": "RelationshipMetadata #RelationshipMetadata",
  "📐 데이터 구조": "DataStructures #DataStructures",
  "📐 파싱 규칙": "ParsingRules #ParsingRules",
  "🎯 문서 타입별 가이드": "GuideByDocType #GuideByDocType",
  "🎯 프랙탈 문서란?": "WhatIsFractalDoc #WhatIsFractalDoc",
  "🔗 관련 태그 조합": "RelatedTagCombinations #RelatedTagCombinations",
  "🔗 관련 문서": "RelatedDocuments #RelatedDocuments",
  "🔗 참고 자료": "References #References",
  "💻 코드 통합": "CodeIntegration #CodeIntegration",
  "💻 프로그래밍 방식 사용": "ProgrammaticUsage #ProgrammaticUsage",
  "📝 명세 문서 작성 가이드": "WritingGuide #WritingGuide",
  "📝 요구사항 문서 작성 가이드": "WritingGuide #WritingGuide",
  "📝 API 문서 작성 가이드": "WritingGuide #WritingGuide",
  "📊 명세 커버리지 추적": "CoverageTracking #CoverageTracking",
  "📊 요구사항 커버리지 추적": "CoverageTracking #CoverageTracking",
  "📊 API 커버리지 추적": "CoverageTracking #CoverageTracking",
  "📊 구현 추적": "CoverageTracking #CoverageTracking",
  "📊 테스트 커버리지 추적": "CoverageTracking #CoverageTracking",
  "📊 카테고리별 색인": "CategoryIndex #CategoryIndex",
  "📊 학습 경로 시각화": "LearningPathVisualization #LearningPathVisualization",
  "📈 통계": "Statistics #Statistics",
  "🐛 문제 해결": "Troubleshooting #Troubleshooting",
  "🚀 자동화": "Automation #Automation",
  "🚀 시작하기": "GettingStarted #GettingStarted",
  "🚀 CI/CD 통합": "CICDIntegration #CICDIntegration",
  "🚀 현재 상태": "CurrentStatus #CurrentStatus",
  "📈 향후 확장": "FutureExpansion #FutureExpansion",
  "📈 향후 계획": "FuturePlans #FuturePlans",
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

function convertFile(filePath: string): { modified: boolean; conversions: string[] } {
  let content = readFileSync(filePath, "utf-8");
  let modified = false;
  const conversions: string[] = [];

  for (const [emoji, tag] of Object.entries(EMOJI_MAP)) {
    const pattern = `## ${emoji}`;
    const replacement = `## ${tag}`;

    if (content.includes(pattern)) {
      content = content.split(pattern).join(replacement);
      conversions.push(`${emoji} → ${tag}`);
      modified = true;
    }
  }

  if (modified) {
    writeFileSync(filePath, content, "utf-8");
  }

  return { modified, conversions };
}

function main() {
  console.log("🔄 Converting emoji headings to Fractal tag format...\n");

  const docDir = join(process.cwd(), "docs/nextFractal");
  const files = findMarkdownFiles(docDir);

  let fileCount = 0;
  let conversionCount = 0;

  for (const file of files) {
    const { modified, conversions } = convertFile(file);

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
  console.log(`   Headings converted: ${conversionCount}`);
}

main();
