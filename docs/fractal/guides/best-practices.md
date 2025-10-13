---
id: "fractal/guides/best-practices"
type: "guide"
status: "active"
---

# Best Practices

dependency-linker 프로젝트 개발 및 사용 모범 사례

# Parent #Parent

* [Guides](./README.md) - 가이드 카테고리

# Children #Children

* [Overview](./best-practices/overview.md) - 모범 사례 개요

# Siblings.Related #Siblings.Related

* [User Guide](./user-guide-complete.md) - 완전한 사용자 가이드
* [Troubleshooting](./troubleshooting.md) - 문제 해결 가이드
* [CLI Reference](./cli-command-reference.md) - CLI 명령어 레퍼런스

---

## Overview

dependency-linker 사용 시 권장되는 모범 사례 모음입니다.

## Code Organization

### File Structure
```
project/
├── src/
│   ├── parsers/     # 언어별 파서
│   ├── query/       # 쿼리 시스템
│   ├── database/    # 그래프 DB
│   └── namespace/   # 네임스페이스 관리
```

### Naming Conventions
- **파일명**: kebab-case (e.g., `type-script-parser.ts`)
- **클래스명**: PascalCase (e.g., `TypeScriptParser`)
- **함수명**: camelCase (e.g., `parseFile`)

## Testing Strategy

### Unit Tests
- 각 파서는 독립적인 테스트 필요
- `afterEach(() => globalParserManager.clearCache())`로 격리

### Integration Tests
- 전체 분석 파이프라인 검증
- 임시 데이터베이스 사용 (`:memory:`)

## Performance Optimization

### Parser Management
- `ParserManager` 인스턴스 재사용
- 불필요한 파서 초기화 방지

### Database Operations
- 배치 작업 사용
- 트랜잭션으로 묶기
- 인덱스 적절히 활용

## Error Handling

### Validation
- 입력 검증 우선
- 명확한 에러 메시지
- 타입 안전성 유지

### Recovery
- Graceful degradation
- 적절한 폴백 전략
- 리소스 정리 보장

## Documentation Standards

### Code Comments
- Public API는 JSDoc 작성
- 복잡한 로직은 인라인 주석
- TODO는 이슈 트래커로 이동

### Fractal Documentation
- YAML frontmatter 필수
- Parent/Children/Siblings 명시
- 크로스 레퍼런스 일관성 유지

## CI/CD Integration

### Pre-commit
- Linting (Biome)
- Type checking (tsc)
- Unit tests

### CI Pipeline
- 개별 테스트 파일 실행
- Coverage 리포팅
- Build 검증

---

**Last Updated**: 2025-10-13
**Status**: Active
**Maintainer**: Core Team
