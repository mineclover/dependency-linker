---
rdfId: dependency-linker/docs/nextFractal/core/00-concepts/ontology-modeling.md
id: fractal-ontology-design-document
title: 온톨로지 설계 문서 (Ontology Design Document)
type: specification
status: stable
version: 1.0.0
---

# 온톨로지 설계 문서 (Ontology Design Document)

## Parent #Parent

* [프랙탈 핵심 개념](./README.md) @type:guide - 상위 핵심 개념 문서

프랙탈 문서 시스템은 미리 설계된 관계 기반 온톨로지 모델링을 통해 문서 내의 관계 유형과 노드(Note) 타입을 정의하고 매핑합니다. 이 문서는 이러한 온톨로지 설계의 핵심 요소들을 설명합니다.

## 1. 관계 유형 (Relation Types)

관계 유형은 문서 간의 연결을 정의하는 방식입니다. 이는 주로 메타데이터 어노테이션을 통해 표현됩니다.

### 1.1. @type 어노테이션

링크 대상의 타입이나 역할을 명시합니다.
예시: `@type:specification`, `@type:implementation`, `@type:guide`

### 1.2. #relation 어노테이션

문서 간 관계의 성격을 명시합니다.
예시: `#relation:complementary`, `#relation:alternative`, `#relation:related`

### 1.3. !strength 어노테이션

의존성의 필수 정도를 표시합니다.
예시: `!required`, `!recommended`, `!optional`

### 1.4. @external 어노테이션

외부 리소스의 도메인을 명시합니다.
예시: `@external:library`, `@external:api`, `@external:documentation`

## 2. 노드 타입 (Node Types)

노드 타입은 문서 시스템 내에서 관리되는 정보의 종류를 의미합니다. 이는 주로 문서의 `type` Frontmatter 필드와 `@type` 어노테이션을 통해 정의됩니다.

예시: `specification`, `implementation`, `guide`, `concept`, `feature`, `template`, `architecture`, `test`, `use-case`, `requirement`, `api-spec`

## 3. 데이터 흐름 및 의사결정 유형 모델링

온톨로지 모델링은 문서의 생성, 파싱, 저장, 분석 및 활용 전반에 걸쳐 일관된 데이터 흐름과 의사결정 유형을 가능하게 합니다.

### 3.1. 문서 작성 (Authoring)

*   **의사결정**: 어떤 `노드 타입`의 문서를 작성할 것인가? (예: `specification`, `guide`)
*   **데이터 흐름**: 작성된 `.md` 문서에 `Frontmatter`와 `관계 유형` (어노테이션)을 포함하여 의도를 명시.

### 3.2. 파싱 (Parsing)

*   **의사결정**: `code parser` 또는 `docs parser` 중 어떤 파서를 사용할 것인가?
*   **데이터 흐름**: 파서는 약속된 형태의 `.md` 문서 또는 코드에서 `관계 유형`과 `노드 타입` 정보를 추출.

### 3.3. 저장 (Storage)

*   **의사결정**: 추출된 관계 정보를 어떻게 저장할 것인가?
*   **데이터 흐름**: 추출된 `관계 유형`과 `노드 타입` 정보는 `Graph DB`에 저장되어 전체 의존성 정보를 구성. 부분 업데이트 시에도 전체 의존성 정보를 기반으로 최소한의 업데이트로 최신 데이터 유지.

### 3.4. 분석 및 추론 (Analysis & Inference)

*   **의사결정**: 어떤 목적의 정보를 조회하거나 추론할 것인가?
*   **데이터 흐름**: `Graph DB`에 저장된 `관계 유형`과 `노드 타입`을 기반으로 목적에 부합하는 정보만 파싱하거나 조회. (예: 특정 기능의 모든 `Dependencies` 조회, 특정 `노드 타입`의 문서 목록 조회)

### 3.5. 검증 (Validation)

*   **의사결정**: 문서의 품질을 어떻게 보장할 것인가?
*   **데이터 흐름**: 온톨로지 모델링 설계를 기반으로 세워진 `검증 규칙`을 통해 문서의 일관성, 정확성, 유효성을 자동 검증. (예: `!required` 의존성 누락 여부, 순환 의존성 검출)

## 4. Fractal 컨벤션과 온톨로지

Fractal 컨벤션은 일관된 작성 방식과 정보 분할 원칙을 통해 정보 분할과 추론을 용이하게 합니다. 문서 작성 원칙은 파서가 인식할 수 있는 약속된 형태를 지키기 위해 존재하며, 이는 온톨로지 모델링의 실제 적용 사례입니다.

### 4.1. 정보 평탄화

개념은 대분류 내에서 독립적으로 존재할 때가 많습니다. 정보를 재사용하는 개념이 있는 것이지, 정보 자체는 어느 정도 범위에서 정보 완결성을 가집니다. 온톨로지 모델링은 이러한 정보의 완결성과 재사용성을 명확히 정의하는 데 기여합니다.