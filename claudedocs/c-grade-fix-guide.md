# C-Grade Documents Fix Guide

**Date**: 2025-10-13
**Target**: 51 C-grade documents (all scoring 70/100)
**Issue Pattern**: 1 error (broken links) + 1 warning (free text ratio > 30%)

## Quick Summary

**Do NOT use automated tools** - these documents contain mix of:
- Real broken links (need manual fixing)
- Example/placeholder links (documentation examples, should stay)
- Absolute path references (legitimate references to code)

**Manual review required** for each document.

## Fix Strategy by Document Type

### Type 1: Main README files (Priority: Critical)

**Files**:
- core/README.md (7 broken links)
- glossary/README.md (5 broken links)
- core/tags/README.md

**Approach**:
1. Read the Children section
2. Check if each child link exists
3. Options:
   - If child should exist → Create the child document
   - If child is placeholder → Remove from Children, add to "Future Work" section
   - If path is wrong → Fix the path

**Example Fix Pattern** (core/README.md:93):
```markdown
# Before:
* [Sub Feature](./sub-feature.md) @type:specification

# Option A: Remove (if it was just an example)
# Delete this line

# Option B: Create (if it should exist)
# Create docs/nextFractal/core/sub-feature.md with proper content

# Option C: Fix path (if wrong location)
* [Symbol System](./symbol-system.md) @type:specification
```

### Type 2: Tag documentation (Priority: High)

**Files**: All files in core/tags/ (15 files)

**Pattern**: Most broken links are in example sections showing how to use the tag.

**Approach**:
1. Distinguish between:
   - **Section header examples**: "# Children #Children" (these are documentation, keep)
   - **Actual broken links**: Links in Children sections pointing to non-existent docs
2. For tag docs, examples are **intentionally placeholder** - they show syntax, not real links
3. Only fix if the link claims to point to a real document but doesn't

**Example - Keep as is** (children.md:287):
```markdown
## 📝 Basic Usage

```markdown
* [Child 1](./child1.md) @type:specification
* [Child 2](./child2.md) @type:implementation
```

**This is DOCUMENTATION showing syntax - do NOT "fix" these!**

**Example - Actually broken** (parent.md:108):
```markdown
# Children #Children
* [Parser System](./parser/README.md) @type:specification
* [Analyzer System](./analyzer/README.md) @type:specification
```

**Check if parser/README.md exists. If not, this IS a broken link to fix.**

### Type 3: Glossary entries (Priority: Medium)

**Files**: All files in glossary/ (22 files)

**Pattern**: Define terms with examples. Examples often use placeholder links.

**Approach**:
1. Glossary entries should have:
   - Definition (✅ all have this)
   - Examples (may use placeholders)
   - Real references to actual documents
2. Fix only **References** section broken links
3. Leave example code blocks with placeholder links

**Example - Keep** (glossary/core/fractal-document.md):
```markdown
## Example

```markdown
* [Child Doc](./child.md)
```

**This is example syntax - keep it.**

**Example - Fix** (glossary/core/fractal-document.md):
```markdown
# References #References
* [Core System](../core.md) @type:architecture
```

**If core.md doesn't exist but ../core/README.md does, fix path.**

## Step-by-Step Fix Process

### Step 1: Categorize the Document

Look at the document type:
- Main README → Fix all Children links
- Tag documentation → Distinguish examples from real links
- Glossary entry → Fix References, keep Examples

### Step 2: Identify Broken Links in Critical Sections

**Critical sections** (must be valid):
- `# Children #Children`
- `# Parent #Parent`
- `# Dependencies #Dependencies`
- `# References #References`

**Non-critical sections** (may have placeholders):
- Example code blocks
- Usage demonstrations
- Syntax explanations

### Step 3: Apply Fix Decision Tree

For each broken link:

```
Is this link in a code block or "Example" section?
├─ Yes → Keep it (it's documentation)
└─ No → Continue...

Is this in a relationship section (Children, Parent, etc.)?
├─ Yes → Continue...
└─ No → Probably safe to remove

Does the document it's linking to SHOULD exist?
├─ Yes → Fix options:
│   ├─ Create the target document
│   ├─ Fix the path to correct location
│   └─ Remove and document in "Future Work"
└─ No → Remove the link
```

### Step 4: Verification

After fixing:
```bash
# Single doc check
node dist/cli/main-simple.js fractal --health-check docs/nextFractal/core/README.md

# Expected: Score increases from 70 to 80 (error removed)
```

## Detailed Fixes for High-Priority Documents

### core/README.md (7 broken links)

**Broken links to investigate**:
1. Line 90: `[Core System](../README.md)` - Check if nextFractal/README.md exists
2. Line 93: `[Sub Feature](./sub-feature.md)` - Remove (example, not real)
3. Line 96: `[Type System](./types.md)` - Remove (example, not real)
4. Line 184: `[Type System](./types.md)` - Same as above
5. Line 377: `[Parser System](./parser.md)` - Should be `./parser/document-analyzer.md`
6. Line 430: `[Validation Context](./tags/validation-rules.md#advanced)` - Check anchor
7. Line 458: `[Parser](./parser.md)` - Should be `./parser/document-analyzer.md`

**Recommended fixes**:
```bash
# Line 93, 96, 184: Remove (examples in code blocks)
# Line 377, 458: Change to ./parser/document-analyzer.md
# Line 90: Check if ../README.md exists, if not remove
# Line 430: Verify anchor #advanced exists in validation-rules.md
```

### glossary/README.md (5 broken links)

**Pattern**: Links to category directories without README.md

**Broken links** (from health check):
```
- glossary/core (directory)
- glossary/tags (directory)
- glossary/parser (directory)
- glossary/metadata (directory)
- glossary/validation (directory)
```

**Fix**: All these ARE directories. Add /README.md to each:
```markdown
# Before:
* [Core Concepts](./core) - Fundamental terms

# After:
* [Core Concepts](./core/README.md) - Fundamental terms
```

This is AUTOMATABLE! These are actual bugs, not examples.

### core/tags/parent.md (28 broken links!)

**Why so many**: This is a TAG DOCUMENTATION file, full of examples showing syntax.

**Approach**:
1. Read the file
2. Most links will be in "Example" or "Usage" sections
3. Keep example links
4. Only fix links in actual # Children, # References sections

**Likely outcome**: Most of the 28 are examples → keep them → Score stays at 70

This reveals a **health check limitation**: It can't distinguish documentation examples from real broken links!

## Automation Opportunities

### Safe to Automate: Directory Links

Pattern: Links to directories that exist, just missing /README.md

```typescript
// Pattern to fix:
if (linkPath points to directory && !linkPath.endsWith('/README.md')) {
  if (fs.existsSync(join(directory, 'README.md'))) {
    // Safe fix: Add /README.md
    replace(linkPath, linkPath + '/README.md');
  }
}
```

**Affected documents**: Mainly glossary/README.md

### NOT Safe to Automate

- Removing "example" links (might remove real documentation)
- Fixing paths without understanding intent
- Removing any link in tag documentation files

## Expected Outcomes

### After Manual Fix (1-2 hours)

**Realistic expectation**:
- 10-15 documents fixed to B-grade (80/100)
- Remaining 35-40 documents stay C-grade (examples are "broken links" by design)

**Documents likely to reach B-grade**:
- core/README.md → Fix 3-4 real broken links
- glossary/README.md → Add /README.md to 5 directories
- core/tags/README.md → Fix actual broken links in Children section
- A few glossary entries with real broken References

**Documents likely to stay C-grade**:
- All tag documentation files (full of examples)
- Some glossary entries (examples are part of definition)

### Health Check System Improvement Needed

**Problem identified**: Health check cannot distinguish:
- Real broken links (need fixing)
- Documentation examples (intentional "broken" links)

**Solution**: Add `--ignore-examples` flag:
```bash
node dist/cli/main-simple.js fractal --health-check file.md --ignore-examples
```

This would skip links in:
- Code fences (` ``` `)
- Sections with "Example" or "Usage" in heading
- Sections with "사용 예시" in heading

## Recommended Action Plan

### Immediate (30 minutes)

1. Fix glossary/README.md (5 directory links → add /README.md)
2. Fix core/README.md (remove example links, fix parser paths)
3. Run health check on these 2 files

**Expected**: 2 files move from C → B

### Short-term (1-2 hours)

4. Review core/tags/README.md Children section
5. Review top 5 glossary entries with broken References
6. Fix real broken links, leave examples

**Expected**: 3-5 more files move from C → B

### Long-term (Future improvement)

7. Implement `--ignore-examples` flag in health check
8. Re-run batch health check with new flag
9. Get accurate count of REAL broken links vs examples

**Expected**: Clearer picture of document health, fewer false positives

## Conclusion

**Key Insight**: Most "broken links" in C-grade documents are **intentional examples in documentation**.

**Immediate value**: Fix 5-10 real broken links manually (1-2 hours)

**Systematic solution**: Improve health check to ignore documentation examples

**Realistic outcome**:
- 5-10 documents move from C (70) → B (80)
- 40+ documents stay at C because examples are flagged as "broken"
- Free text ratio remains the bigger issue for most documents
