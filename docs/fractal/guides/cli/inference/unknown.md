---
id: "fractal/guides/cli-unknown"
type: "reference"
status: "active"
---

# unknown - Unknown Symbol 관리

**명령어**: 미해결 심볼 등록, 검색, 추론

## 개요

`unknown` 명령어는 정의를 찾을 수 없는 심볼을 추적하고 관리하여 의존성 분석의 완전성을 높입니다.

# Parent #Parent

* [Inference Commands](./README.md) - 추론 명령어 그룹

# Siblings.Related #Siblings.Related

* [inference](./inference.md) - 의존성 추론
* [dependencies](../analysis/dependencies.md) - 심볼 분석

---

## 기본 사용법

```bash
npm run cli -- unknown [options]
```

## 옵션

| 옵션 | 설명 | 기본값 |
|------|------|--------|
| `-r, --register <symbol>` | Unknown Symbol 등록 | - |
| `-f, --file <file>` | 파일 경로 | - |
| `-s, --search <query>` | Unknown Symbol 검색 | - |
| `-i, --infer` | 추론 실행 | false |
| `--database <path>` | 데이터베이스 경로 | - |

## Unknown Symbol 개념

### 발생 상황

```typescript
// src/UserService.ts
import { validateEmail } from './utils';  // ✅ 정의 발견
import { formatDate } from './helpers';   // ❌ 정의 없음 → Unknown Symbol

export class UserService {
  getUser(id: number) {
    const formatted = formatDate(new Date());  // Unknown Symbol 사용
    return { id, createdAt: formatted };
  }
}
```

### Unknown Symbol 유형

1. **Missing Import**: 정의가 없는 import
2. **Undefined Reference**: 사용되지만 선언되지 않은 심볼
3. **Dynamic Import**: 런타임에만 해결되는 import
4. **External Dependency**: 외부 패키지 심볼
5. **False Positive**: 실제로는 존재하는 심볼 (파싱 오류)

## 사용 시나리오

### 1. Unknown Symbol 등록

```bash
# 수동 등록
npm run cli -- unknown --register "formatDate" --file "src/UserService.ts"

# 여러 심볼 등록
npm run cli -- unknown --register "validateEmail,formatDate,parseJson" --file "src/utils.ts"

# 파일 전체 스캔 및 등록
npm run cli -- unknown --register-file "src/legacy-code.ts"
```

**출력 예시**:
```
📝 Unknown Symbol Registered

Symbol: formatDate
File: src/UserService.ts
Line: 5
Type: Undefined Reference
Status: unknown

Context:
  const formatted = formatDate(new Date());
                    ^^^^^^^^^^ (Unknown Symbol)

Suggestions:
  1. Import from './helpers' if it exists
  2. Implement formatDate function
  3. Use Date.prototype.toLocaleDateString() instead

🔍 Auto-scan found 3 more unknown symbols in this file:
  - parseJson (line 12)
  - validateInput (line 23)
  - Logger (line 8)

Register all? [y/N]
```

### 2. Unknown Symbol 검색

```bash
# 심볼명으로 검색
npm run cli -- unknown --search "formatDate"

# 파일별 검색
npm run cli -- unknown --search --file "src/UserService.ts"

# 상태별 필터링
npm run cli -- unknown --search --status unknown

# 패턴 매칭
npm run cli -- unknown --search "format*"
```

**출력 예시**:
```
🔍 Unknown Symbol Search Results: 3 found

1. formatDate
   Files: src/UserService.ts, src/ReportService.ts
   Occurrences: 5
   Status: unknown
   First seen: 2025-10-05
   Suggestions:
     - Import from 'date-fns'
     - Implement custom formatter

2. formatDateTime
   Files: src/EventService.ts
   Occurrences: 2
   Status: unknown
   First seen: 2025-10-07
   Related: formatDate (similar name)

3. formatDateRange
   Files: src/CalendarService.ts
   Occurrences: 1
   Status: resolved (added to utils.ts)
   Resolved: 2025-10-08
```

### 3. Unknown Symbol 추론

```bash
# 전체 Unknown Symbol 추론
npm run cli -- unknown --infer

# 특정 심볼 추론
npm run cli -- unknown --infer --symbol "formatDate"

# 추론 결과 확인
npm run cli -- unknown --search "formatDate" --status resolved
```

**출력 예시**:
```
🔮 Unknown Symbol Inference

Analyzing: formatDate

Pattern Analysis:
  Usage pattern: formatDate(date: Date) → string
  Context: Date formatting in user-facing features
  Type inference: (date: Date) => string

Possible Solutions Found: 3

1. High Confidence (85%)
   Location: node_modules/date-fns/format.js
   Signature: format(date: Date, formatStr: string): string
   Import: import { format as formatDate } from 'date-fns';
   Reason: Matches usage pattern, popular library

2. Medium Confidence (60%)
   Location: src/helpers/date-utils.ts
   Signature: formatDate(date: Date): string
   Import: import { formatDate } from './helpers/date-utils';
   Reason: Local implementation exists in similar path

3. Low Confidence (30%)
   Location: Internal implementation suggested
   Signature: const formatDate = (date: Date) => date.toLocaleDateString();
   Reason: Simple implementation matches basic usage

Recommendation: Use solution #1 (date-fns)
Auto-resolve? [y/N]
```

### 4. Unknown Symbol 해결

```bash
# 수동 해결
npm run cli -- unknown --resolve "formatDate" \
  --solution "import { format as formatDate } from 'date-fns'"

# 자동 해결 (추론 기반)
npm run cli -- unknown --infer --auto-resolve

# 해결 내역 확인
npm run cli -- unknown --list --status resolved
```

**출력 예시**:
```
✅ Unknown Symbol Resolved

Symbol: formatDate
Previous Status: unknown
New Status: resolved

Resolution:
  Solution: import { format as formatDate } from 'date-fns'
  Applied to: 5 files

Files Updated:
  ✅ src/UserService.ts (line 2: import added)
  ✅ src/ReportService.ts (line 3: import added)
  ✅ src/EventService.ts (line 5: import added)
  ... (2 more)

Verification:
  Syntax: ✅ Valid
  Type check: ✅ Passed
  Build: ✅ Successful

Remaining Unknown Symbols: 12 → 7
```

### 5. 거짓 양성 관리

```bash
# 거짓 양성 표시
npm run cli -- unknown --mark-false-positive "Logger" \
  --reason "Defined in global types"

# 거짓 양성 목록
npm run cli -- unknown --list --status false-positive

# 거짓 양성 제외하고 검색
npm run cli -- unknown --search --exclude-false-positives
```

## Unknown Symbol 통계

```bash
# 전체 통계
npm run cli -- unknown --stats

# 파일별 통계
npm run cli -- unknown --stats --by-file

# 타임라인
npm run cli -- unknown --stats --timeline
```

**출력 예시**:
```
📊 Unknown Symbol Statistics

Total Unknown Symbols: 45

By Status:
  unknown: 28 (62%)
  resolved: 12 (27%)
  false-positive: 5 (11%)

By Type:
  Undefined Reference: 18 (40%)
  Missing Import: 15 (33%)
  Dynamic Import: 8 (18%)
  External Dependency: 4 (9%)

By File:
  src/legacy/old-api.ts: 12 symbols
  src/utils/helpers.ts: 8 symbols
  src/services/UserService.ts: 5 symbols
  ... (10 more files)

Resolution Rate:
  Last 7 days: 12 resolved
  Last 30 days: 35 resolved
  Average time to resolve: 2.3 days

Top Unknown Symbols:
  1. formatDate (5 occurrences)
  2. Logger (4 occurrences)
  3. validateInput (3 occurrences)
```

## 활용 예시

### 레거시 코드 마이그레이션

```bash
# 1. Unknown Symbol 전수 조사
npm run cli -- unknown --scan-all

# 2. 우선순위 높은 심볼 파악
npm run cli -- unknown --stats --by-occurrence

# 3. 추론으로 자동 해결 시도
npm run cli -- unknown --infer --auto-resolve --threshold 0.8

# 4. 수동 해결 필요한 심볼 목록
npm run cli -- unknown --list --status unknown --sort-by-occurrence
```

### 의존성 정리

```bash
# 미사용 외부 의존성 검출
npm run cli -- unknown --list --type external-dependency

# 해결된 심볼의 import 정리
npm run cli -- unknown --optimize-imports

# 중복 import 제거
npm run cli -- unknown --deduplicate-imports
```

### CI/CD 통합

```bash
# Unknown Symbol 검출 (빌드 실패)
UNKNOWN_COUNT=$(npm run cli -- unknown --list --status unknown --count)
if [ "$UNKNOWN_COUNT" -gt 0 ]; then
  echo "❌ $UNKNOWN_COUNT unknown symbols found"
  npm run cli -- unknown --list --status unknown
  exit 1
fi

# 해결률 모니터링
npm run cli -- unknown --stats --format json > unknown-stats.json
```

### 코드 품질 리포트

```bash
# Unknown Symbol 리포트 생성
npm run cli -- unknown --report --output unknown-report.html

# 주간 리포트 (해결된 심볼)
npm run cli -- unknown --list --status resolved --since "7 days ago"

# 월간 트렌드
npm run cli -- unknown --stats --timeline --period monthly
```

---

**Last Updated**: 2025-10-12
**Command Type**: Symbol Management
**Symbol Types**: Undefined Reference, Missing Import, Dynamic Import, External Dependency
**Status**: unknown, resolved, false-positive
