---
rdfId: dependency-linker/docs/nextFractal/core/tags/effects/external
id: external-effects
type: specification
status: stable
version: 1.0.0
---

# External Effects

**Layer**: 4 (Effects)

**Category**: External Interactions

---

# Parent #Parent

* [Effects Overview](../effects.md) @type:specification

# Dependencies #Dependencies

* [Contracts](../contracts.md) @type:specification - ValidationContract for link checking

---

## Overview #Overview

Effect functions for external interactions: network operations and logging.

**Categories**:
- **Network Effects**: HTTP requests, external link validation
- **Logging Effects**: Event logging, analysis tracking

---

## NetworkEffects #NetworkEffects

### fetchExternalDocument

Fetch external document via HTTP/HTTPS.

**Signature**:
```typescript
async function fetchExternalDocument(
  url: string,
  timeout: number = 5000
): Promise<string>
```

**Purpose**:
- Fetch external markdown documents
- Validate external links (ValidationContract)
- Configurable timeout for reliability

**Implementation**:
```typescript
async function fetchExternalDocument(
  url: string,
  timeout: number = 5000
): Promise<string> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeout);

  try {
    const response = await fetch(url, {
      signal: controller.signal
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    const content = await response.text();
    return content;
  } catch (error) {
    if (error.name === "AbortError") {
      throw new Error(`Timeout fetching ${url}`);
    }
    throw new Error(`Failed to fetch ${url}: ${error.message}`);
  } finally {
    clearTimeout(timeoutId);
  }
}
```

**Usage Examples**:
```typescript
// ✅ Success
const content = await fetchExternalDocument("https://example.com/doc.md");
// => "# Document\n\n..."

// ❌ 404 Not Found
await fetchExternalDocument("https://example.com/missing.md")
// => Error: HTTP 404: Not Found

// ❌ Timeout
await fetchExternalDocument("https://slow-server.com/doc.md", 1000)
// => Error: Timeout fetching https://slow-server.com/doc.md
```

---

### checkExternalLinkValid

Check external link validity using HEAD request.

**Signature**:
```typescript
async function checkExternalLinkValid(
  url: string,
  timeout: number = 5000
): Promise<boolean>
```

**Purpose**:
- Validate external links without downloading content
- HEAD request for performance optimization
- Used in ValidationContract "Valid Links" check

**Implementation**:
```typescript
async function checkExternalLinkValid(
  url: string,
  timeout: number = 5000
): Promise<boolean> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeout);

  try {
    const response = await fetch(url, {
      method: "HEAD",
      signal: controller.signal
    });

    // Accept 2xx and 3xx status codes
    return response.ok || (response.status >= 300 && response.status < 400);
  } catch {
    return false;
  } finally {
    clearTimeout(timeoutId);
  }
}
```

**Usage Examples**:
```typescript
await checkExternalLinkValid("https://example.com/doc.md") // => true
await checkExternalLinkValid("https://example.com/404.md") // => false
await checkExternalLinkValid("https://invalid-domain.xyz/") // => false
```

---

## LoggingEffects #LoggingEffects

### logAnalysisEvent

Log document analysis events for monitoring and debugging.

**Signature**:
```typescript
async function logAnalysisEvent(
  logger: Logger,
  event: AnalysisEvent
): Promise<void>
```

**Types**:
```typescript
interface AnalysisEvent {
  type: "start" | "complete" | "error";
  filePath: string;
  timestamp: number;
  duration?: number;
  error?: string;
}

interface Logger {
  info(message: string, metadata?: any): void;
  warn(message: string, metadata?: any): void;
  error(message: string, metadata?: any): void;
}
```

**Purpose**:
- Track analysis pipeline execution
- Monitor performance and errors
- Support debugging and diagnostics

**Implementation**:
```typescript
async function logAnalysisEvent(
  logger: Logger,
  event: AnalysisEvent
): Promise<void> {
  const { type, filePath, timestamp, duration, error } = event;

  switch (type) {
    case "start":
      logger.info(`Analysis started: ${filePath}`, { timestamp });
      break;

    case "complete":
      logger.info(`Analysis complete: ${filePath}`, {
        timestamp,
        duration: `${duration}ms`
      });
      break;

    case "error":
      logger.error(`Analysis failed: ${filePath}`, {
        timestamp,
        error
      });
      break;
  }
}
```

**Usage Example**:
```typescript
// Log analysis start
await logAnalysisEvent(logger, {
  type: "start",
  filePath: "./docs/feature.md",
  timestamp: Date.now()
});

// Log completion
await logAnalysisEvent(logger, {
  type: "complete",
  filePath: "./docs/feature.md",
  timestamp: Date.now(),
  duration: 125
});

// Log error
await logAnalysisEvent(logger, {
  type: "error",
  filePath: "./docs/feature.md",
  timestamp: Date.now(),
  error: "Invalid frontmatter"
});
```

---

## Integration Example #IntegrationExample

Complete external effects workflow:

```typescript
async function validateAndFetchDocument(
  url: string,
  logger: Logger
): Promise<string> {
  // Log start
  await logAnalysisEvent(logger, {
    type: "start",
    filePath: url,
    timestamp: Date.now()
  });

  try {
    // Validate link first (HEAD request)
    const isValid = await checkExternalLinkValid(url);
    if (!isValid) {
      throw new Error(`Invalid link: ${url}`);
    }

    // Fetch document content (GET request)
    const content = await fetchExternalDocument(url);

    // Log success
    await logAnalysisEvent(logger, {
      type: "complete",
      filePath: url,
      timestamp: Date.now(),
      duration: 250
    });

    return content;
  } catch (error) {
    // Log error
    await logAnalysisEvent(logger, {
      type: "error",
      filePath: url,
      timestamp: Date.now(),
      error: error.message
    });

    throw error;
  }
}
```

---

*Last Updated: 2025-10-14*
*Layer: 4 (Effects - External)*
