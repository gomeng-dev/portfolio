# Portfolio 프로젝트 구조 문서
<!-- @DOC:STRUCTURE-001 -->

**프로젝트명:** Portfolio
**버전:** v0.1.0
**문서 타입:** 시스템 아키텍처 및 설계
**작성일:** 2025-11-04
**작성자:** project-manager
**언어:** 한국어

---

## ARCHITECTURE OVERVIEW
<!-- @DOC:ARCH-001 -->

### 전체 아키텍처

**아키텍처 타입:** Single Page Application (SPA)
**프레임워크:** Vite + React
**렌더링 전략:** Client-Side Rendering (CSR)
**배포 전략:** Static Site (GitHub Pages)

```
┌─────────────────────────────────────────┐
│         Client Browser                   │
│  ┌─────────────────────────────────┐   │
│  │   React Application              │   │
│  │  ├─ Home (Scroll Storytelling)  │   │
│  │  ├─ About (Skills & Tech)       │   │
│  │  └─ (Future: Projects Detail)   │   │
│  └─────────────────────────────────┘   │
└─────────────────────────────────────────┘
              ↓ HTTPS
┌─────────────────────────────────────────┐
│       GitHub Pages                      │
│  ┌─────────────────────────────────┐   │
│  │   Static Hosting                │   │
│  │   └─ /dist (Production Build)   │   │
│  │   ✓ Free HTTPS (github.io)      │   │
│  │   ✓ CDN (Global Distribution)   │   │
│  └─────────────────────────────────┘   │
└─────────────────────────────────────────┘
```

**아키텍처 설계 원칙:**
1. **단순성**: 백엔드 없이 정적 호스팅으로 유지보수 부담 최소화
2. **성능**: Vite의 빠른 빌드와 번들 최적화
3. **확장성**: 컴포넌트 기반 설계로 향후 페이지 추가 용이
4. **접근성**: 웹 표준 준수 및 시맨틱 HTML

---

## PAGE STRUCTURE
<!-- @SPEC:PAGE-001 -->

### 페이지 구성

**주요 페이지:**

**1. Home (메인 페이지)**
- **경로:** `/`
- **목적:** 스크롤리텔링을 통한 첫인상 및 핵심 역량 전달
- **주요 섹션:**
  - Hero Section: 환영 메시지 + CTA
  - Skills Showcase: 스크롤 애니메이션으로 기술 스택 시각화
  - Projects Highlight: 주요 프로젝트 3-5개 하이라이트
  - Contact Section: 이메일/GitHub/LinkedIn 링크
- **스크롤 인터랙션:**
  - 패럴렉스 배경 효과
  - Fade-in/Slide-in 애니메이션 (Framer Motion)
  - 스크롤 진행률에 따른 요소 등장

**2. About (상세 정보 페이지)**
- **경로:** `/about`
- **목적:** 기술/스킷 상세 요약 및 커리어 히스토리
- **주요 섹션:**
  - Profile: 간단한 자기소개 및 사진
  - Tech Stack: 카테고리별 기술 스택 (Frontend, Backend, DevOps 등)
  - Experience Timeline: 프로젝트 및 업무 경험 타임라인
  - Education & Certifications: 학력 및 자격증
- **인터랙션:**
  - 탭 또는 아코디언 UI로 정보 정리
  - 기술 아이콘 호버 효과

**(향후 확장 계획)**
- Projects Detail: 개별 프로젝트 상세 페이지 (`/projects/:id`)
- Blog: 기술 블로그 섹션 (선택사항)

---

## COMPONENT ARCHITECTURE
<!-- @SPEC:COMPONENT-001 -->

### 컴포넌트 설계

**컴포넌트 계층 구조:**

```
src/
├─ App.tsx (Root Component)
│  ├─ Router (React Router v6)
│  ├─ Layout/
│  │  ├─ Header (Navigation)
│  │  ├─ Footer
│  │  └─ ScrollToTop
│  └─ Pages/
│     ├─ Home/
│     │  ├─ HeroSection
│     │  ├─ SkillsShowcase
│     │  ├─ ProjectsHighlight
│     │  └─ ContactSection
│     └─ About/
│        ├─ ProfileSection
│        ├─ TechStackSection
│        ├─ ExperienceTimeline
│        └─ EducationSection
├─ components/ (재사용 컴포넌트)
│  ├─ common/
│  │  ├─ Button
│  │  ├─ Card
│  │  ├─ Badge
│  │  └─ Icon
│  ├─ animation/
│  │  ├─ FadeIn (Framer Motion wrapper)
│  │  ├─ SlideIn
│  │  ├─ ParallaxSection
│  │  └─ ScrollProgress
│  └─ layout/
│     ├─ Container
│     ├─ Section
│     └─ Grid
```

**컴포넌트 설계 원칙:**
1. **재사용성**: 공통 UI는 `components/common/`에 분리
2. **단일 책임**: 각 컴포넌트는 하나의 명확한 역할
3. **Prop 타입 안정성**: TypeScript로 타입 정의
4. **접근성**: ARIA 속성 및 키보드 네비게이션 지원

---

## ROUTING STRATEGY
<!-- @SPEC:ROUTING-001 -->

### 라우팅 설계

**라우팅 라이브러리:** React Router v6

**라우트 정의:**

```typescript
// src/routes.tsx
const routes = [
  {
    path: "/",
    element: <Home />,
    title: "Home - Portfolio"
  },
  {
    path: "/about",
    element: <About />,
    title: "About - Portfolio"
  },
  // 향후 확장
  {
    path: "/projects/:id",
    element: <ProjectDetail />,
    title: "Project - Portfolio"
  },
  {
    path: "*",
    element: <NotFound />,
    title: "404 - Portfolio"
  }
];
```

**라우팅 전략:**
- **Hash Router vs. Browser Router**: Browser Router 사용 (깔끔한 URL)
- **Scroll Restoration**: 페이지 전환 시 스크롤 위치 초기화
- **동적 Title 변경**: 각 페이지별 `<title>` 태그 업데이트 (SEO)
- **Lazy Loading**: 향후 프로젝트 상세 페이지는 code splitting 적용

---

## STATE MANAGEMENT
<!-- @SPEC:STATE-001 -->

### 상태 관리 전략

**초기 단계 (v0.1.0):**
- **전역 상태 라이브러리 불필요**: 페이지 간 공유할 상태가 적음
- **React Context API**: 다크모드 토글 등 간단한 전역 상태
- **Local State**: 각 컴포넌트 내부 상태 관리 (useState, useReducer)

**상태 관리 카테고리:**
1. **UI 상태**: 모달 열림/닫힘, 탭 선택, 애니메이션 트리거
2. **테마 상태**: 다크모드/라이트모드 (localStorage 동기화)
3. **스크롤 상태**: 현재 스크롤 위치, 섹션 진입 여부

**향후 확장 시 고려사항:**
- 프로젝트 데이터가 많아지면 Context API 또는 Zustand 도입
- 서버 데이터 페칭 필요 시 React Query 고려

---

## DATA FLOW
<!-- @SPEC:DATAFLOW-001 -->

### 데이터 흐름

**데이터 소스:**
1. **정적 JSON 파일** (초기 단계)
   - `src/data/skills.json`: 기술 스택 목록
   - `src/data/projects.json`: 프로젝트 정보
   - `src/data/experience.json`: 경력 타임라인
   - 빌드 시 번들에 포함

2. **환경 변수** (.env)
   - `VITE_EMAIL`: 이메일 주소
   - `VITE_GITHUB_URL`: GitHub 프로필 URL
   - `VITE_LINKEDIN_URL`: LinkedIn 프로필 URL

**데이터 흐름 예시:**

```
skills.json (Static)
    ↓ import
SkillsShowcase Component
    ↓ props
SkillCard Component (map)
    ↓ render
UI (Framer Motion Animation)
```

**향후 CMS 연동 시:**
- Headless CMS (Contentful, Strapi 등)
- API 호출로 동적 데이터 로딩
- SSG (Static Site Generation) 고려 (Vite + prerender)

---

## ANIMATION ARCHITECTURE
<!-- @SPEC:ANIMATION-001 -->

### 애니메이션 설계

**애니메이션 라이브러리:** Framer Motion

**애니메이션 카테고리:**

**1. 스크롤 기반 애니메이션**
- **useScroll Hook**: 스크롤 진행률 추적
- **useTransform**: 스크롤 위치를 애니메이션 값으로 변환
- **패럴렉스 효과**: 배경 이미지/요소의 스크롤 속도 차이

**2. 엘리먼트 등장 애니메이션**
- **Fade In**: 투명도 0 → 1
- **Slide In**: 아래/옆에서 슬라이드
- **Scale Up**: 크기 0.8 → 1
- **Stagger**: 여러 요소 순차적 등장

**3. 인터랙티브 애니메이션**
- **Hover**: 카드/버튼 호버 효과
- **Tap**: 클릭 시 스케일 변화
- **Drag**: 드래그 가능한 요소 (선택사항)

**애니메이션 성능 최적화:**
- **GPU 가속**: `transform`, `opacity` 속성 우선 사용
- **will-change**: 중요 애니메이션에 CSS 힌트
- **IntersectionObserver**: 뷰포트 진입 시에만 애니메이션 트리거
- **reduced-motion**: 사용자 설정 존중 (`@media (prefers-reduced-motion)`)

---

## RESPONSIVE DESIGN
<!-- @SPEC:RESPONSIVE-001 -->

### 반응형 디자인 전략

**브레이크포인트 (Tailwind CSS 기본값):**

```css
/* Mobile First Approach */
/* xs: 0-640px (mobile) */
/* sm: 640px (large mobile) */
/* md: 768px (tablet) */
/* lg: 1024px (laptop) */
/* xl: 1280px (desktop) */
/* 2xl: 1536px (large desktop) */
```

**레이아웃 전략:**
1. **모바일 우선**: 기본 스타일은 모바일 기준
2. **Flex/Grid**: Tailwind의 flex, grid 유틸리티 활용
3. **타이포그래피**: 디바이스별 폰트 크기 조정
4. **이미지**: `<picture>` 태그 또는 srcset으로 최적화

**디바이스별 UX 고려사항:**
- **모바일**: 햄버거 메뉴, 세로 스크롤 최적화, 터치 타겟 크기 44px 이상
- **태블릿**: 2단 그리드 레이아웃, 가로/세로 모두 대응
- **데스크톱**: 3-4단 그리드, 마우스 호버 효과, 넓은 여백

---

## ACCESSIBILITY ARCHITECTURE
<!-- @SPEC:A11Y-001 -->

### 웹 접근성 설계

**준수 기준:** WCAG 2.1 Level AA

**핵심 전략:**

**1. 시맨틱 HTML**
- `<header>`, `<main>`, `<footer>`, `<nav>`, `<section>`, `<article>` 활용
- `<h1>`~`<h6>` 계층 구조 준수
- `<button>` vs `<a>` 명확한 구분

**2. 키보드 네비게이션**
- 모든 인터랙티브 요소 Tab 키로 접근 가능
- Focus 스타일 명확하게 표시 (outline 제거 금지)
- Skip to Content 링크 제공

**3. ARIA 속성**
- `aria-label`: 아이콘 버튼, 이미지 링크
- `aria-labelledby`, `aria-describedby`: 복잡한 위젯
- `role`: 커스텀 컴포넌트에 역할 명시

**4. 색상 대비**
- 텍스트/배경 대비율 4.5:1 이상 (일반 텍스트)
- 대비율 3:1 이상 (큰 텍스트)
- 색상만으로 정보 전달하지 않기

**5. 스크린리더 지원**
- 이미지에 `alt` 텍스트
- 동적 콘텐츠 변경 시 `aria-live` 영역
- 애니메이션 텍스트는 스크린리더용 대체 텍스트 제공

**검증 도구:**
- axe DevTools (Chrome Extension)
- Lighthouse Accessibility Audit
- NVDA/JAWS 스크린리더 수동 테스트

---

## DEPLOYMENT ARCHITECTURE
<!-- @SPEC:DEPLOY-001 -->

### 배포 아키텍처

**배포 환경:** GitHub Pages

**배포 전략:**

```
┌──────────────────────────────────┐
│  Local Development (Dev Server)  │
│  $ npm run dev                   │
└──────────────────────────────────┘
            ↓
┌──────────────────────────────────┐
│  Build (Production)              │
│  $ npm run build → /dist         │
└──────────────────────────────────┘
            ↓
┌──────────────────────────────────┐
│  GitHub Actions (CI/CD)          │
│  - Run tests                     │
│  - Build project                 │
│  - Deploy to gh-pages branch     │
└──────────────────────────────────┘
            ↓
┌──────────────────────────────────┐
│  GitHub Pages                    │
│  - username.github.io/repo       │
│  - Free HTTPS                    │
│  - Global CDN                    │
└──────────────────────────────────┘
```

**GitHub Actions 워크플로우 예시:**

```yaml
# .github/workflows/deploy.yml
name: Deploy to GitHub Pages
on:
  push:
    branches: [main]
jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 18
      - run: npm ci
      - run: npm run build
      - uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

**CI/CD 전략:**
- GitHub Actions: main 브랜치 푸시 시 자동 빌드 및 배포
- gh-pages 브랜치: 빌드 결과물 자동 배포
- Custom Domain: 향후 도메인 연결 가능

---

## PERFORMANCE ARCHITECTURE
<!-- @SPEC:PERFORMANCE-001 -->

### 성능 최적화 설계

**목표:**
- Lighthouse Performance 점수: 90+
- LCP (Largest Contentful Paint): 2.5초 이하
- FID (First Input Delay): 100ms 이하
- CLS (Cumulative Layout Shift): 0.1 이하

**최적화 전략:**

**1. 번들 최적화**
- Vite의 Tree Shaking 및 Code Splitting
- Dynamic Import로 라우트별 분리 (`React.lazy`)
- 사용하지 않는 CSS 제거 (PurgeCSS via Tailwind)

**2. 이미지 최적화**
- WebP 포맷 사용 (fallback: JPEG/PNG)
- Lazy Loading (`loading="lazy"`)
- Responsive Images (`srcset`, `<picture>`)
- 이미지 압축 (TinyPNG, Squoosh)

**3. 폰트 최적화**
- Google Fonts 사전 로드 (`<link rel="preconnect">`)
- WOFF2 포맷 우선
- `font-display: swap` (FOIT 방지)

**4. 캐싱 전략**
- Static Assets: 장기 캐싱 (1년, hash 기반 파일명)
- HTML: 짧은 캐싱 또는 no-cache
- Service Worker: 향후 PWA 고려 시 추가

**5. 리소스 힌트**
- `<link rel="preload">`: 중요 리소스 우선 로딩
- `<link rel="prefetch">`: 다음 페이지 리소스 미리 가져오기

---

## DIRECTORY STRUCTURE
<!-- @SPEC:DIR-001 -->

### 프로젝트 디렉토리 구조

```
Portfolio/
├─ .github/
│  └─ workflows/
│     └─ deploy.yml (GitHub Actions CI/CD)
├─ .moai/
│  ├─ config.json
│  ├─ project/
│  │  ├─ product.md
│  │  ├─ structure.md (이 문서)
│  │  └─ tech.md
│  └─ specs/ (향후 SPEC 문서)
├─ public/
│  ├─ favicon.ico
│  ├─ manifest.json
│  └─ robots.txt
├─ src/
│  ├─ App.tsx (Root Component)
│  ├─ main.tsx (Entry Point)
│  ├─ routes.tsx (Router Configuration)
│  ├─ assets/
│  │  ├─ images/
│  │  ├─ fonts/
│  │  └─ icons/
│  ├─ components/
│  │  ├─ common/ (Button, Card, Badge 등)
│  │  ├─ animation/ (FadeIn, SlideIn 등)
│  │  └─ layout/ (Container, Section, Grid)
│  ├─ pages/
│  │  ├─ Home/
│  │  │  ├─ index.tsx
│  │  │  ├─ HeroSection.tsx
│  │  │  ├─ SkillsShowcase.tsx
│  │  │  ├─ ProjectsHighlight.tsx
│  │  │  └─ ContactSection.tsx
│  │  └─ About/
│  │     ├─ index.tsx
│  │     ├─ ProfileSection.tsx
│  │     ├─ TechStackSection.tsx
│  │     ├─ ExperienceTimeline.tsx
│  │     └─ EducationSection.tsx
│  ├─ data/
│  │  ├─ skills.json
│  │  ├─ projects.json
│  │  └─ experience.json
│  ├─ hooks/
│  │  ├─ useScrollProgress.ts
│  │  ├─ useIntersectionObserver.ts
│  │  └─ useTheme.ts
│  ├─ utils/
│  │  ├─ analytics.ts
│  │  └─ seo.ts
│  ├─ styles/
│  │  ├─ global.css
│  │  └─ animations.css
│  └─ types/
│     ├─ project.ts
│     ├─ skill.ts
│     └─ experience.ts
├─ .env (환경 변수)
├─ .gitignore
├─ index.html (Vite Entry)
├─ package.json
├─ tsconfig.json
├─ vite.config.ts
├─ tailwind.config.js
└─ README.md
```

---

## INTEGRATION POINTS
<!-- @SPEC:INTEGRATION-001 -->

### 외부 통합 지점

**현재 통합:**
1. **Google Analytics** (선택사항)
   - 방문자 추적, 페이지뷰 분석
   - `gtag.js` 또는 React GA4 라이브러리

2. **Google Fonts**
   - 폰트 CDN 로드
   - 사전 연결로 성능 최적화

3. **소셜 링크**
   - GitHub, LinkedIn, Email (정적 링크, API 없음)

**향후 통합 고려:**
1. **Headless CMS** (Contentful, Strapi)
   - 프로젝트 데이터 동적 관리
   - RESTful API 또는 GraphQL

2. **Contact Form Backend** (Formspree, EmailJS)
   - 이메일 전송 기능
   - reCAPTCHA 스팸 방지

3. **GitHub API**
   - 최신 Repository 목록 자동 가져오기
   - Contribution 그래프 임베드

---

## SECURITY CONSIDERATIONS
<!-- @SPEC:SECURITY-001 -->

### 보안 설계

**CSP (Content Security Policy):**
```html
<meta http-equiv="Content-Security-Policy"
      content="default-src 'self'; script-src 'self' 'unsafe-inline' https://www.googletagmanager.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;">
```

**HTTPS:**
- Synology NAS에서 Let's Encrypt 인증서 적용
- HTTP → HTTPS 리다이렉트

**환경 변수 보호:**
- `.env` 파일 Git에 커밋하지 않기 (`.gitignore`)
- 민감 정보 (이메일, API 키) 노출 방지

**의존성 보안:**
- `npm audit` 정기 실행
- Dependabot 알림 활성화 (GitHub)

---

## HISTORY
<!-- @DOC:HISTORY-002 -->

### 변경 이력

**v0.1.1 (2025-11-04)**
- 배포 아키텍처 변경: Docker + Synology NAS → GitHub Pages
  - GitHub Actions 워크플로우 예시 추가
  - 배포 다이어그램 업데이트
  - Docker 관련 내용 제거

**v0.1.0 (2025-11-04)**
- 초기 structure.md 문서 생성
- SPA 아키텍처 설계 (Vite + React)
- 페이지 구조 정의 (Home, About)
- 컴포넌트 아키텍처 수립
- 라우팅, 상태 관리, 애니메이션 전략 작성
- 반응형 디자인 및 웹 접근성 설계
- 초기 배포 아키텍처 (Docker + Synology NAS)
- 성능 최적화 전략 및 디렉토리 구조 정의

---

## REFERENCES
<!-- @DOC:REFERENCE-002 -->

### 관련 문서 및 링크

**관련 문서:**
- `.moai/project/product.md` - 비즈니스 요구사항
- `.moai/project/tech.md` - 기술 스택 및 품질 정책

**기술 문서:**
- [React 공식 문서](https://react.dev/)
- [Vite 공식 문서](https://vitejs.dev/)
- [Framer Motion 문서](https://www.framer.com/motion/)
- [Tailwind CSS 문서](https://tailwindcss.com/)
- [React Router v6 문서](https://reactrouter.com/)

**접근성 가이드:**
- [WCAG 2.1 가이드라인](https://www.w3.org/WAI/WCAG21/quickref/)
- [MDN 접근성 문서](https://developer.mozilla.org/en-US/docs/Web/Accessibility)

---

**문서 상태:** ✅ 초기 작성 완료
**다음 단계:** tech.md 작성
**승인 필요:** 프로젝트 오너 검토 후 확정
