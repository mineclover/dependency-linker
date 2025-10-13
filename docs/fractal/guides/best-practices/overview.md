---
id: "fractal/guides/best-practices"
type: "guide"
status: "active"
---

# 마크다운 작성 모범 사례 가이드

# Parent #Parent

* [Best Practices](./README.md) - 모범 사례 카테고리

## 개요

이 가이드는 dependency-linker 시스템에서 마크다운 문서를 작성할 때 따라야 할 모범 사례를 제시합니다. 이 가이드를 따르면 태그 파싱, 코드 분석, 관계 추론 등의 기능을 최대한 활용할 수 있습니다.

## 목차

- [문서 구조화 모범 사례](#문서-구조화-모범-사례)
- [태그 사용 모범 사례](#태그-사용-모범-사례)
- [코드 작성 모범 사례](#코드-작성-모범-사례)
- [링크 작성 모범 사례](#링크-작성-모범-사례)
- [이미지 및 미디어 모범 사례](#이미지-및-미디어-모범-사례)
- [성능 최적화 모범 사례](#성능-최적화-모범-사례)
- [접근성 모범 사례](#접근성-모범-사례)
- [협업 모범 사례](#협업-모범-사례)

## 문서 구조화 모범 사례

### 1. 계층적 제목 구조

#### ✅ 올바른 제목 구조
```markdown
# 프로젝트명
## 개요
## 설치 방법
## 사용법
### 기본 사용법
### 고급 사용법
## API 참조
### 인증 API
#### 로그인 엔드포인트
#### 회원가입 엔드포인트
### 사용자 API
#### 사용자 조회
#### 사용자 수정
## 예시
## 문제 해결
## 기여하기
```

#### ❌ 피해야 할 제목 구조
```markdown
# 프로젝트명
### 개요  # 너무 깊은 레벨
## 설치 방법
#### 사용법  # 레벨이 일관되지 않음
### API 참조
## 예시  # 레벨이 뒤섞임
```

### 2. 태그를 활용한 문서 구조

#### ✅ 태그를 활용한 구조화
```markdown
# 프로젝트명 #define
## 개요 #define
## 설치 방법 #가이드라인
## 사용법 #가이드라인
### 기본 사용법 #예시
### 고급 사용법 #예시
## API 참조 #기능
### 인증 API #기능
#### 로그인 엔드포인트 #기능 #예시
#### 회원가입 엔드포인트 #기능 #예시
### 사용자 API #기능
#### 사용자 조회 #기능 #예시
#### 사용자 수정 #기능 #예시
## 예시 #예시
## 문제 해결 #가이드라인
## 기여하기 #가이드라인
```

### 3. 섹션별 태그 전략

#### ✅ 섹션별 태그 전략
```markdown
# README.md
## 프로젝트 개요 #define
## 설치 방법 #가이드라인
## 사용법 #예시
## 기여하기 #가이드라인

# API.md
## 인증 API #기능
## 사용자 API #기능
## 예시 코드 #예시
## 에러 처리 #에러

# TEST.md
## 단위 테스트 #테스트
## 통합 테스트 #테스트
## 성능 테스트 #테스트
## 테스트 실행 #가이드라인
```

## 태그 사용 모범 사례

### 1. 태그 일관성 유지

#### ✅ 일관된 태그 사용
```markdown
# 프로젝트 전체에서 일관된 태그 사용

## API 문서 #기능
### 인증 API #기능
### 사용자 API #기능

## 예시 코드 #예시
### JavaScript 예시 #예시
### Python 예시 #예시

## 테스트 코드 #테스트
### 단위 테스트 #테스트
### 통합 테스트 #테스트
```

#### ❌ 일관성 없는 태그 사용
```markdown
# 일관성 없는 태그 사용

## API 문서 #기능
### 인증 API #API  # 다른 태그 사용
### 사용자 API #function  # 다른 태그 사용

## 예시 코드 #example  # 다른 태그 사용
### JavaScript 예시 #demo  # 다른 태그 사용
```

### 2. 태그 조합 전략

#### ✅ 효과적인 태그 조합
```markdown
# 주요 태그 + 보조 태그 조합

## 사용자 인증 #기능 #예시
## 성능 요구사항 #요구사항 #개선
## 로그인 시나리오 #시나리오 #테스트
## 에러 처리 #에러 #예시
```

#### ❌ 과도한 태그 사용
```markdown
# 너무 많은 태그 사용 (피해야 함)

## 사용자 인증 #기능 #예시 #테스트 #요구사항 #가이드라인 #개선
```

### 3. 태그 우선순위 고려

#### ✅ 우선순위에 따른 태그 배치
```markdown
# 우선순위에 따른 태그 배치

## 메인 기능 #기능  # 우선순위 10
## 요구사항 #요구사항  # 우선순위 9
## 예시 #예시  # 우선순위 8
## 시나리오 #시나리오  # 우선순위 8
## 테스트 #테스트  # 우선순위 7
## 개선 #개선  # 우선순위 6
## TODO #todo  # 우선순위 5
```

## 코드 작성 모범 사례

### 1. 언어별 코드 블록

#### ✅ 올바른 언어 지정
```markdown
```typescript
interface User {
  id: string;
  name: string;
}
```

```javascript
const user = new User();
```

```python
class User:
    def __init__(self, id, name):
        self.id = id
        self.name = name
```

```sql
SELECT * FROM users WHERE active = true;
```
```

#### ❌ 언어 지정 없음
```markdown
```
interface User {
  id: string;
  name: string;
}
```
```

### 2. 코드 블록에 태그 사용

#### ✅ 올바른 태그 사용
```markdown
```typescript #예시
const user = new User("123", "John Doe");
console.log(user.getName());
```
```

#### ❌ 피해야 할 태그 사용
```markdown
```typescript
const user = new User("123", "John Doe");
console.log(user.getName());
``` #예시  # 태그가 코드 블록 밖에 있음
```

### 3. 완전한 코드 예시

#### ✅ 완전한 코드 예시
```markdown
## 사용자 인증 예시 #예시

```typescript
import { UserService } from './user-service';

const userService = new UserService();

// 사용자 로그인
async function loginUser(email: string, password: string) {
  try {
    const user = await userService.authenticate(email, password);
    console.log('로그인 성공:', user);
    return user;
  } catch (error) {
    console.error('로그인 실패:', error);
    throw error;
  }
}

// 사용 예시
loginUser('user@example.com', 'password123');
```
```

#### ❌ 불완전한 코드 예시
```markdown
## 사용자 인증 예시 #예시

```typescript
const user = await userService.authenticate(email, password);
```  # 컨텍스트 없음
```

## 링크 작성 모범 사례

### 1. 내부 링크 작성

#### ✅ 올바른 내부 링크
```markdown
[API 문서](./api.md)
[사용자 가이드](../user-guide.md)
[설정 파일](../../config/settings.md)
```

#### ❌ 잘못된 내부 링크
```markdown
[API 문서](api.md)  # 상대 경로 없음
[사용자 가이드](user-guide.md)  # 상대 경로 없음
```

### 2. 링크에 태그 사용

#### ✅ 올바른 링크 태그 사용
```markdown
[API 문서](api.md) #예시
[사용자 가이드](user-guide.md) #가이드라인
[성능 테스트](performance.md) #테스트
```

#### ❌ 피해야 할 링크 태그 사용
```markdown
[API 문서](api.md)#예시  # 공백 없음
[사용자 가이드](user-guide.md) # 가이드라인  # 태그 앞에 공백
```

### 3. 앵커 링크 사용

#### ✅ 올바른 앵커 링크
```markdown
[제목으로 이동](#제목)
[섹션으로 이동](#섹션-제목)
[API 참조로 이동](#api-참조)
```

#### ❌ 잘못된 앵커 링크
```markdown
[제목으로 이동](#제목)  # 한글이 포함된 앵커는 URL 인코딩 필요
```

## 이미지 및 미디어 모범 사례

### 1. 이미지 사용

#### ✅ 올바른 이미지 사용
```markdown
![아키텍처 다이어그램](./images/architecture.png)
![사용자 플로우](./images/user-flow.svg)
```

#### ❌ 잘못된 이미지 사용
```markdown
![이미지](./images/image.png)  # 의미 없는 alt 텍스트
```

### 2. 이미지에 태그 사용

#### ✅ 이미지에 태그 사용
```markdown
![아키텍처 다이어그램](./images/architecture.png) #예시
![사용자 플로우](./images/user-flow.svg) #시나리오
```

### 3. 미디어 파일 관리

#### ✅ 체계적인 미디어 파일 관리
```
docs/
├── images/
│   ├── architecture/
│   │   ├── system-architecture.png
│   │   └── database-schema.png
│   ├── screenshots/
│   │   ├── login-screen.png
│   │   └── dashboard.png
│   └── diagrams/
│       ├── user-flow.svg
│       └── api-flow.svg
```

## 성능 최적화 모범 사례

### 1. 문서 크기 최적화

#### ✅ 최적화된 문서 구조
```markdown
# 메인 문서는 개요만 포함
## 상세 내용은 별도 문서로 분리

[상세 API 문서](./api-details.md) #기능
[사용자 가이드](./user-guide.md) #가이드라인
[예시 모음](./examples.md) #예시
```

#### ❌ 과도하게 긴 문서
```markdown
# 모든 내용을 하나의 문서에 포함 (피해야 함)
```

### 2. 이미지 최적화

#### ✅ 최적화된 이미지 사용
```markdown
# 적절한 크기의 이미지 사용
![아키텍처](./images/architecture.png)  # 800x600
![플로우](./images/flow.svg)  # 벡터 이미지 사용
```

#### ❌ 과도하게 큰 이미지
```markdown
![대용량 이미지](./images/huge-image.png)  # 4MB 이미지 (피해야 함)
```

### 3. 링크 최적화

#### ✅ 최적화된 링크 구조
```markdown
# 상대 경로 사용
[API 문서](./api.md)
[사용자 가이드](./user-guide.md)

# 절대 경로 사용 (외부 링크)
[공식 문서](https://docs.example.com)
```

## 접근성 모범 사례

### 1. 제목 구조화

#### ✅ 접근성 고려한 제목 구조
```markdown
# 메인 제목 (H1)
## 섹션 제목 (H2)
### 하위 섹션 (H3)
#### 세부 항목 (H4)
```

#### ❌ 접근성을 고려하지 않은 제목 구조
```markdown
# 메인 제목
### 섹션 제목  # H1을 건너뛰고 H3 사용
## 하위 섹션  # 레벨이 뒤섞임
```

### 2. 이미지 alt 텍스트

#### ✅ 의미 있는 alt 텍스트
```markdown
![시스템 아키텍처 다이어그램](./images/architecture.png)
![사용자 로그인 화면 스크린샷](./images/login-screen.png)
```

#### ❌ 의미 없는 alt 텍스트
```markdown
![이미지](./images/image.png)
![스크린샷](./images/screenshot.png)
```

### 3. 링크 텍스트

#### ✅ 의미 있는 링크 텍스트
```markdown
[API 문서](./api.md)
[사용자 가이드](./user-guide.md)
[설정 방법](./configuration.md)
```

#### ❌ 의미 없는 링크 텍스트
```markdown
[여기](./api.md)
[클릭](./user-guide.md)
[더 보기](./configuration.md)
```

## 협업 모범 사례

### 1. 문서 버전 관리

#### ✅ 체계적인 버전 관리
```markdown
# 문서 버전 정보
> **버전**: 1.2.0  
> **최종 수정**: 2024-01-15  
> **작성자**: 개발팀  
> **검토자**: 기술팀  
```

### 2. 변경 이력 관리

#### ✅ 변경 이력 추적
```markdown
## 변경 이력

### v1.2.0 (2024-01-15)
- API 엔드포인트 추가
- 사용자 가이드 업데이트
- 예시 코드 개선

### v1.1.0 (2024-01-01)
- 초기 버전 릴리스
- 기본 기능 문서화
```

### 3. 협업 태그 사용

#### ✅ 협업을 위한 태그 사용
```markdown
## 개발자 가이드 #가이드라인
### API 개발 #기능 #개발자
### 테스트 작성 #테스트 #개발자

## 사용자 가이드 #가이드라인
### 기본 사용법 #예시 #사용자
### 고급 사용법 #예시 #사용자
```

### 4. 리뷰 프로세스

#### ✅ 리뷰 프로세스 문서화
```markdown
## 문서 리뷰 프로세스 #가이드라인

### 리뷰 단계 #가이드라인
1. **내용 검토**: 기술적 정확성 확인
2. **구조 검토**: 문서 구조 및 흐름 확인
3. **태그 검토**: 태그 사용 일관성 확인
4. **링크 검토**: 링크 유효성 확인

### 리뷰 체크리스트 #가이드라인
- [ ] 제목 구조가 논리적인가?
- [ ] 태그가 일관되게 사용되었는가?
- [ ] 코드 예시가 완전한가?
- [ ] 링크가 유효한가?
- [ ] 이미지가 최적화되었는가?
```

## 품질 보증 모범 사례

### 1. 문서 검증

#### ✅ 문서 검증 프로세스
```markdown
## 문서 품질 검증 #가이드라인

### 자동 검증 #가이드라인
- 마크다운 문법 검사
- 링크 유효성 검사
- 이미지 파일 존재 확인
- 태그 일관성 검사

### 수동 검증 #가이드라인
- 내용 정확성 검토
- 구조 논리성 검토
- 사용자 경험 검토
- 접근성 검토
```

### 2. 성능 모니터링

#### ✅ 성능 모니터링
```markdown
## 문서 성능 모니터링 #가이드라인

### 성능 지표 #요구사항
- 문서 로딩 시간: 2초 이하
- 이미지 로딩 시간: 1초 이하
- 링크 응답 시간: 500ms 이하

### 최적화 방안 #개선
- 이미지 압축
- 링크 캐싱
- 문서 분할
```

### 3. 사용자 피드백

#### ✅ 사용자 피드백 수집
```markdown
## 사용자 피드백 수집 #가이드라인

### 피드백 채널 #가이드라인
- 이슈 트래커
- 사용자 설문
- 사용자 인터뷰
- 분석 데이터

### 피드백 처리 #가이드라인
- 피드백 분류
- 우선순위 결정
- 개선 계획 수립
- 결과 추적
```

## 결론

이 모범 사례 가이드를 따라 마크다운 문서를 작성하면 dependency-linker 시스템에서 최적의 파싱 결과를 얻을 수 있습니다. 

### 핵심 원칙
1. **일관성**: 태그와 구조의 일관된 사용
2. **명확성**: 명확하고 의미 있는 제목과 링크
3. **완전성**: 완전한 코드 예시와 설명
4. **접근성**: 모든 사용자가 접근 가능한 문서
5. **협업성**: 팀원들과의 효과적인 협업

### 지속적 개선
- 정기적인 문서 리뷰
- 사용자 피드백 수집
- 성능 모니터링
- 지속적인 업데이트

이 가이드를 참고하여 프로젝트에 맞는 고품질 마크다운 문서를 작성하시기 바랍니다.


# Dependencies #Dependencies

이 문서는 자기 완결적이며 선행 지식이 필요하지 않습니다.

# Siblings.Related #Siblings.Related

* [User Guide Complete](../user-guide-complete.md) - 전체 사용 가이드
* [Symbol Dependency Analysis](../symbol-dependency-analysis.md) - 심볼 의존성 분석

