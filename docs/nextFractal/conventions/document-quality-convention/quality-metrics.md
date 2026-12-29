---
rdfId: dependency-linker/docs/nextFractal/conventions/document-quality-convention/quality-metrics.md
id: document-quality-quality-metrics
type: specification
status: stable
version: 1.0.0
---

# 5. Quality Metrics (품질 지표) #QualityMetrics

### 5.1 Document Health Score

**점수 계산**:
```typescript
interface HealthScore {
  format: number;        // 0-30점 (필수 필드, 구조)
  consistency: number;   // 0-30점 (관계 일관성)
  links: number;         // 0-20점 (링크 유효성)
  complexity: number;    // 0-20점 (섹션 복잡도)
  total: number;         // 0-100점
}

// 등급
// 90-100: Excellent ⭐⭐⭐⭐⭐
// 80-89:  Good ⭐⭐⭐⭐
// 70-79:  Fair ⭐⭐⭐
// 60-69:  Poor ⭐⭐
// 0-59:   Critical ⭐
```

**검증 명령어**:
```bash
npm run cli -- fractal --health-score docs/guide.md
```

**출력 예시**:
```
📊 Document Health Score

Format:       28/30 ⭐⭐⭐⭐⭐
Consistency:  25/30 ⭐⭐⭐⭐
Links:        18/20 ⭐⭐⭐⭐
Complexity:   15/20 ⭐⭐⭐

Total:        86/100 ⭐⭐⭐⭐ (Good)

Issues:
- ⚠️ 1 missing frontmatter field
- ⚠️ 2 inconsistent relationships
- ⚠️ 1 section over complexity threshold
```

---

### 5.2 Repository-wide Statistics

**전체 문서 품질 현황**:
```bash
npm run cli -- fractal --stats docs/nextFractal
```

**출력 예시**:
```
📈 Repository Quality Statistics

Total Documents: 140
Average Health Score: 83.5/100

Distribution:
  Excellent (90-100): 45 docs (32%)
  Good (80-89):       62 docs (44%)
  Fair (70-79):       25 docs (18%)
  Poor (60-69):        6 docs (4%)
  Critical (0-59):     2 docs (1%)

Top Issues:
  1. Section complexity: 23 docs
  2. Missing frontmatter: 8 docs
  3. Broken links: 5 docs
  4. Inconsistent relationships: 3 docs
```
