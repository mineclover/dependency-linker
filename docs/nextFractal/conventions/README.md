---
rdfId: dependency-linker/docs/nextFractal/conventions/README.md
id: fractal-conventions
type: convention
status: stable
version: 1.0.0
---

# 프랙탈 문서 구조 - 컨벤션 개요

프랙탈 구조를 실현하기 위한 다양한 컨벤션들을 탐색하고 정의합니다.

## Parent #Parent

* [Fractal Document Overview](../overview.md) @type:guide !required - 프랙탈 문서 시스템 개요

## Children #Children

* [Heading Tag Convention](./01-heading-tag-convention.md) @type:convention !required - 헤딩 태그 작성 규칙
* [6-Layer Structure](./02-6-layer-structure.md) @type:convention !required - 소프트웨어 아키텍처용 6-layer 구조
* [Entry Point-Knowledge Separation](./03-entrypoint-knowledge-separation.md) @type:convention !required - 진입점-지식 분리 패턴
* [Numbering Convention](./04-numbering-convention.md) @type:convention !required - 파일명 넘버링 규칙 (XX-YY-ZZ)
* [Implementation Reference](./05-implementation-reference.md) @type:convention !required - 구현 참조 및 문서 중복 최소화
* [Document Quality Convention](./06-document-quality-convention.md) @type:convention !required - 문서 품질 검증 가이드라인

## Dependencies #Dependencies

* [Tag System](../core/01-tags/README.md) @type:specification !required - 태그 시스템 명세

## Siblings.Related #Siblings.Related

* [Core System](../core/README.md) @type:architecture #relation:complementary - 핵심 시스템
* [Examples](../example/README.md) @type:example #relation:complementary - 실제 적용 예시

---

## 🎯 컨벤션의 목적

프랙탈 문서 구조의 핵심 원칙([Overview](../overview.md) 참조)을 구체적인 실천 방법으로 변환합니다.

### 컨벤션이란?

- **원칙 → 실천**: 추상적 원칙을 구체적 규칙으로
- **일관성 보장**: 모든 레벨에서 동일한 패턴 적용
- **도구 지원**: 자동화와 검증이 가능한 형태

---

## 📚 컨벤션 목록

### 1. [Heading Tag 컨벤션](./01-heading-tag-convention.md) ⭐ **필수**
**핵심**: 모든 레벨 2 헤딩은 Fractal 태그 형식 사용

**다루는 내용**:
- Fractal 태그 형식 규칙 (`## Heading #Tag`)
- 표준 섹션 태그 목록
- 태그 명명 규칙 (PascalCase)
- 코드 블록 컨벤션
- 검증 및 자동화 방법

**적용 대상**: **모든 Fractal 문서** (필수 컨벤션)

---

### 2. [Entry Point-Knowledge Separation](./03-entrypoint-knowledge-separation.md) ⭐ **필수**
**핵심**: 지식(Knowledge)과 진입점(Entry Point)을 분리하여 SSOT 유지

**다루는 내용**:
- 문서 타입 정의 (Knowledge vs Entry Point)
- Type 시스템 (`@type:reference`, `@type:entrypoint`, `@type:guide`)
- 관계 표현 및 검증 규칙
- CLI 명령어 (referenced-by, find-orphans)
- 설계 패턴 (통합, 역할별, 시나리오별)

**적용 대상**:
- **Knowledge**: 원칙, 명세, 구현 문서 (단일 진실 공급원)
- **Entry Point**: 가이드, 온보딩, 역할별 문서 (참조 + 맥락)

**가치**:
- 지식 중복 제거 (50%+ 감소)
- 단일 진실 공급원(SSOT) 유지
- 진입점 자유 생성 (역할별, 시나리오별)
- 맥락 기반 탐색 지원

---

### 3. [6-Layer 구조 컨벤션](./02-6-layer-structure.md)
**핵심**: Layer는 `.md` 파일, 확장은 폴더

**다루는 내용**:
- 계층적 시야 (System → Domain → Module)
- 6개 레이어 관점 (Contract → Type → Function → Effect → Pipeline → Flow)
- 리소스 참조 관점 (단방향 참조 원칙)
- 파일 레벨 프랙탈 구조
- 네비게이션 시스템
- 검증 체크리스트

**적용 대상**: 모든 컨테이너 (Depth 0부터 N까지)

---

## 🔑 컨벤션 선택 가이드

### 프로젝트 유형별 권장 컨벤션

#### 소프트웨어 아키텍처 문서
```
권장: 6-Layer 구조
이유: Contract → Type → Function → Effect → Pipeline → Flow 흐름이
     소프트웨어 설계와 자연스럽게 매핑
```

#### 지식 베이스 / 위키
```
권장: (추후 추가 예정)
이유: 개념 중심, 관계 중심 탐색에 최적화된 구조 필요
```

#### 프로젝트 매뉴얼
```
권장: (추후 추가 예정)
이유: 작업 흐름 중심, 단계별 가이드에 최적화된 구조 필요
```

---

## 🧩 컨벤션 간 관계

### 공통 기반
모든 컨벤션은 다음을 공유합니다:
- ✅ 자기 유사성 (Self-Similarity)
- ✅ 재귀적 구성 (Recursive Composition)
- ✅ 단방향 의존성 (Unidirectional Dependency)
- ✅ 경계 존중 (Boundary Respect)
- ✅ 문서-코드 일체 (Doc-Code Unity)
- ✅ 무한 확장성 (Infinite Scalability)
- ✅ **디렉토리 README 필수** (Directory README Required)
- ✅ **진입점-지식 분리** (Entry Point-Knowledge Separation)

### 차별화 요소
각 컨벤션은 다음에서 차별화됩니다:
- **Layer 정의**: 어떤 레이어를 사용하는가?
- **관계 표현**: 어떻게 관계를 나타내는가?
- **탐색 전략**: 어떤 탐색 패턴을 지원하는가?

---

## 📐 컨벤션 설계 원칙

### 1. 목적 적합성
컨벤션은 특정 사용 사례에 최적화되어야 합니다.

### 2. 학습 용이성
처음 접하는 사람도 빠르게 이해할 수 있어야 합니다.

### 3. 도구 지원 가능성
자동화와 검증이 가능한 형태여야 합니다.

### 4. 확장 가능성
프로젝트 성장에 따라 자연스럽게 확장되어야 합니다.

### 5. 일관성 유지
모든 레벨에서 동일한 패턴이 반복되어야 합니다.

---

## 📁 디렉토리 README 컨벤션

### 핵심 규칙

**모든 디렉토리는 반드시 `README.md` 파일을 포함해야 합니다.**

이는 프랙탈 문서 시스템의 **필수 컨벤션**이며, 다음과 같은 이유로 중요합니다:

### 이유와 가치

#### 1. 계층 구조 추적
```markdown
# Children 관계에서 하위 디렉토리 참조 시

# ✅ 올바른 구조
glossary/
├── README.md              # 진입점
├── core/
│   ├── README.md          # 서브카테고리 진입점
│   ├── term1.md
│   └── term2.md

# Children #Children
* [Core Concepts](./core/README.md) @type:reference
  → 링크가 정상 작동
```

#### 2. 자동 링크 해석
Health check와 같은 도구는 디렉토리 링크를 자동으로 `README.md`로 해석합니다:

```typescript
// 내부 로직
if (isDirectory(targetPath)) {
  targetPath = path.join(targetPath, "README.md");
}

// 따라서 이 두 가지는 동일하게 작동:
[Link](./subdir/README.md)  // 명시적
[Link](./subdir/)            // 암묵적 (README.md로 자동 해석)
```

#### 3. 탐색 진입점
사용자가 디렉토리에 진입했을 때:
- README.md가 해당 디렉토리의 **개요**와 **인덱스** 역할
- 하위 문서들의 **관계**와 **구조** 설명
- 다음 탐색 경로 **가이드** 제공

#### 4. 검증 가능성
Health check가 broken links를 자동 감지:
```bash
# README.md가 없는 디렉토리 → 에러
node dist/cli/main-simple.js fractal --health-check doc.md

# 결과:
❌ Errors (1):
   [links] Found broken link: ./core/
   → ./core/README.md가 존재하지 않음
```

### README.md 구조 가이드

**최소 구성**:
```markdown
# [카테고리명]

[한 줄 설명]

## Terms / Children

- [Item 1](./item1.md) - 설명
- [Item 2](./item2.md) - 설명

# Parent #Parent

* [상위 문서](../README.md) @type:reference
```

**예시 (glossary/core/README.md)**:
```markdown
# Core Concepts

핵심 개념 용어 (5개)

## Terms

- [Fractal Document](./fractal-document.md) - 프랙탈 문서 자체
- [Frontmatter](./frontmatter.md) - YAML 메타데이터
- [Heading Tag](./heading-tag.md) - 헤딩 기반 관계 표현
- [Relationship Tag](./relationship-tag.md) - 관계 태그 시스템
- [Root Document](./root-document.md) - 최상위 문서

# Parent #Parent

* [Glossary Index](../README.md) @type:reference
```

### 적용 범위

**✅ README.md가 필요한 경우**:
- 용어집 카테고리 (`glossary/core/`, `glossary/tags/`)
- 기능 모듈 (`features/`, `cli/`)
- 문서 섹션 (`docs/architecture/`, `docs/api/`)
- 코드 네임스페이스 참조 (`src/parsers/`, `src/core/`)

**❌ README.md가 불필요한 경우**:
- 단일 파일만 있는 임시 디렉토리
- 빌드 아티팩트 디렉토리 (`dist/`, `build/`)
- 설정 디렉토리 (`.github/`, `.vscode/`)

### 위반 시 영향

README.md가 없는 디렉토리를 링크하면:
1. **Health check 에러**: Broken link로 감지 (-20점)
2. **탐색 실패**: 사용자가 진입점을 찾을 수 없음
3. **자동화 실패**: 도구가 구조를 파악할 수 없음
4. **일관성 손실**: 프랙탈 패턴이 깨짐

### 마이그레이션 가이드

기존 디렉토리에 README.md 추가하기:

```bash
# 1. 디렉토리 확인
ls docs/glossary/core/

# 2. README.md 생성
cat > docs/glossary/core/README.md <<'EOF'
# Core Concepts

핵심 개념 용어

## Terms

- [Term 1](./term1.md)
- [Term 2](./term2.md)

# Parent #Parent

* [Glossary](../README.md) @type:reference
EOF

# 3. 검증
node dist/cli/main-simple.js fractal --health-check docs/glossary/README.md
```

### 관련 문서
- [Document Health Check Guide](../features/document-health-check.md) - Health check 시스템 상세
- [Broken Links 섹션](../features/document-health-check.md#3-깨진-링크-broken-links) - 링크 해석 규칙

---

## 🔄 컨벤션 진화 프로세스

### Phase 1: 탐색 (Exploration)
- 다양한 사용 사례 분석
- 여러 구조 패턴 실험
- 장단점 문서화

### Phase 2: 정제 (Refinement)
- 핵심 패턴 추출
- 규칙 명확화
- 검증 방법 정의

### Phase 3: 검증 (Validation)
- 실제 프로젝트 적용
- 피드백 수집
- 개선점 도출

### Phase 4: 표준화 (Standardization)
- 공식 컨벤션 문서 작성
- 도구 지원 개발
- 커뮤니티 공유

---

## 🎓 컨벤션 사용 가이드

### 새 프로젝트 시작 시

1. **목적 파악**: 어떤 종류의 문서 시스템인가?
2. **컨벤션 선택**: 목적에 맞는 컨벤션 선택
3. **적용**: 컨벤션에 따라 초기 구조 생성
4. **검증**: 컨벤션 규칙 준수 확인

### 기존 프로젝트 전환 시

1. **현재 구조 분석**: 기존 문서 구조 파악
2. **매핑 계획**: 프랙탈 구조로의 매핑 설계
3. **점진적 전환**: 단계별로 컨벤션 적용
4. **지속적 정제**: 필요에 따라 조정

---

## RelatedDocuments #RelatedDocuments

- **상위**: [Overview](../overview.md) - 프랙탈 문서 구조의 핵심 개념과 원칙
- **하위**:
  - [6-Layer 구조](./02-6-layer-structure.md) - Software architecture 최적화

---

## 📝 컨벤션 제안

새로운 컨벤션 아이디어가 있다면:

1. **Issue 생성**: 컨벤션 제안서 작성
2. **프로토타입**: 작은 프로젝트에 적용
3. **피드백**: 커뮤니티 의견 수렴
4. **문서화**: 공식 컨벤션 문서 작성

---

*Last Updated: 2025-10-13*
