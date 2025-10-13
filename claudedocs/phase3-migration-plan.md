# Phase 3: Old Structure Migration Plan

**작성일**: 2025-10-13
**목표**: docs/ 루트의 old structure 문서들을 docs/fractal/ 구조로 마이그레이션

---

## 현재 상황 분석

### Fractal 구조 현황 (docs/fractal/)
- **총 문서**: 92개
- **Root 문서**: 1개 (Hub)
- **고립 문서**: 3개
- **프랙탈 차원**: -0.238 (선형적, 목표: 1.5-2.0)
- **평균 자식 수**: 0.85 (낮음, 목표: 3-5)

### Old 구조 현황 (docs/)
- **01-getting-started/**: 2개 문서
- **02-user-guides/**: 15개 문서
- **03-api-reference/**: 4개 문서
- **04-core-systems/**: 9개 문서
- **05-advanced-features/**: 6개 문서
- **06-development/**: 9개 문서
- **07-specifications/**: 3개 문서
- **08-reference/**: 3개 문서
- **Root 문서들**: 7개 (ARCHITECTURE.md, README.md 등)
- **기타**: nextFractal/, test-fractal-docs/, architecture/, guides/, templates/, demos/

**총 old structure 문서**: ~60개 (마크다운 기준)

---

## 마이그레이션 전략

### 우선순위 1: 카테고리 매핑 (High Priority)

이미 fractal에 존재하는 카테고리로 직접 매핑 가능한 문서들:

#### 1.1 Getting Started (2 → 2개 문서)
**Old → Fractal 매핑**:
- `docs/01-getting-started/Setup-Guide.md` → `docs/fractal/getting-started/setup.md` (✅ 이미 존재)
- `docs/01-getting-started/README.md` → `docs/fractal/getting-started/README.md` (✅ 이미 존재)

**상태**: ✅ **완료됨** - 내용 비교 후 병합 필요

#### 1.2 User Guides (15개 문서)
**Old → Fractal 매핑**:
```
docs/02-user-guides/
├── QUICK-START-GUIDE.md          → fractal/guides/getting-started/first-analysis.md (병합)
├── USER-GUIDE-COMPLETE.md        → fractal/guides/user-guide-complete.md (✅ 존재)
├── COMPREHENSIVE-FEATURE-GUIDE.md → fractal/guides/ (새 위치 필요)
├── CLI-COMMAND-REFERENCE.md      → fractal/guides/cli-command-reference.md (✅ 존재)
├── SYMBOL-DEPENDENCY-ANALYSIS-GUIDE.md → fractal/guides/symbol-dependency-analysis.md (✅ 존재)
├── BEST-PRACTICES-GUIDE.md       → fractal/guides/best-practices.md (✅ 존재)
├── NAMESPACE-CONFIG-GUIDE.md     → fractal/guides/features/namespace.md (병합)
├── DEMO-ENVIRONMENT-GUIDE.md     → fractal/guides/ (새 위치)
├── MARKDOWN-WRITING-GUIDE.md     → fractal/guides/ (새 위치)
├── TAG-USAGE-EXAMPLES.md         → fractal/guides/ (새 위치)
├── RDF-FILE-SYSTEM-GUIDE.md      → fractal/guides/ (새 위치)
├── CLI-OPTIMIZATION-GUIDE.md     → fractal/guides/ (새 위치)
├── FEATURE-COMPARISON.md         → fractal/guides/ (새 위치)
├── COMPLETE-FEATURE-GUIDE.md     → 중복? COMPREHENSIVE-FEATURE-GUIDE와 비교
└── README.md                      → fractal/guides/README.md (병합)
```

**상태**: 🚧 **작업 필요** - 7개 중복 확인, 8개 새 위치 배치

#### 1.3 API Reference (4개 문서)
**Old → Fractal 매핑**:
```
docs/03-api-reference/
├── API.md                    → fractal/api/api.md (✅ 존재)
├── single-file-analysis-api.md → fractal/api/single-file-analysis-api.md (✅ 존재)
├── NODE-LISTING-API.md       → fractal/api/node-listing-api.md (✅ 존재)
└── README.md                 → fractal/api/README.md (병합)
```

**상태**: ✅ **거의 완료** - README 병합만 필요

#### 1.4 Core Systems (9개 문서)
**Old → Fractal 매핑**:
```
docs/04-core-systems/
├── pipeline-overview.md            → fractal/systems/pipeline-overview.md (✅ 존재)
├── type-system.md                  → fractal/systems/type-system.md (✅ 존재)
├── PARSER_SYSTEM.md                → fractal/systems/PARSER_SYSTEM.md (✅ 존재)
├── QUERY-SYSTEM-GUIDE.md           → fractal/systems/query-system-guide.md (✅ 존재)
├── rdf-addressing.md               → fractal/systems/ (새 위치)
├── unknown-node-inference.md       → fractal/systems/inference-system.md (병합?)
├── query-workflow-guide.md         → fractal/systems/query-system/ (하위)
├── RDF-ADDRESS-ARCHITECTURE.md     → fractal/systems/ (새 위치)
├── ARCHITECTURE-CONSISTENCY-REVIEW.md → fractal/systems/ (새 위치)
└── README.md                       → fractal/systems/README.md (병합)
```

**상태**: 🚧 **작업 필요** - 4개 완료, 5개 새 배치/병합

#### 1.5 Advanced Features (6개 문서)
**Old → Fractal 매핑**:
```
docs/05-advanced-features/
├── semantic-tags.md              → fractal/guides/features/ or fractal/systems/types/
├── CustomKeyMapper-Guide.md      → fractal/guides/features/
├── edge-type-management.md       → fractal/systems/edge-type-management.md (✅ 존재)
├── namespace-scenario-guide.md   → fractal/guides/features/ (이미 병합?)
├── PERFORMANCE-OPTIMIZATION.md   → fractal/guides/best-practices/optimization.md
└── README.md                     → 분산 배치 (카테고리 삭제)
```

**상태**: 🚧 **작업 필요** - 1개 완료, 5개 재배치

#### 1.6 Development (9개 문서)
**Target**: `docs/fractal/` 외부 유지 (개발자 전용)
**Decision**: ❌ **마이그레이션 불필요** - 개발 문서는 fractal 구조 밖에 유지

#### 1.7 Specifications (3개 문서)
**Target**: 일부만 fractal로 이동
```
docs/07-specifications/
├── fractal-document-structure.md → fractal/meta/ (프랙탈 자체 설명)
├── CORE-SPECIFICATION.md         → 외부 유지 (시스템 명세)
├── QUERY-SPECIFICATION.md        → 외부 유지 (시스템 명세)
└── README.md                     → 외부 유지
```

**상태**: 🚧 **선택적 이동** - 1개만 fractal로

#### 1.8 Reference (3개 문서)
**Old → Fractal 매핑**:
```
docs/08-reference/
├── GLOSSARY.md       → fractal/reference/glossary.md (✅ 존재)
├── PACKAGE_EXPORTS.md → fractal/reference/package-exports.md (✅ 존재)
└── README.md         → fractal/reference/README.md (병합)
```

**상태**: ✅ **거의 완료** - README 병합만 필요

---

### 우선순위 2: Root 문서 처리 (Medium Priority)

#### 2.1 Root 레벨 문서들 (docs/)
```
docs/
├── README.md                               → 유지 (전체 문서 인덱스)
├── ARCHITECTURE.md                         → 외부 유지 또는 fractal/systems/
├── ARCHITECTURE-SINGLE-SOURCE-OF-TRUTH.md  → 외부 유지
├── SYMBOL-STORAGE-REQUIREMENTS.md          → fractal/systems/ 또는 외부
├── VERSION-MANAGEMENT.md                   → 외부 유지
├── WORKFLOW-EXAMPLES.md                    → fractal/guides/examples/
└── yaml-parsing-stability-report.md        → claudedocs/ 또는 삭제
```

**Decision 기준**:
- **User-facing 문서** → fractal/
- **Developer/System 문서** → 외부 유지
- **Reports** → claudedocs/ 또는 삭제

---

### 우선순위 3: 특수 디렉토리 처리 (Low Priority)

#### 3.1 nextFractal/ (26개 문서)
**내용**: 프랙탈 시스템 설계 및 실험 문서
**Decision**:
- ✅ **아카이브** → `docs/archive/nextFractal/`
- **Rationale**: 이미 `docs/fractal/meta/`에 최신 버전 존재

#### 3.2 test-fractal-docs/ (2개 문서)
**Decision**: ❌ **삭제** - 테스트 전용 디렉토리

#### 3.3 architecture/ (1개 문서)
**내용**: `unknown-symbol-system.md`
**Decision**: → `fractal/systems/inference-system.md` 병합

#### 3.4 guides/ (3개 문서)
**내용**: 프랙탈 문서 가이드
**Decision**: → `fractal/meta/` 병합

#### 3.5 templates/ (1개 문서)
**Decision**: ✅ **유지** - 템플릿은 외부 유지

#### 3.6 demos/ (6개 문서)
**Decision**: ✅ **유지** - 데모는 외부 유지 또는 아카이브

---

## 실행 계획

### Phase 3-1: 준비 및 분석 (현재)
- [x] Old structure 문서 목록 파악
- [x] Fractal 구조 현황 분석
- [x] 마이그레이션 매핑 계획 수립
- [ ] 중복 문서 상세 비교 (7쌍)

### Phase 3-2: 우선순위 1 마이그레이션 (1주)
**Task 3-2-1**: Getting Started 병합 (1일)
- [ ] Setup-Guide.md 내용 비교 및 병합
- [ ] README.md 병합 및 링크 업데이트

**Task 3-2-2**: User Guides 정리 (2일)
- [ ] 7개 중복 문서 비교 및 병합
- [ ] 8개 새 문서 fractal 구조 내 배치
- [ ] README.md 병합

**Task 3-2-3**: API Reference 완료 (0.5일)
- [ ] README.md 병합

**Task 3-2-4**: Core Systems 정리 (1일)
- [ ] 5개 문서 새 배치/병합
- [ ] README.md 병합

**Task 3-2-5**: Advanced Features 재배치 (1일)
- [ ] 5개 문서 적절한 위치로 이동
- [ ] 카테고리 디렉토리 삭제

**Task 3-2-6**: Reference 완료 (0.5일)
- [ ] README.md 병합

### Phase 3-3: 우선순위 2 처리 (2일)
- [ ] Root 문서 7개 처리 (이동 or 유지 결정)
- [ ] 링크 경로 정규화

### Phase 3-4: 우선순위 3 정리 (1일)
- [ ] nextFractal/ 아카이브
- [ ] test-fractal-docs/ 삭제
- [ ] architecture/, guides/ 병합
- [ ] demos/ 처리 결정

### Phase 3-5: 검증 및 완료 (1일)
- [ ] 프랙탈 구조 분석 재실행
- [ ] 깨진 링크 검증
- [ ] README.md 업데이트
- [ ] Phase 3 완료 보고서 작성

---

## 중복 문서 상세 비교 필요 목록

### 우선순위 높음 (즉시 비교)
1. **Setup Guide 비교**
   - `docs/01-getting-started/Setup-Guide.md`
   - `docs/fractal/getting-started/setup.md`

2. **User Guide Complete 비교**
   - `docs/02-user-guides/USER-GUIDE-COMPLETE.md`
   - `docs/fractal/guides/user-guide-complete.md`

3. **CLI Command Reference 비교**
   - `docs/02-user-guides/CLI-COMMAND-REFERENCE.md`
   - `docs/fractal/guides/cli-command-reference.md`

4. **Symbol Dependency Analysis 비교**
   - `docs/02-user-guides/SYMBOL-DEPENDENCY-ANALYSIS-GUIDE.md`
   - `docs/fractal/guides/symbol-dependency-analysis.md`

5. **Best Practices 비교**
   - `docs/02-user-guides/BEST-PRACTICES-GUIDE.md`
   - `docs/fractal/guides/best-practices.md`

### 우선순위 중간 (순차 비교)
6. **API 문서 비교** (3쌍)
7. **Core Systems 비교** (4쌍)

---

## 예상 결과

### Phase 3 완료 후 목표
- **총 문서 수**: ~110개 (92 + 18개 신규 배치)
- **고립 문서**: 0개 (목표)
- **Root 문서**: 1개 유지 (Hub)
- **프랙탈 차원**: 0.5 이상 (개선)
- **평균 자식 수**: 1.5 이상 (개선)

### Old 디렉토리 정리 후
```
docs/
├── fractal/           # ✅ 완전한 사용자 문서 구조
├── 06-development/    # ✅ 개발자 전용 문서 (유지)
├── 07-specifications/ # ✅ 시스템 명세 (유지)
├── templates/         # ✅ 템플릿 (유지)
├── demos/            # ✅ 데모 (유지 or 아카이브)
├── archive/          # 📦 nextFractal/ 등 아카이브
└── README.md         # ✅ 전체 인덱스
```

---

## 다음 단계

**즉시 진행 가능**:
1. Setup-Guide.md 중복 비교 및 병합
2. User Guide 7개 중복 문서 비교

**작업 후 확인**:
```bash
npx ts-node scripts/analyze-doc-fractal-structure.ts docs/fractal
```

---

**작성자**: Claude Code
**Last Updated**: 2025-10-13
**Phase**: 3-1 (계획 수립)
**Next**: Phase 3-2 (실행)
