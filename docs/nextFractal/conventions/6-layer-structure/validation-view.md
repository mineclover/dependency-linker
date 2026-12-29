---
rdfId: dependency-linker/docs/nextFractal/conventions/6-layer-structure/validation-view.md
id: 6-layer-validation-view
type: specification
status: stable
version: 1.0.0
---

## 5. 검증 관점 (Validation View) #ValidationView

### 5.1 구조 검증

**모든 컨테이너 공통 검증** (재귀적 적용):

```markdown
- [ ] 6개 레이어 디렉토리/파일 존재
  - [ ] contracts/ (또는 {name}.adt.md)
  - [ ] types/ (또는 {name}-state.type.md)
  - [ ] functions/ (또는 {name}.functions.md)
  - [ ] effects/ (또는 {name}.effects.md)
  - [ ] pipelines/ (또는 {name}.pipeline.md)
  - [ ] flows/ (또는 {name}.flow.md)

- [ ] 각 레이어에 적절한 문서 존재

- [ ] 하위 컨테이너 디렉토리 존재 (필요한 경우)

- [ ] 컨테이너 README에 프랙탈 구조 설명

- [ ] 상위 컨테이너와 일관된 구조 유지
```

### 5.2 의존성 검증

**Layer 간 의존성**:
```markdown
- [ ] Contract는 어떤 Layer도 참조하지 않음
- [ ] Type은 Contract만 참조
- [ ] Function은 Type까지만 참조
- [ ] Effect는 Function까지만 참조
- [ ] Pipeline은 Effect까지만 참조
- [ ] Flow는 모든 Layer 참조 가능 (문서화)
```

**리소스 참조**:
```markdown
- [ ] 코드 → 리소스 참조만 존재
- [ ] 리소스 → 코드 참조 없음
- [ ] 모든 리소스 참조가 유효
- [ ] 리소스 버전 호환성 확인
```

### 5.3 일관성 검증

**파일 레벨**:
```markdown
- [ ] 📍 Navigation 섹션 존재
- [ ] 📝 Overview 섹션 존재
- [ ] 🎯 Specification 섹션 존재
- [ ] 🔗 Relationships 섹션 존재
- [ ] 🔍 Metadata 섹션 존재
```

**컨테이너 레벨**:
```markdown
- [ ] README에 6개 레이어 설명
- [ ] 각 레이어 README 또는 인덱스 존재
- [ ] 하위 컨테이너 목록 명시
- [ ] 상위 컨테이너로의 링크
```

### 5.4 완전성 검증

**문서 커버리지**:
```markdown
- [ ] 모든 Contract에 대응하는 Type 존재
- [ ] 모든 Type에 대응하는 Function 존재
- [ ] 주요 Pipeline에 대응하는 Flow 존재
- [ ] Effect가 필요한 경우 명시적 정의
```

**네비게이션 커버리지**:
```markdown
- [ ] 모든 문서에서 상위 컨테이너 접근 가능
- [ ] Layer 간 이동 링크 존재
- [ ] 형제 문서 링크 존재 (필요시)
- [ ] Cross-level 참조 명시 (필요시)
```
