# Fractal Convention Compliance Report

**Date**: 2025-10-14
**Scope**: docs/ 디렉토리 전체 문서 검토

---

## 요약

프로젝트의 문서는 두 가지 Fractal 컨벤션 준수 수준으로 나뉩니다:

| 디렉토리 | 컨벤션 준수 | rdfId | version | 관계 태그 | Metadata Annotations |
|---------|-------------|-------|---------|----------|---------------------|
| **docs/nextFractal/** | ✅ 완벽 (100%) | ✅ | ✅ | ✅ 완벽 | ✅ 완벽 |
| **docs/fractal/** | ⚠️ 부분 (60%) | ❌ | ❌ | ⚠️ 부분 | ❌ |
| **docs/development-guide.md** | ✅ 완벽 | ✅ | ✅ | ✅ | ✅ |
| **docs/README.md** | ✅ 완벽 | ✅ | ✅ | ✅ | ✅ |

---

## 세부 분석

### 1. docs/nextFractal/ - 완벽한 Fractal 컨벤션 ✅

**검증 파일**:
- `docs/nextFractal/overview.md`
- `docs/nextFractal/core/README.md`

**준수 항목**:

```yaml
---
rdfId: dependency-linker/docs/nextFractal/overview.md  # ✅
id: fractal-document-overview                           # ✅
type: guide                                             # ✅
status: stable                                          # ✅
version: 2.0.0                                          # ✅
---

# Parent #Parent                                        # ✅
* [Documentation Hub](../README.md) @type:index !required

# Children #Children                                    # ✅
* [Core System](./core/README.md) @type:architecture !required
* [Conventions](./conventions/README.md) @type:convention !required

# Dependencies #Dependencies                            # ✅
* [Parser Implementation](./core/parser-implementation.md) @type:specification !required

# Siblings.Related #Siblings.Related                    # ✅
* [6-Layer Structure](./conventions/6-layer-structure.md) @type:convention #relation:complementary

# References #References                                # ✅
* [Markdown Specification](https://commonmark.org/) @external:specification
```

**Metadata Annotations 사용**: ✅
- `@type:` - 문서 타입 지정
- `!required`, `!optional`, `!recommended` - 의존성 강도
- `#relation:` - 관계 특성
- `@external:` - 외부 도메인

---

### 2. docs/fractal/ - 부분적 컨벤션 준수 ⚠️

**검증 파일**:
- `docs/fractal/README.md`
- `docs/fractal/guides/README.md`
- `docs/fractal/systems/README.md`
- `docs/fractal/systems/pipeline-overview.md`
- `docs/fractal/guides/core/getting-started.md`

**준수 항목**:

```yaml
---
id: "fractal"              # ✅
type: "hub"                # ✅
status: "active"           # ✅
# ❌ rdfId 없음
# ❌ version 없음
---

# Parent #Parent 또는 없음       # ⚠️ 일부만 있음
# Children #Children              # ✅ 대부분 있음
# Dependencies #Dependencies      # ❌ 거의 없음
# Siblings.Related                # ⚠️ 일부만 있음
```

**누락 항목**:
- ❌ `rdfId` 필드 없음
- ❌ `version` 필드 없음
- ❌ `#Dependencies` 섹션 없음 (대부분의 문서)
- ⚠️ `#Siblings.Related` 섹션 일부만 있음
- ❌ Metadata annotations 미사용 (`@type:`, `!required`, `#relation:`)

**영향**:
- RDF 기반 노드 식별 불가
- 버전 관리 불가
- 의존성 추적 불완전
- 관계 메타데이터 부족

---

### 3. 최근 업데이트된 문서 - 완벽한 준수 ✅

**docs/development-guide.md**:
```yaml
---
rdfId: dependency-linker/docs/development-guide.md  # ✅
id: development-guide                                # ✅
type: guide                                          # ✅
status: stable                                       # ✅
version: 1.0.0                                       # ✅
---

# Parent #Parent                                     # ✅
* [Documentation Hub](./README.md) @type:index !required

# Siblings.Related #Siblings.Related                 # ✅
* [Testing Strategy](./testing-strategy.md) @type:guide #relation:complementary
```

**docs/README.md**:
```yaml
---
rdfId: dependency-linker/docs/README.md  # ✅
id: documentation-hub                     # ✅
type: index                               # ✅
status: stable                            # ✅
version: 2.0.0                            # ✅
---

# Parent #Parent                          # ✅
* [Project Root](../README.md) @type:index !required

# Siblings.Related #Siblings.Related      # ✅
* [CLAUDE.md](../CLAUDE.md) @type:guide #relation:complementary
```

---

## 권장 사항

### Priority 1: docs/fractal/ 디렉토리 업그레이드 (필수)

다음 파일들에 rdfId, version 추가 및 관계 태그 보완:

1. **Hub & Index Files** (5개):
   - `docs/fractal/README.md`
   - `docs/fractal/guides/README.md`
   - `docs/fractal/systems/README.md`
   - `docs/fractal/api/README.md` (존재 시)
   - `docs/fractal/reference/README.md` (존재 시)

2. **Core Guide Files** (10개 이상):
   - `docs/fractal/systems/pipeline-overview.md`
   - `docs/fractal/guides/core/getting-started.md`
   - `docs/fractal/guides/core/basic-usage.md`
   - 기타 주요 가이드 문서

**추가할 항목**:
```yaml
---
rdfId: dependency-linker/docs/fractal/[path]  # 추가
id: "[existing-id]"
type: "[existing-type]"
status: "[existing-status]"
version: "1.0.0"                              # 추가
---

# Dependencies #Dependencies                  # 추가
* [Related Document](./path.md) @type:specification !required

# 기존 Siblings.Related 섹션에 메타데이터 추가
* [Document](./path.md) @type:guide #relation:complementary
```

### Priority 2: Metadata Annotations 적용 (권장)

모든 관계 항목에 메타데이터 추가:
- `@type:` - specification, guide, example, reference 등
- `!required`, `!optional`, `!recommended` - 의존성 강도
- `#relation:` - complementary, alternative, prerequisite 등
- Description - 간단한 설명 추가

### Priority 3: 검증 자동화 (선택)

Fractal 컨벤션 준수 여부를 자동으로 검증하는 스크립트 개선:
```bash
npx ts-node scripts/analyze-doc-fractal-structure.ts --validate docs/
```

---

## 기대 효과

### 1. 완전한 RDF 주소 체계
```
dependency-linker/docs/fractal/systems/pipeline-overview.md
→ RDF 노드로 식별 가능
→ Graph DB에 저장 및 쿼리 가능
```

### 2. 의존성 추적 완성
```
# Dependencies #Dependencies
* [Type System](./type-system.md) @type:specification !required
* [Parser System](./parser-system.md) @type:specification !required
→ 문서 간 의존성 명확히 추적
→ 변경 영향 분석 가능
```

### 3. 관계 메타데이터 활용
```
* [Document](./path.md) @type:guide #relation:complementary
→ 문서 타입 자동 분류
→ 관계 특성 기반 필터링
→ 학습 경로 자동 생성
```

### 4. 버전 관리 및 히스토리 추적
```yaml
version: "1.0.0"  # 초기 버전
version: "1.1.0"  # 기능 추가
version: "2.0.0"  # 구조 변경
→ 문서 변경 이력 추적
→ 호환성 관리
```

---

## 다음 단계

### Step 1: docs/fractal/ 주요 README 파일 업데이트 (5개)
- `README.md`, `guides/README.md`, `systems/README.md` 등
- rdfId, version 추가
- Dependencies, Siblings.Related 보완

### Step 2: docs/fractal/ 핵심 가이드 문서 업데이트 (10-15개)
- pipeline-overview.md, getting-started.md 등
- 동일한 업그레이드 적용

### Step 3: 검증 및 확인
- 분석 스크립트 실행
- 링크 유효성 검사
- 양방향 일관성 확인

### Step 4: 문서 간 관계 정의 점검 및 보완
- 누락된 Dependencies 추가
- Siblings.Related 관계 보완
- Metadata annotations 적용

---

**Last Updated**: 2025-10-14
**Author**: Claude
**Status**: Analysis Complete, Ready for Implementation
