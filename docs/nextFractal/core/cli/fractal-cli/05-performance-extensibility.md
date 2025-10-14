# Fractal CLI Performance & Extensibility

프랙탈 CLI의 성능 특성과 확장 방법입니다.

## Parent #Parent

* [Fractal CLI](../fractal-cli.md) @type:specification - CLI 메인 문서

## Dependencies #Dependencies

* [Implementation Details](./02-implementation.md) @type:documentation !required - CLI 구현 상세

---

## 📊 성능

### 벤치마크

**단일 문서 검증** (평균 100-500 라인):
- 파싱: 5-15ms
- 검증: 2-5ms
- 총 시간: ~20ms

**배치 검증** (25개 문서, 재귀):
- 파일 수집: ~10ms
- 개별 검증: 25 × 20ms = 500ms
- 총 시간: ~510ms

**JSON 출력**:
- 텍스트 출력보다 ~30% 느림 (JSON.stringify 비용)

---

## 🔍 확장 가능성

### 1. 새로운 출력 형식 추가

```typescript
// fractal-handler.ts에 추가
if (options.format === "mermaid") {
  printMermaidGraph(result);
}

function printMermaidGraph(result: any): void {
  console.log("```mermaid");
  console.log("graph TD");

  // Parent
  result.relationships.parent.forEach((item: any) => {
    console.log(`  ${item.title} --> ${result.id}`);
  });

  // Children
  result.relationships.children.forEach((item: any) => {
    console.log(`  ${result.id} --> ${item.title}`);
  });

  console.log("```");
}
```

---

### 2. 커스텀 검증 규칙 추가

```typescript
// FractalRelationshipConfig에 규칙 추가
config.addValidationRule({
  name: "description-required",
  check: (relationships) => {
    return relationships.dependencies.every(
      item => item.metadata.description
    );
  },
  message: "All dependencies must have descriptions",
  level: "warning",
  enabled: true
});
```

---

### 3. 관계 필터링

```bash
# 특정 타입만 표시 (향후 구현)
npm run cli -- fractal --graph docs/overview.md --filter-type specification

# 특정 강도만 표시
npm run cli -- fractal --graph docs/overview.md --filter-strength required
```

---

*Last Updated: 2025-10-14*
