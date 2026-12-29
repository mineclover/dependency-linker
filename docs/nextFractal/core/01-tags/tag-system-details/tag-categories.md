---
rdfId: dependency-linker/docs/nextFractal/core/01-tags/tag-system-details/tag-categories.md
id: tag-system-tag-categories
type: specification
status: stable
version: 1.0.0
---

# 태그 카테고리

## Parent #Parent

* [프랙탈 태그 시스템](./README.md) @type:specification - 상위 태그 시스템 문서

### 1. 계층 관계 (Hierarchical)

**목적**: 문서의 상하 구조 표현

```
Parent (1개)
  ↓
Current Document
  ↓
Children (0..N개)
```

**특징**:
- Parent는 정확히 1개 (Root 문서 제외)
- Children은 무제한 (깊이 제한 없음)
- 순환 참조 금지

**사용 예시**:
```markdown
# Parent #Parent

* [Core Systems](../README.md) @type:architecture

# Children #Children

* [Type System](./types.md) @type:specification
* [Query System](./query.md) @type:specification
```

---

### 2. 의존 관계 (Dependency)

**목적**: 이해/구현을 위해 필요한 선행 지식

```
Dependencies
  ↓
Current Document
  ↓
Implements (구현)
```

**특징**:
- 강도 표시: `!required`, `!recommended`, `!optional`
- 순환 의존 주의
- 외부 의존성 지원: `@external:domain`

**사용 예시**:
```markdown
# Dependencies #Dependencies

* [Type System](./types.md) @type:specification !required - 타입 정의
* [Parser System](./parser.md) @type:specification !recommended - 파싱 로직
```

---

### 3. 검증 관계 (Validation)

**목적**: 테스트 및 검증 자료

```
Specification (명세)
  ↓
Tests (테스트)
  ↓
Examples (예시)
```

**특징**:
- Tests: 자동화된 테스트 코드
- Examples: 사용 예시 및 데모

**사용 예시**:
```markdown
# Tests #Tests

* [Unit Tests](../../../../tests/parser.test.ts) @type:test !required - 단위 테스트
* [Integration Tests](../../../../tests/integration.test.ts) @type:test - 통합 테스트

# Examples #Examples

* [Basic Usage](./examples/basic.md) @type:example - 기본 사용법
* [Advanced Usage](./examples/advanced.md) @type:example - 고급 사용법
```

---

### 4. 형제 관계 (Siblings)

**목적**: 같은 레벨의 문서 간 관계

```
Siblings.Before → Current → Siblings.After
                      ↕
              Siblings.Related
```

**특징**:
- Before/After: 순서 관계 (학습 경로)
- Related: 관련 주제 (같은 도메인)

**사용 예시**:
```markdown
# Siblings.Before #Siblings.Before

* [Setup Guide](./setup.md) @type:guide - 설치 가이드

# Siblings.After #Siblings.After

* [Advanced Features](./advanced.md) @type:guide - 고급 기능

# Siblings.Related #Siblings.Related

* [Best Practices](./best-practices.md) @type:guide #relation:complementary
```
