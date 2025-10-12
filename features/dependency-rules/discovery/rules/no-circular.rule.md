---
id: dependency-rules/discovery/rules/no-circular
type: rule
status: active
severity: critical
---

# No Circular Dependencies

> 순환 의존성을 금지하여 코드베이스의 결합도를 낮춥니다

---

## 📍 위치 #Location

**Features** › Dependency Rules › Discovery › Rules › **No Circular**

## 🔼 상위 문서 #Parent

* [Rules Catalog](./README.md)
  * @catalog
  * 모든 룰 정의의 인덱스

## 📝 개요 #Overview

### 목적

파일 간 순환 의존성(Circular Dependencies)을 검출하고 금지합니다.

**순환 의존성이란?**
```
A.ts → B.ts → C.ts → A.ts
```

이러한 순환 구조는 다음 문제를 야기합니다:

- 🔴 **모듈 경계 불명확**: 어디서 시작하고 끝나는지 알 수 없음
- 🔴 **테스트 어려움**: 단위 테스트 작성 시 순환 참조로 인한 문제
- 🔴 **리팩토링 위험**: 한 파일 변경 시 예상치 못한 부작용
- 🔴 **번들링 문제**: 트리 쉐이킹 불가, 번들 크기 증가

### 적용 범위

- ✅ 파일 레벨 의존성 (imports/exports)
- ✅ 심볼 레벨 의존성 (calls, instantiates)
- ✅ 모든 네임스페이스
- ❌ 타입만 import하는 경우 (Phase 2에서 검토)

---

## 🔗 의존성 #Dependencies

### GraphDB 쿼리

* [GraphDatabase](../../../../src/database/GraphDatabase.ts)
  * @code
  * #uses
  * !required
  * Recursive CTE로 순환 검출

### 엣지 타입

* [EdgeTypeRegistry](../../../../src/database/inference/EdgeTypeRegistry.ts)
  * @code
  * #uses
  * !required
  * `imports_file`, `depends_on` 등 의존성 엣지

### 시나리오

* [file-dependency](../../../scenario-system/)
  * @scenario
  * #applies-to
  * 파일 레벨 의존성 분석 시나리오

---

## 📄 내용 #Content

### 룰 정의

**규칙**: 파일 A에서 B로의 경로가 존재하면, B에서 A로의 경로는 존재해서는 안 됩니다.

**형식적 정의**:
```
∀ files A, B:
  path(A → B) ⇒ ¬path(B → A)
```

**검출 대상 엣지 타입**:
- `imports_file`: 파일 import
- `depends_on`: 일반 의존성
- `calls`: 함수/메서드 호출 (심볼 레벨)
- `instantiates`: 클래스 인스턴스화 (심볼 레벨)

### 검증 방법

#### 알고리즘 선택

**Option 1: Tarjan's Strongly Connected Components (SCC)**
```typescript
// O(V + E) - 선형 시간
function findSCC(graph: Graph): SCC[] {
  // 모든 강연결 요소 찾기
  // 크기가 2 이상인 SCC = 순환 존재
}
```

**Option 2: GraphDB Recursive CTE** (권장)
```sql
-- GraphDB의 네이티브 재귀 쿼리 활용
WITH RECURSIVE paths(source, target, path, depth) AS (
  SELECT source, target, source || '->' || target, 1
  FROM edges
  WHERE edge_type IN ('imports_file', 'depends_on')

  UNION

  SELECT p.source, e.target,
         p.path || '->' || e.target,
         p.depth + 1
  FROM paths p
  JOIN edges e ON p.target = e.source
  WHERE p.depth < 100 -- 순환 방지
    AND p.path NOT LIKE '%' || e.target || '%' -- 이미 방문한 노드 제외
)
SELECT * FROM paths
WHERE source = target -- 시작점으로 돌아온 경로 = 순환
```

**선택 이유**:
- GraphDB의 네이티브 기능 활용
- 별도 알고리즘 구현 불필요
- 경로 정보까지 함께 반환 (디버깅 유용)

#### 검증 플로우

```
1. GraphDB에서 모든 의존성 엣지 조회
   ↓
2. Recursive CTE로 순환 경로 검출
   ↓
3. 검출된 순환마다 RuleViolation 생성
   ↓
4. 위반 목록 반환
```

### 위반 보고 포맷

```json
{
  "ruleId": "no-circular",
  "severity": "error",
  "violations": [
    {
      "cycle": [
        "src/database/GraphDatabase.ts",
        "src/database/services/FileDependencyAnalyzer.ts",
        "src/database/core/NodeIdentifier.ts",
        "src/database/GraphDatabase.ts"
      ],
      "message": "Circular dependency detected",
      "suggestion": "Consider extracting shared types to a separate file"
    }
  ]
}
```

### 예외 사항

#### 1. Type-only imports (검토 중)
```typescript
import type { User } from './user';
```
- **현재**: 순환으로 간주
- **Phase 2**: 타입만 import하는 경우 허용 검토

#### 2. 테스트 파일 (허용)
```typescript
// tests/unit/parser.test.ts
import { Parser } from '../../src/parser';
// Parser가 test를 import할 수 없으므로 순환 불가
```

#### 3. 설정 파일 간 순환 (허용 고려)
```typescript
// configs/base.config.ts
// configs/dev.config.ts
// 설정 파일끼리 순환은 실무적으로 허용 가능
```

### 수정 제안 (Phase 3)

순환 검출 시 자동으로 제안:

1. **공통 인터페이스 추출**
   ```typescript
   // 순환: A.ts ⇄ B.ts
   // 해결: interfaces.ts ← A.ts, B.ts
   ```

2. **Dependency Inversion**
   ```typescript
   // 순환: Service ⇄ Repository
   // 해결: IRepository interface 추출
   ```

3. **파일 병합**
   ```typescript
   // 순환이 불가피하면 하나의 파일로 병합 고려
   ```

### 실전 예시

#### 검출된 순환 (예상)
```
src/database/GraphDatabase.ts
  → src/database/services/FileDependencyAnalyzer.ts
  → src/database/core/NodeIdentifier.ts
  → src/database/GraphDatabase.ts
```

**수정 방법**:
```typescript
// 1. NodeIdentifier가 GraphDatabase에 의존하는 이유 파악
// 2. 공통 타입을 src/database/types.ts로 추출
// 3. 순환 제거
```

### 성능 고려사항

- **최악의 경우**: O(V²) (모든 노드 쌍 검사)
- **실제**: O(V + E) (Recursive CTE 최적화)
- **대규모 프로젝트** (10,000+ 파일):
  - 증분 검증 필요 (변경된 파일만)
  - 캐싱 전략 고려

---

## 🔍 메타 #Meta

**생성**: 2025-10-12
**심각도**: 🔴 Critical (error)
**적용 범위**: file, symbol
**실행 시점**: pre-commit, ci
**태그**: `circular`, `dependency`, `architecture`

