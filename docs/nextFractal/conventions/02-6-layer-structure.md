---
rdfId: dependency-linker/docs/nextFractal/conventions/6-layer-structure.md
id: 6-layer-structure-convention
type: convention
status: stable
version: 1.0.0
---

# 6-Layer 구조 컨벤션

**Parent**: [컨벤션 개요](./README.md)

프랙탈 구조를 6개 레이어로 구성하는 컨벤션입니다. Software architecture 문서화에 최적화되어 있습니다.

---

## 1. 계층적 시야 (Hierarchical View) #HierarchicalView

프랙탈 구조의 계층적 시야에 대한 상세 내용은 다음 문서를 참조하세요.

#### Children #Children

* [계층적 시야 상세](./6-layer-structure/hierarchical-view.md) @type:specification - 컨테이너 개념 및 깊이 결정 원칙

---

## 2. 6-Layer 관점 (Layer View) #LayerView

### 2.1 Layer 의존성 흐름

```
📋 Contract (What: 인터페이스 정의)
    ↓ (참조)
🏗️ Type (What: 데이터 모델)
    ↓ (사용)
⚙️ Function (How: 순수 로직)
    ↓ (조합)
🔌 Effect (How: 부수효과)
    ↓ (통합)
🔗 Pipeline (How: 조합/실행)
    ↓ (설명)
📚 Flow (Why: 문서화)
```

**흐름 원칙**:
- 단방향: 역방향 참조 금지
- 명확한 경계: 각 레이어는 독립적 책임
- 추상도 증가: Contract (추상) → Effect (구체)
- 모든 컨테이너 동일: Depth와 무관하게 같은 흐름

### 2.2 각 Layer의 시야

각 레이어의 상세한 관점과 역할은 다음 문서를 참조하세요.

#### Children #Children

* [Layer 1: Contracts View](./6-layer-structure/layer-contracts-view.md) @type:specification - 인터페이스 정의
* [Layer 2: Types View](./6-layer-structure/layer-types-view.md) @type:specification - 데이터 모델
* [Layer 3: Functions View](./6-layer-structure/layer-functions-view.md) @type:specification - 순수 로직
* [Layer 4: Effects View](./6-layer-structure/layer-effects-view.md) @type:specification - 부수효과
* [Layer 5: Pipelines View](./6-layer-structure/layer-pipelines-view.md) @type:specification - 오케스트레이션
* [Layer 6: Flows View](./6-layer-structure/layer-flows-view.md) @type:specification - 문서화 및 설계 이유

### 2.3 Layer 간 경계 검증

**규칙**:
1. Contract는 어떤 Layer도 참조 불가
2. Type은 Contract만 참조
3. Function은 Type까지 참조
4. Effect는 Function까지 참조
5. Pipeline은 Effect까지 참조
6. Flow는 모든 Layer 참조 가능 (문서화 목적)

**검증 방법**:
- Import 분석: 역방향 import 검출
- 타입 체크: 순환 참조 방지
- 린터 규칙: Layer 경계 강제

---

## 3. 리소스 참조 관점 (Resource Reference View) #ResourceReferenceView

프랙탈 문서의 리소스 참조 관점에 대한 상세 내용은 다음 문서를 참조하세요.

#### Children #Children

* [리소스 참조 관점 상세](./6-layer-structure/resource-reference-view.md) @type:specification - 리소스 정의 및 단방향 참조 원칙

---

## 4. 파일 레벨 관점 (File Level View) #FileLevelView

프랙탈 문서의 파일 레벨 관점에 대한 상세 내용은 다음 문서를 참조하세요.

#### Children #Children

* [파일 레벨 관점 상세](./6-layer-structure/file-level-view.md) @type:specification - 파일 내부 구조 및 섹션 간 관계

---

## 5. 검증 관점 (Validation View) #ValidationView

프랙탈 문서의 검증 관점에 대한 상세 내용은 다음 문서를 참조하세요.

#### Children #Children

* [검증 관점 상세](./6-layer-structure/validation-view.md) @type:specification - 구조, 의존성, 일관성, 완전성 검증

---

## 6. 메타 관점 (Meta View) #MetaView

프랙탈 문서의 메타 관점에 대한 상세 내용은 다음 문서를 참조하세요.

#### Children #Children

* [메타 관점 상세](./6-layer-structure/meta-view.md) @type:specification - 깊이 관리, 진화 전략, 도구 지원

---

## 7. 핵심 통찰 #CoreInsights

프랙탈 문서의 핵심 통찰에 대한 상세 내용은 다음 문서를 참조하세요.

#### Children #Children

* [핵심 통찰 상세](./6-layer-structure/core-insights.md) @type:specification - 프랙탈의 자유, 패턴 인식, 확장성의 비밀

---

## RelatedDocuments #RelatedDocuments

- **상위**: [컨벤션 개요](./README.md)
- **참조**: [Overview](../overview.md) - 프랙탈 핵심 원칙

---

*Last Updated: 2025-10-13*
