---
id: "fractal/guides/symbol-dependency-analysis"
type: "guide"
status: "active"
---

# Symbol Dependency Analysis

심볼 레벨 의존성 분석 가이드

# Parent #Parent

* [Guides](./README.md) - 가이드 카테고리

# Children #Children

None

# Siblings.Related #Siblings.Related

* [User Guide](./user-guide-complete.md) - 완전한 사용자 가이드
* [Best Practices](./best-practices.md) - 모범 사례

---

## Overview

Symbol-level dependency tracking for TypeScript/JavaScript projects.

## Dependency Types

### 1. Call Expressions
함수/메서드 호출 추적:
```typescript
user.save();          // method call
createUser(data);     // function call
super.init();         // super call
```

### 2. Instantiation
클래스 인스턴스화:
```typescript
const user = new User();
const service = new UserService();
```

### 3. Type References
타입 참조 추적:
```typescript
const user: User = {};
function process(data: UserData): void {}
```

### 4. Class Inheritance
클래스 상속 관계:
```typescript
class Admin extends User {}
class Service implements IService {}
```

## Usage

### Query Symbol Dependencies
```typescript
import { globalQueryEngine } from '@context-action/dependency-linker';

// Call expressions
const calls = await globalQueryEngine.execute('ts-call-expressions', ast, context);

// New expressions
const instantiations = await globalQueryEngine.execute('ts-new-expressions', ast, context);

// Type references
const typeRefs = await globalQueryEngine.execute('ts-type-references', ast, context);
```

### Store in Graph Database
```typescript
// Store call relationship
await db.upsertRelationship({
  fromNodeId: callerId,
  toNodeId: calleeId,
  type: 'calls',
  properties: { line: 42 }
});

// Store inheritance
await db.upsertRelationship({
  fromNodeId: childClassId,
  toNodeId: parentClassId,
  type: 'extends-class'
});
```

## Edge Types

| Edge Type | Parent | Transitive | Description |
|-----------|--------|------------|-------------|
| `calls` | `uses` | Yes | Function/method calls |
| `instantiates` | `uses` | Yes | Object creation |
| `references-type` | `uses` | No | Type annotations |
| `extends-class` | `inherits` | Yes | Class inheritance |
| `implements-interface` | `inherits` | Yes | Interface implementation |

## Performance Tips

- Use batch queries for multiple files
- Enable query result caching
- Filter by symbol type for focused analysis

---

**Last Updated**: 2025-10-13
**Status**: Active
