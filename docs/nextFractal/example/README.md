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

* [Contracts](./01-contracts.md) @type:example !required - UserCreationFlow 계약 예제
* [Types](./02-types.md) @type:example !required - User, Profile 타입 예제
* [Functions](./03-functions.md) @type:example !required - 검증 함수 예제
* [Symbol Index](./04-symbol.md) @type:index !optional - 자동 생성 심볼 인덱스

## Dependencies #Dependencies

* [Symbol System](../core/02-symbol-system.md) @type:feature !required - 심볼 참조 시스템
* [6-Layer Structure](../conventions/02-6-layer-structure.md) @type:convention !required - 6-layer 구조 컨벤션

## Siblings.Related #Siblings.Related

* [Core System](../core/README.md) @type:architecture #relation:complementary - 핵심 시스템
* [Conventions](../conventions/README.md) @type:convention #relation:complementary - 컨벤션 시스템

## Files

- [contracts.md](./01-contracts.md) - Experimental symbol (UserCreationFlow #labs)
- [types.md](./02-types.md) - Stable types (User, Profile)
- [functions.md](./03-functions.md) - Stable functions
- [symbol.md](./04-symbol.md) - Auto-generated index

## Key Concepts

Experimental symbols use `#labs` tag. Reference with URL-encoded anchor: `[Symbol](./file.md#symbolname%20#labs)`.

Stable symbols omit `#labs` tag. Stabilization removes tag and updates dependent documents.

---

*Last Updated: 2025-10-14*
