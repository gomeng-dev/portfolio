# Portfolio 프로젝트 기술 문서
<!-- @DOC:TECH-001 -->

**프로젝트명:** Portfolio
**버전:** v0.1.0
**문서 타입:** 기술 스택 및 품질 정책
**작성일:** 2025-11-04
**작성자:** project-manager
**언어:** 한국어

---

## TECHNOLOGY STACK
<!-- @SPEC:STACK-001 -->

### 핵심 기술 스택

**프론트엔드 프레임워크:**
- **Vite**: v5.0+ (빌드 도구 및 개발 서버)
  - 선정 이유: 빠른 HMR, 최적화된 프로덕션 빌드, ESM 기반
- **React**: v18.2+ (UI 라이브러리)
  - 선정 이유: 컴포넌트 기반 설계, 풍부한 생태계, 익숙한 개발 경험
- **TypeScript**: v5.0+ (타입 시스템)
  - 선정 이유: 타입 안정성, IDE 지원 향상, 유지보수성

**UI 프레임워크:**
- **Tailwind CSS**: v3.4+ (유틸리티 CSS)
  - 선정 이유: 빠른 스타일링, 일관된 디자인 시스템, 작은 번들 크기
  - 설정: JIT 모드, 커스텀 컬러 팔레트, 다크모드 지원

**애니메이션:**
- **Framer Motion**: v11.0+ (애니메이션 라이브러리)
  - 선정 이유: 선언적 API, 스크롤 애니메이션 지원, 성능 최적화
  - 주요 기능: `motion` 컴포넌트, `useScroll`, `useTransform`, `AnimatePresence`

**라우팅:**
- **React Router**: v6.22+ (클라이언트 라우팅)
  - 선정 이유: SPA 표준, 동적 라우팅, Lazy Loading 지원

**상태 관리:**
- **React Context API**: 테마, 전역 UI 상태 (초기 단계)
- **향후 고려**: Zustand (확장 시), React Query (서버 상태)

---

## DEVELOPMENT TOOLS
<!-- @SPEC:DEVTOOLS-001 -->

### 개발 환경 및 도구

**패키지 매니저:**
- **npm**: v10.0+ (기본 패키지 매니저)
  - 대안 고려: pnpm (더 빠른 설치), yarn (모노레포 지원)

**코드 품질:**
- **ESLint**: v8.57+ (정적 분석)
  - 설정: `eslint-config-react-app` 기반
  - 플러그인: `eslint-plugin-react-hooks`, `eslint-plugin-a11y`
- **Prettier**: v3.2+ (코드 포맷팅)
  - 설정: `.prettierrc` (세미콜론, 싱글 쿼트, 120자 제한)
- **Husky**: v9.0+ (Git Hooks)
  - `pre-commit`: ESLint + Prettier 자동 실행
  - `pre-push`: 타입 체크 (`tsc --noEmit`)

**타입 체크:**
- **TypeScript Compiler**: `tsc` (빌드 전 타입 검증)
- **VS Code TypeScript**: IntelliSense 및 실시간 에러 표시

**버전 관리:**
- **Git**: v2.40+
- **GitHub**: 소스 코드 저장소
- **Conventional Commits**: 커밋 메시지 규칙 (`feat:`, `fix:`, `docs:` 등)

---

## TESTING STRATEGY
<!-- @SPEC:TESTING-001 -->

### 테스트 전략 및 도구

**테스트 프레임워크:**
- **Vitest**: v1.3+ (단위 테스트)
  - 선정 이유: Vite 네이티브 지원, Jest 호환 API, 빠른 실행 속도
- **React Testing Library**: v14.2+ (컴포넌트 테스트)
  - 선정 이유: 사용자 중심 테스트, 접근성 강조, React 공식 권장

**테스트 커버리지 목표:**
- **단위 테스트**: 재사용 컴포넌트 (`components/common/`) 80% 이상
- **통합 테스트**: 주요 페이지 (`Home`, `About`) 핵심 시나리오
- **E2E 테스트**: 향후 Playwright 도입 고려 (네비게이션, 폼 제출)

**테스트 전략:**
1. **컴포넌트 단위 테스트**:
   - Props 변화에 따른 렌더링 확인
   - 이벤트 핸들러 동작 검증
   - 접근성 속성 검증 (ARIA, role)

2. **스냅샷 테스트** (최소화):
   - UI 변경 추적용, 과도한 사용 지양

3. **시각적 회귀 테스트** (향후):
   - Chromatic 또는 Percy 도입 고려

**테스트 실행:**
```bash
npm run test          # 단위 테스트 실행
npm run test:watch    # Watch 모드
npm run test:coverage # 커버리지 리포트
```

---

## BUILD & DEPLOYMENT
<!-- @SPEC:BUILD-001 -->

### 빌드 및 배포 프로세스

**빌드 도구:** Vite
**빌드 설정:**

```typescript
// vite.config.ts
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',
    sourcemap: false, // 프로덕션에서는 비활성화
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom'],
          'router': ['react-router-dom'],
          'animation': ['framer-motion']
        }
      }
    }
  },
  optimizeDeps: {
    include: ['react', 'react-dom', 'framer-motion']
  }
});
```

**빌드 최적화:**
- **Code Splitting**: 라이브러리별 청크 분리 (vendor, router, animation)
- **Tree Shaking**: 사용하지 않는 코드 제거
- **Minification**: Terser (JS), cssnano (CSS)
- **Asset Hashing**: 캐시 무효화를 위한 파일명 해싱

**배포 환경:**

**1. 개발 환경 (Local)**
```bash
npm run dev
# → http://localhost:5173
```

**2. 프로덕션 환경 (GitHub Pages)**

**배포 프로세스:**
1. 로컬에서 `npm run build` → `/dist` 생성
2. GitHub에 코드 푸시 (main 브랜치)
3. GitHub Actions 자동 실행:
   - 의존성 설치 (`npm ci`)
   - 프로덕션 빌드 (`npm run build`)
   - gh-pages 브랜치에 배포
4. GitHub Pages에서 자동 호스팅 (HTTPS 자동 적용)

**CI/CD 파이프라인:**
```yaml
# .github/workflows/deploy.yml
name: Deploy to GitHub Pages
on:
  push:
    branches: [main]
  pull_request:
    branches: [main]
jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    permissions:
      contents: write
    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 18
          cache: 'npm'

      - name: Install dependencies
        run: npm ci

      - name: Run tests
        run: npm run test

      - name: Build
        run: npm run build

      - name: Deploy to GitHub Pages
        if: github.ref == 'refs/heads/main'
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
          cname: portfolio.example.com  # 커스텀 도메인 (선택사항)
```

**배포 설정:**
- **Repository Settings**: Settings → Pages → Source: gh-pages 브랜치
- **Base Path**: Vite 설정에서 `base: '/repository-name/'` (필요 시)
- **Custom Domain**: CNAME 파일 추가 (선택사항)

---

## QUALITY ASSURANCE
<!-- @SPEC:QUALITY-001 -->

### 품질 보증 정책

**TRUST 5 원칙 적용:**

**1. Test First (테스트 우선)**
- 주요 컴포넌트는 테스트와 함께 작성
- 버그 수정 시 재현 테스트 먼저 작성
- 커버리지 80% 목표 (재사용 컴포넌트)

**2. Readable (가독성)**
- TypeScript 타입 명시로 코드 의도 명확화
- 컴포넌트명, 변수명은 명확하게 (예: `HeroSection`, `SkillCard`)
- 복잡한 로직은 주석 또는 별도 유틸 함수로 분리
- Prettier로 일관된 코드 스타일

**3. Unified (통일성)**
- Tailwind CSS로 디자인 시스템 통일
- 컴포넌트 구조 규칙 준수 (`pages/`, `components/common/`)
- Git 커밋 메시지 규칙 (Conventional Commits)
- 네이밍 컨벤션: PascalCase (컴포넌트), camelCase (함수/변수)

**4. Secured (보안)**
- `.env` 파일 Git 제외, 환경 변수로 민감 정보 관리
- HTTPS 적용 (Let's Encrypt)
- CSP (Content Security Policy) 헤더 설정
- 의존성 보안 점검 (`npm audit`)
- XSS 방지: React의 자동 이스케이프 활용

**5. Trackable (추적 가능)**
- Git 커밋 단위: 기능별 작은 단위
- 브랜치 전략: `main` (프로덕션), `develop` (개발), `feature/*` (기능)
- 변경 이력: `CHANGELOG.md` 유지
- 이슈 트래킹: GitHub Issues (버그, 기능 요청)

**코드 리뷰:**
- 1인 개발이므로 self-review 원칙
- PR 템플릿 활용 (체크리스트: 테스트 통과, 접근성 확인, 성능 측정)

---

## PERFORMANCE REQUIREMENTS
<!-- @SPEC:PERFORMANCE-001 -->

### 성능 요구사항

**목표 지표 (Lighthouse):**

| 항목 | 목표 | 측정 방법 |
|------|------|----------|
| **Performance** | 90+ | Lighthouse Audit |
| **Accessibility** | 95+ | Lighthouse Audit |
| **Best Practices** | 90+ | Lighthouse Audit |
| **SEO** | 90+ | Lighthouse Audit |

**Core Web Vitals:**

| 지표 | 목표 | 설명 |
|------|------|------|
| **LCP (Largest Contentful Paint)** | ≤ 2.5s | 최대 콘텐츠 렌더링 시간 |
| **FID (First Input Delay)** | ≤ 100ms | 최초 입력 지연 시간 |
| **CLS (Cumulative Layout Shift)** | ≤ 0.1 | 누적 레이아웃 이동 |

**최적화 체크리스트:**
- [x] Vite 프로덕션 빌드 최적화 (minify, tree-shake)
- [x] Code Splitting (React.lazy, 라이브러리별 청크)
- [x] 이미지 최적화 (WebP, lazy loading, srcset)
- [x] 폰트 최적화 (WOFF2, preconnect, font-display: swap)
- [x] CSS 최적화 (Tailwind PurgeCSS, Critical CSS)
- [x] 애니메이션 성능 (transform/opacity, GPU 가속)
- [x] Lighthouse CI (향후 자동화)

**성능 모니터링:**
- **개발 단계**: Chrome DevTools Performance 탭
- **배포 후**: Google Analytics (페이지 로드 시간), Real User Monitoring (RUM) 고려

---

## ACCESSIBILITY REQUIREMENTS
<!-- @SPEC:A11Y-002 -->

### 웹 접근성 요구사항

**준수 표준:** WCAG 2.1 Level AA

**핵심 체크리스트:**

**1. 지각 가능 (Perceivable)**
- [x] 모든 이미지에 `alt` 텍스트
- [x] 텍스트/배경 대비율 4.5:1 이상
- [x] 색상만으로 정보 전달하지 않기
- [x] 동영상/오디오 자막 제공 (해당 시)

**2. 운용 가능 (Operable)**
- [x] 모든 기능 키보드로 접근 가능
- [x] Focus 순서 논리적 (Tab 키)
- [x] Focus 스타일 명확 표시
- [x] Skip to Content 링크
- [x] 애니메이션 일시정지 옵션 (`prefers-reduced-motion`)

**3. 이해 가능 (Understandable)**
- [x] 명확한 페이지 제목 (`<title>`)
- [x] 에러 메시지 명확하게 제시 (폼 검증 시)
- [x] 예측 가능한 네비게이션
- [x] 언어 속성 설정 (`<html lang="ko">`)

**4. 견고성 (Robust)**
- [x] 시맨틱 HTML 사용
- [x] ARIA 속성 적절히 활용
- [x] 유효한 HTML (W3C Validator)
- [x] 스크린리더 호환성 (NVDA, JAWS 테스트)

**접근성 테스트 도구:**
- axe DevTools (Chrome Extension)
- Lighthouse Accessibility Audit
- WAVE (WebAIM)
- 키보드 네비게이션 수동 테스트
- 스크린리더 테스트 (NVDA - Windows, VoiceOver - macOS)

---

## SECURITY REQUIREMENTS
<!-- @SPEC:SECURITY-002 -->

### 보안 요구사항

**보안 체크리스트:**

**1. 전송 보안**
- [x] HTTPS 적용 (Let's Encrypt SSL 인증서)
- [x] HTTP → HTTPS 리다이렉트
- [x] Strict-Transport-Security 헤더

**2. 콘텐츠 보안**
- [x] Content Security Policy (CSP) 헤더
  ```
  default-src 'self';
  script-src 'self' 'unsafe-inline' https://www.googletagmanager.com;
  style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;
  img-src 'self' data: https:;
  font-src 'self' https://fonts.gstatic.com;
  ```
- [x] X-Content-Type-Options: nosniff
- [x] X-Frame-Options: DENY (클릭재킹 방지)
- [x] X-XSS-Protection: 1; mode=block

**3. 의존성 보안**
- [x] `npm audit` 정기 실행 (주 1회)
- [x] Dependabot 알림 활성화 (GitHub)
- [x] 취약점 발견 시 즉시 패치

**4. 환경 변수 관리**
- [x] `.env` 파일 Git 제외 (`.gitignore`)
- [x] 프로덕션 환경 변수는 Docker secrets 또는 Synology 환경 변수
- [x] API 키 노출 방지 (프론트엔드에서 사용 금지)

**5. CORS 정책**
- [x] 현재는 정적 사이트이므로 CORS 이슈 없음
- [x] 향후 API 연동 시 명확한 Origin 허용 목록

**보안 모니터링:**
- GitHub Security Alerts
- npm audit 자동화 (CI/CD)

---

## TECHNICAL CONSTRAINTS
<!-- @SPEC:CONSTRAINT-002 -->

### 기술적 제약사항

**브라우저 지원:**
- **데스크톱**: Chrome 90+, Firefox 88+, Safari 14+, Edge 90+
- **모바일**: iOS Safari 14+, Android Chrome 90+
- **제외**: Internet Explorer 11 (EOL)

**디바이스 지원:**
- **화면 크기**: 320px (iPhone SE) ~ 2560px (4K 모니터)
- **터치**: 터치 디바이스 및 마우스 모두 지원
- **네트워크**: 3G 이상 (모바일 최적화)

**환경:**
- **Node.js**: v18.0+ (LTS)
- **GitHub Pages**: 정적 사이트 호스팅
- **GitHub Actions**: CI/CD 워크플로우 실행

**라이선스:**
- 모든 오픈소스 라이브러리는 MIT 또는 Apache 2.0 라이선스
- 이미지/폰트: 상업적 사용 가능 라이선스 확인 필수

---

## TOOLCHAIN
<!-- @SPEC:TOOLCHAIN-001 -->

### 개발 도구 체인

**IDE/에디터:**
- **Visual Studio Code** (권장)
  - 확장: ESLint, Prettier, Tailwind CSS IntelliSense, vscode-styled-components
  - 설정: `.vscode/settings.json` (포맷팅 자동화)

**브라우저 개발 도구:**
- Chrome DevTools (Performance, Network, Accessibility)
- React Developer Tools (컴포넌트 트리, 프로파일링)
- Redux DevTools (향후 상태 관리 도입 시)

**디자인 도구:**
- Figma (UI/UX 디자인 및 프로토타입)
- Excalidraw (아키텍처 다이어그램)

**분석 도구:**
- Lighthouse (성능, 접근성, SEO 분석)
- Bundle Analyzer (번들 크기 분석)
- axe DevTools (접근성 자동 검사)

**협업 도구:**
- GitHub (소스 코드, 이슈 트래킹)
- Git (버전 관리)
- Conventional Commits (커밋 메시지 규칙)

---

## OPERATIONS & MONITORING
<!-- @SPEC:OPERATIONS-001 -->

### 운영 및 모니터링

**로깅:**
- **개발 환경**: `console.log`, React DevTools
- **프로덕션**: 최소화 (에러만 로깅)
- **에러 트래킹**: 향후 Sentry 도입 고려

**모니터링:**
- **성능**: Google Analytics (페이지뷰, 체류 시간, 이탈률)
- **업타임**: UptimeRobot (사이트 다운 알림)
- **에러**: 브라우저 Console 에러 수집 (향후 Sentry)

**백업:**
- **소스 코드**: GitHub (자동 백업)
- **배포 이력**: gh-pages 브랜치의 커밋 히스토리
- **배포 롤백**: 이전 GitHub Actions 워크플로우 재실행 또는 gh-pages 브랜치 revert

**인시던트 대응:**
- **우선순위**:
  - P0 (긴급): 사이트 다운, 보안 취약점
  - P1 (높음): 주요 기능 오류, 성능 저하
  - P2 (중간): UI 버그, 접근성 이슈
  - P3 (낮음): 개선 사항, 마이너 버그

**배포 롤백 계획:**
1. gh-pages 브랜치에서 이전 커밋으로 revert
2. Git에서 main 브랜치를 이전 커밋으로 revert 후 재배포
3. 긴급 핫픽스 브랜치 생성 및 배포 (GitHub Actions 자동 실행)

---

## INCIDENT RESPONSE
<!-- @SPEC:INCIDENT-001 -->

### 장애 대응 프로세스

**장애 감지:**
- UptimeRobot 알림 (사이트 다운)
- 사용자 피드백 (이메일, GitHub Issue)
- 수동 모니터링 (주기적 점검)

**대응 절차:**
1. **확인**: 장애 내용 파악 (로그, 브라우저 콘솔)
2. **분류**: 우선순위 결정 (P0~P3)
3. **격리**: 영향 범위 최소화 (필요 시 기능 비활성화)
4. **수정**: 핫픽스 적용 또는 롤백
5. **검증**: 수정 후 정상 동작 확인
6. **문서화**: 장애 보고서 작성 (원인, 대응, 재발 방지책)

**평균 복구 시간 (MTTR) 목표:**
- P0 (긴급): 1시간 이내
- P1 (높음): 4시간 이내
- P2 (중간): 1일 이내
- P3 (낮음): 1주 이내

**재발 방지:**
- 장애 원인 분석 (Root Cause Analysis)
- 테스트 케이스 추가
- 모니터링 개선

---

## DEPENDENCIES
<!-- @SPEC:DEPENDENCIES-001 -->

### 주요 의존성 목록

**프로덕션 의존성:**

```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "react-router-dom": "^6.22.0",
  "framer-motion": "^11.0.0",
  "tailwindcss": "^3.4.0"
}
```

**개발 의존성:**

```json
{
  "@vitejs/plugin-react": "^4.2.0",
  "vite": "^5.0.0",
  "typescript": "^5.0.0",
  "eslint": "^8.57.0",
  "prettier": "^3.2.0",
  "vitest": "^1.3.0",
  "@testing-library/react": "^14.2.0",
  "husky": "^9.0.0",
  "autoprefixer": "^10.4.0",
  "postcss": "^8.4.0"
}
```

**의존성 관리 정책:**
- **버전 고정**: Major 버전만 ^ 사용 (예: `^18.2.0`)
- **업데이트 주기**: 월 1회 점검, 보안 패치는 즉시 적용
- **Lockfile**: `package-lock.json` Git 커밋 (재현 가능성)
- **Audit**: `npm audit` 주 1회 실행

---

## HISTORY
<!-- @DOC:HISTORY-003 -->

### 변경 이력

**v0.1.1 (2025-11-04)**
- 배포 프로세스 변경: Docker + Synology NAS → GitHub Pages
  - GitHub Actions 워크플로우 상세 정의
  - 배포 롤백 전략 업데이트
  - Docker 관련 의존성 제거
  - 환경 제약사항 업데이트

**v0.1.0 (2025-11-04)**
- 초기 tech.md 문서 생성
- 기술 스택 선정 및 근거 작성:
  - Vite + React + TypeScript (프론트엔드)
  - Tailwind CSS (UI 프레임워크)
  - Framer Motion (애니메이션)
  - React Router v6 (라우팅)
- 개발 도구 및 테스트 전략 수립
- 초기 빌드 및 배포 프로세스 정의 (Docker + Synology NAS)
- TRUST 5 원칙 기반 품질 정책 수립
- 성능, 접근성, 보안 요구사항 작성
- 운영 및 인시던트 대응 계획 수립
- 의존성 관리 정책 정의

---

## REFERENCES
<!-- @DOC:REFERENCE-003 -->

### 관련 문서 및 링크

**관련 문서:**
- `.moai/project/product.md` - 비즈니스 요구사항
- `.moai/project/structure.md` - 시스템 아키텍처

**기술 문서:**
- [Vite 공식 문서](https://vitejs.dev/)
- [React 공식 문서](https://react.dev/)
- [TypeScript 핸드북](https://www.typescriptlang.org/docs/)
- [Tailwind CSS 문서](https://tailwindcss.com/)
- [Framer Motion API](https://www.framer.com/motion/)
- [Vitest 문서](https://vitest.dev/)

**품질 가이드:**
- [TRUST 5 원칙](https://adk.mo.ai.kr/) (MoAI-ADK)
- [WCAG 2.1 가이드라인](https://www.w3.org/WAI/WCAG21/quickref/)
- [Web.dev Performance](https://web.dev/performance/)

**보안 가이드:**
- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [Content Security Policy](https://developer.mozilla.org/en-US/docs/Web/HTTP/CSP)

---

**문서 상태:** ✅ 초기 작성 완료
**다음 단계:** config.json 업데이트 (conversation_language: ko)
**승인 필요:** 프로젝트 오너 검토 후 확정
