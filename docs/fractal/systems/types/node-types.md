---
id: "fractal/systems/types/node-types"
type: "reference"
status: "active"
---

# Node Types

**노드 타입**: 노드가 무엇을 수식하는지 식별

## 개요

Node Type은 그래프 데이터베이스의 각 노드가 수식하는 대상을 명확히 식별합니다. 모든 노드는 반드시 하나의 type을 가지며, 이는 파일, 클래스, 함수 등 코드베이스의 구체적인 요소를 나타냅니다.

# Parent #Parent

* [Type System](./README.md) - 타입 시스템 카테고리

# Siblings.Related #Siblings.Related

* [Edge Types](./edge-types.md) - 엣지 타입 분류
* [Semantic Tags](./semantic-tags.md) - 시맨틱 태그 매핑

---

## Node Type 분류

### 1. File & Resource Types
코드 파일과 리소스를 나타냅니다.

| Type | 설명 | 예시 |
|------|------|------|
| `file` | 소스 코드 파일 | `src/auth/UserService.ts` |
| `external-resource` | 외부 리소스 (URL 등) | `https://api.example.com` |
| `missing-file` | 존재하지 않는 파일 참조 | 깨진 import |
| `library` | 외부 라이브러리 | `react`, `express` |
| `package` | NPM 패키지 | `@types/node` |

### 2. Code Symbol Types
코드 심볼 (LSP SymbolKind 기반)

| Type | 설명 | 예시 |
|------|------|------|
| `class` | 클래스 정의 | `class UserService` |
| `interface` | 인터페이스 정의 | `interface IUser` |
| `function` | 함수 정의 | `function calculate()` |
| `method` | 메서드 정의 | `class.method()` |
| `property` | 속성/필드 | `class.field` |
| `variable` | 변수 | `const user` |
| `constant` | 상수 | `const MAX_SIZE = 100` |
| `type` | 타입 별칭 | `type UserId = string` |
| `enum` | 열거형 | `enum Status` |
| `constructor` | 생성자 | `constructor()` |

### 3. Declaration Types
선언 및 export/import 관련

| Type | 설명 | 예시 |
|------|------|------|
| `export` | Export 선언 | `export { User }` |
| `import` | Import 선언 | `import { User }` |

### 4. Documentation Types
문서화 관련 노드

| Type | 설명 | 예시 |
|------|------|------|
| `heading-symbol` | 마크다운 헤딩 심볼 | `# Architecture` |
| `symbol` | 심볼 참조 | `@UserService` |

### 5. Error Types
오류 및 누락 관련

| Type | 설명 | 예시 |
|------|------|------|
| `file_not_found` | 파일을 찾을 수 없음 | 깨진 import |
| `broken_reference` | 깨진 참조 | 존재하지 않는 심볼 |

---

# Dependencies #Dependencies

* [Architecture/Extraction](../architecture/extraction.md) - 노드 타입 추출 과정

---

**Last Updated**: 2025-10-12
**Total Types**: 21
**Source**: LSP SymbolKind + Custom Extensions
