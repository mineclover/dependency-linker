# 문서 구조 요약

**분석 시작**: docs/nextFractal/README.md
**분석 문서 수**: 35개

---

└── **Fractal Document System**
    📋 type: guide, status: stable, v2.0.0
    💡 Core concepts and philosophy of the fractal document system.
    📂 6개 하위 문서
    ├── **프랙탈 Core 시스템**
    │   📋 type: architecture, status: stable, v1.0.0
    │   💡 프랙탈 문서 시스템의 핵심 인프라: 태그 시스템, 파서, 검증 엔진
    │   📂 9개 하위 문서
    │   ├── **fractal-tag-system**
    │   │   📋 type: specification, status: stable, v1.0.0
    │   │   💡 프랙탈 문서에서 사용 가능한 모든 관계 태그의 명세와 등록 시스템입니다.
    │   │   📂 6개 하위 문서

    │   ├── **fractal-symbol-system**
    │   │   📋 type: feature, status: stable, v1.0.0
    │   │   💡 Define and reference symbols in fractal documents.

    │   ├── **document-id**
    │   │   📋 type: guide, status: stable, v1.0.0
    │   │   💡 Brief description of this document's purpose and scope.
    │   │   📂 2개 하위 문서

    │   ├── **fractal-core-principles**
    │   │   📋 type: guide, status: stable, v1.0.0
    │   │   💡 프랙탈 문서 시스템의 6가지 핵심 원칙을 설명합니다.

    │   ├── **fractal-workflow**
    │   │   📋 type: guide, status: stable, v1.0.0
    │   │   💡 Complete workflow for fractal document authoring and management.

    │   ├── **fractal-template-guide**
    │   │   📋 type: guide, status: stable, v1.0.0
    │   │   💡 Template feature guide for fractal document authoring.

    │   ├── **fractal-parser-implementation**
    │   │   📋 type: specification, status: stable, v1.0.0
    │   │   💡 프랙탈 문서 파싱 시스템의 구현 상세 명세입니다.
    │   │   📂 5개 하위 문서
    │   │   └── **fractal-tag-system**
    │   │       📋 type: specification, status: stable, v1.0.0
    │   │       💡 프랙탈 문서에서 사용 가능한 모든 관계 태그의 명세와 등록 시스템입니다.
    │   │       📂 6개 하위 문서


    │   ├── **metadata-annotations**
    │   │   📋 type: specification, status: stable, v1.0.0
    │   │   💡 > Fractal Document Structure의 메타데이터 어노테이션 시스템 - 문서 간 관계와 의존성을 명시하는 표준

    │   └── **fractal-hierarchy-management**
    │       📋 type: feature, status: stable, v1.0.0
    │       💡 프랙탈 문서에서 심볼의 계층을 동적으로 조정하는 시스템입니다.


    ├── **fractal-conventions**
    │   📋 type: convention, status: stable, v1.0.0
    │   💡 프랙탈 구조를 실현하기 위한 다양한 컨벤션들을 탐색하고 정의합니다.
    │   📂 3개 하위 문서
    │   ├── **fractal-heading-tag-convention**
    │   │   📋 type: convention, status: stable, v1.0.0
    │   │   💡 Heading writing rules and Fractal tag usage conventions for the Fractal document system.

    │   ├── **docs/nextFractal/conventions/6-layer-structure.md**
    │   │   💡 프랙탈 구조를 6개 레이어로 구성하는 컨벤션입니다. Software architecture 문서화에 최적화되어 있습니다.

    │   └── **entrypoint-knowledge-separation**
    │       📋 type: convention, status: stable, v1.0.0
    │       💡 진입점(Entry Point)과 지식(Knowledge)을 분리하여 단일 진실 공급원(SSOT)을 유지하면서 다양한 맥락의 진입점을 자유롭게 생성할 수 있는 컨벤션입니다.


    ├── **fractal-cli-tools**
    │   📋 type: tools, status: stable, v1.0.0
    │   💡 프랙탈 문서 분석 및 관리를 위한 명령줄 도구입니다.
    │   📂 4개 하위 문서
    │   ├── **fractal-cli-migration**
    │   │   📋 type: guide, status: stable, v1.0.0
    │   │   💡 프랙탈 문서와 폴더를 이동하면서 모든 링크를 자동으로 보정하는 CLI 도구입니다.

    │   ├── **fractal-cli-analysis**
    │   │   📋 type: guide, status: stable, v1.0.0
    │   │   💡 프랙탈 문서의 구조와 관계를 분석하는 CLI 도구입니다.

    │   ├── **fractal-cli-validation**
    │   │   📋 type: guide, status: stable, v1.0.0
    │   │   💡 프랙탈 문서의 무결성과 규칙 준수를 검증하는 CLI 도구입니다.

    │   └── **cli-rules**
    │       📋 type: reference, status: stable, v3.1.0
    │       💡 > Architecture rule validation for dependency graphs with Fractal document-based rules


    ├── **fractal-features**
    │   📋 type: features, status: stable, v1.0.0
    │   💡 프랙탈 문서 시스템의 확장 기능들입니다.
    │   📂 3개 하위 문서
    │   ├── **document-health-check**
    │   │   📋 type: feature-guide, status: active, v1.0.0
    │   │   💡 프랙탈 문서의 품질을 자동으로 평가하고 개선이 필요한 부분을 식별하는 기능입니다.

    │   ├── **docs/nextFractal/features/section-body-extraction.md**
    │   │   💡 프랙탈 문서에서 섹션의 본문(body) 내용만 추출하여 보는 CLI 기능입니다. 관계 메타데이터 섹션을 제외하고 순수한 설명 내용만 확인할 수 있습니다.

    │   └── **docs/nextFractal/features/cli-reference.md**
    │       💡 프랙탈 문서 시스템을 위한 CLI 도구입니다. 문서 검증, 관계 분석, 내용 추출, 트리 탐색 등 다양한 작업을 지원합니다.


    ├── **fractal-examples**
    │   📋 type: example, status: stable, v1.0.0
    │   💡 Minimal examples demonstrating `#labs` tags and symbol reference system.
    │   📂 4개 하위 문서
    │   ├── **docs/nextFractal/example/contracts.md**
    │   │   💡 명령과 이벤트의 인터페이스를 정의합니다.

    │   ├── **docs/nextFractal/example/types.md**
    │   │   💡 도메인 엔티티와 값 객체를 정의합니다.

    │   ├── **docs/nextFractal/example/functions.md**
    │   │   💡 핵심 비즈니스 로직을 구현합니다.

    │   └── **docs/nextFractal/example/symbol.md**
    │       💡 모든 심볼을 인덱싱합니다.


    └── **fractal-glossary-index**
        📋 type: reference, status: stable, v2.1.0
        💡 프랙탈 문서 시스템의 모든 용어를 문서 단위로 관리합니다. 각 용어는 독립적인 프랙탈 문서입니다.
        📂 5개 하위 문서
        ├── **docs/nextFractal/glossary/core/README.md**
        │   💡 핵심 개념 용어 (5개)

        ├── **docs/nextFractal/glossary/tags/README.md**
        │   💡 관계 태그 용어 (15개)

        ├── **docs/nextFractal/glossary/parser/README.md**
        │   💡 파서 시스템 용어 (4개)

        ├── **docs/nextFractal/glossary/validation/README.md**
        │   💡 검증 시스템 용어 (6개)

        └── **docs/nextFractal/glossary/metadata/README.md**
            💡 메타데이터 용어 (5개)



