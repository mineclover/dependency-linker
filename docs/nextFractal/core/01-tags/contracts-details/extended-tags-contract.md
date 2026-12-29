---
rdfId: dependency-linker/docs/nextFractal/core/01-tags/contracts-details/extended-tags-contract.md
id: extended-tags-contract
type: specification
status: stable
version: 1.0.0
---

# Extended Tags Contract

## Parent #Parent

* [Contracts (Layer 1)](../contracts.md) @type:specification - 상위 Contracts 문서

### 4. Tests Tag Contract

**태그명**: `Tests` / `#Tests`

**필드명**: `tests`

**카디널리티**: `0..N` (0개 이상)

**의미론적 정의**:
- 현재 문서/코드를 **검증하는** 테스트 문서/코드
- 구현 검증 관계 표현
- Feature → Test 추적성 제공

**사용 시기**:
- ✅ **권장**: 기능 문서에 대응하는 테스트 존재 시
- ✅ **필수**: Production code에 대응하는 테스트

**Extension Contract**:
```markdown
# Tests #Tests

* [단위 테스트](../../tests/unit.test.ts) @type:implementation
* [통합 테스트](../../tests/integration.test.ts) @type:implementation
```

**검증 규칙**:
- Test 링크는 실제 파일 경로여야 함
- Test 파일은 존재해야 함 (broken link 금지)

---

### 5. Examples Tag Contract

**태그명**: `Examples` / `#Examples`

**필드명**: `examples`

**카디널리티**: `0..N` (0개 이상)

**의미론적 정의**:
- 현재 문서/개념의 **사용 예시**
- 실전 적용 사례 제공
- 학습 지원 자료

**사용 시기**:
- ✅ **권장**: 추상적 개념에 구체적 예시 필요 시
- ✅ **권장**: API/라이브러리 문서

**Extension Contract**:
```markdown
# Examples #Examples

* [기본 예시](./examples/basic.md) @type:reference
* [고급 예시](./examples/advanced.md) @type:reference
```

**검증 규칙**:
- Example 링크는 유효한 경로여야 함
- Example 문서는 실행 가능한 코드 포함 권장

---

### 6. Implements Tag Contract

**태그명**: `Implements` / `#Implements`

**필드명**: `implements`

**카디널리티**: `0..N` (0개 이상)

**의미론적 정의**:
- 현재 문서를 **구현한** 코드/시스템
- 문서 → 코드 추적성 제공
- Feature traceability 핵심 태그

**사용 시기**:
- ✅ **권장**: 기능 명세 문서
- ✅ **필수**: Architecture decision records (ADR)

**Extension Contract**:
```markdown
# Implements #Implements

* [구현체 1](../../src/feature.ts) @type:implementation
* [구현체 2](../../src/utils.ts) @type:implementation
```

**검증 규칙**:
- Implements 링크는 실제 코드 파일 경로여야 함
- 코드 파일은 존재해야 함
- 코드 파일에 문서 참조 주석 권장

---

### 7. Origin Tag Contract

**태그명**: `Origin` / `#Origin`

**필드명**: `origin`

**카디널리티**: `0..N` (0개 이상)

**의미론적 정의**:
- 현재 문서의 **출처/근거**
- 학술 논문, 공식 문서, 원본 자료 참조
- 신뢰성 제공

**사용 시기**:
- ✅ **권장**: 외부 개념/이론 소개 시
- ✅ **권장**: 표준/규격 준수 명시 시

**Extension Contract**:
```markdown
# Origin #Origin

* [논문: "Fractal Documents"](https://example.com/paper.pdf) @external:academic
* [공식 명세](https://spec.example.com) @external:specification
```

**검증 규칙**:
- External 링크는 @external:domain 메타데이터 포함 권장
- URL 유효성 검증 (가능한 경우)

---

### 8. References Tag Contract

**태그명**: `References` / `#References`

**필드명**: `references`

**카디널리티**: `0..N` (0개 이상)

**의미론적 정의**:
- 현재 문서의 **참조 자료**
- 추가 학습 자료, 관련 자료
- Origin보다 느슨한 관계 (선택적 읽기)

**사용 시기**:
- ✅ **권장**: 추가 학습 자료 제공 시
- ✅ **권장**: 관련 주제 연결 시

**Extension Contract**:
```markdown
# References #References

* [관련 주제 1](./related1.md) @type:reference
* [외부 자료](https://example.com) @external:blog
```

**검증 규칙**:
- Internal/External 링크 모두 허용
- Broken link 경고 (에러 아님)
