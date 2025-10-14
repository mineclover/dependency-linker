---
rdfId: dependency-linker/docs/nextFractal/example/README.md
id: fractal-examples
type: example
status: stable
version: 1.0.0
---

# Fractal Document Structure Examples

Minimal examples demonstrating `#labs` tags and symbol reference system.

## Parent #Parent

* [Fractal Document Overview](../overview.md) @type:guide !required - 프랙탈 문서 시스템 개요

## Children #Children

* [Contracts](./contracts.md) @type:example !required - UserCreationFlow 계약 예제
* [Types](./types.md) @type:example !required - User, Profile 타입 예제
* [Functions](./functions.md) @type:example !required - 검증 함수 예제
* [Symbol Index](./symbol.md) @type:index !optional - 자동 생성 심볼 인덱스

## Dependencies #Dependencies

* [Symbol System](../core/symbol-system.md) @type:feature !required - 심볼 참조 시스템
* [6-Layer Structure](../conventions/6-layer-structure.md) @type:convention !required - 6-layer 구조 컨벤션

## Siblings.Related #Siblings.Related

* [Core System](../core/README.md) @type:architecture #relation:complementary - 핵심 시스템
* [Conventions](../conventions/README.md) @type:convention #relation:complementary - 컨벤션 시스템

## Files

- [contracts.md](./contracts.md) - Experimental symbol (UserCreationFlow #labs)
- [types.md](./types.md) - Stable types (User, Profile)
- [functions.md](./functions.md) - Stable functions
- [symbol.md](./symbol.md) - Auto-generated index

## Key Concepts

Experimental symbols use `#labs` tag. Reference with URL-encoded anchor: `[Symbol](./file.md#symbolname%20#labs)`.

Stable symbols omit `#labs` tag. Stabilization removes tag and updates dependent documents.

---

*Last Updated: 2025-10-14*
