# Discovery: Dependency Rules System

> 의존성 분석 룰 정의 및 현황 분석

---

## 📍 위치 #Location

**Features** › Dependency Rules › **Discovery**

## 🔼 상위 문서 #Parent

* [Dependency Rules System](../README.md)
  * @feature-module
  * 이 Discovery phase가 속한 기능 모듈

## 📝 개요 #Overview

### 목적

의존성 분석 룰을 **정의하고 문서화**하는 단계입니다. 구현 전에 다음을 명확히 합니다:

1. **룰 정의**: 어떤 규칙을 검증할 것인가?
2. **검증 방법**: 어떻게 위반을 검출할 것인가?
3. **현황 분석**: 현재 코드베이스는 어떤 상태인가?

### 범위

- ✅ 룰 명세 문서 (rules/)
- ✅ 현황 분석 문서 (analysis/)
- ❌ 구현 코드 (Phase 2 이후)

---

## 📦 하위 문서 #Children

### 룰 정의

* [Rules Catalog](./rules/README.md)
  * @catalog
  * 모든 룰 정의 문서의 인덱스

### 현황 분석

* [Current State Analysis](./analysis/current-state.md)
  * @analysis
  * 현재 코드베이스의 의존성 패턴 분석

---

## 📄 내용 #Content

### Discovery Phase 작업 흐름

```
1. 룰 정의 (rules/)
   ↓
   [어떤 규칙을 강제할 것인가?]
   ↓
2. 현황 분석 (analysis/)
   ↓
   [현재 코드는 규칙을 만족하는가?]
   ↓
3. 피드백 반영
   ↓
   [룰 정의 수정 또는 예외 사항 추가]
   ↓
4. Phase 2: Design
```

### 프랙탈 문서 구조

이 디렉토리의 문서들은 **헤딩 태그 기반 프랙탈 구조**를 따릅니다:

- `#Parent`: 상위 문서 참조
- `#Dependencies`: 이 문서가 의존하는 것들
- `#Children`: 하위 문서 목록
- `#Content`: 실제 내용

### 문서 작성 규칙

1. **로컬 관계만 표현**: 직접 연결된 문서만 참조 (3-hop)
2. **명확한 섹션**: 헤딩 태그로 역할 명시
3. **재사용 가능**: 템플릿 기반으로 일관성 유지

---

## 🔍 메타 #Meta

**생성**: 2025-10-12
**Phase**: 1 (Discovery)
**태그**: `discovery`, `rules`, `analysis`

