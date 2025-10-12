# 버전 관리 가이드

dependency-linker 프로젝트의 버전 관리를 위한 가이드입니다.

## 🎯 버전 관리 원칙

### 1. **중앙화된 버전 관리**
- 모든 버전 정보는 `src/config/version.ts`에서 관리
- 단일 소스의 진실(Single Source of Truth) 원칙 적용

### 2. **선언적 설정**
- 버전 정보를 코드로 관리하여 일관성 보장
- 자동화된 버전 업데이트 지원

## 📋 버전 정보 구조

```typescript
export const VERSION_INFO = {
    major: 2,        // 메이저 버전
    minor: 3,        // 마이너 버전  
    patch: 0,        // 패치 버전
    prerelease: undefined,  // 프리릴리즈 (선택사항)
    build: undefined,       // 빌드 메타데이터 (선택사항)
} as const;
```

## 🚀 버전 업데이트 방법

### 방법 1: 자동 업데이트 (권장)

```bash
# 1. src/config/version.ts에서 버전 정보 수정
# 2. 자동 업데이트 실행
npm run version:update

# 3. 빌드 및 테스트
npm run version:bump
```

### 방법 2: 수동 업데이트

```bash
# 1. src/config/version.ts 수정
# 2. package.json 수정
# 3. 테스트 파일들 수정
# 4. 빌드 및 테스트
npm run build && npm test
```

## 📝 버전 업데이트 체크리스트

### ✅ 필수 업데이트 항목

1. **src/config/version.ts**
   - VERSION_INFO 객체 수정
   - 버전 정보 업데이트

2. **package.json**
   - version 필드 업데이트
   - 자동으로 업데이트됨

3. **테스트 파일들**
   - `tests/cli/cli-working-commands.test.ts`
   - `test-optimization-performance.js`
   - `scripts/test-standalone/cli-integration-test.js`
   - 자동으로 업데이트됨

4. **README.md**
   - 버전 정보 업데이트
   - 자동으로 업데이트됨

### ✅ 검증 항목

1. **빌드 확인**
   ```bash
   npm run build
   ```

2. **CLI 버전 확인**
   ```bash
   npm run cli -- --version
   ```

3. **테스트 실행**
   ```bash
   npm test
   ```

## 🔄 버전 업데이트 워크플로우

### 1. **개발 버전 (Development)**
```typescript
// src/config/version.ts
export const VERSION_INFO = {
    major: 2,
    minor: 3,
    patch: 1,
    prerelease: "dev",
    build: "20241010"
} as const;
```

### 2. **베타 버전 (Beta)**
```typescript
// src/config/version.ts
export const VERSION_INFO = {
    major: 2,
    minor: 3,
    patch: 1,
    prerelease: "beta.1",
    build: undefined
} as const;
```

### 3. **릴리즈 버전 (Release)**
```typescript
// src/config/version.ts
export const VERSION_INFO = {
    major: 2,
    minor: 3,
    patch: 1,
    prerelease: undefined,
    build: undefined
} as const;
```

## 🏷️ Git 태그 관리

### 태그 생성 및 푸시
```bash
# 버전 업데이트 후
git add .
git commit -m "chore: bump version to 2.3.0"
git tag v2.3.0
git push && git push --tags
```

### 태그 확인
```bash
git tag -l
git show v2.3.0
```

## 📊 버전 호환성

### 버전 비교
```typescript
import { isCompatibleWith, getNumericVersion } from './src/config/version';

// 호환성 확인
const isCompatible = isCompatibleWith("2.1.0");

// 숫자 버전 비교
const currentVersion = getNumericVersion();
```

### 버전 정보 조회
```typescript
import { getVersionInfo, getVersionString } from './src/config/version';

// 버전 문자열
const version = getVersionString(); // "2.3.0"

// 상세 버전 정보
const info = getVersionInfo();
// {
//   version: "2.3.0",
//   major: 2,
//   minor: 3,
//   patch: 0,
//   prerelease: undefined,
//   build: undefined
// }
```

## 🛠️ 자동화 스크립트

### update-version.js
- `src/config/version.ts`에서 버전 정보 읽기
- 모든 관련 파일 자동 업데이트
- package.json, 테스트 파일, README.md 업데이트

### 사용법
```bash
# 버전 업데이트만
npm run version:update

# 버전 업데이트 + 빌드 + 테스트
npm run version:bump
```

## 🎯 버전 관리 모범 사례

### 1. **의미 있는 버전 번호**
- **Major**: 호환되지 않는 API 변경
- **Minor**: 하위 호환 기능 추가
- **Patch**: 하위 호환 버그 수정

### 2. **일관된 버전 관리**
- 모든 파일에서 동일한 버전 사용
- 자동화된 업데이트 활용

### 3. **문서화**
- 버전 변경 사항 기록
- 호환성 정보 제공

## 🚨 주의사항

### 1. **버전 충돌 방지**
- `src/config/version.ts`만 수정
- 다른 파일의 버전 정보 직접 수정 금지

### 2. **테스트 필수**
- 버전 업데이트 후 반드시 테스트 실행
- CLI 버전 명령어 확인

### 3. **Git 관리**
- 버전 업데이트는 별도 커밋으로 관리
- 태그와 함께 푸시

## 📚 관련 파일

- `src/config/version.ts`: 버전 정보 중앙 관리
- `scripts/update-version.js`: 자동 업데이트 스크립트
- `package.json`: npm 버전 정보
- `docs/VERSION-MANAGEMENT.md`: 이 문서
