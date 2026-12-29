---
rdfId: dependency-linker/docs/nextFractal/conventions/6-layer-structure/meta-view.md
id: 6-layer-meta-view
type: specification
status: stable
version: 1.0.0
---

## 6. 메타 관점 (Meta View) #MetaView

### 6.1 프랙탈 깊이 관리

**깊이 결정 시점**:
- 프로젝트 시작: 초기 깊이 설정 (보통 0-3)
- 복잡도 증가: 필요시 깊이 확장
- 리팩토링: 과도한 깊이 정리

**깊이 최적화**:
- Too Shallow: 파일이 너무 많고 관리 어려움 → 깊이 증가
- Too Deep: 탐색 비용 증가 → 병합 고려
- Just Right: 각 레벨이 명확한 책임

### 6.2 진화 전략

**점진적 적용**:
1. Phase 1: 시스템 레벨만 (Depth 0)
2. Phase 2: 주요 도메인 (Depth 1)
3. Phase 3: 복잡한 모듈 (Depth 2+)

**레거시 전환**:
1. 현재 구조 분석
2. 프랙탈 매핑 계획
3. 단계별 마이그레이션
4. 검증 및 정제

### 6.3 도구 지원

**자동화 영역**:
- 구조 검증: 6개 레이어 존재 확인
- 의존성 검사: Layer 간 순환 참조 검출
- 링크 검증: 깨진 링크 탐지
- 문서 생성: 템플릿 기반 스캐폴딩

**수동 영역**:
- 개념 설계: 컨테이너 경계 결정
- 내용 작성: 각 Layer 문서 내용
- 관계 정의: 컨테이너 간 관계
- 품질 리뷰: 일관성 및 완전성
