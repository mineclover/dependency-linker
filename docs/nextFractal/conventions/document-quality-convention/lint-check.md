---
rdfId: dependency-linker/docs/nextFractal/conventions/document-quality-convention/lint-check.md
id: document-quality-lint-check
type: specification
status: stable
version: 1.0.0
---

# 3. Lint Check (품질 검증) #LintCheck

### 3.1 Section Complexity Check

**목적**: 과도하게 긴 섹션 검출

**검증 메트릭**:

| 메트릭 | Warning | Error | 권장사항 |
|--------|---------|-------|----------|
| Lines | 100줄 | 150줄 | 서브섹션 분리 |
| Characters | 3000자 | 4500자 | 별도 문서 추출 |
| List Items | 20개 | 30개 | 카테고리 그룹화 |

**검증 명령어**:
```bash
# 단일 파일
npm run check:section-complexity docs/guide.md

# 디렉토리 배치
npm run check:section-complexity:batch docs/ --recursive

# 커스텀 임계값
npm run cli -- fractal --check-section-complexity docs/guide.md \
  --max-lines 150 \
  --max-chars 5000 \
  --max-list-items 30
```

**출력 예시**:
```
📏 Section Complexity Check

❌ #Overview - Overview (NEEDS REFACTORING)
   Lines: 245 (threshold: 100)
   Characters: 5432 (threshold: 3000)

   💡 Recommendation: Split into sub-sections
```

**Implementation**: [fractal-handler-section-complexity.ts](../../../src/cli/handlers/fractal-handler-section-complexity.ts) @type:implementation

---

### 3.2 Relationship Consistency Check

**목적**: Parent-Children 양방향 일관성 검증

**검증 규칙**:

```yaml
rule: children-parent-consistency
check:
  - Parent 문서의 Children 목록에 현재 문서가 있는가?
  - 현재 문서의 Parent가 실제로 Children 목록에 자신을 포함하는가?

severity: warning
enabled: false  # 기본 비활성화 (옵트인)
```

**예시**:
```markdown
# parent.md
## Children #Children
* [Child A](./child-a.md)
* [Child B](./child-b.md)
# ⚠️ Child C가 parent를 참조하지만 여기에 없음

# child-c.md
## Parent #Parent
* [Parent](./parent.md)
# ❌ Inconsistency: parent.md는 child-c.md를 Children에 포함하지 않음
```

**검증 명령어**:
```bash
npm run cli -- fractal --validate docs/parent.md --strict
```

---

### 3.3 Link Validation

**목적**: 깨진 링크 및 잘못된 참조 검출

**검증 항목**:

| 링크 타입 | 검증 내용 | 에러 조건 |
|----------|----------|----------|
| 상대 경로 | 파일 존재 확인 | 파일 없음 |
| 디렉토리 링크 | README.md 존재 | README.md 없음 |
| 앵커 링크 | 헤딩 존재 확인 | 헤딩 없음 |
| 구현 참조 | 파일:라인 검증 | 파일 없음 또는 라인 초과 |

**검증 명령어**:
```bash
# Health check (모든 링크 검증)
npm run cli -- fractal --health-check docs/guide.md

# 배치 검증
npm run cli -- fractal --health-check docs/ --recursive
```

**출력 예시**:
```
🔍 Health Check Results

❌ Errors (2):
   [links] Broken link: ./missing-file.md
   [links] Directory link without README: ./subdir/

⚠️ Warnings (1):
   [links] Anchor not found: #NonExistentSection
```

---

### 3.4 Implementation Reference Check

**목적**: 구현 참조의 유효성 검증

**검증 규칙**:
```markdown
**Implementation**: [file.ts:123](../../../src/file.ts) @type:implementation
                      ↑                ↑
                      파일 존재 확인    경로 유효성 확인
```

**검증 항목**:
1. 참조된 파일이 존재하는가?
2. 라인 번호가 파일 범위 내인가? (선택적)
3. 심볼이 실제로 존재하는가? (선택적, 고급)

**에러 예시**:
```
❌ Implementation reference errors (2):
   [impl] File not found: ../../../src/missing.ts
   [impl] Line number out of range: file.ts:9999 (file has 500 lines)
```

---

### 3.5 Duplicate Content Detection

**목적**: 코드와 문서 간 중복 내용 검출

**검증 전략**:

```yaml
rule: avoid-implementation-duplication
check:
  - 문서에 구현 세부사항이 과도하게 포함되어 있는가?
  - Implementation 참조가 있는데도 내용을 중복 설명하는가?

indicators:
  - 코드 블록이 50줄 이상
  - "알고리즘", "구현 단계" 키워드 다수
  - Implementation 참조와 중복 설명

severity: warning
```

**권장사항**:
- Implementation 참조가 있으면 개요만 작성
- 상세 구현은 코드로 유지
- 필요시 간단한 사용 예제만 포함

**참조**: [Implementation Reference Convention](./05-implementation-reference.md)

```