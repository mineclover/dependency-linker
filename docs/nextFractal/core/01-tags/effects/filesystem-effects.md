---
rdfId: dependency-linker/docs/nextFractal/core/tags/effects/filesystem
id: filesystem-effects
type: specification
status: stable
version: 1.0.0
---

# File System Effects

**Layer**: 4 (Effects)

**Category**: I/O Operations

---

# Parent #Parent

* [Effects Overview](../effects.md) @type:specification

# Dependencies #Dependencies

* [Contracts](../contracts.md) @type:specification - Interface definitions
* [Types](../types.md) @type:specification - Data models

---

## Overview #Overview

File system effect functions for reading, writing, and managing markdown documents.

**Core Operations**:
- **readDocument**: Read markdown file content
- **writeDocument**: Write markdown file content
- **listDocumentsInDirectory**: List all `.md` files in a directory
- **checkFileExists**: Verify file existence for link validation

---

## readDocument #readDocument

Read markdown document from filesystem.

**Signature**:
```typescript
async function readDocument(
  filePath: string
): Promise<string>
```

**Purpose**:
- Read markdown files from filesystem
- Most basic I/O effect

**Implementation**:
```typescript
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

async function readDocument(
  filePath: string
): Promise<string> {
  try {
    const absolutePath = resolve(filePath);
    const content = await readFile(absolutePath, "utf-8");
    return content;
  } catch (error) {
    if (error.code === "ENOENT") {
      throw new Error(`Document not found: ${filePath}`);
    }
    if (error.code === "EACCES") {
      throw new Error(`Permission denied: ${filePath}`);
    }
    throw new Error(`Failed to read document: ${filePath} - ${error.message}`);
  }
}
```

**Error Cases**:
```typescript
// ❌ File not found
await readDocument("./nonexistent.md")
// => Error: Document not found: ./nonexistent.md

// ❌ Permission denied
await readDocument("/root/protected.md")
// => Error: Permission denied: /root/protected.md

// ❌ Invalid encoding
await readDocument("./binary-file.pdf")
// => Error: Failed to read document: ... (encoding error)
```

---

## writeDocument #writeDocument

Write markdown document to filesystem.

**Signature**:
```typescript
async function writeDocument(
  filePath: string,
  content: string
): Promise<void>
```

**Purpose**:
- Write markdown files to filesystem
- Create or update documents
- Auto-create parent directories

**Implementation**:
```typescript
import { writeFile, mkdir } from "node:fs/promises";
import { resolve, dirname } from "node:path";

async function writeDocument(
  filePath: string,
  content: string
): Promise<void> {
  try {
    const absolutePath = resolve(filePath);
    const dir = dirname(absolutePath);

    // Create directory if not exists
    await mkdir(dir, { recursive: true });

    // Write file
    await writeFile(absolutePath, content, "utf-8");
  } catch (error) {
    if (error.code === "EACCES") {
      throw new Error(`Permission denied: ${filePath}`);
    }
    if (error.code === "ENOSPC") {
      throw new Error(`Disk full: ${filePath}`);
    }
    throw new Error(`Failed to write document: ${filePath} - ${error.message}`);
  }
}
```

**Error Cases**:
```typescript
// ❌ Permission denied
await writeDocument("/root/file.md", "content")
// => Error: Permission denied: /root/file.md

// ❌ Disk full
await writeDocument("./huge-file.md", "x".repeat(1e10))
// => Error: Disk full: ./huge-file.md
```

---

## listDocumentsInDirectory #listDocumentsInDirectory

List all markdown files in a directory.

**Signature**:
```typescript
async function listDocumentsInDirectory(
  dirPath: string,
  recursive: boolean = false
): Promise<string[]>
```

**Purpose**:
- List all `.md` files in directory
- Support recursive scanning
- Used for batch operations

**Implementation**:
```typescript
import { readdir } from "node:fs/promises";
import { join, resolve } from "node:path";

async function listDocumentsInDirectory(
  dirPath: string,
  recursive: boolean = false
): Promise<string[]> {
  const absolutePath = resolve(dirPath);
  const results: string[] = [];

  async function scan(dir: string): Promise<void> {
    const entries = await readdir(dir, { withFileTypes: true });

    for (const entry of entries) {
      const fullPath = join(dir, entry.name);

      if (entry.isDirectory()) {
        if (recursive) {
          await scan(fullPath);
        }
      } else if (entry.isFile() && entry.name.endsWith(".md")) {
        results.push(fullPath);
      }
    }
  }

  await scan(absolutePath);
  return results;
}
```

**Usage Examples**:
```typescript
// ✅ Single level
const files = await listDocumentsInDirectory("./docs", false);
// => ["./docs/README.md", "./docs/overview.md"]

// ✅ Recursive
const allFiles = await listDocumentsInDirectory("./docs", true);
// => ["./docs/README.md", "./docs/features/auth.md", "./docs/guides/setup.md"]
```

---

## checkFileExists #checkFileExists

Check if file exists (for link validation).

**Signature**:
```typescript
async function checkFileExists(
  filePath: string
): Promise<boolean>
```

**Purpose**:
- Validate broken links
- Implements ValidationContract "Valid Links"
- Non-throwing alternative to readDocument

**Implementation**:
```typescript
import { access } from "node:fs/promises";
import { resolve } from "node:path";

async function checkFileExists(
  filePath: string
): Promise<boolean> {
  try {
    const absolutePath = resolve(filePath);
    await access(absolutePath);
    return true;
  } catch {
    return false;
  }
}
```

**Usage Examples**:
```typescript
await checkFileExists("./docs/feature.md") // => true
await checkFileExists("./docs/missing.md") // => false
```

---

*Last Updated: 2025-10-14*
*Layer: 4 (Effects - File System)*
