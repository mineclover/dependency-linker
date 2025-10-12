# Dependency Rules System

**Status**: 🚧 In Development (Phase 1: Discovery)
**Version**: 0.1.0
**Last Updated**: 2025-10-12

---

## 📝 개요

### 목적

의존성 분석 룰을 정의하고 관리하여 코드베이스의 아키텍처 규칙을 자동으로 검증하는 시스템입니다.

### 배경

현재 dependency-linker는 의존성을 **분석하고 저장**하지만, **규칙을 강제하지 않습니다**.
이 모듈은 다음을 가능하게 합니다:

- ✅ 아키텍처 규칙 명시 (순환 의존성 금지, 레이어 방향 등)
- ✅ 자동 검증 및 위반 보고
- ✅ CI/CD 통합으로 규칙 강제

### 범위

**Phase 1: Discovery (현재)**
- ✅ 룰 정의 문서 작성
- ✅ 기본 룰 3개 명세
- ✅ 현황 분석

**Phase 2: Analysis (다음)**
- ⏳ 룰 엔진 설계
- ⏳ 위반 검출 로직
- ⏳ 보고 시스템

**Phase 3: Implementation (이후)**
- ⏳ CLI 통합
- ⏳ CI/CD 통합
- ⏳ 자동 수정 제안

---

## 🏗️ 시스템 구성 요소

### 구성 요소

```yaml
RuleDefinition:
  목적: 검증할 의존성 규칙 명세
  위치: discovery/rules/*.rule.md
  예시:
    - no-circular: 순환 의존성 금지
    - layer-direction: 레이어 간 의존성 방향 규칙
    - namespace-isolation: 네임스페이스 격리 규칙

RuleEngine:
  목적: 룰을 GraphDB에 적용하여 위반 검출
  위치: src/rules/RuleEngine.ts (Phase 2)
  역할:
    - 룰 로드 및 파싱
    - GraphDB 쿼리 실행
    - 위반 사항 수집

RuleValidator:
  목적: 개별 룰의 검증 로직
  위치: src/rules/RuleValidator.ts (Phase 2)
  역할:
    - 룰별 검증 전략 구현
    - 위반 상세 정보 생성
    - 수정 제안 생성

CLI Integration:
  목적: 사용자가 룰을 실행하고 결과를 확인
  위치: src/cli/main.ts (Phase 3)
  명령어:
    - npm run cli -- rules --check: 모든 룰 검증
    - npm run cli -- rules --check <rule-name>: 특정 룰 검증
    - npm run cli -- rules --report: 위반 보고서 생성
```

### 통합 포인트

#### 1. **GraphDatabase Integration** (Phase 2)
```typescript
// src/rules/RuleEngine.ts
class RuleEngine {
  constructor(private db: GraphDatabase) {}

  async validateRule(rule: RuleDefinition): Promise<RuleViolation[]> {
    // GraphDB 쿼리로 룰 위반 검출
  }
}
```

#### 2. **Scenario System Integration** (Phase 2)
```typescript
// 시나리오 분석 후 자동으로 룰 검증
const analyzer = new NamespaceDependencyAnalyzer();
const result = await analyzer.analyze("source");

// 룰 자동 실행
const ruleEngine = new RuleEngine(db);
const violations = await ruleEngine.validateAll();
```

#### 3. **CLI Integration** (Phase 3)
```typescript
// src/cli/main.ts
program
  .command("rules")
  .option("--check [rule]", "Check rule violations")
  .option("--report", "Generate violation report")
  .action(async (options) => {
    // 룰 실행 및 보고
  });
```

---

## 🎯 시스템 영향

### PIPELINE 단계별 영향

#### 1. **PARSE** (파싱) - 영향 없음
룰 시스템은 파싱 결과를 사용하지만 파싱 자체는 변경하지 않음

#### 2. **EXTRACTION** (추출) - 영향 없음
의존성 추출 로직은 기존과 동일

#### 3. **STORAGE** (저장) - 경미한 영향
```typescript
// RuleMetadata 추가 (선택사항)
interface GraphEdge {
  // ... 기존 필드
  ruleViolations?: string[]; // 위반된 룰 ID 목록
}
```

#### 4. **QUERY** (조회) - 주요 영향
```typescript
// 새 쿼리 타입 추가
interface RuleViolationQuery {
  getRuleViolations(ruleId: string): RuleViolation[];
  getViolationsByFile(filePath: string): RuleViolation[];
  getViolationsByNamespace(namespace: string): RuleViolation[];
}
```

### 기존 기능과의 관계

```yaml
Scenario System:
  관계: 룰은 시나리오 분석 후 자동 실행됨
  예시: "symbol-dependency" 시나리오 → "no-circular" 룰 검증

Namespace System:
  관계: 룰은 네임스페이스별로 적용 가능
  예시: "tests" 네임스페이스는 "source" 의존 가능 (단방향)

Inference System:
  관계: 추론된 간접 의존성도 룰 검증 대상
  예시: A→B→C 전이적 의존성도 순환 검사

RDF Addressing:
  관계: 룰 위반 보고 시 RDF 주소로 위치 명시
  예시: dependency-linker/src/parser.ts#Class:TypeScriptParser
```

---

## 🔄 데이터 플로우

```
1. Scenario Analysis (기존)
   ↓
   [GraphDB에 의존성 저장]
   ↓
2. Rule Validation (신규)
   ↓
   [RuleEngine이 GraphDB 쿼리]
   ↓
3. Violation Detection
   ↓
   [위반 사항 수집]
   ↓
4. Report Generation
   ↓
   [CLI/파일로 출력]
```

---

## 🚀 Quick Start (Phase 3 이후)

```bash
# 1. 모든 룰 검증
npm run cli -- rules --check

# 2. 특정 룰만 검증
npm run cli -- rules --check no-circular

# 3. 보고서 생성
npm run cli -- rules --report --format json

# 4. CI/CD 통합
npm run cli -- rules --check --fail-on-violation
```

---

## 📚 문서 구조

```
features/dependency-rules/
├── README.md                    # 이 문서 (모듈 명세)
├── todos.md                     # Phase별 구현 태스크
├── discovery/                   # 룰 정의 문서 (프랙탈 구조)
│   ├── README.md               # Discovery 인덱스
│   ├── rules/                  # 룰 정의들
│   │   ├── README.md           # 룰 카탈로그
│   │   ├── no-circular.rule.md
│   │   ├── layer-direction.rule.md
│   │   └── namespace-isolation.rule.md
│   └── analysis/
│       └── current-state.md    # 현황 분석
└── design/                      # 설계 문서 (Phase 2)
    └── rule-engine.design.md
```

---

## 🎯 핵심 가치

### 1. **명시적 아키텍처 규칙**
코드 리뷰나 문서가 아닌, 자동 검증 가능한 규칙으로 아키텍처 강제

### 2. **점진적 도입**
기존 시스템에 영향 없이 Phase별로 기능 추가

### 3. **유연한 확장**
새 룰은 문서 추가만으로 정의 가능 (프랙탈 구조)

### 4. **통합 생태계**
Scenario, Namespace, Inference 등 기존 시스템과 자연스럽게 통합

---

## 📈 예상 효과

```yaml
개발 단계:
  - 아키텍처 규칙 위반을 커밋 전에 자동 검출
  - 리팩토링 시 의도하지 않은 의존성 추가 방지

코드 리뷰:
  - 아키텍처 논의 시간 감소
  - 객관적 기준으로 리뷰

CI/CD:
  - 빌드 파이프라인에서 규칙 자동 강제
  - 위반 시 자동 실패 및 알림

장기 유지보수:
  - 일관된 아키텍처 유지
  - 기술 부채 축적 방지
```

---

**Next Steps**: Phase 1 완료 후 → [todos.md](./todos.md) 참고

