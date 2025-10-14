---
rdfId: dependency-linker/docs/nextFractal/conventions/entrypoint-knowledge-separation/migration-guide.md
id: epks-migration
type: guide
status: stable
version: 1.0.0
---

# Migration Guide & FAQ

기존 문서 시스템을 Entry Point-Knowledge Separation으로 마이그레이션하는 가이드입니다.

## Parent #Parent

* [Detailed Guide](./README.md) @type:guide !required - 상세 가이드

## Dependencies #Dependencies

* [Core Principles](./principles.md) @type:reference !required - 핵심 원칙
* [Progressive Evolution Guide](./evolution-guide.md) @type:guide !required - 점진적 진화

---

## 🔄 마이그레이션 프로세스

### Step 1: 현재 상태 평가

```bash
# 문서 크기 확인
wc -l docs/*.md

# 중복 내용 검색
grep -r "Doumont\|Simplicity" docs/*.md
```

**평가 질문**:
- 200줄 이상인가? → 분리 고려
- 3곳 이상에서 중복되는가? → 지식 추출
- 자주 변경되는가? → 아직 분리 안 함

**Decision Matrix**:
| 조건 | 행동 |
|------|------|
| <200줄, 중복 없음 | 그대로 유지 |
| >200줄, 중복 없음 | 구조화만 |
| 중복 있음 | 지식 추출 |
| 자주 변경 | 성숙 기다림 |

---

### Step 2: 지식 문서 추출

**2.1 중복 내용 식별**
```bash
# 패턴 검색
grep -r "Writing Principles" docs/*.md
grep -r "Doumont" docs/*.md

# 결과:
# docs/onboarding.md:15: Writing Principles (300줄)
# docs/writing-guide.md:20: Writing Principles (300줄)
```

**2.2 지식 문서 생성**
```markdown
# 새로 생성: writing-principles.md
---
type: reference
status: stable
---

# Writing Principles
[중복된 내용을 여기로 이동]

## ReferencedBy #ReferencedBy
* [Writing Guide](./writing-guide.md) @type:entrypoint
* [Onboarding](./onboarding.md) @type:guide
```

**2.3 검증**
```bash
# 지식 문서 검증
npm run cli -- fractal --validate writing-principles.md
```

---

### Step 3: 진입점 변환

**3.1 Frontmatter 변경**
```markdown
# onboarding.md 변경
---
- type: documentation
+ type: guide
---
```

**3.2 Dependencies 섹션 추가**
```markdown
## Dependencies #Dependencies
* [Writing Principles](./writing-principles.md) @type:reference !required
  - 문서 작성의 기본 원칙
```

**3.3 본문 수정**
```markdown
- [삭제] Doumont 원칙 상세 설명 (150줄)
+ [추가] 목적 설명
+ [추가] 요약 + 참조

## 목적 #Purpose
신규 개발자를 위한 온보딩 가이드입니다.

## 첫 주 학습 #FirstWeek

### 작성 원칙
→ [Writing Principles](./writing-principles.md)

**요약**: 독자의 인지 부하를 최소화하는 5가지 원칙

**실습**: [체크리스트...]
```

---

### Step 4: 검증

```bash
# 진입점 검증
npm run cli -- fractal --validate onboarding.md
npm run cli -- fractal --validate writing-guide.md

# 지식 문서 역참조 확인
npm run cli -- fractal --referenced-by writing-principles.md

# 결과:
# Referenced by:
#   ← [Onboarding](./onboarding.md) @guide
#   ← [Writing Guide](./writing-guide.md) @entrypoint

# 고아 문서 확인
npm run cli -- fractal --find-orphans docs/
```

---

## 📊 성공 메트릭

### 지식 중복률
```
중복률 = (중복된 지식 줄 수) / (전체 지식 줄 수)
목표: < 5%
```

**측정**:
```bash
npm run cli -- fractal --metrics docs/

# 출력:
# Knowledge Duplication Rate: 3.2% ✅ (< 5%)
```

---

### 진입점 참조 정확도
```
정확도 = (유효한 참조 수) / (전체 참조 수)
목표: 100%
```

**측정**:
```bash
npm run cli -- fractal --check-links docs/

# 출력:
# Reference Accuracy: 100% ✅ (45/45 valid)
```

---

### 고아 문서율
```
고아율 = (참조되지 않는 지식 문서 수) / (전체 지식 문서 수)
목표: < 10%
```

**측정**:
```bash
npm run cli -- fractal --find-orphans docs/

# 출력:
# Orphan Rate: 5% ✅ (1/20 orphans)
```

---

## 🎓 FAQ

### Q1: 진입점에 짧은 요약은 괜찮나요?

**A**: 네, 1-2 문장 요약은 허용됩니다.

```markdown
# Writing Guide (Entry Point)

## 1. 기본 원칙
→ [Writing Principles](./writing-principles.md)

**핵심**: Simplicity, Clarity, Structure, Precision, Examples
[1-2 문장 요약 OK]

**상세**: [Writing Principles](./writing-principles.md) 참조
```

**금지**: 상세 설명 전체 복사 (50줄+ 중복)

---

### Q2: 진입점이 너무 많아지면?

**A**: 문제없습니다. 진입점은 가벼우므로 자유롭게 생성 가능.

**이유**:
- 지식 중복 없음
- 참조만 포함
- 삭제 부담 없음

**권장**:
- 역할별 진입점 (개발자, 아키텍트, ...)
- 단계별 진입점 (온보딩, 개발, 배포, ...)
- 시나리오별 진입점 (기능 개발, 버그 수정, ...)

---

### Q3: 지식 문서를 수정하면?

**A**: 참조하는 모든 진입점 검토 필요.

**프로세스**:
```bash
# 1. 역참조 확인
npm run cli -- fractal --referenced-by writing-principles.md

# 2. 영향받는 진입점 리뷰
# 3. 필요시 진입점의 맥락 업데이트
```

**주의**: 지식 내용은 변경되어도 진입점 참조는 유효 (경로 변경 없으면)

---

### Q4: 순환 참조는?

**A**: 금지. 지식 문서끼리 순환 참조 불가.

```markdown
# ❌ 금지
writing-principles.md → core-principles.md
core-principles.md → writing-principles.md

# ✅ 허용
writing-guide.md (Entry) → writing-principles.md (Knowledge)
onboarding.md (Entry) → writing-principles.md (Knowledge)
```

**이유**: 지식은 단방향 의존성, 진입점만 여러 지식 참조 가능

---

### Q5: 언제 분리해야 하나요?

**A**: 다음 신호가 나타날 때

**신호**:
- 문서 > 200줄
- 중복 발견 (3곳 이상)
- 다양한 맥락 필요
- 팀 요청

**예외**:
- 자주 변경되는 문서 (성숙 기다림)
- 실험적 내용 (안정화 후)

---

### Q6: 기존 링크는 어떻게 하나요?

**A**: 점진적 마이그레이션 전략

**Step 1: 별칭 유지**
```markdown
# old-doc.md (legacy)
이 문서는 [new-doc.md](./new-doc.md)로 이동되었습니다.
```

**Step 2: 리다이렉트 기간**
```markdown
# 6개월 동안 유지
# 이후 제거
```

**Step 3: 링크 업데이트**
```bash
# 일괄 변경
find docs/ -name "*.md" -exec sed -i 's/old-doc.md/new-doc.md/g' {} \;
```

---

### Q7: 테스트는 어떻게 하나요?

**A**: CLI 명령어로 자동 검증

```bash
# 1. 진입점 검증
npm run cli -- fractal --validate-all

# 2. 중복 검사
npm run cli -- fractal --check-duplication docs/

# 3. 참조 검증
npm run cli -- fractal --check-links docs/

# 4. 메트릭 확인
npm run cli -- fractal --metrics docs/
```

---

### Q8: 팀 온보딩은?

**A**: 단계적 교육 전략

**Week 1: 개념 이해**
- Core Principles 읽기
- Examples 살펴보기

**Week 2: 실전 적용**
- 기존 문서 1개 마이그레이션
- 새 진입점 1개 생성

**Week 3: 자립**
- Progressive Evolution Guide 참조
- 팀원과 리뷰

---

## 🚀 마이그레이션 체크리스트

### 준비 단계
- [ ] 현재 문서 상태 평가
- [ ] 중복 내용 분석
- [ ] 마이그레이션 우선순위 결정

### 실행 단계
- [ ] 지식 문서 추출
- [ ] 진입점 변환
- [ ] Dependencies 섹션 추가
- [ ] 검증 실행

### 검증 단계
- [ ] 진입점 검증 통과
- [ ] 참조 정확도 100%
- [ ] 메트릭 목표 달성

### 완료 단계
- [ ] 팀 교육
- [ ] 문서화
- [ ] 모니터링 설정

---

*Last Updated: 2025-10-14*
