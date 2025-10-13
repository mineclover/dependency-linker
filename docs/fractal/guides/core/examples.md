---
id: "fractal/guides/core/examples"
type: "guide"
status: "active"
---

# Examples

**실전 예제**: 다양한 언어와 프레임워크 분석 패턴

# Parent #Parent

* [Core Guides](./README.md) - 핵심 가이드 카테고리

## 📚 예제 모음

### 1. React 컴포넌트 분석

```typescript
const reactCode = `
import React, { useState, useEffect } from 'react';
import { UserService } from './services/UserService';

interface User {
  id: number;
  name: string;
  email: string;
}

export const UserList: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchUsers = async () => {
      setLoading(true);
      try {
        const userData = await UserService.getUsers();
        setUsers(userData);
      } catch (error) {
        console.error('Failed to fetch users:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  return (
    <div>
      {loading ? (
        <div>Loading...</div>
      ) : (
        <ul>
          {users.map(user => (
            <li key={user.id}>{user.name}</li>
          ))}
        </ul>
      )}
    </div>
  );
};
`;

const result = await analyzeFile(reactCode, 'typescript', 'src/UserList.tsx');

console.log('=== React 컴포넌트 분석 결과 ===');
console.log(`파싱된 노드: ${result.parseMetadata.nodeCount}개`);
console.log(`실행 시간: ${result.performanceMetrics.totalExecutionTime}ms`);

// 임포트 분석
const imports = await analyzeImports(reactCode, 'typescript', 'src/UserList.tsx');
console.log('임포트 소스:', imports.sources);
console.log('네임드 임포트:', imports.named);
console.log('기본 임포트:', imports.defaults);
console.log('타입 임포트:', imports.types);
```

### 2. Express.js API 분석

```typescript
const expressCode = `
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const { UserController } = require('./controllers/UserController');
const { AuthMiddleware } = require('./middleware/AuthMiddleware');
const { ErrorHandler } = require('./utils/ErrorHandler');

const app = express();

// 미들웨어 설정
app.use(helmet());
app.use(cors());
app.use(express.json());

// 라우트 설정
app.get('/api/users', AuthMiddleware.authenticate, UserController.getUsers);
app.post('/api/users', AuthMiddleware.authenticate, UserController.createUser);
app.put('/api/users/:id', AuthMiddleware.authenticate, UserController.updateUser);
app.delete('/api/users/:id', AuthMiddleware.authenticate, UserController.deleteUser);

// 에러 핸들링
app.use(ErrorHandler.handle);

module.exports = app;
`;

const result = await analyzeFile(expressCode, 'javascript', 'src/app.js');

console.log('=== Express.js API 분석 결과 ===');
console.log(`파싱된 노드: ${result.parseMetadata.nodeCount}개`);

// 의존성 분석
const deps = await analyzeDependencies(expressCode, 'javascript', 'src/app.js');
console.log('내부 의존성:', deps.internal);
console.log('외부 의존성:', deps.external);
console.log('내장 모듈:', deps.builtin);
```

### 3. Python 클래스 분석

```typescript
const pythonCode = `
from typing import List, Optional
from dataclasses import dataclass
from abc import ABC, abstractmethod

@dataclass
class User:
    id: int
    name: str
    email: str
    is_active: bool = True

    def __str__(self) -> str:
        return f"User({self.id}, {self.name})"

class UserRepository(ABC):
    @abstractmethod
    def find_by_id(self, user_id: int) -> Optional[User]:
        pass

    @abstractmethod
    def find_all(self) -> List[User]:
        pass

    @abstractmethod
    def save(self, user: User) -> User:
        pass

class InMemoryUserRepository(UserRepository):
    def __init__(self):
        self._users: List[User] = []

    def find_by_id(self, user_id: int) -> Optional[User]:
        return next((user for user in self._users if user.id == user_id), None)

    def find_all(self) -> List[User]:
        return self._users.copy()

    def save(self, user: User) -> User:
        self._users.append(user)
        return user
`;

const result = await analyzeFile(pythonCode, 'python', 'src/user.py');

console.log('=== Python 클래스 분석 결과 ===');
console.log(`파싱된 노드: ${result.parseMetadata.nodeCount}개`);

// 함수 정의 분석
const functions = result.queryResults['python-function-definitions'] || [];
console.log('함수 정의:', functions.length);

// 클래스 정의 분석
const classes = result.queryResults['python-class-definitions'] || [];
console.log('클래스 정의:', classes.length);
```

### 4. Java 서비스 분석

```typescript
const javaCode = `
package com.example.service;

import org.springframework.stereotype.Service;
import org.springframework.beans.factory.annotation.Autowired;
import com.example.model.User;
import com.example.repository.UserRepository;
import java.util.List;
import java.util.Optional;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    public Optional<User> getUserById(Long id) {
        return userRepository.findById(id);
    }

    public User createUser(User user) {
        return userRepository.save(user);
    }

    public User updateUser(Long id, User userDetails) {
        User user = userRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("User not found"));

        user.setName(userDetails.getName());
        user.setEmail(userDetails.getEmail());

        return userRepository.save(user);
    }

    public void deleteUser(Long id) {
        userRepository.deleteById(id);
    }
}
`;

const result = await analyzeFile(javaCode, 'java', 'src/main/java/com/example/service/UserService.java');

console.log('=== Java 서비스 분석 결과 ===');
console.log(`파싱된 노드: ${result.parseMetadata.nodeCount}개`);

// 클래스 선언 분석
const classes = result.queryResults['java-class-declarations'] || [];
console.log('클래스 선언:', classes.length);

// 메서드 선언 분석
const methods = result.queryResults['java-method-declarations'] || [];
console.log('메서드 선언:', methods.length);
```

### 5. 종합 프로젝트 분석

```typescript
import {
  GraphDatabase,
  analyzeFile,
  InferenceEngine,
  BatchProcessor,
  ConfigManager
} from '@context-action/dependency-linker';

async function analyzeProject() {
  console.log('🚀 프로젝트 분석 시작');

  // 1. 데이터베이스 초기화
  const db = new GraphDatabase('project-analysis.db');
  await db.initialize();

  // 2. 추론 엔진 초기화
  const engine = new InferenceEngine(db, {
    enableCache: true,
    cacheSyncStrategy: 'lazy'
  });

  // 3. 파일 목록 (실제 프로젝트에서 가져오기)
  const files = [
    { content: reactCode, language: 'typescript', path: 'src/UserList.tsx' },
    { content: expressCode, language: 'javascript', path: 'src/app.js' },
    { content: pythonCode, language: 'python', path: 'src/user.py' },
    { content: javaCode, language: 'java', path: 'src/main/java/UserService.java' }
  ];

  // 4. 배치 처리로 모든 파일 분석
  const processor = new BatchProcessor({
    batchSize: 2,
    concurrency: 2,
    timeout: 30000
  });

  const result = await processor.process(files, async (file) => {
    const analysisResult = await analyzeFile(file.content, file.language, file.path);

    // 노드 저장
    const nodeId = await db.upsertNode({
      identifier: `project/${file.path}#File:${file.path}`,
      type: 'File',
      name: file.path,
      sourceFile: file.path,
      language: file.language
    });

    return { ...analysisResult, nodeId };
  });

  console.log('📊 분석 결과:');
  console.log(`- 처리된 파일: ${result.statistics.successful}개`);
  console.log(`- 처리 속도: ${result.statistics.throughput.toFixed(2)} files/sec`);
  console.log(`- 실행 시간: ${result.statistics.executionTime}ms`);

  // 5. 추론 실행
  const allNodes = await db.findNodes({});
  console.log(`- 저장된 노드: ${allNodes.length}개`);

  // 6. 관계 분석
  const relationships = await db.findRelationships({});
  console.log(`- 저장된 관계: ${relationships.length}개`);

  // 7. 추론 실행
  if (allNodes.length > 0) {
    const inferences = await engine.inferAll(allNodes[0].id);
    console.log(`- 계층적 추론: ${inferences.hierarchical.length}개`);
    console.log(`- 전이적 추론: ${inferences.transitive.length}개`);
    console.log(`- 상속 가능한 추론: ${inferences.inheritable.length}개`);
  }

  await db.close();
  console.log('✅ 프로젝트 분석 완료');
}

// 실행
analyzeProject().catch(console.error);
```

---

## 다음 단계

예제를 학습했다면:

1. **[Namespace Guide](../features/namespace.md)** - 대규모 프로젝트 관리
2. **[Symbol Analysis](../features/symbol-analysis.md)** - 심볼 수준 분석
3. **[Best Practices](../best-practices/README.md)** - 모범 사례 적용

# Dependencies #Dependencies

* [Getting Started](./getting-started.md) - 설치 필요
* [Basic Usage](./basic-usage.md) - 기본 API 이해 필요

# Siblings.Related #Siblings.Related

* [Getting Started](./getting-started.md) - 시작 가이드
* [Basic Usage](./basic-usage.md) - 기본 사용법
* [Features](../features/README.md) - 고급 기능

---

**Last Updated**: 2025-10-12
**Difficulty**: ⭐⭐ Intermediate
**Estimated Time**: 30 minutes
