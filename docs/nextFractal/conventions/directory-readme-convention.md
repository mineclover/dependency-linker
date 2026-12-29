---
rdfId: dependency-linker/docs/nextFractal/conventions/directory-readme-convention.md
id: directory-readme-convention
type: convention
status: stable
version: 1.0.0
---

# 📁 디렉토리 README 컨벤션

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
