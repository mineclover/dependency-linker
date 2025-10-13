---
id: "fractal/guides/cli-inference"
type: "reference"
status: "active"
---

# inference - 의존성 추론 시스템

**명령어**: 계층적, 전이적, 상속 가능 추론 실행

## 개요

`inference` 명령어는 명시적 의존성에서 암시적 관계를 추론하여 숨겨진 의존성을 발견합니다.

# Parent #Parent

* [Inference Commands](./README.md) - 추론 명령어 그룹

# Siblings.Related #Siblings.Related

* [unknown](./unknown.md) - Unknown Symbol 관리
* [context-documents](./context-documents.md) - 컨텍스트 문서 생성

---

## 기본 사용법

```bash
npm run cli -- inference [options]
```

## 옵션

| 옵션 | 설명 | 기본값 |
|------|------|--------|
| `-h, --hierarchical` | 계층적 추론 | false |
| `-t, --transitive` | 전이적 추론 | false |
| `-c, --custom <rules>` | 사용자 정의 추론 규칙 | - |
| `-i, --inheritable` | 상속 가능한 추론 | false |
| `--database <path>` | 데이터베이스 경로 | - |

## 추론 타입

### 1. 계층적 추론 (Hierarchical)

**원리**: 포함 관계에서 간접 포함 추론

```
File contains Class
Class contains Method
∴ File contains Method (간접 포함)
```

**사용 예시**:
```bash
# 파일 노드에서 계층적 추론
npm run cli -- inference --hierarchical 123 --edge-type contains

# 최대 깊이 지정
npm run cli -- inference --hierarchical 123 --edge-type contains --max-depth 3
```

**출력 예시**:
```
🌳 Hierarchical Inference Results

Source Node: src/UserService.ts (File)
Edge Type: contains
Max Depth: 3

Direct Relationships (Depth 1):
  ✅ src/UserService.ts contains UserService (Class)
  ✅ src/UserService.ts contains IUserService (Interface)

Inferred Relationships (Depth 2):
  🔮 src/UserService.ts contains getUser (Method)
     via: src/UserService.ts → UserService → getUser
  🔮 src/UserService.ts contains createUser (Method)
     via: src/UserService.ts → UserService → createUser

Inferred Relationships (Depth 3):
  🔮 src/UserService.ts contains validateEmail (Function)
     via: src/UserService.ts → UserService → createUser → validateEmail

Total Inferred: 12 new relationships
Confidence: High (direct containment chain)
```

### 2. 전이적 추론 (Transitive)

**원리**: 연쇄 관계에서 최종 관계 추론

```
A depends_on B
B depends_on C
∴ A depends_on C (전이적 의존성)
```

**사용 예시**:
```bash
# 의존성 체인 추론
npm run cli -- inference --transitive 456 --edge-type depends_on

# 깊이 제한 (3단계까지)
npm run cli -- inference --transitive 456 --edge-type depends_on --depth 3
```

**출력 예시**:
```
🔗 Transitive Inference Results

Source Node: UserController (Class)
Edge Type: depends_on
Depth: 3

Direct Dependencies (Depth 1):
  ✅ UserController depends_on UserService

Transitive Dependencies (Depth 2):
  🔮 UserController depends_on UserRepository
     via: UserController → UserService → UserRepository
  🔮 UserController depends_on DatabaseConnection
     via: UserController → UserService → DatabaseConnection

Transitive Dependencies (Depth 3):
  🔮 UserController depends_on ConfigManager
     via: UserController → UserService → DatabaseConnection → ConfigManager
  🔮 UserController depends_on Logger
     via: UserController → UserService → Logger

Total Transitive Dependencies: 8
Dependency Chain Length: Average 2.3 hops
Risk Assessment: Medium (long dependency chains)
```

### 3. 상속 가능 추론 (Inheritable)

**원리**: 상속 관계에서 부모 속성 추론

```
ChildClass extends BaseClass
BaseClass implements Interface
∴ ChildClass implements Interface (상속된 관계)
```

**사용 예시**:
```bash
# 상속 관계 추론
npm run cli -- inference --execute 789 --rules inheritable

# 인터페이스 구현 추론
npm run cli -- inference --hierarchical 789 --edge-type implements
```

**출력 예시**:
```
🧬 Inheritable Inference Results

Source Node: AdminUser (Class)
Inheritance Chain: AdminUser → User → Entity

Direct Relationships:
  ✅ AdminUser extends User

Inherited Relationships from User:
  🔮 AdminUser implements IUser
  🔮 AdminUser implements IValidatable
  🔮 AdminUser has_property email
  🔮 AdminUser has_property createdAt

Inherited Relationships from Entity (via User):
  🔮 AdminUser implements IEntity
  🔮 AdminUser has_property id
  🔮 AdminUser has_method save()
  🔮 AdminUser has_method delete()

Total Inherited: 15 properties, methods, and interfaces
Inheritance Depth: 2 levels
```

## 추론 실행 및 결과

### 전체 추론 실행

```bash
# 모든 노드에 대해 추론 실행
npm run cli -- inference --execute all

# 특정 노드에 대해 추론
npm run cli -- inference --execute 123

# 신뢰도 임계값 설정 (70% 이상만)
npm run cli -- inference --execute all --threshold 0.7
```

### 추론 결과 조회

```bash
# 전체 추론 결과
npm run cli -- inference --results

# 특정 노드 결과
npm run cli -- inference --results --node 123

# JSON 형식으로 결과
npm run cli -- inference --results --format json
```

**출력 예시**:
```
📊 Inference Results Summary

Total Nodes Analyzed: 1,234
Total Inferred Relationships: 5,678

By Inference Type:
  Hierarchical: 2,345 (41%)
  Transitive: 2,134 (38%)
  Inheritable: 1,199 (21%)

By Confidence Level:
  High (>90%): 4,567 (80%)
  Medium (70-90%): 891 (16%)
  Low (<70%): 220 (4%)

Top Inferred Nodes:
  1. BaseEntity: 156 inferred relationships
  2. ServiceBase: 134 inferred relationships
  3. ControllerBase: 112 inferred relationships

Impact Analysis:
  New edges added: 5,678
  Graph density increase: 23%
  Average path length reduced: 4.2 → 2.8
```

## 고급 추론 규칙

### 커스텀 규칙 정의

```bash
# 규칙 파일로 추론
npm run cli -- inference --execute all --rules custom-rules.json
```

**custom-rules.json**:
```json
{
  "rules": [
    {
      "name": "service-repository-pattern",
      "pattern": [
        {"type": "Service", "edge": "uses", "target": "Repository"},
        {"type": "Repository", "edge": "accesses", "target": "Database"}
      ],
      "inference": {
        "from": "Service",
        "to": "Database",
        "edge": "depends_on",
        "confidence": 0.9
      }
    },
    {
      "name": "controller-service-transaction",
      "pattern": [
        {"type": "Controller", "edge": "calls", "target": "Service"},
        {"type": "Service", "edge": "uses", "target": "TransactionManager"}
      ],
      "inference": {
        "from": "Controller",
        "to": "TransactionManager",
        "edge": "requires",
        "confidence": 0.85
      }
    }
  ]
}
```

### 추론 검증

```bash
# 추론 결과 검증
npm run cli -- inference --results --validate

# 거짓 양성 검출
npm run cli -- inference --results --check-false-positives

# 신뢰도 재계산
npm run cli -- inference --results --recalculate-confidence
```

## 활용 예시

### 의존성 분석

```bash
# 1. 명시적 의존성 분석
npm run cli -- analyze --directory src

# 2. 추론으로 숨겨진 의존성 발견
npm run cli -- inference --transitive all --edge-type depends_on

# 3. 전체 의존성 그래프 확인
npm run cli -- inference --results --format json
```

### 아키텍처 검증

```bash
# 계층적 구조 검증
npm run cli -- inference --hierarchical all --edge-type contains

# 순환 의존성 검출 (전이적 추론 이용)
npm run cli -- inference --transitive all --edge-type depends_on --depth 5

# 위반 사항 확인
npm run cli -- inference --results | grep "circular"
```

### 리팩토링 지원

```bash
# 영향 범위 분석 (전이적 의존성)
npm run cli -- inference --transitive UserService --edge-type depends_on

# 상속 체인 분석
npm run cli -- inference --hierarchical BaseClass --edge-type extends

# 이동 가능 여부 판단
npm run cli -- inference --results --node TargetClass
```

### CI/CD 통합

```bash
# 추론 실행 및 결과 저장
npm run cli -- inference --execute all --format json > inference-results.json

# 신뢰도 낮은 추론 검출
jq '.[] | select(.confidence < 0.7)' inference-results.json

# 새로운 의존성 경고
npm run cli -- inference --results --compare previous-results.json
```

---

**Last Updated**: 2025-10-12
**Command Type**: Inference Engine
**Inference Types**: Hierarchical, Transitive, Inheritable
**Confidence Levels**: High (>90%), Medium (70-90%), Low (<70%)
