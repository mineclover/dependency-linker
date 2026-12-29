---
rdfId: dependency-linker/docs/nextFractal/core/01-tags/contracts-details/core-tags-contract.md
id: core-tags-contract
type: specification
status: stable
version: 1.0.0
---

# Core Tags Contract

## Parent #Parent

* [Contracts (Layer 1)](../contracts.md) @type:specification - 상위 Contracts 문서

### 1. Parent Tag Contract

**태그명**: `Parent` / `#Parent`

**필드명**: `parent`

**카디널리티**: `1` (정확히 1개 필수)

**의미론적 정의**:
- 현재 문서의 **상위 문서**를 명시
- 계층 구조에서 **부모-자식 관계** 표현
- 문서 트리의 **위로 향하는 포인터**

**사용 시기**:
- ✅ **필수**: 모든 비-루트 문서
- ❌ **금지**: 루트 문서 (`root: true` in frontmatter)

**Extension Contract**:
```markdown
# Parent #Parent

* [상위 문서](./parent.md) @type:reference
```

**검증 규칙**:
- Non-root 문서는 반드시 1개의 Parent 링크 보유
- Root 문서는 Parent 링크 없음
- Parent 링크는 유효한 문서 경로여야 함

---

### 2. Children Tag Contract

**태그명**: `Children` / `#Children`

**필드명**: `children`

**카디널리티**: `0..N` (0개 이상)

**의미론적 정의**:
- 현재 문서의 **하위 문서**를 명시
- 개념 **분해(Decomposition)** 표현
- 문서 트리의 **아래로 향하는 포인터들**

**사용 시기**:
- ✅ **권장**: 복잡한 주제를 하위 문서로 분해할 때
- ❌ **불필요**: 단일 개념, 더 이상 분해 불가

**Extension Contract**:
```markdown
# Children #Children

* [하위 문서 1](./child1.md) @type:reference
* [하위 문서 2](./child2.md) @type:reference
```

**검증 규칙**:
- Children 링크는 유효한 문서 경로여야 함
- Children 문서의 Parent는 현재 문서를 가리켜야 함 (양방향 일관성)
- Circular reference 금지 (A → B → A)

---

### 3. Dependencies Tag Contract

**태그명**: `Dependencies` / `#Dependencies`

**필드명**: `dependencies`

**카디널리티**: `0..N` (0개 이상)

**의미론적 정의**:
- 현재 문서를 **이해하기 위해 필요한** 선행 지식
- 의존 관계 표현 (A depends on B)
- 읽기 순서 제안 (Dependencies 먼저 읽을 것)

**사용 시기**:
- ✅ **권장**: 선행 지식이 명확히 필요한 경우
- ❌ **불필요**: 독립적으로 이해 가능한 문서

**Extension Contract**:
```markdown
# Dependencies #Dependencies

* [기본 개념](./basics.md) @type:reference !required
* [고급 주제](./advanced.md) @type:reference !recommended
```

**검증 규칙**:
- Dependencies 링크는 유효한 문서 경로여야 함
- Circular dependency 금지 (A → B → A)
- Transitive dependencies 자동 추론 가능 (A → B → C ⇒ A → C)
