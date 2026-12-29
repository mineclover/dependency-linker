---
rdfId: dependency-linker/docs/nextFractal/core/01-tags/contracts-details/contracts-examples.md
id: contracts-examples
type: guide
status: stable
version: 1.0.0
---

# Contracts Examples

## Parent #Parent

* [Contracts (Layer 1)](../contracts.md) @type:specification - 상위 Contracts 문서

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

---

## FeatureSpecificationTags #FeatureSpecificationTags

### 9. Specifications Tag Contract

**태그명**: `Specifications` / `#Specifications`

**필드명**: `specifications`

**카디널리티**: `0..N` (0개 이상)

**의미론적 정의**:
- 현재 기능의 **상세 명세 문서**
- Feature → Spec 관계 표현
- 구현 가이드 제공

**사용 시기**:
- ✅ **권장**: 기능 개요 문서에서 상세 명세로 링크
- ✅ **권장**: API 엔드포인트 상세 명세

**Extension Contract**:
```markdown
# Specifications #Specifications

* [기능 명세](./specs/feature-spec.md) @type:specification
* [API 명세](./specs/api-spec.md) @type:specification
```