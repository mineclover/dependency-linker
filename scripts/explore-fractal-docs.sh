#!/bin/bash

# Fractal Documentation Explorer
# Selectively queries only useful sections for efficient exploration

set -e

# Color codes
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Default values
DOCS_DIR="docs/fractal"
QUERY_MODE="quick"  # quick, structure, full

# Usage
usage() {
  cat << EOF
Usage: $0 [OPTIONS] [PATH]

Efficiently explore Fractal documentation by querying only useful sections.

OPTIONS:
  -m, --mode MODE       Query mode: quick, structure, full (default: quick)
  -h, --help            Show this help message

MODES:
  quick       YAML frontmatter + first paragraph only (fastest)
  structure   Directory tree + README first sections
  full        Everything in structure mode + Children sections

EXAMPLES:
  $0                              # Quick overview of docs/fractal
  $0 -m structure docs/fractal/meta
  $0 -m full docs/fractal/guides

EOF
  exit 1
}

# Parse arguments
while [[ $# -gt 0 ]]; do
  case $1 in
    -m|--mode)
      QUERY_MODE="$2"
      shift 2
      ;;
    -h|--help)
      usage
      ;;
    *)
      DOCS_DIR="$1"
      shift
      ;;
  esac
done

# Validate directory
if [ ! -d "$DOCS_DIR" ]; then
  echo "Error: Directory not found: $DOCS_DIR"
  exit 1
fi

echo -e "${GREEN}🔍 Exploring: $DOCS_DIR${NC}"
echo -e "${BLUE}Mode: $QUERY_MODE${NC}"
echo ""

# Function: Extract YAML frontmatter
extract_frontmatter() {
  local file="$1"

  if [ ! -f "$file" ]; then
    return
  fi

  echo -e "${YELLOW}📋 Frontmatter: $(basename "$file")${NC}"

  # Extract content between --- markers
  awk '/^---$/{flag=!flag; if(flag) next; else exit} flag' "$file" | head -10
  echo ""
}

# Function: Extract first paragraph
extract_first_paragraph() {
  local file="$1"

  if [ ! -f "$file" ]; then
    return
  fi

  echo -e "${YELLOW}📄 First Paragraph: $(basename "$file")${NC}"

  # Skip YAML frontmatter and extract first non-empty paragraph
  awk '
    /^---$/ { in_yaml = !in_yaml; next }
    !in_yaml && /^#/ { next }
    !in_yaml && NF > 0 && !found {
      print
      if (length($0) > 50) found = 1
    }
    found && NF == 0 { exit }
  ' "$file" | head -5
  echo ""
}

# Function: Extract Children section
extract_children() {
  local file="$1"

  if [ ! -f "$file" ]; then
    return
  fi

  echo -e "${YELLOW}👶 Children: $(basename "$file")${NC}"

  # Extract ## Children section
  awk '
    /^## Children$/ { in_children = 1; next }
    in_children && /^## / { exit }
    in_children && NF > 0 { print }
  ' "$file"
  echo ""
}

# Function: Show directory structure
show_structure() {
  local dir="$1"

  echo -e "${GREEN}📂 Directory Structure:${NC}"

  # Use tree if available, otherwise use find
  if command -v tree >/dev/null 2>&1; then
    tree -L 2 -I 'node_modules|.git' "$dir"
  else
    find "$dir" -maxdepth 2 -type f -name "*.md" | sort | sed 's|^|  |'
  fi
  echo ""
}

# Function: Process README files
process_readmes() {
  local dir="$1"

  echo -e "${GREEN}📖 README Analysis:${NC}"
  echo ""

  find "$dir" -name "README.md" -o -name "readme.md" | sort | while read -r readme; do
    extract_frontmatter "$readme"
    extract_first_paragraph "$readme"

    if [ "$QUERY_MODE" = "full" ]; then
      extract_children "$readme"
    fi
  done
}

# Main execution based on mode
case $QUERY_MODE in
  quick)
    # Quick mode: YAML frontmatter + first paragraph only
    find "$DOCS_DIR" -name "*.md" | sort | head -10 | while read -r file; do
      extract_frontmatter "$file"
      extract_first_paragraph "$file"
    done

    echo -e "${BLUE}💡 Tip: Use '-m structure' for directory overview${NC}"
    ;;

  structure)
    # Structure mode: Directory tree + README analysis
    show_structure "$DOCS_DIR"
    process_readmes "$DOCS_DIR"

    echo -e "${BLUE}💡 Tip: Use '-m full' to include Children sections${NC}"
    ;;

  full)
    # Full mode: Everything + Children sections
    show_structure "$DOCS_DIR"
    process_readmes "$DOCS_DIR"

    echo -e "${GREEN}✅ Full exploration complete${NC}"
    ;;

  *)
    echo "Error: Invalid mode: $QUERY_MODE"
    usage
    ;;
esac

echo ""
echo -e "${GREEN}🎯 Exploration complete${NC}"
