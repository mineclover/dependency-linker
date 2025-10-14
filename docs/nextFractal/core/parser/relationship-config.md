---
rdfId: dependency-linker/docs/nextFractal/core/parser/relationship-config.md
id: fractal-relationship-config
type: specification
status: stable
version: 1.0.0
---

# 관계 설정 시스템 (Relationship Config)

플러그인 기반 확장 가능한 관계 타입, 메타데이터 파서, 검증 규칙 설정 시스템입니다.

# Parent #Parent

* [Parser Implementation](../07-parser-implementation.md) @type:specification - 파서 구현 명세

# Dependencies #Dependencies

* [FractalRelationshipConfig.ts](../../../../src/parsers/markdown/FractalRelationshipConfig.ts) @type:implementation !required - 구현 파일

# Siblings.Related #Siblings.Related

* [Document Analyzer](./document-analyzer.md) @type:specification #relation:complementary - 문서 분석기
* [Heading Tag Parser](./heading-tag-parser.md) @type:specification #relation:complementary - 헤딩 태그 파서

---

## Overview #Overview

### 목적

프랙탈 문서 시스템의 **확장 가능성**을 제공하는 설정 레이어입니다.

### 핵심 기능

1. **관계 타입 설정**: Parent, Dependencies, Children 등 확장 가능한 관계 정의
2. **메타데이터 파서 플러그인**: `@type`, `!strength` 등 커스텀 메타데이터 패턴 추가
3. **검증 규칙 플러그인**: 문서 구조 및 관계 검증 규칙 확장
4. **우선순위 시스템**: 메타데이터 파서 우선순위 관리
5. **전역 설정**: globalFractalConfig 싱글톤으로 기본 설정 제공

---

## API #API

### 1. FractalRelationshipConfigManager

**시그니처**:
```typescript
class FractalRelationshipConfigManager {
  constructor(
    relationshipTypes?: RelationshipTypeConfig[],
    metadataParsers?: MetadataParser[],
    validationRules?: ValidationRule[]
  )

  // Relationship Types
  getRelationshipTypes(): RelationshipTypeConfig[]
  addRelationshipType(config: RelationshipTypeConfig): void
  findRelationshipTypeByTag(tag: string): RelationshipTypeConfig | undefined
  findRelationshipTypeByField(field: string): RelationshipTypeConfig | undefined

  // Metadata Parsers
  getMetadataParsers(): MetadataParser[]
  addMetadataParser(parser: MetadataParser): void

  // Validation Rules
  getValidationRules(): ValidationRule[]
  addValidationRule(rule: ValidationRule): void
  setRuleEnabled(name: string, enabled: boolean): void
}
```

**목적**: 설정 중앙 관리 및 확장 API 제공

---

### 2. getRelationshipTypes()

**시그니처**:
```typescript
getRelationshipTypes(): RelationshipTypeConfig[]
```

**목적**: 모든 관계 타입 설정 조회

**출력**:
```typescript
[
  {
    field: "parent",
    tag: "Parent",
    cardinality: "1",
    description: "상위 문서 (1개 필수)",
    required: true
  },
  {
    field: "dependencies",
    tag: "Dependencies",
    cardinality: "0..N",
    description: "의존 문서 (선택적, 복수)",
    required: false
  },
  // ... 9개 기본 관계 타입
]
```

**기본 관계 타입**:
1. `parent` - Parent (1)
2. `dependencies` - Dependencies (0..N)
3. `siblingsBefore` - Siblings.Before (0..N)
4. `siblingsAfter` - Siblings.After (0..N)
5. `siblingsRelated` - Siblings.Related (0..N)
6. `children` - Children (0..N)
7. `origin` - Origin (0..N)
8. `implements` - Implements (0..N)
9. `references` - References (0..N)

---

### 3. addRelationshipType()

**시그니처**:
```typescript
addRelationshipType(config: RelationshipTypeConfig): void
```

**목적**: 새로운 관계 타입 추가

**입력**:
```typescript
config.addRelationshipType({
  field: "replaces",
  tag: "Replaces",
  cardinality: "0..N",
  description: "대체하는 문서",
  required: false
});
```

**효과**:
```markdown
# Replaces #Replaces

* [Old Feature](./old-feature.md) - 구버전 기능
```

**중복 검증**: field 또는 tag가 이미 존재하면 에러

---

### 4. getMetadataParsers()

**시그니처**:
```typescript
getMetadataParsers(): MetadataParser[]
```

**목적**: 우선순위 순서로 정렬된 메타데이터 파서 조회

**출력**:
```typescript
[
  {
    name: "external",
    pattern: /^@external:([\w-]+)/,
    priority: 100,
    extract: (match) => ({ external: match[1] })
  },
  {
    name: "type",
    pattern: /^@(\w+)/,
    priority: 90,
    extract: (match) => ({ type: match[1] })
  },
  {
    name: "relation",
    pattern: /^#([\w-]+)/,
    priority: 80,
    extract: (match) => ({ relation: match[1] })
  },
  {
    name: "strength",
    pattern: /^!(required|recommended|optional)/,
    priority: 70,
    extract: (match) => ({ strength: match[1] })
  }
]
```

**우선순위 규칙**:
- 높은 숫자 = 높은 우선순위
- `@external:value` (100) → `@type:value` (90) → `#relation:value` (80) → `!strength` (70)
- 자동 정렬 (priority 내림차순)

---

### 5. addMetadataParser()

**시그니처**:
```typescript
addMetadataParser(parser: MetadataParser): void
```

**목적**: 새로운 메타데이터 패턴 추가

**입력**:
```typescript
config.addMetadataParser({
  name: "version",
  pattern: /^@version:([\d.]+)/,
  priority: 85, // @type보다 먼저, @external보다 늦게
  extract: (match) => ({ version: match[1] })
});
```

**사용**:
```markdown
* [Library](./lib.md) @version:2.1.0 - 라이브러리
```

**결과**:
```typescript
{
  title: "Library",
  metadata: { version: "2.1.0", description: "라이브러리" }
}
```

---

### 6. getValidationRules()

**시그니처**:
```typescript
getValidationRules(): ValidationRule[]
```

**목적**: 활성화된 검증 규칙만 조회

**출력**:
```typescript
[
  {
    name: "parent-required",
    check: (relationships) => relationships.parent.length > 0,
    message: "Missing parent document (required for non-root documents)",
    level: "warning",
    enabled: true
  },
  {
    name: "parent-single",
    check: (relationships) => relationships.parent.length <= 1,
    message: "Multiple parent documents found (should have only one)",
    level: "warning",
    enabled: true
  }
]
```

**기본 규칙**:
1. `parent-required`: Parent 1개 필요 (Root 제외)
2. `parent-single`: Parent 최대 1개
3. `no-empty-relationships`: 최소 1개 관계 필요 (기본 비활성화)

---

### 7. addValidationRule()

**시그니처**:
```typescript
addValidationRule(rule: ValidationRule): void
```

**목적**: 새로운 검증 규칙 추가

**입력**:
```typescript
config.addValidationRule({
  name: "dependencies-required",
  check: (relationships) => relationships.dependencies.length > 0,
  message: "At least one dependency required",
  level: "error",
  enabled: true
});
```

**효과**: analyze() 실행 시 자동 검증

---

### 8. setRuleEnabled()

**시그니처**:
```typescript
setRuleEnabled(name: string, enabled: boolean): void
```

**목적**: 검증 규칙 활성화/비활성화

**입력**:
```typescript
// Root 문서에서는 parent-required 비활성화
config.setRuleEnabled("parent-required", false);
```

---

### 9. findRelationshipTypeByTag()

**시그니처**:
```typescript
findRelationshipTypeByTag(tag: string): RelationshipTypeConfig | undefined
```

**목적**: 헤딩 태그로 관계 타입 검색

**입력**:
```typescript
const config = config.findRelationshipTypeByTag("Parent");
```

**출력**:
```typescript
{
  field: "parent",
  tag: "Parent",
  cardinality: "1",
  description: "상위 문서 (1개 필수)",
  required: true
}
```

---

### 10. findRelationshipTypeByField()

**시그니처**:
```typescript
findRelationshipTypeByField(field: string): RelationshipTypeConfig | undefined
```

**목적**: 필드 이름으로 관계 타입 검색

**입력**:
```typescript
const config = config.findRelationshipTypeByField("parent");
```

---

## DataStructures #DataStructures

### RelationshipTypeConfig

```typescript
interface RelationshipTypeConfig {
  /** 관계 필드 이름 (예: "parent", "dependencies") */
  field: keyof DocumentRelationships;

  /** 헤딩 태그 이름 (예: "Parent", "Dependencies") */
  tag: string;

  /** 카디널리티 */
  cardinality: "1" | "N" | "0..1" | "0..N";

  /** 설명 */
  description: string;

  /** 필수 여부 */
  required?: boolean;
}
```

**카디널리티 의미**:
- `"1"`: 정확히 1개 필수
- `"N"`: 1개 이상 필수
- `"0..1"`: 최대 1개 (선택적)
- `"0..N"`: 0개 이상 (선택적, 복수)

---

### MetadataParser

```typescript
interface MetadataParser {
  /** 파서 이름 */
  name: string;

  /** 정규식 패턴 */
  pattern: RegExp;

  /** 우선순위 (높을수록 먼저 실행) */
  priority: number;

  /** 메타데이터 추출 함수 */
  extract: (match: RegExpExecArray) => Partial<RelationshipMetadata>;
}
```

**우선순위 범위**:
- 100+: 최우선 (예: `@external:value`)
- 90-99: 높은 우선순위 (예: `@type:value`)
- 80-89: 중간 우선순위 (예: `#relation:value`)
- 70-79: 낮은 우선순위 (예: `!strength`)
- <70: 최하위

---

### ValidationRule

```typescript
interface ValidationRule {
  /** 규칙 이름 */
  name: string;

  /** 검증 함수 */
  check: (relationships: DocumentRelationships) => boolean;

  /** 에러/경고 메시지 */
  message: string;

  /** 심각도 */
  level: "error" | "warning";

  /** 활성화 여부 */
  enabled: boolean;
}
```

**심각도**:
- `"error"`: 필수 규칙 위반, 문서 분석 실패
- `"warning"`: 권장 사항 미준수, 문서 분석 계속

---

## 🔌 기본 설정

### 기본 관계 타입 (DEFAULT_RELATIONSHIP_TYPES)

```typescript
[
  { field: "parent", tag: "Parent", cardinality: "1", required: true },
  { field: "dependencies", tag: "Dependencies", cardinality: "0..N" },
  { field: "siblingsBefore", tag: "Siblings.Before", cardinality: "0..N" },
  { field: "siblingsAfter", tag: "Siblings.After", cardinality: "0..N" },
  { field: "siblingsRelated", tag: "Siblings.Related", cardinality: "0..N" },
  { field: "children", tag: "Children", cardinality: "0..N" },
  { field: "origin", tag: "Origin", cardinality: "0..N" },
  { field: "implements", tag: "Implements", cardinality: "0..N" },
  { field: "references", tag: "References", cardinality: "0..N" }
]
```

---

### 기본 메타데이터 파서 (DEFAULT_METADATA_PARSERS)

```typescript
[
  {
    name: "external",
    pattern: /^@external:([\w-]+)/,
    priority: 100,
    extract: (match) => ({ external: match[1] })
  },
  {
    name: "type",
    pattern: /^@(\w+)/,
    priority: 90,
    extract: (match) => ({ type: match[1] })
  },
  {
    name: "relation",
    pattern: /^#([\w-]+)/,
    priority: 80,
    extract: (match) => ({ relation: match[1] })
  },
  {
    name: "strength",
    pattern: /^!(required|recommended|optional)/,
    priority: 70,
    extract: (match) => ({ strength: match[1] })
  }
]
```

---

### 기본 검증 규칙 (DEFAULT_VALIDATION_RULES)

```typescript
[
  {
    name: "parent-required",
    check: (r) => r.parent.length > 0,
    message: "Missing parent document (required for non-root documents)",
    level: "warning",
    enabled: true
  },
  {
    name: "parent-single",
    check: (r) => r.parent.length <= 1,
    message: "Multiple parent documents found (should have only one)",
    level: "warning",
    enabled: true
  },
  {
    name: "no-empty-relationships",
    check: (r) => !Object.values(r).every(items => items.length === 0),
    message: "Document has no relationships defined",
    level: "warning",
    enabled: false // 기본 비활성화
  }
]
```

---

## 🌟 사용 예시

### 1. 기본 사용 (전역 설정)

```typescript
import { globalFractalConfig } from './FractalRelationshipConfig';
import { FractalDocumentAnalyzer } from './FractalDocumentAnalyzer';

// 전역 설정 사용
const analyzer = new FractalDocumentAnalyzer(globalFractalConfig);

const result = await analyzer.analyze(markdown, filePath);
```

---

### 2. 커스텀 관계 타입 추가

```typescript
import { FractalRelationshipConfigManager } from './FractalRelationshipConfig';

const config = new FractalRelationshipConfigManager();

// 새 관계 타입 추가
config.addRelationshipType({
  field: "supersedes",
  tag: "Supersedes",
  cardinality: "0..N",
  description: "이 문서가 대체하는 문서",
  required: false
});

// DocumentRelationships 인터페이스에도 추가 필요:
// interface DocumentRelationships {
//   ...
//   supersedes: RelationshipItem[];
// }
```

**사용**:
```markdown
# Supersedes #Supersedes

* [Old Implementation](./old-impl.md) - 구버전 구현
* [Legacy Approach](./legacy.md) - 레거시 방식
```

---

### 3. 커스텀 메타데이터 파서 추가

```typescript
config.addMetadataParser({
  name: "priority",
  pattern: /^@priority:(high|medium|low)/,
  priority: 85,
  extract: (match) => ({ priority: match[1] })
});

config.addMetadataParser({
  name: "status",
  pattern: /^@status:(draft|review|published)/,
  priority: 84,
  extract: (match) => ({ status: match[1] })
});
```

**사용**:
```markdown
* [Critical Feature](./feature.md) @priority:high @status:draft - 중요 기능
```

**결과**:
```typescript
{
  title: "Critical Feature",
  metadata: {
    priority: "high",
    status: "draft",
    description: "중요 기능"
  }
}
```

---

### 4. 커스텀 검증 규칙 추가

```typescript
// 의존성 최소 개수 검증
config.addValidationRule({
  name: "min-dependencies",
  check: (relationships) => {
    return relationships.dependencies.length >= 2;
  },
  message: "At least 2 dependencies required for implementation documents",
  level: "warning",
  enabled: true
});

// 순환 참조 검증 (향후 구현 예시)
config.addValidationRule({
  name: "no-circular-parent-child",
  check: (relationships) => {
    // 복잡한 그래프 순회 로직
    return !hasCircularReference(relationships);
  },
  message: "Circular reference detected in parent-child relationship",
  level: "error",
  enabled: true
});
```

---

### 5. 검증 규칙 동적 제어

```typescript
// Root 문서 분석 시 parent-required 비활성화
if (isRootDocument) {
  config.setRuleEnabled("parent-required", false);
}

const result = await analyzer.analyze(markdown, filePath);

// 분석 후 다시 활성화
config.setRuleEnabled("parent-required", true);
```

---

### 6. 관계 타입 검색 및 사용

```typescript
// 태그로 검색
const parentConfig = config.findRelationshipTypeByTag("Parent");
console.log(parentConfig.cardinality); // "1"
console.log(parentConfig.required); // true

// 필드로 검색
const depsConfig = config.findRelationshipTypeByField("dependencies");
console.log(depsConfig.tag); // "Dependencies"
console.log(depsConfig.cardinality); // "0..N"
```

---

## ⚡ 성능

### 메타데이터 파싱 최적화

- **우선순위 정렬**: 생성자에서 1회만 정렬 (O(n log n))
- **첫 번째 매칭 중단**: 패턴 매칭 시 첫 번째 성공 시 종료
- **정규식 성능**: 간단한 패턴으로 <1ms 매칭

```typescript
// Bad: 모든 파서 실행
for (const parser of parsers) {
  const match = parser.pattern.exec(line);
  if (match) {
    results.push(parser.extract(match));
  }
}

// Good: 첫 번째 매칭 시 중단
for (const parser of parsers) {
  const match = parser.pattern.exec(line);
  if (match) {
    return parser.extract(match); // 즉시 반환
  }
}
```

---

### 검증 규칙 최적화

- **활성화된 규칙만 실행**: `getValidationRules()` 필터링
- **단순 체크 우선**: 복잡한 그래프 순회는 마지막에
- **조기 종료**: 에러 레벨 규칙 실패 시 즉시 중단 가능

---

## 🔍 고급 사용 패턴

### 1. 도메인별 설정 프로파일

```typescript
// API 문서용 설정
const apiConfig = new FractalRelationshipConfigManager();
apiConfig.addRelationshipType({
  field: "endpoints",
  tag: "Endpoints",
  cardinality: "0..N",
  description: "API 엔드포인트"
});
apiConfig.addMetadataParser({
  name: "method",
  pattern: /^@method:(GET|POST|PUT|DELETE)/,
  priority: 90,
  extract: (match) => ({ method: match[1] })
});

// Architecture 문서용 설정
const archConfig = new FractalRelationshipConfigManager();
archConfig.addRelationshipType({
  field: "components",
  tag: "Components",
  cardinality: "0..N",
  description: "시스템 컴포넌트"
});
```

---

### 2. 조건부 검증

```typescript
// 문서 타입에 따른 검증
config.addValidationRule({
  name: "implementation-requires-dependencies",
  check: (relationships, context) => {
    if (context?.type === "implementation") {
      return relationships.dependencies.length > 0;
    }
    return true; // 다른 타입은 통과
  },
  message: "Implementation documents must have dependencies",
  level: "error",
  enabled: true
});
```

---

### 3. 메타데이터 변환

```typescript
// 단축 표현 → 전체 표현 변환
config.addMetadataParser({
  name: "shorthand-type",
  pattern: /^@(feat|bug|doc|test)$/,
  priority: 95,
  extract: (match) => {
    const typeMap = {
      feat: "feature",
      bug: "bugfix",
      doc: "documentation",
      test: "testing"
    };
    return { type: typeMap[match[1]] };
  }
});
```

**사용**:
```markdown
* [New Feature](./feature.md) @feat - 새 기능
```

**결과**: `{ type: "feature" }`

---

## Troubleshooting #Troubleshooting

### 메타데이터가 잘못 파싱될 때

**증상**: `@type:value`가 `{ type: "type:value" }`로 파싱됨

**원인**: 패턴 우선순위 문제

**해결**:
```typescript
// Bad: 낮은 우선순위
{
  name: "any-type",
  pattern: /^@([\w:]+)/,
  priority: 90
}

// Good: 구체적 패턴을 높은 우선순위로
{
  name: "typed-type",
  pattern: /^@(\w+):([\w-]+)/,
  priority: 95
}
```

---

### 검증 규칙이 실행되지 않을 때

**증상**: 규칙이 있지만 warnings/errors에 나타나지 않음

**원인**: `enabled: false` 또는 조건 오류

**해결**:
```typescript
// 1. 활성화 확인
config.setRuleEnabled("my-rule", true);

// 2. 규칙 로직 디버깅
const rules = config.getValidationRules();
console.log(rules.find(r => r.name === "my-rule"));
```

---

### 관계 타입이 인식되지 않을 때

**증상**: `# NewRelation #NewRelation` 섹션이 파싱되지 않음

**원인**: 관계 타입 미등록 또는 DocumentRelationships 타입 불일치

**해결**:
1. `addRelationshipType()` 호출 확인
2. DocumentRelationships 인터페이스에 필드 추가
3. Analyzer 초기화 시 설정 전달 확인

---

## 🧪 테스트

### 단위 테스트 예시

```typescript
describe('FractalRelationshipConfigManager', () => {
  it('should add custom relationship type', () => {
    const config = new FractalRelationshipConfigManager();

    config.addRelationshipType({
      field: "replaces",
      tag: "Replaces",
      cardinality: "0..N",
      description: "대체하는 문서",
      required: false
    });

    const type = config.findRelationshipTypeByTag("Replaces");
    expect(type).toBeDefined();
    expect(type.field).toBe("replaces");
  });

  it('should add custom metadata parser', () => {
    const config = new FractalRelationshipConfigManager();

    config.addMetadataParser({
      name: "version",
      pattern: /^@version:([\d.]+)/,
      priority: 85,
      extract: (match) => ({ version: match[1] })
    });

    const parsers = config.getMetadataParsers();
    expect(parsers.some(p => p.name === "version")).toBe(true);
  });

  it('should sort parsers by priority', () => {
    const config = new FractalRelationshipConfigManager();

    config.addMetadataParser({
      name: "low",
      pattern: /^@low/,
      priority: 50,
      extract: () => ({})
    });

    config.addMetadataParser({
      name: "high",
      pattern: /^@high/,
      priority: 150,
      extract: () => ({})
    });

    const parsers = config.getMetadataParsers();
    expect(parsers[0].name).toBe("high");
    expect(parsers[parsers.length - 1].name).toBe("low");
  });

  it('should enable/disable validation rules', () => {
    const config = new FractalRelationshipConfigManager();

    config.setRuleEnabled("parent-required", false);
    const rules = config.getValidationRules();

    expect(rules.find(r => r.name === "parent-required")).toBeUndefined();
  });
});
```

---

*Last Updated: 2025-10-13*
