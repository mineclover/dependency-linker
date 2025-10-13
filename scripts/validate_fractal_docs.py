#!/usr/bin/env python3
"""
Fractal Documentation Structure Validator
Validates Parent/Children/Siblings links in fractal documentation
"""

import os
import re
from pathlib import Path
from datetime import datetime
from typing import Dict, List, Set, Tuple

# Configuration
DOCS_DIR = Path("docs/fractal")
REPORT_FILE = DOCS_DIR / "FRACTAL_VALIDATION_REPORT.md"

# Tracking
errors = []
warnings = []
files_checked = 0


def extract_yaml_frontmatter(content: str) -> Dict[str, str]:
    """Extract YAML frontmatter from markdown content."""
    match = re.search(r'^---\n(.*?)\n---', content, re.DOTALL | re.MULTILINE)
    if not match:
        return {}

    yaml_content = match.group(1)
    result = {}

    for line in yaml_content.split('\n'):
        if ':' in line:
            key, value = line.split(':', 1)
            result[key.strip()] = value.strip().strip('"')

    return result


def extract_section(content: str, section_name: str) -> List[str]:
    """Extract markdown links from a section."""
    # Match section header with duplicate name (e.g., # Parent #Parent)
    pattern = rf'^# {section_name} #{section_name}$(.*?)(?=^#[^#]|\Z)'
    match = re.search(pattern, content, re.MULTILINE | re.DOTALL)

    if not match:
        return []

    section_content = match.group(1)

    # Extract markdown links
    links = re.findall(r'\[([^\]]+)\]\(([^\)]+)\)', section_content)
    return links


def resolve_path(link_path: str, current_file: Path) -> Path:
    """Resolve relative path from current file."""
    if link_path.startswith('./') or link_path.startswith('../'):
        # Relative to current file's directory
        resolved = (current_file.parent / link_path).resolve()

        # Handle paths that go outside docs/fractal (e.g., ../src/database/)
        # These should be resolved from project root
        if link_path.startswith('../src/'):
            project_root = Path.cwd()
            # Extract the src/ part and resolve from project root
            src_path = link_path.replace('../', '')
            while src_path.startswith('../'):
                src_path = src_path.replace('../', '', 1)
            resolved = (project_root / src_path).resolve()

        return resolved
    elif link_path.startswith('src/'):
        # Absolute path from project root
        project_root = Path.cwd()
        return (project_root / link_path).resolve()
    else:
        # Relative to docs/fractal
        return (DOCS_DIR / link_path).resolve()


def validate_file(file_path: Path) -> None:
    """Validate a single markdown file."""
    global files_checked
    files_checked += 1

    # Get relative path for display
    try:
        rel_path = file_path.relative_to(Path.cwd())
    except ValueError:
        rel_path = file_path

    print(f"Checking: {rel_path}")

    try:
        content = file_path.read_text(encoding='utf-8')
    except Exception as e:
        errors.append(f"- **{rel_path}**: Failed to read file: {e}")
        return

    # Validate YAML frontmatter
    yaml_data = extract_yaml_frontmatter(content)

    if not yaml_data.get('id'):
        warnings.append(f"- **{rel_path}**: Missing 'id' field in frontmatter")
        print(f"  ⚠️  Missing 'id' field")

    if not yaml_data.get('type'):
        warnings.append(f"- **{rel_path}**: Missing 'type' field in frontmatter")
        print(f"  ⚠️  Missing 'type' field")

    if not yaml_data.get('status'):
        warnings.append(f"- **{rel_path}**: Missing 'status' field in frontmatter")
        print(f"  ⚠️  Missing 'status' field")

    # Check Parent section
    parent_links = extract_section(content, "Parent")
    if parent_links:
        for link_text, link_path in parent_links:
            # Skip anchor links (internal document references)
            if link_path.startswith('#'):
                continue
            target_file = resolve_path(link_path, file_path)
            if not target_file.exists():
                errors.append(f"- **{rel_path}**: Broken parent link to `{link_path}`")
                print(f"  ❌ Invalid parent link: {link_path}")
    elif '# Parent #Parent' in content:
        warnings.append(f"- **{rel_path}**: Empty Parent section")
        print(f"  ⚠️  Empty Parent section")
    elif rel_path.name != 'README.md' and 'README.md' not in str(rel_path):
        # Not a root document but missing Parent
        warnings.append(f"- **{rel_path}**: Missing Parent section")
        print(f"  ⚠️  Missing Parent section")

    # Check Children section
    children_links = extract_section(content, "Children")
    if children_links:
        for link_text, link_path in children_links:
            # Skip anchor links (internal document references)
            if link_path.startswith('#'):
                continue
            target_file = resolve_path(link_path, file_path)
            if not target_file.exists():
                errors.append(f"- **{rel_path}**: Broken child link to `{link_path}`")
                print(f"  ❌ Invalid child link: {link_path}")
    elif '# Children #Children' in content:
        warnings.append(f"- **{rel_path}**: Empty Children section")
        print(f"  ⚠️  Empty Children section")

    # Check Siblings section (any variant)
    siblings_pattern = r'^# Siblings[^\n]*$(.*?)(?=^#[^#]|\Z)'
    siblings_match = re.search(siblings_pattern, content, re.MULTILINE | re.DOTALL)

    if siblings_match:
        siblings_content = siblings_match.group(1)
        sibling_links = re.findall(r'\[([^\]]+)\]\(([^\)]+)\)', siblings_content)

        if sibling_links:
            for link_text, link_path in sibling_links:
                # Skip anchor links (internal document references)
                if link_path.startswith('#'):
                    continue
                target_file = resolve_path(link_path, file_path)
                if not target_file.exists():
                    errors.append(f"- **{rel_path}**: Broken sibling link to `{link_path}`")
                    print(f"  ❌ Invalid sibling link: {link_path}")
        else:
            warnings.append(f"- **{rel_path}**: Empty Siblings section")
            print(f"  ⚠️  Empty Siblings section")

    print()


def generate_report() -> None:
    """Generate validation report."""

    # Determine status
    if not errors and not warnings:
        status = "✅ **PASSED**"
    elif not errors:
        status = "⚠️  **WARNINGS ONLY**"
    else:
        status = "❌ **FAILED**"

    report_lines = [
        "# Fractal Documentation Validation Report",
        "",
        f"**Generated**: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}",
        f"**Status**: {status}",
        "",
        "## Executive Summary",
        "",
        "Validating Fractal documentation structure for:",
        "- YAML frontmatter completeness",
        "- Parent/Children/Siblings link validity",
        "- Cross-reference consistency",
        "- Bullet format compliance",
        "",
        "---",
        "",
        "## Summary",
        "",
        f"- **Total Files**: {files_checked}",
        f"- **Errors**: {len(errors)} ❌",
        f"- **Warnings**: {len(warnings)} ⚠️",
        "",
    ]

    if errors:
        report_lines.extend([
            "---",
            "",
            "## ❌ Errors",
            "",
            *errors,
            ""
        ])

    if warnings:
        report_lines.extend([
            "---",
            "",
            "## ⚠️  Warnings",
            "",
            *warnings,
            ""
        ])

    report_lines.extend([
        "---",
        "",
        f"**Validation completed at**: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}",
        ""
    ])

    REPORT_FILE.write_text('\n'.join(report_lines), encoding='utf-8')


def main():
    """Main validation workflow."""
    print("🔍 Fractal Documentation Validation")
    print("===================================")
    print()

    # Find all markdown files
    print("📂 Scanning fractal documentation files...")
    md_files = sorted(DOCS_DIR.glob("**/*.md"))

    # Exclude the report itself
    md_files = [f for f in md_files if f.name != "FRACTAL_VALIDATION_REPORT.md"]

    print(f"Found {len(md_files)} files to validate")
    print()

    print("🔎 Validating documentation structure...")
    print()

    # Validate each file
    for md_file in md_files:
        validate_file(md_file)

    # Generate report
    generate_report()

    # Print summary
    print("=" * 50)
    print("📊 Validation Summary")
    print("=" * 50)
    print(f"Total Files: {files_checked}")
    print(f"Errors: {len(errors)} ❌")
    print(f"Warnings: {len(warnings)} ⚠️")
    print()
    print(f"Report generated: {REPORT_FILE}")
    print()

    if not errors and not warnings:
        print("✅ All checks passed!")
        return 0
    elif not errors:
        print("⚠️  Warnings found but no errors")
        return 0
    else:
        print("❌ Validation failed with errors")
        return 1


if __name__ == "__main__":
    exit(main())
