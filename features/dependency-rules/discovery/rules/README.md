# Rules Catalog

> 모든 의존성 분석 룰 정의 문서 인덱스

---

## 📍 위치 #Location

**Features** › Dependency Rules › Discovery › **Rules**

## 🔼 상위 문서 #Parent

* [Discovery](../README.md)
  * @index
  * 룰 정의가 속한 Discovery phase

## 📝 개요 #Overview

### 목적

dependency-linker로 분석한 의존성이 아키텍처 규칙을 만족하는지 검증하기 위한 룰 정의 모음입니다.

### 룰 분류

```yaml
구조적 룰:
  no-circular: 순환 의존성 금지

아키텍처 룰:
  layer-direction: 레이어 간 의존성 방향 규칙
  namespace-isolation: 네임스페이스 격리 규칙

품질 룰 (향후):
  max-dependency-depth: 의존성 깊이 제한
  unused-dependencies: 사용하지 않는 의존성 검출
```

---

## 📦 하위 문서 #Children

### 기본 룰 (Phase 1)

* [No Circular Dependencies](./no-circular.rule.md)
  * @rule
  * 순환 의존성 금지
  * 심각도: 🔴 Critical

* [Layer Direction](./layer-direction.rule.md)
  * @rule
  * 레이어 간 의존성 방향 규칙
  * 심각도: 🟡 Warning

* [Namespace Isolation](./namespace-isolation.rule.md)
  * @rule
  * 네임스페이스 격리 규칙
  * 심각도: 🟡 Warning

### 확장 룰 (Phase 4+)

* Max Dependency Depth (예정)
  * @rule
  * 의존성 체인 깊이 제한

* Unused Dependencies (예정)
  * @rule
  * 선언되었으나 사용되지 않는 의존성

---

## 📄 내용 #Content

### 룰 작성 가이드

#### 룰 문서 구조

모든 룰 문서는 다음 섹션을 포함해야 합니다:

```markdown
# {Rule Name}

> {1줄 요약}

## 📍 위치 #Location
## 🔼 상위 문서 #Parent
## 📝 개요 #Overview
## 🔗 의존성 #Dependencies
## 📄 내용 #Content
  ### 룰 정의
  ### 검증 방법
  ### 예외 사항
## 🔍 메타 #Meta
```

#### 룰 속성

```yaml
심각도:
  🔴 Critical: 반드시 수정해야 함 (빌드 실패)
  🟡 Warning: 수정 권장 (경고만)
  🟢 Info: 정보성 (무시 가능)

적용 범위:
  file: 파일 레벨 의존성
  symbol: 심볼 레벨 의존성
  namespace: 네임스페이스 레벨

실행 시점:
  pre-commit: 커밋 전
  pre-push: 푸시 전
  ci: CI/CD 파이프라인
```

### 룰 선택 전략

#### 프로젝트 타입별 권장 룰

```yaml
라이브러리:
  필수:
    - no-circular
  권장:
    - namespace-isolation

애플리케이션:
  필수:
    - no-circular
    - layer-direction
  권장:
    - namespace-isolation

모노레포:
  필수:
    - no-circular
    - namespace-isolation
  권장:
    - layer-direction
```

### 룰 조합 예시

#### 엄격한 아키텍처 강제
```json
{
  "rules": {
    "no-circular": { "severity": "error" },
    "layer-direction": { "severity": "error" },
    "namespace-isolation": { "severity": "error" }
  }
}
```

#### 유연한 개발 환경
```json
{
  "rules": {
    "no-circular": { "severity": "error" },
    "layer-direction": { "severity": "warning" },
    "namespace-isolation": { "severity": "info" }
  }
}
```

---

## 🔍 메타 #Meta

**생성**: 2025-10-12
**룰 수**: 3 (기본), 2 (예정)
**태그**: `rules`, `catalog`, `architecture`

