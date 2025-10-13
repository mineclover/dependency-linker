#!/bin/bash

# Fractal 문서의 emoji 헤딩을 Fractal 태그 형식으로 변환하는 스크립트

DOC_DIR="docs/nextFractal"

echo "🔄 Converting emoji headings to Fractal tag format..."
echo ""

# 변환할 패턴 정의
declare -A EMOJI_MAP=(
  ["📋 개요"]="Overview #Overview"
  ["🔧 명세"]="Specification #Specification"
  ["💡 사용 예시"]="Examples #Examples"
  ["📐 검증 규칙"]="ValidationRules #ValidationRules"
  ["🎯 문서 타입별 가이드"]="GuideByDocType #GuideByDocType"
  ["🔗 관련 태그 조합"]="RelatedTagCombinations #RelatedTagCombinations"
  ["💻 코드 통합"]="CodeIntegration #CodeIntegration"
  ["📝 명세 문서 작성 가이드"]="WritingGuide #WritingGuide"
  ["📝 요구사항 문서 작성 가이드"]="WritingGuide #WritingGuide"
  ["📝 API 문서 작성 가이드"]="WritingGuide #WritingGuide"
  ["📊 명세 커버리지 추적"]="CoverageTracking #CoverageTracking"
  ["📊 요구사항 커버리지 추적"]="CoverageTracking #CoverageTracking"
  ["📊 API 커버리지 추적"]="CoverageTracking #CoverageTracking"
  ["🐛 문제 해결"]="Troubleshooting #Troubleshooting"
  ["🚀 자동화"]="Automation #Automation"
  ["📈 향후 확장"]="FutureExpansion #FutureExpansion"
)

# 모든 마크다운 파일 찾기
file_count=0
conversion_count=0

while IFS= read -r file; do
  modified=false

  for emoji_heading in "${!EMOJI_MAP[@]}"; do
    tag_heading="${EMOJI_MAP[$emoji_heading]}"

    # 파일에 emoji 헤딩이 있는지 확인
    if grep -q "^## $emoji_heading" "$file"; then
      # sed를 사용하여 변환 (macOS 호환)
      if [[ "$OSTYPE" == "darwin"* ]]; then
        sed -i '' "s/^## $emoji_heading$/## $tag_heading/g" "$file"
      else
        sed -i "s/^## $emoji_heading$/## $tag_heading/g" "$file"
      fi

      if [ "$modified" = false ]; then
        echo "📝 Converting: $file"
        modified=true
        ((file_count++))
      fi

      echo "   ✅ $emoji_heading → $tag_heading"
      ((conversion_count++))
    fi
  done

  if [ "$modified" = true ]; then
    echo ""
  fi
done < <(find "$DOC_DIR" -name "*.md" -type f)

echo ""
echo "✨ Conversion complete!"
echo "   Files modified: $file_count"
echo "   Headings converted: $conversion_count"
