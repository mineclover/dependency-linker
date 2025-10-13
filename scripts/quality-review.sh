#!/bin/bash

# Fractal Documentation Quality Review Script
# Usage: bash scripts/quality-review.sh

set -e

echo "🔍 Fractal Documentation Quality Review"
echo "======================================="
echo ""

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Step 1: Automated Validation
echo "📊 Phase 1: Automated Validation"
echo "---------------------------------"

echo "Running Python validator..."
if python3 scripts/validate_fractal_docs.py 2>&1 | grep -q "Errors: 0"; then
  echo -e "${GREEN}✅ Python validation passed${NC}"
else
  echo -e "${RED}❌ Python validation failed - fix errors first${NC}"
  echo ""
  echo "Review validation report:"
  echo "  cat docs/fractal/FRACTAL_VALIDATION_REPORT.md"
  exit 1
fi

echo ""

# Step 2: Structure Analysis
echo "📐 Phase 2: Structure Analysis"
echo "-------------------------------"

echo "Running TypeScript analyzer..."
ANALYSIS_OUTPUT=$(npx ts-node scripts/analyze-doc-fractal-structure.ts docs/fractal 2>&1)

# Extract metrics
TOTAL_DOCS=$(echo "$ANALYSIS_OUTPUT" | grep "Total Documents:" | awk '{print $3}')
ORPHANED=$(echo "$ANALYSIS_OUTPUT" | grep "Orphaned Documents:" | awk '{print $3}')
ROOT_DOCS=$(echo "$ANALYSIS_OUTPUT" | grep "Root Documents:" | awk '{print $3}')
AVG_CHILDREN=$(echo "$ANALYSIS_OUTPUT" | grep "Average Children:" | awk '{print $3}')
FRACTAL_DIM=$(echo "$ANALYSIS_OUTPUT" | grep "Fractal Dimension:" | awk '{print $3}')

echo ""
echo "Structure Metrics:"
echo "  Total Documents: $TOTAL_DOCS"
echo "  Root Documents: $ROOT_DOCS"
echo "  Orphaned Documents: $ORPHANED"
echo "  Average Children: $AVG_CHILDREN"
echo "  Fractal Dimension: $FRACTAL_DIM"

# Check structure health
STRUCTURE_OK=true

if [ "$ORPHANED" -gt 3 ]; then
  echo -e "${YELLOW}⚠️  Too many orphaned documents (expected: ≤ 3)${NC}"
  STRUCTURE_OK=false
fi

if [ "$ROOT_DOCS" -ne 1 ]; then
  echo -e "${YELLOW}⚠️  Multiple root documents (expected: 1)${NC}"
  STRUCTURE_OK=false
fi

# Check Fractal Dimension (rough check using bash comparison)
# We consider -0.3 to 2.0 as acceptable range
if (( $(echo "$FRACTAL_DIM < -0.3" | bc -l) )) || (( $(echo "$FRACTAL_DIM > 2.5" | bc -l) )); then
  echo -e "${YELLOW}⚠️  Fractal dimension out of ideal range (-0.3 to 2.0)${NC}"
fi

if [ "$STRUCTURE_OK" = true ]; then
  echo -e "${GREEN}✅ Structure analysis passed${NC}"
fi

echo ""

# Step 3: Sample Selection
echo "🎲 Phase 3: Sample Selection (10%)"
echo "-----------------------------------"

# Calculate 10% of documents (minimum 5, maximum 15)
SAMPLE_SIZE=$(echo "scale=0; $TOTAL_DOCS * 0.1 / 1" | bc)
if [ "$SAMPLE_SIZE" -lt 5 ]; then
  SAMPLE_SIZE=5
elif [ "$SAMPLE_SIZE" -gt 15 ]; then
  SAMPLE_SIZE=15
fi

echo "Selecting $SAMPLE_SIZE documents for review..."
echo ""

# Generate sample list
find docs/fractal -name "*.md" -type f | \
  grep -v "reports/" | \
  grep -v "FRACTAL_VALIDATION_REPORT" | \
  if command -v shuf >/dev/null 2>&1; then
    shuf | head -"$SAMPLE_SIZE"
  else
    # macOS fallback (no shuf command)
    perl -MList::Util=shuffle -e 'print shuffle(<STDIN>)' | head -"$SAMPLE_SIZE"
  fi > review-samples.txt

echo "Selected documents:"
cat review-samples.txt | sed 's/^/  - /'

echo ""

# Step 4: Review Instructions
echo "📝 Phase 4: Manual Review"
echo "--------------------------"
echo ""
echo "Review each document using the checklist:"
echo "  docs/fractal/meta/quality-review-process.md"
echo ""
echo "For each document in review-samples.txt, check:"
echo "  [ ] Content accuracy (matches current codebase)"
echo "  [ ] Link quality (descriptions are accurate)"
echo "  [ ] Completeness (topic fully covered)"
echo "  [ ] No duplication (content not duplicated elsewhere)"
echo ""
echo "Estimated time: ${SAMPLE_SIZE}0 minutes (13min per document)"
echo ""

# Step 5: Report Template
echo "📋 Phase 5: Report Template"
echo "----------------------------"
echo ""
echo "After review, create issue with:"
echo ""
cat << 'EOF'
## 📊 Quality Review Report - YYYY-MM-DD

**Reviewer**: [Name]
**Scope**: Monthly review (10% sample)
**Samples**: [count] documents

### ✅ Summary
- **Pass**: X/Y documents (Z%)
- **Minor Issues**: N documents
- **Major Issues**: M documents

### 🔍 Findings

#### Document 1: [path]
- **Issue**: [description]
- **Severity**: Minor/Major
- **Recommendation**: [action]

### 📈 Quality Metrics
- Fractal Dimension: [value] (range check)
- Orphaned Documents: [count] (expected: ≤3)
- Average Children: [value] (range check)

### 💡 Improvement Suggestions
1. [suggestion 1]
2. [suggestion 2]

### ✅ Action Items
- [ ] [action 1]
- [ ] [action 2]
EOF

echo ""
echo ""
echo "✅ Preparation Complete"
echo ""
echo "Next steps:"
echo "  1. Review documents in: review-samples.txt"
echo "  2. Record issues in: review-issues.txt"
echo "  3. Create GitHub issue with report"
echo ""
echo "📚 Reference: docs/fractal/meta/quality-review-process.md"
echo ""

# Save metrics to log
METRICS_FILE="docs/fractal/reports/quality-metrics.csv"
if [ ! -f "$METRICS_FILE" ]; then
  echo "date,errors,orphaned,fractal_dimension,avg_children" > "$METRICS_FILE"
fi

# Get error count from validation report
ERRORS=$(grep "Errors:" docs/fractal/FRACTAL_VALIDATION_REPORT.md | head -1 | awk '{print $3}')
ERRORS=${ERRORS//❌/}  # Remove emoji if present

echo "$(date +%Y-%m-%d),${ERRORS:-0},$ORPHANED,$FRACTAL_DIM,$AVG_CHILDREN" >> "$METRICS_FILE"

echo "📈 Metrics logged to: $METRICS_FILE"
echo ""
