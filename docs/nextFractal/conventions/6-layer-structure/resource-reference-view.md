---
rdfId: dependency-linker/docs/nextFractal/conventions/6-layer-structure/resource-reference-view.md
id: 6-layer-resource-reference-view
type: specification
status: stable
version: 1.0.0
---

## 3. 리소스 참조 관점 (Resource Reference View) #ResourceReferenceView

### 3.1 리소스 정의

**리소스란?**
- 불변(Immutable) 또는 상수(Constant)로 취급되는 참조 가능한 자산
- 템플릿, 설정 스키마, 상수 집합, API 스펙 등

**코드 vs 리소스**:
```
코드 (Mutable):
- 비즈니스 로직 구현
- 상태 변경 가능
- 프로젝트마다 다름
- 양방향 참조 가능

리소스 (Immutable/Constant):
- 재사용 가능한 템플릿/정의
- 변경 시 전체 영향
- 프로젝트 간 공유 가능
- **단방향 참조만 허용**
```

### 3.2 단방향 참조 원칙

**핵심 원칙**: 코드 → 리소스 (단방향), 리소스 ↛ 코드 (참조 금지)

```
[Source Code Layer]
Component.tsx ──→ template.tsx (참조 가능)
Service.ts ──→ schema.json (참조 가능)
Config.ts ──→ constants.ts (참조 가능)

[Resource Layer]
template.tsx ╳──→ Component.tsx (참조 금지)
schema.json ╳──→ Service.ts (참조 금지)
constants.ts ╳──→ Config.ts (참조 금지)
```

**이유**:
- 리소스 독립성 유지
- 재사용성 극대화
- 변경 영향 범위 명확화
- 순환 참조 방지

### 3.3 리소스 참조 표기

**형식**: 일반 링크와 동일하되, 불릿 코멘트로 명시

```markdown
[[ComponentTemplate]](templates/component.template.tsx)
- 리소스: 템플릿 (불변)
- 참조 방향: 단방향 (코드 → 리소스)

[[APISchema]](schemas/api.schema.json)
- 리소스: 스키마 (불변)
- 참조 방향: 단방향 (코드 → 리소스)
```

**특징**:
- 상대 경로 사용 권장
- 불릿 코멘트로 리소스 속성 명시
- 단방향 참조 원칙 문서화

### 3.4 리소스 검증

**검증 항목**:
- ✅ 모든 리소스 참조가 유효한가?
- ✅ 역방향 참조가 없는가?
- ✅ 리소스가 실제로 존재하는가?
- ✅ 리소스 버전이 호환되는가?
