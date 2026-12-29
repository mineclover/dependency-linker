---
rdfId: dependency-linker/docs/nextFractal/core/01-tags/api-details/api-examples.md
id: api-examples
type: guide
status: stable
version: 1.0.0
---

# API Examples

## Parent #Parent

* [API 태그](./README.md) @type:specification - 상위 API 태그 문서

### Backend System (백엔드 시스템)

```markdown
# API #API

* [REST API](./api/rest.md) @type:api !required
  * 모든 REST 엔드포인트
* [GraphQL API](./api/graphql.md) @type:api !recommended
  * GraphQL 스키마 및 리졸버
* [WebSocket API](./api/websocket.md) @type:api
  * 실시간 통신 프로토콜

# Examples #Examples

* [API Examples](./examples/api.md) @type:example !recommended
  * 실제 사용 예시

# Tests #Tests

* [API Tests](../../tests/api.test.ts) @type:test !required
  * 통합 테스트
```

---

### Library/SDK (라이브러리/SDK)

```markdown
# API #API

* [Public API](./api/public-api.md) @type:api !required
  * 공개 인터페이스
  * 클래스/메서드/함수
* [Type Definitions](./api/types.md) @type:api !required
  * TypeScript 타입 정의

# Examples #Examples

* [Usage Examples](./examples/usage.md) @type:example !recommended
  * 코드 사용 예시
```

---

### CLI Tool (CLI 도구)

```markdown
# API #API

* [CLI Commands](./api/cli.md) @type:api !required
  * 모든 명령어 및 플래그
  * 사용법 및 옵션

# Examples #Examples

* [CLI Examples](./examples/cli-usage.md) @type:example !recommended
  * 실전 명령어 예시
```
