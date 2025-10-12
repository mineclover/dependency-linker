# Dependency Rules System - Implementation Tasks

**Status**: Phase 1 (Discovery)
**Last Updated**: 2025-10-12

---

## Phase 1: Discovery & Documentation (2-3 days)

### Phase 1.1: 룰 정의 문서 작성
- [x] 모듈 명세 작성 (README.md)
- [x] 태스크 문서 작성 (todos.md)
- [x] Discovery 디렉토리 구조 생성
- [ ] Discovery 인덱스 작성 (discovery/README.md)
- [ ] 룰 카탈로그 작성 (discovery/rules/README.md)

**Acceptance Criteria**:
- README.md가 시스템 전체 개요 제공
- 디렉토리 구조가 프랙탈 원칙 준수

**Known Challenges**:
- 프랙탈 구조와 기존 컨벤션의 균형 유지

---

### Phase 1.2: 기본 룰 3개 정의
- [ ] No Circular Dependencies (no-circular.rule.md)
  - 순환 의존성 금지 룰 정의
  - 검증 방법 명세
  - 예외 사항 정의

- [ ] Layer Direction (layer-direction.rule.md)
  - 레이어 간 의존성 방향 규칙
  - 허용/금지 패턴 정의
  - 네임스페이스 매핑

- [ ] Namespace Isolation (namespace-isolation.rule.md)
  - 네임스페이스 격리 규칙
  - 크로스 네임스페이스 의존성 제한
  - 예외 목록 관리

**Acceptance Criteria**:
- 각 룰이 명확한 목적과 검증 방법 포함
- 프랙탈 템플릿 형식 준수 (#Parent, #Dependencies, #Content)
- 현실적인 예외 사항 포함

**Known Challenges**:
- 기존 코드베이스에 맞는 현실적인 규칙 설정
- 너무 엄격하거나 너무 느슨한 규칙 방지

---

### Phase 1.3: 현황 분석 문서
- [ ] 현재 코드베이스 의존성 패턴 분석
  - GraphDB 쿼리로 현재 상태 파악
  - 순환 의존성 현황
  - 네임스페이스 간 의존성 패턴
  - 레이어 위반 사례

- [ ] 분석 결과 문서 작성 (discovery/analysis/current-state.md)
  - 통계 요약
  - 주요 패턴
  - 잠재적 문제 영역

**Acceptance Criteria**:
- GraphDB 쿼리로 실제 데이터 기반 분석
- 룰 설계에 피드백 반영

**Known Challenges**:
- 대량의 의존성 데이터 분석 및 요약
- 의미 있는 패턴 추출

---

## Phase 2: Rule Engine Design (3-4 days)

### Phase 2.1: 룰 엔진 설계
- [ ] 룰 엔진 아키텍처 설계 (design/rule-engine.design.md)
  - RuleDefinition 인터페이스 설계
  - RuleEngine 클래스 설계
  - RuleValidator 인터페이스 설계
  - GraphDB 통합 방법

- [ ] 룰 실행 전략 설계
  - 룰 우선순위
  - 병렬 실행 가능성
  - 캐싱 전략

**Acceptance Criteria**:
- 설계 문서가 구현 가능한 수준으로 상세
- GraphDatabase와의 통합 방법 명확
- 확장 가능한 아키텍처

**Known Challenges**:
- 다양한 룰 타입을 통합하는 추상화 설계
- GraphDB 쿼리 성능 최적화

---

### Phase 2.2: 위반 검출 로직 설계
- [ ] 순환 의존성 검출 알고리즘
  - Tarjan's algorithm 또는 GraphDB Recursive CTE
  - 최적 알고리즘 선택

- [ ] 레이어 방향 검증 로직
  - 허용/금지 패턴 매칭
  - 네임스페이스 메타데이터 활용

- [ ] 네임스페이스 격리 검증 로직
  - 크로스 네임스페이스 엣지 필터링
  - 예외 목록 관리

**Acceptance Criteria**:
- 각 룰의 검출 로직이 명확히 정의됨
- 시간 복잡도 및 성능 고려

**Known Challenges**:
- 대규모 그래프에서의 성능
- 복잡한 예외 처리

---

### Phase 2.3: 보고 시스템 설계
- [ ] 위반 보고 포맷 설계
  - JSON 포맷
  - Markdown 포맷
  - 터미널 출력 포맷

- [ ] 위반 상세 정보 설계
  - 위반 위치 (RDF 주소)
  - 위반 이유
  - 수정 제안 (선택사항)

**Acceptance Criteria**:
- 다양한 출력 포맷 지원
- RDF 주소로 정확한 위치 표시

**Known Challenges**:
- 유용한 수정 제안 생성

---

## Phase 3: Implementation (4-5 days)

### Phase 3.1: 코어 구현
- [ ] RuleEngine 클래스 구현 (src/rules/RuleEngine.ts)
  - 룰 로드 및 파싱
  - GraphDB 쿼리 실행
  - 위반 수집

- [ ] RuleValidator 인터페이스 및 구현체
  - NoCircularRule (src/rules/rules/NoCircularRule.ts)
  - LayerDirectionRule (src/rules/rules/LayerDirectionRule.ts)
  - NamespaceIsolationRule (src/rules/rules/NamespaceIsolationRule.ts)

**Acceptance Criteria**:
- 모든 클래스가 TypeScript strict 모드 통과
- 단위 테스트 작성 (>80% 커버리지)

**Known Challenges**:
- 룰별 복잡한 GraphDB 쿼리 작성
- 에러 처리 및 로깅

---

### Phase 3.2: CLI 통합
- [ ] CLI 명령어 추가 (src/cli/main.ts)
  ```bash
  npm run cli -- rules --check [rule-name]
  npm run cli -- rules --report [--format json|markdown]
  npm run cli -- rules --list
  ```

- [ ] 출력 포맷터 구현
  - TerminalFormatter
  - JSONFormatter
  - MarkdownFormatter

**Acceptance Criteria**:
- CLI 명령어가 직관적이고 일관적
- 에러 메시지가 명확

**Known Challenges**:
- Commander.js 통합
- 기존 CLI와의 일관성 유지

---

### Phase 3.3: 통합 테스트
- [ ] E2E 테스트 작성
  - 전체 룰 검증 플로우
  - 다양한 위반 시나리오
  - 보고서 생성 검증

- [ ] 성능 테스트
  - 대규모 프로젝트에서의 실행 시간 측정
  - 메모리 사용량 측정

**Acceptance Criteria**:
- 모든 E2E 테스트 통과
- 성능 목표 달성 (프로젝트 전체 < 10초)

**Known Challenges**:
- 대규모 테스트 데이터 준비
- 성능 병목 지점 식별

---

## Phase 4: CI/CD Integration (2-3 days)

### Phase 4.1: CI/CD 통합
- [ ] GitHub Actions 워크플로우 추가
  ```yaml
  - name: Check Dependency Rules
    run: npm run cli -- rules --check --fail-on-violation
  ```

- [ ] Pre-commit hook 추가 (선택사항)
  - Husky 설정
  - 변경된 파일만 검증

**Acceptance Criteria**:
- CI에서 룰 위반 시 빌드 실패
- 위반 내역이 PR에 코멘트로 추가

**Known Challenges**:
- 증분 검증 구현 (변경된 파일만)
- CI 실행 시간 최소화

---

### Phase 4.2: 자동 수정 제안 (선택사항)
- [ ] 간단한 위반에 대한 자동 수정
  - 순환 의존성: 제거할 import 제안
  - 레이어 위반: 대체 경로 제안

**Acceptance Criteria**:
- 제안이 정확하고 안전
- 사용자가 수동으로 적용 가능

**Known Challenges**:
- 자동 수정의 안전성 보장

---

## Phase 5: Documentation & Polish (1-2 days)

### Phase 5.1: 사용자 가이드 작성
- [ ] 룰 시스템 사용 가이드 (docs/dependency-rules-guide.md)
  - 기본 사용법
  - 룰 커스터마이징
  - CI/CD 통합 방법
  - 트러블슈팅

**Acceptance Criteria**:
- 신규 사용자가 5분 안에 시작 가능
- 모든 CLI 명령어 문서화

---

### Phase 5.2: 최종 검증
- [ ] features/index.md에 새 모듈 추가
- [ ] CLAUDE.md Phase 추가
- [ ] CHANGELOG.md 업데이트
- [ ] 전체 테스트 재실행

**Acceptance Criteria**:
- 모든 문서가 최신 상태
- 테스트 100% 통과

---

## 타임라인 요약

| Phase | 예상 기간 | 주요 산출물 |
|-------|-----------|-------------|
| Phase 1: Discovery | 2-3 days | 룰 정의 문서 3개, 현황 분석 |
| Phase 2: Design | 3-4 days | 설계 문서, 알고리즘 선택 |
| Phase 3: Implementation | 4-5 days | RuleEngine, CLI, 테스트 |
| Phase 4: CI/CD | 2-3 days | GitHub Actions, 자동화 |
| Phase 5: Polish | 1-2 days | 문서, 최종 검증 |
| **Total** | **12-17 days** | **완전한 룰 시스템** |

---

## 리스크 및 완화 방안

### 리스크 1: 성능 문제
**완화**: Phase 2에서 알고리즘 검증, 필요시 인덱스 추가

### 리스크 2: 기존 코드 위반 과다
**완화**: Phase 1.3에서 현황 파악, 점진적 적용 또는 예외 목록 관리

### 리스크 3: 룰 복잡도 증가
**완화**: 단순한 룰부터 시작, 확장 가능한 아키텍처 설계

---

**Current Phase**: Phase 1.1 (✅ README, todos 작성 완료)
**Next Task**: Phase 1.1 나머지 작업 (Discovery 인덱스, 룰 카탈로그)

