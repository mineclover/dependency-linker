# Health Check Improvement Implementation Plan

**Date**: 2025-10-13
**Status**: Implementation in progress

## Root Cause Summary

50 C-grade documents are primarily due to health check tool limitations, not document quality:

1. **False Positive (95%)**: Health check detects example code block links as broken links
2. **Free Text Ratio (100%)**: Single 30% threshold inappropriate for all document types

## Implementation Strategy

### Phase 1: Code Fence Detection (Priority: P0)

**Problem**: Link validation doesn't skip code blocks, causing false positives

**Files to modify**:
- `src/parsers/markdown/FractalHeadingTagParser.ts` - Add helper method
- `src/parsers/markdown/FractalDocumentAnalyzer.ts` - Apply filtering to section content

**Approach**:
1. Extract code fence detection logic into reusable helper method
2. Filter out code block content from section.content before link parsing
3. Alternative: Track code fence state in parseSection() to skip links inside code

**Implementation Option A** (Simpler, recommended):
Add filtering to FractalDocumentAnalyzer.parseSection() - skip links detected inside code fences

```typescript
private parseSection(section: Section, filePath: string): RelationshipItem[] {
    const items: RelationshipItem[] = [];
    const lines = section.content.split("\n");

    // Track code fence state
    let inCodeBlock = false;
    let codeFenceMarker = '';
    let currentItem: Partial<RelationshipItem> | null = null;

    for (let i = 0; i < lines.length; i++) {
        const line = lines[i];

        // Check for code fence (``` or ````)
        const fenceMatch = /^(`{3,4})/.exec(line);
        if (fenceMatch) {
            if (!inCodeBlock) {
                inCodeBlock = true;
                codeFenceMarker = fenceMatch[1];
            } else if (fenceMatch[1] === codeFenceMarker) {
                inCodeBlock = false;
                codeFenceMarker = '';
            }
            continue;
        }

        // Skip links inside code blocks
        if (inCodeBlock) continue;

        // ... existing link parsing logic ...
    }

    // ... rest of method ...
}
```

**Expected Impact**:
- 45-48 documents: C (70) → A (90)
- Improvement: 32 A-grade → 77-80 A-grade (240% increase)

### Phase 2: Document Type-Specific Thresholds (Priority: P1)

**Problem**: 30% free text threshold too strict for glossaries and guides

**Files to modify**:
- `src/cli/handlers/fractal-handler.ts` - Add type-specific threshold support

**Implementation**:

```typescript
// Update HealthCheckOptions interface
interface HealthCheckOptions {
    format?: "text" | "json";
    thresholds?: {
        freeTextRatio?: number | { [docType: string]: number };
        minDefinitionLength?: number;
    };
}

// Update runDocumentHealthCheck()
function getThresholdForDocType(
    docType: string | undefined,
    thresholds: any
): number {
    if (typeof thresholds.freeTextRatio === 'number') {
        return thresholds.freeTextRatio;
    }

    const typeThresholds = thresholds.freeTextRatio || {};

    // Document type-specific defaults
    const defaults: { [key: string]: number } = {
        'glossary': 0.70,
        'reference': 0.70,
        'guide': 0.60,
        'specification': 0.50,
        'default': 0.30
    };

    return typeThresholds[docType || 'default'] || defaults[docType || 'default'] || defaults.default;
}
```

**CLI Usage**:
```bash
# Custom threshold for specific document type
node dist/cli/main-simple.js fractal --health-check glossary.md --threshold-glossary 70

# Or use JSON config
node dist/cli/main-simple.js fractal --batch-health docs/nextFractal \
  --thresholds '{"glossary": 0.70, "guide": 0.60, "specification": 0.50}'
```

**Expected Impact**:
- 2-5 documents: C (70) → A (100)
- Total improvement: 77-80 A-grade → 82-84 A-grade (300% total increase)

## Testing Plan

### Phase 1 Test Cases

1. **Code fence detection**:
   - Links inside triple backticks → skipped
   - Links inside quadruple backticks → skipped
   - Links before/after code blocks → detected
   - Nested code block markers → handled correctly

2. **Regression tests**:
   - Real links (outside code blocks) → still detected
   - No false negatives introduced

### Phase 2 Test Cases

1. **Type-specific thresholds**:
   - Glossary document with 85% free text → passes
   - Guide document with 70% free text → passes
   - Specification with 40% free text → passes
   - Unknown type defaults to 30% threshold

2. **CLI integration**:
   - Threshold flags parsed correctly
   - JSON config format supported
   - Backward compatibility with single threshold value

## Validation Metrics

**Before**:
- Total: 84 documents
- A-grade: 32 (38%)
- C-grade: 50 (60%)

**After Phase 1** (code fence detection):
- Total: 84 documents
- A-grade: 77-80 (92-95%)
- C-grade: 4-7 (5-8%)

**After Phase 2** (type-specific thresholds):
- Total: 84 documents
- A-grade: 82-84 (98-100%)
- C-grade: 0-2 (0-2%)

**Overall improvement**: 38% → 98% = 160% increase

## Risks and Mitigations

**Risk 1**: Code fence detection may miss edge cases
- **Mitigation**: Comprehensive test suite covering nested fences, indented code, etc.

**Risk 2**: Type-specific thresholds may be too lenient
- **Mitigation**: Start with conservative values, tune based on batch results

**Risk 3**: Backward compatibility broken
- **Mitigation**: Support both single threshold (number) and type-specific (object) formats

## Implementation Order

1. ✅ Root cause analysis complete
2. 🔄 Phase 1 implementation: Code fence detection
3. ⏳ Phase 1 testing: Run batch health check
4. ⏳ Phase 2 implementation: Type-specific thresholds
5. ⏳ Phase 2 testing: Final batch validation
6. ⏳ Documentation: Update health check guide with findings

## Success Criteria

- [ ] All test cases pass
- [ ] Batch health check shows 95%+ A-grade documents
- [ ] No regression in detecting real broken links
- [ ] CLI maintains backward compatibility
- [ ] Documentation updated with new features

---

*Created: 2025-10-13*
*Last Updated: 2025-10-13*
