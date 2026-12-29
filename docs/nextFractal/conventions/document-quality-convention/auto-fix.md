---
rdfId: dependency-linker/docs/nextFractal/conventions/document-quality-convention/auto-fix.md
id: document-quality-auto-fix
type: specification
status: stable
version: 1.0.0
---

# 2. Auto-fix (자동 개선) #AutoFix

### 2.1 Frontmatter 자동 생성

**누락된 필드 추가**:

```typescript
// Before
---
rdfId: dependency-linker/docs/guide.md
---

// After (자동 추가)
---
rdfId: dependency-linker/docs/guide.md
id: guide
type: guide
status: draft
version: 1.0.0
---
```

**구현 전략**:
1. 파일 경로에서 `id` 추론
2. 디렉토리 구조에서 `type` 추론
3. 신규 문서는 `status: draft`, `version: 1.0.0` 기본값

**자동화 명령어**:
```bash
# 단일 파일 수정
npm run cli -- fractal --fix-frontmatter docs/guide.md

# 배치 수정
npm run cli -- fractal --fix-frontmatter docs/ --recursive
```

---

### 2.2 Heading Tag 자동 추가

**변환 규칙**:

```markdown
# Before
## Overview
## Core Concepts

# After
## Overview #Overview
## Core Concepts #CoreConcepts
```

**태그 생성 로직**:
1. 공백 제거
2. PascalCase 변환
3. 특수문자 제거
4. 중복 태그 방지 (숫자 접미사 추가)

**구현**:
```typescript
function generateTag(title: string): string {
  return title
    .split(/\s+/)
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join('')
    .replace(/[^a-zA-Z0-9]/g, '');
}
```

---

### 2.3 Entry Point 최적화

**복잡도 기반 자동 분리**:

```yaml
threshold:
  critical: 150 lines    # 즉시 분리 권장
  warning: 100 lines     # 분리 검토 권장

action:
  critical: "자동 분리 스크립트 실행 제안"
  warning: "수동 분리 가이드 제공"
```

**자동 분리 프로세스**:
1. 섹션 복잡도 분석
2. Knowledge 문서 생성 계획
3. 사용자 승인 후 실행
4. 링크 자동 업데이트
