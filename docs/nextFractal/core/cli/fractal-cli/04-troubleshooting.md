# Fractal CLI Troubleshooting

프랙탈 CLI 사용 시 발생할 수 있는 문제와 해결 방법입니다.

## Parent #Parent

* [Fractal CLI](../fractal-cli.md) @type:specification - CLI 메인 문서

## Dependencies #Dependencies

* [Commands Reference](./01-commands.md) @type:documentation !required - CLI 명령어 레퍼런스

---

## Troubleshooting

### 1. "File not found" 에러

**증상**:
```
❌ Validation failed: Error: ENOENT: no such file or directory
```

**원인**: 파일 경로 오류

**해결**:
```bash
# 절대 경로 사용
npm run cli -- fractal --validate /absolute/path/to/file.md

# 또는 작업 디렉토리 확인
pwd
npm run cli -- fractal --validate docs/nextFractal/overview.md
```

---

### 2. "Please specify operation" 에러

**증상**:
```
❌ Please specify operation (--validate, --graph, --batch)
```

**원인**: 명령어 옵션 누락

**해결**:
```bash
# ❌ 잘못된 사용
npm run cli -- fractal

# ✅ 올바른 사용
npm run cli -- fractal --validate docs/overview.md
npm run cli -- fractal --graph docs/overview.md
npm run cli -- fractal --batch docs/nextFractal
```

---

### 3. JSON 파싱 에러

**증상**:
```
❌ Validation failed: Failed to parse YAML frontmatter
```

**원인**: YAML frontmatter 구문 오류

**해결**:
```yaml
# ❌ 잘못된 frontmatter
---
id fractal-doc  # 콜론 누락
type: guide
---

# ✅ 올바른 frontmatter
---
id: fractal-doc
type: guide
status: stable
---
```

---

### 4. Batch 검증 성능 저하

**증상**: 대량 파일 검증 시 느림

**해결**:
```bash
# 1. 디렉토리 분할 검증
npm run cli -- fractal --batch docs/nextFractal/core
npm run cli -- fractal --batch docs/nextFractal/conventions

# 2. 변경된 파일만 검증 (Git 활용)
for file in $(git diff --name-only | grep ".md$"); do
  npm run cli -- fractal --validate "$file"
done
```

---

*Last Updated: 2025-10-14*
