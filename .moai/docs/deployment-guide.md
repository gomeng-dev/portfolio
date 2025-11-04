# GitHub Pages 배포 가이드 (Deployment Guide)

<!-- @DOC:SCROLLY-001-DEPLOY -->

> SPEC-SCROLLY-001 프로젝트의 GitHub Pages 배포 절차 및 구성

**대상 독자**: 배포 담당자, DevOps 엔지니어, 유지보수 개발자
**생성일**: 2025-11-04
**상태**: 완성

---

## 목차

1. [개요](#개요)
2. [사전 준비](#사전-준비)
3. [로컬 설정](#로컬-설정)
4. [자동 배포 (GitHub Actions)](#자동-배포-github-actions)
5. [수동 배포](#수동-배포)
6. [배포 검증](#배포-검증)
7. [환경 변수 설정](#환경-변수-설정)
8. [문제 해결](#문제-해결)

---

## 개요

### 배포 전략 비교

| 방식 | 자동 배포 | 수동 배포 |
|------|----------|----------|
| **트리거** | main 브랜치 push | `npm run deploy` |
| **소요 시간** | 3-5분 | 1-2분 |
| **에러 처리** | 자동 롤백 | 수동 확인 |
| **권장 용도** | 프로덕션 배포 | 긴급 핫픽스 |

### 배포 아키텍처

```
코드 작성 (로컬)
    ↓
git push origin main
    ↓
GitHub Actions 트리거
    ├─ 1단계: npm ci (의존성 설치)
    ├─ 2단계: npm test (테스트 실행)
    ├─ 3단계: npm run build (빌드)
    └─ 4단계: gh-pages 배포
    ↓
gh-pages 브랜치 업데이트
    ↓
GitHub Pages 정적 호스팅
    ↓
https://goos.github.io/portfolio (라이브)
```

---

## 사전 준비

### 1. GitHub 저장소 설정

#### 1-1. Repository Settings 확인

```
GitHub 저장소 → Settings → Pages
```

**확인 항목**:
- [ ] **Source**: Deploy from a branch
- [ ] **Branch**: gh-pages
- [ ] **Folder**: / (root)
- [ ] **Custom domain**: 비워둠 (필요시 입력)

**스크린샷**:
```
GitHub Pages 섹션:
├─ Source
│  └─ Deploy from a branch ✓
├─ Branch
│  └─ gh-pages ✓ / (root)
└─ Custom domain
   └─ (비워둠)
```

#### 1-2. Collaborators & Permissions 확인

```
Settings → Collaborators and teams
```

**필요한 권한**:
- Push access to main branch
- Write access to workflows

### 2. 로컬 환경 준비

#### 2-1. Git 설정

```bash
# 전역 사용자 정보 확인
git config --global user.name
git config --global user.email

# 없으면 설정
git config --global user.name "정영훈"
git config --global user.email "your-email@example.com"
```

#### 2-2. Node.js 버전 확인

```bash
node --version    # v18.0.0 이상 필요
npm --version     # npm 9.0.0 이상

# 버전 업그레이드 필요 시
nvm install 18
nvm use 18
```

#### 2-3. 저장소 클론

```bash
git clone https://github.com/goos/portfolio.git
cd portfolio
```

---

## 로컬 설정

### 1. package.json 확인

**필수 필드**:

```json
{
  "name": "portfolio",
  "version": "0.1.0",
  "homepage": "https://goos.github.io/portfolio",
  "private": true,
  "scripts": {
    "start": "react-scripts start",
    "build": "react-scripts build",
    "test": "react-scripts test",
    "eject": "react-scripts eject",
    "predeploy": "npm run build",
    "deploy": "gh-pages -d build"
  },
  "devDependencies": {
    "gh-pages": "^6.1.0"
  }
}
```

**확인 사항**:
- [ ] `homepage`: GitHub Pages URL (필수!)
- [ ] `scripts.predeploy`: 배포 전 자동 빌드
- [ ] `scripts.deploy`: gh-pages 배포
- [ ] `devDependencies`: gh-pages 설치

### 2. 앱 라우팅 설정 (HashRouter)

**파일**: `src/App.js`

```javascript
import React, { Suspense } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
// ↑ BrowserRouter 대신 HashRouter 사용

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<ScrollytellingPage />} />
      </Routes>
    </Router>
  );
}

export default App;
```

**왜 HashRouter?**
```
GitHub Pages는 정적 호스팅만 지원합니다.
BrowserRouter는 서버 라우팅이 필요하므로 작동 불가.

HashRouter 방식:
- URL: https://goos.github.io/portfolio/#/
- 장점: 서버 없이 클라이언트에서만 라우팅
- 단점: URL에 # 포함 (SEO 영향 최소)
```

### 3. public/index.html 설정

```html
<!DOCTYPE html>
<html lang="ko">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>포트폴리오 - 정영훈</title>
  </head>
  <body>
    <div id="root"></div>
  </body>
</html>
```

### 4. 의존성 설치

```bash
npm install
```

### 5. 로컬 테스트

```bash
# 개발 서버 실행
npm start
# http://localhost:3000 에서 테스트

# 프로덕션 빌드 생성
npm run build
# build/ 폴더 생성됨

# 빌드된 앱 테스트 (선택사항)
npx serve build
# http://localhost:3000 에서 빌드 확인
```

---

## 자동 배포 (GitHub Actions)

### 1. 워크플로우 파일 설정

**파일**: `.github/workflows/deploy.yml`

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches:
      - main
      - feature/SPEC-SCROLLY-001

jobs:
  deploy:
    runs-on: ubuntu-latest

    strategy:
      matrix:
        node-version: [18.x, 20.x]

    steps:
      - name: Checkout code
        uses: actions/checkout@v3

      - name: Setup Node.js ${{ matrix.node-version }}
        uses: actions/setup-node@v3
        with:
          node-version: ${{ matrix.node-version }}
          cache: npm

      - name: Install dependencies
        run: npm ci

      - name: Run tests
        run: npm test -- --coverage --watchAll=false

      - name: Build application
        run: npm run build

      - name: Deploy to GitHub Pages
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./build
          cname: goos.github.io
```

### 2. 워크플로우 트리거

#### 2-1. 수동 배포 (main 브랜치)

```bash
# main 브랜치로 전환
git checkout main

# 변경사항 커밋
git add .
git commit -m "feat: Update portfolio content"

# main 브랜치에 push
git push origin main

# GitHub Actions 자동 실행 (3-5분 대기)
```

**GitHub에서 확인**:
```
Repository → Actions 탭 → Deploy to GitHub Pages
```

#### 2-2. 기능 브랜치 (feature/SPEC-SCROLLY-001)

```bash
# feature 브랜치에서 작업
git checkout feature/SPEC-SCROLLY-001
git add .
git commit -m "feat: Add new section"
git push origin feature/SPEC-SCROLLY-001

# 워크플로우 실행 (feature도 트리거됨)
```

### 3. 배포 상태 확인

**콘솔 출력 예시**:

```
Run npm ci
✓ Installing dependencies (15s)

Run npm test -- --coverage --watchAll=false
✓ Running 30 test cases
✓ Test coverage: 92%

Run npm run build
✓ Building for production
✓ Bundle size: 285KB (gzip)

Run Deploy to GitHub Pages
✓ Publishing build directory
✓ Published to: https://goos.github.io/portfolio
```

### 4. 실패 시 처리

**배포 실패 원인**:
- ❌ 테스트 실패 (npm test 오류)
- ❌ 빌드 오류 (npm run build 오류)
- ❌ 의존성 오류 (npm ci 실패)

**해결 방법**:

```bash
# 1. 로컬에서 같은 명령 실행
npm ci
npm test
npm run build

# 2. 오류 메시지 확인 및 수정
# 3. 다시 push
git add .
git commit -m "fix: Resolve build errors"
git push origin main
```

---

## 수동 배포

### 1. gh-pages 패키지 설치 확인

```bash
npm list gh-pages
# gh-pages@6.1.0 (설치되어 있는지 확인)

# 없으면 설치
npm install --save-dev gh-pages@6.1.0
```

### 2. 배포 실행

```bash
# 한 번의 명령으로 빌드 + 배포
npm run deploy

# 또는 단계별 실행
npm run build        # 빌드 생성
npm run deploy       # gh-pages 배포
```

**실행 과정**:

```
1. predeploy 스크립트 실행 (npm run build)
   └─ build/ 폴더 생성
   └─ 프로덕션 최적화 번들 생성

2. deploy 스크립트 실행 (gh-pages -d build)
   └─ gh-pages 브랜치 생성/업데이트
   └─ build/* 파일 커밋
   └─ GitHub Pages에 배포

3. 배포 완료
   └─ https://goos.github.io/portfolio 라이브
```

### 3. 배포 확인

```bash
# 로컬에서
git branch -a
# remotes/origin/gh-pages (새로 생성됨)

# 브라우저에서
# https://goos.github.io/portfolio 접속
```

---

## 배포 검증

### 1. 웹사이트 접속 확인

```bash
# 배포 URL 확인
curl -I https://goos.github.io/portfolio
# HTTP/200 OK 응답 확인

# 콘텐츠 확인
curl https://goos.github.io/portfolio | head -20
# HTML 콘텐츠 확인
```

### 2. 라우팅 확인

| URL | 예상 동작 |
|-----|----------|
| `https://goos.github.io/portfolio` | Hero 섹션 표시 |
| `https://goos.github.io/portfolio/#/` | Hero 섹션 표시 |
| 새로고침 | 라우팅 유지 |

### 3. 성능 측정 (Lighthouse)

```bash
# Chrome DevTools에서
1. F12 → Lighthouse 탭
2. Generate report 클릭
3. 점수 확인

목표:
- Performance: 90+
- Accessibility: 95+
- Best Practices: 90+
- SEO: 90+
```

### 4. 리소스 로드 확인

**Chrome DevTools → Network 탭**:

```
파일명           | 크기      | 상태
index.html      | 2KB       | 200 OK
main.*.js       | 58KB      | 200 OK (gzip)
index.*.css     | 5KB       | 200 OK (gzip)
profile.webp    | 120KB     | 200 OK (lazy loaded)
```

### 5. 보안 확인

```bash
# HTTPS 적용 확인
curl -I https://goos.github.io/portfolio
# HTTP/1.1 301 Moved Permanently → HTTPS로 리다이렉트
# HTTP/2 200 OK ✓

# HSTS 헤더 확인
curl -I https://goos.github.io/portfolio | grep -i strict
# Strict-Transport-Security: ... ✓
```

---

## 환경 변수 설정

### 1. .env 파일 생성

**파일**: `.env`

```env
# GitHub Pages
REACT_APP_GITHUB_URL=https://github.com/goos/portfolio

# 빌드 환경
REACT_APP_ENVIRONMENT=production
REACT_APP_VERSION=0.1.0

# API (필요시)
REACT_APP_API_URL=https://api.example.com
```

### 2. package.json에서 사용

```json
{
  "homepage": "https://goos.github.io/portfolio",
  "scripts": {
    "build": "REACT_APP_ENVIRONMENT=production react-scripts build"
  }
}
```

### 3. 코드에서 참조

```javascript
console.log(process.env.REACT_APP_GITHUB_URL);
// https://github.com/goos/portfolio

// 빌드 시에만 사용 가능
// 런타임에는 컴파일되지 않음
```

### 4. 보안 주의사항

**❌ .env에 저장하지 말 것**:
- API 키
- 개인 토큰
- 비밀번호

**✅ GitHub Secrets 사용** (GitHub Actions 내에서):

```yaml
env:
  REACT_APP_SECRET: ${{ secrets.REACT_APP_SECRET }}
```

---

## 문제 해결

### 1. 배포 후 페이지가 보이지 않음

**증상**: 404 Not Found

**원인**:
- GitHub Pages 설정 오류
- gh-pages 브랜치 누락
- 빌드 실패

**해결**:

```bash
# 1. gh-pages 브랜치 확인
git branch -r | grep gh-pages
# remotes/origin/gh-pages 확인

# 2. GitHub Pages 설정 확인
# Repository → Settings → Pages
# Source: Deploy from a branch
# Branch: gh-pages / root

# 3. 수동 배포 재실행
npm run deploy
```

### 2. CSS/JS 리소스 404 오류

**증상**: 스타일 깨짐, 기능 작동 안 함

**원인**: 경로 오류 (절대 경로 vs 상대 경로)

**해결**:

```javascript
// ❌ 잘못된 경로
<link rel="stylesheet" href="/style.css" />
<script src="/app.js"></script>

// ✅ 올바른 경로 (Create React App이 자동 처리)
import './style.css';
import App from './app';

// public/ 파일 참조
<img src="%PUBLIC_URL%/logo.png" />
```

### 3. 새로고침 후 페이지 없음

**증상**: `/#/about` 새로고침 → 404

**원인**: BrowserRouter 사용 (GitHub Pages는 클라이언트 라우팅 미지원)

**해결**: HashRouter 사용 확인

```javascript
// ✅ 올바른 설정
import { HashRouter as Router } from 'react-router-dom';

// URL: /#/about (항상 인덱스.html로 라우팅)
```

### 4. 배포 시간이 너무 오래 걸림

**증상**: 10분 이상 배포 진행

**원인**:
- 의존성 캐시 미사용
- 테스트 시간 초과
- 빌드 최적화 부족

**해결**:

```yaml
# .github/workflows/deploy.yml
- name: Setup Node.js
  uses: actions/setup-node@v3
  with:
    node-version: 18.x
    cache: npm  # ← npm 캐시 활성화 (3분 단축)

# 테스트 타임아웃 설정
- name: Run tests
  run: npm test -- --timeout=30000 --watchAll=false
```

### 5. 라이브 배포와 로컬 다름

**증상**: 로컬에서는 정상, 배포 후 오류

**원인**:
- 환경 변수 차이
- 패키지 버전 차이
- 캐시 문제

**해결**:

```bash
# 1. 로컬에서 프로덕션 빌드로 테스트
npm run build
npx serve build
# http://localhost:3000 에서 확인

# 2. 캐시 삭제 후 재배포
rm -rf build node_modules
npm install
npm run deploy

# 3. 브라우저 캐시 삭제
Ctrl+Shift+Delete (Windows)
Cmd+Shift+Delete (Mac)
```

### 6. GitHub Actions 워크플로우 실패

**증상**: GitHub Actions 탭에서 빨간 ❌

**로그 확인**:

```
Repository → Actions → Deploy to GitHub Pages
→ 최신 실행 항목 클릭
→ 실패한 단계 확인
→ 로그 메시지 분석
```

**일반적인 오류**:

```
Error: npm ERR! 404 Not Found
→ 네트워크 불안정, 재실행

Error: npm test failed
→ 로컬에서 npm test 실행 후 수정

Error: Cannot find module
→ package.json 의존성 재확인
```

**재시도**:

```bash
# GitHub UI에서
Actions → Deploy to GitHub Pages → Re-run jobs
```

### 7. 포트 충돌

**증상**: `npm start` 시 포트 3000 이미 사용 중

**해결**:

```bash
# 포트 확인
lsof -i :3000

# 프로세스 종료
kill -9 <PID>

# 또는 다른 포트 사용
PORT=3001 npm start
```

---

## 배포 체크리스트

### 배포 전 확인사항

- [ ] 코드 리뷰 완료
- [ ] 모든 테스트 통과 (`npm test`)
- [ ] 로컬 빌드 성공 (`npm run build`)
- [ ] 프로덕션 빌드 테스트 (`npx serve build`)
- [ ] 환경 변수 설정 확인 (`.env`)
- [ ] package.json 버전 업데이트
- [ ] CHANGELOG.md 업데이트
- [ ] Git 커밋 정리

### 배포 후 확인사항

- [ ] GitHub Actions 워크플로우 성공
- [ ] 라이브 사이트 접속 확인
- [ ] 라우팅 정상 작동 (새로고침)
- [ ] 스타일 적용 확인
- [ ] JavaScript 실행 확인
- [ ] 이미지 로드 확인
- [ ] 성능 측정 (Lighthouse)
- [ ] 모바일 반응형 확인
- [ ] 접근성 검증 (스크린 리더 테스트)
- [ ] 크로스 브라우저 테스트 (Chrome, Firefox, Safari, Edge)

---

## 자동 배포 흐름

### 주간 배포 일정

```
월요일 - 코드 검토 및 병합
화요일 - feature 테스트
수요일 - 배포 준비 (main 브랜치)
목요일 - 자동 배포 (GitHub Actions)
금요일 - 모니터링 및 핫픽스
```

### 긴급 핫픽스 배포

```bash
# 1. main 브랜치 최신 상태 확인
git checkout main
git pull origin main

# 2. 긴급 수정
# 파일 수정...

# 3. 빠른 테스트
npm test -- --testNamePattern="critical"

# 4. 배포
git add .
git commit -m "hotfix: Critical bug fix"
git push origin main

# 5. GitHub Actions 모니터링 (3분 대기)
# Repository → Actions 탭 확인
```

---

## 참고 자료

### 공식 문서
- [GitHub Pages 문서](https://docs.github.com/en/pages)
- [GitHub Actions 문서](https://docs.github.com/en/actions)
- [gh-pages 패키지](https://github.com/tschaub/gh-pages)
- [Create React App 배포](https://create-react-app.dev/deployment/)

### 트러블슈팅
- [GitHub Pages 문제 해결](https://docs.github.com/en/pages/getting-started-with-github-pages/about-github-pages)
- [GitHub Actions 로그](https://docs.github.com/en/actions/monitoring-and-troubleshooting-workflows)

### 성능 최적화
- [Web Vitals](https://web.dev/vitals/)
- [Lighthouse 보고서](https://developers.google.com/web/tools/lighthouse)

---

**최종 업데이트**: 2025-11-04
**유지보수자**: doc-syncer
**TAG**: @DOC:SCROLLY-001-DEPLOY
**상태**: ✅ 완성
