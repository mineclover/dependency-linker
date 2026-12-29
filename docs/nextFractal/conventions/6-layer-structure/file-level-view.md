---
rdfId: dependency-linker/docs/nextFractal/conventions/6-layer-structure/file-level-view.md
id: 6-layer-file-level-view
type: specification
status: stable
version: 1.0.0
---

## 4. 파일 레벨 관점 (File Level View) #FileLevelView

### 4.1 파일 내부 프랙탈 구조

**관점**: 각 `.md` 파일도 6개 레이어 패턴을 따름

```markdown
# {EntityName}

## 📍 Navigation (Meta)
- 현재 위치, 상위/하위 링크

## 📝 Overview (Contract)
- 무엇인가? 왜 필요한가?

## 🎯 Specification (Type)
- 타입 정의, 제약 조건

## ⚙️ Behavior (Function)
- 동작 정의, 순수 로직

## 🔌 Integration (Effect)
- 외부 의존성, 부수효과

## 🔗 Composition (Pipeline)
- 조합 방법, 사용 예시

## 📚 Documentation (Flow)
- 상세 설명, 다이어그램

## 🔗 Relationships
- Upstream, Downstream, Dependencies

## 🔍 Metadata
- 버전, 상태, 태그
```

**흐름**:
- Navigation: 위치 파악
- Overview → Specification: 추상 개념
- Behavior → Integration: 구체 구현
- Composition: 실전 사용
- Documentation: 깊은 이해
- Relationships: 연결
- Metadata: 관리 정보

### 4.2 섹션 간 관계

**수직 관계** (추상 → 구체):
```
Overview (What)
    ↓
Specification (Data)
    ↓
Behavior (Logic)
    ↓
Integration (I/O)
    ↓
Composition (Usage)
    ↓
Documentation (Why)
```

**수평 관계** (같은 레벨):
- Relationships: 다른 파일과의 연결
- Metadata: 문서 자체 정보
