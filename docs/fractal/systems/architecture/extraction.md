---
id: "fractal/systems/architecture/extraction"
type: "guide"
status: "active"
---

# Extraction Stage

**추출 단계**: 소스 코드에서 구조화된 데이터 추출

## 개요

EXTRACTION은 dependency-linker 파이프라인의 첫 번째 단계로, Tree-sitter 기반 파서를 사용하여 소스 코드에서 Symbol과 Dependency 정보를 추출합니다.

# Parent #Parent

* [Architecture](./README.md) - 아키텍처 카테고리

# Siblings.Related #Siblings.Related

* [Storage Stage](./storage.md) - 2단계: 데이터 저장
* [Analysis Stage](./analysis.md) - 3단계: 의존성 분석
* [Inference Stage](./inference.md) - 4단계: 고급 추론

---

## 목적

소스 코드에서 구조화된 데이터 추출

- **입력**: 소스 코드 파일
- **처리**: Tree-sitter 파서 → AST → Symbol/Dependency 추출
- **출력**: SymbolInfo[], Dependency[]

---

## 1.1 Parser Layer (파서 레이어)

**입력**: 소스 코드 파일
**출력**: AST (Abstract Syntax Tree)

```typescript
// Tree-sitter 기반 파서
import { TypeScriptParser } from './parsers/TypeScriptParser';

const parser = new TypeScriptParser();
const ast = parser.parse(sourceCode, filePath);
```

**관련 문서**: [PARSER_SYSTEM.md](../PARSER_SYSTEM.md)

## 1.2 Symbol Extraction (심볼 추출)

**입력**: AST
**출력**: Symbol 정보 (SymbolInfo)

```typescript
// AST에서 심볼 추출
const symbols = analyzer.extractSymbols(ast);

// SymbolInfo 구조
interface SymbolInfo {
  type: string;           // "class", "function", "method" 등 (대상 식별, 필수)
  name: string;
  location: SourceLocation;
  semanticTags?: string[]; // 복합적 의미 표현 (선택적, 필요시 추출 룰 적용)
}
```

**Type 결정**:
- AST 노드 타입에서 자동 추출
- LSP SymbolKind 기반 매핑
- 예: AST ClassDeclaration → `type: "class"`

**관련 문서**: [type-system.md](../type-system.md)

## 1.3 Dependency Detection (의존성 감지)

**입력**: AST, Symbol 정보
**출력**: Dependency 관계

```typescript
// 의존성 감지
const dependencies = analyzer.extractDependencies(ast, symbols);

// Dependency 구조
interface Dependency {
  fromSymbol: string;
  toSymbol: string;
  type: EdgeType;  // "imports", "calls", "extends" 등
}
```

**의존성 타입**:
- Import/Export 관계
- 함수/메서드 호출
- 클래스 상속/구현
- 타입 참조

**관련 문서**: [edge-type-management.md](../edge-type-management.md)

---

# Dependencies #Dependencies

* [Parser System](../parsers/README.md) - Tree-sitter 기반 파서 시스템

---

**Last Updated**: 2025-10-12
**Stage**: 1/4 (EXTRACTION)
**Next Stage**: [Storage](./storage.md)
