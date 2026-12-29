---
rdfId: dependency-linker/docs/nextFractal/conventions/document-quality-convention/best-practices.md
id: document-quality-best-practices
type: specification
status: stable
version: 1.0.0
---

# 6. Best Practices #BestPractices

### 6.1 Documentation Workflow

**권장 작업 흐름**:

```
1. 📝 Draft 작성
   └─ Relaxed mode로 빠르게 작성

2. 🔧 Format Fix
   └─ Auto-fix로 기본 형식 수정

3. ✅ Validation
   └─ Standard mode로 검증

4. 📊 Quality Check
   └─ Health score 확인 및 개선

5. 🚀 Commit
   └─ Pre-commit hook 통과

6. 🔄 PR Review
   └─ CI/CD 검증 통과
```

---

### 6.2 Common Issues & Solutions

**Issue 1: 누락된 Frontmatter**
```bash
# Problem
문서에 id, type, status가 없음

# Solution
npm run cli -- fractal --fix-frontmatter docs/guide.md
```

**Issue 2: 과도한 섹션 복잡도**
```bash
# Problem
Section이 200줄 이상

# Solution
수동으로 서브섹션 분리 또는 Entry Point-Knowledge Separation 적용
참조: docs/nextFractal/conventions/03-entrypoint-knowledge-separation.md
```

**Issue 3: 깨진 링크**
```bash
# Problem
파일 이동 후 링크 깨짐

# Solution
npm run migrate:fractal -- old/path.md new/path.md
# 자동으로 모든 역참조 업데이트
```

**Issue 4: Parent-Children 불일치**
```bash
# Problem
Parent 문서가 Children 목록에 자신을 포함하지 않음

# Solution
수동으로 Parent 문서의 Children 섹션에 추가
```

---

### 6.3 Quality Gates

**PR 병합 조건**:
```yaml
required_checks:
  - Format Validation: PASS (필수)
  - Health Score: >= 70 (권장)
  - Broken Links: 0 (필수)
  - Critical Complexity: 0 (권장)

blocking:
  - Format Validation 실패
  - Broken Links 존재

non_blocking:
  - Health Score < 70 (경고만)
  - Section Complexity Warning (경고만)
```
