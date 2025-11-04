# 포트폴리오 - 통합 스크롤텔링 페이지

<!-- @DOC:SCROLLY-001-README -->

> 스크롤 기반 인터랙티브 스토리텔링으로 제 경력과 역량을 소개합니다.

## 소개

이 포트폴리오는 Framer Motion, GSAP, Recharts를 활용한 **모던 스크롤텔링 경험**을 제공합니다. 단순한 정보 나열을 넘어 시각적 스토리를 통해 저의 경력과 역량을 인터랙티브하게 전달합니다.

**핵심 가치**:
- 출시 경험과 라이브 운영을 겸비한 AI 활용 시스템 기획자
- 효율성, 유연함, 현실성을 추구하는 전문가

## 주요 기능

### 5개 섹션의 역순 임팩트 스토리텔링

1. **Hero** (현재): 강렬한 첫인상과 핵심 역량 소개
   - 프로필 사진 및 이름
   - 핵심 메시지: "출시 경험과 라이브 운영을 겸비한 AI 활용 시스템 기획자"
   - 해시태그 및 연락처 버튼

2. **About Me** (개인 소개): 3가지 핵심 가치 전달
   - 효율성을 중시합니다: 최적 기획 및 자동화
   - 유연함을 추구합니다: 확장성 있는 설계
   - 머리는 차갑게, 가슴은 뜨겁게: 현실성 추구

3. **Skills & Capabilities** (현재 역량): 기술 스택 및 역량 시각화
   - **오각형 스킬 차트** (Recharts Radar Chart):
     - 기획력: 10/10
     - 커뮤니케이션: 9/10
     - 프로그래밍: 6/10
     - 자동화: 10/10
     - 팀운영: 8/10
   - 기술 스택 (Backend, Frontend, Tools)
   - 사용 도구

4. **Impact Showcase** (최근 성과): 최근 2년 주요 프로젝트
   - 킹갓캐슬 (2022.05 - 2024.11)
   - 좀비고등학교 (2024.11 - 현재)
   - 가디스오더 (2025.09 - 2025.11)

5. **Career Timeline** (과거 여정): 9년 경력 수평 스크롤
   - 6개 회사 경력 카드
   - GSAP ScrollTrigger 기반 수평 스크롤
   - 2015년부터 현재까지의 성장 여정

### 애니메이션 및 인터랙션

- **Framer Motion**: Fade-in, Slide-up, Scale 애니메이션
- **GSAP ScrollTrigger**: Career Timeline 수평 스크롤
- **Recharts**: 5각형 스킬 차트 애니메이션
- **ScrollProgressBar**: 페이지 진행률 표시
- **Hover Effects**: 카드 호버 시 확대 및 그림자 효과

## 기술 스택

### 프론트엔드
- **React** 18.3.1 (SPA)
- **React Router** 6.28.0 (HashRouter)
- **React Bootstrap** 2.2.1 (레이아웃)

### 애니메이션 & 상호작용
- **Framer Motion** 11.0.5 (스크롤 애니메이션)
- **GSAP** 3.12.5 (ScrollTrigger - 수평 스크롤)
- **react-scroll-parallax** 3.4.5 (패럴랙스 효과)

### 데이터 시각화
- **Recharts** 2.12.0 (오각형 스킬 차트)

### 기타 라이브러리
- **react-icons** 4.8.0 (아이콘)
- **react-helmet-async** 2.0.4 (SEO 메타 태그)
- **react-lazy-load-image-component** 1.6.0 (이미지 Lazy Loading)

## 설치 및 실행

### 필수 조건
- Node.js 18+ 이상
- npm 또는 yarn

### 설치
```bash
# 저장소 클론
git clone https://github.com/goos/portfolio.git
cd portfolio

# 패키지 설치
npm install
```

### 개발 환경 실행
```bash
npm start
```

개발 서버는 `http://localhost:3000`에서 실행됩니다.

### 빌드
```bash
npm run build
```

최적화된 프로덕션 빌드는 `build/` 폴더에 생성됩니다.

## 배포

### GitHub Pages 자동 배포

**방법 1: GitHub Actions (권장)**

- `main` 브랜치에 push하면 자동으로 배포
- `.github/workflows/deploy.yml`에 설정됨
- 테스트 → 빌드 → 배포 자동 실행

**방법 2: 수동 배포**

```bash
npm run deploy
```

gh-pages 패키지를 사용하여 즉시 배포합니다.

### 배포 확인

**라이브 URL**: https://goos.github.io/portfolio

## 성능 최적화

### 코드 분할 (Code Splitting)
- 각 섹션을 `React.lazy()`로 분리
- 초기 로드: Hero 섹션만 (500KB 이하)
- Lazy Loading: 스크롤 진행 시 다른 섹션 로드

### 애니메이션 최적화
- `transform`, `opacity` 속성 우선 사용 (GPU 가속)
- Framer Motion `whileInView` (뷰포트 진입 시만 애니메이션)
- GSAP ScrollTrigger 성능 최적화

### 성능 목표
- **LCP (Largest Contentful Paint)**: 3초 이내
- **FCP (First Contentful Paint)**: 1.5초 이내
- **애니메이션**: 60fps 유지
- **번들 크기** (gzip): 300KB 이하

## 접근성 (WCAG 2.1 AA)

- ✅ 키보드 네비게이션 (Tab 키)
- ✅ 스크린 리더 지원 (ARIA 라벨)
- ✅ 모션 감소 옵션 (`prefers-reduced-motion`)
- ✅ 색상 대비 4.5:1 이상 준수
- ✅ 모든 이미지에 `alt` 텍스트

## 프로젝트 구조

```
D:\Work\Portfolio/
├── .github/
│   └── workflows/
│       └── deploy.yml                    # GitHub Actions CI/CD
├── .moai/
│   └── specs/
│       └── SPEC-SCROLLY-001/
│           ├── spec.md                   # SPEC 문서
│           └── IMPLEMENTATION_SUMMARY.md # 구현 요약
├── public/
│   ├── index.html
│   ├── favicon.ico
│   └── manifest.json
├── src/
│   ├── App.js                            # HashRouter 설정
│   ├── index.js
│   ├── style.css
│   ├── components/
│   │   ├── ScrollProgressBar.jsx         # 스크롤 진행률 바
│   │   ├── ScrollProgressBar.css
│   │   └── ScrollytellingPage/
│   │       ├── index.jsx                 # 메인 페이지
│   │       ├── index.css
│   │       └── sections/
│   │           ├── HeroSection.jsx
│   │           ├── HeroSection.css
│   │           ├── AboutSection.jsx
│   │           ├── AboutSection.css
│   │           ├── SkillsSection.jsx
│   │           ├── SkillsSection.css
│   │           ├── ImpactShowcase.jsx
│   │           ├── ImpactShowcase.css
│   │           ├── CareerTimeline.jsx
│   │           └── CareerTimeline.css
│   └── Assets/                           # 이미지 리소스
├── tests/
│   ├── HeroSection.test.jsx
│   ├── AboutSection.test.jsx
│   └── SkillsSection.test.jsx
├── package.json
└── README.md
```

## 테스트

```bash
# 모든 테스트 실행
npm test

# 특정 테스트 파일 실행
npm test -- HeroSection.test.jsx

# 커버리지 생성
npm test -- --coverage
```

## 주요 파일 설명

### App.js
- React Router HashRouter 설정
- 전체 라우팅 구조
- ScrollProgressBar 통합

### ScrollytellingPage/index.jsx
- 5개 섹션을 통합하는 메인 페이지
- 스크롤 이벤트 관리
- Suspension 및 Lazy Loading 처리

### sections/HeroSection.jsx
- 첫 진입 화면 (Hero 섹션)
- Framer Motion Fade-in 애니메이션
- 프로필 사진, 이름, 해시태그, 연락처 버튼

### sections/AboutSection.jsx
- 3가지 핵심 가치 카드
- whileInView 애니메이션
- 카드 호버 효과

### sections/SkillsSection.jsx
- Recharts RadarChart (오각형 차트)
- 기술 스택 그리드
- 사용 도구

### sections/ImpactShowcase.jsx
- 3개 프로젝트 카드
- 성과 하이라이트
- 외부 링크 (Google Play Store)

### sections/CareerTimeline.jsx
- GSAP ScrollTrigger 수평 스크롤
- 6개 회사 경력 카드
- 연도 배지 및 상세 정보

### ScrollProgressBar.jsx
- 페이지 상단 고정 진행률 바
- requestAnimationFrame으로 60fps 유지
- Throttling 최적화

## 환경 변수

필요한 환경 변수를 `.env` 파일에 설정하세요:

```env
# GitHub Pages 설정
REACT_APP_GITHUB_URL=https://github.com/goos/portfolio
```

## 성능 점수 목표

**Lighthouse 점수 목표:**
- Performance: 90+
- Accessibility: 95+
- Best Practices: 90+
- SEO: 90+

## 데이터 모킹

현재 모든 데이터는 컴포넌트 내부에 하드코딩되어 있습니다. 향후 API 연결 시:

```javascript
// 데이터 구조 예시
const heroData = {
  name: "정영훈",
  tagline: "출시 경험과 라이브 운영을 겸비한 AI 활용 시스템 기획자",
  hashtags: ["#출시경험", "#라이브운영", ...]
};
```

## 향후 개선 계획

### Phase 2 (선택사항)
- [ ] 다크 모드 토글
- [ ] 다국어 지원 (i18n)
- [ ] 블로그 섹션 추가
- [ ] 포트폴리오 필터링

### Phase 3 (성능 향상)
- [ ] WebP 이미지 최적화
- [ ] Core Web Vitals 최적화
- [ ] Service Worker (오프라인 지원)

### Phase 4 (SEO & 마케팅)
- [ ] Sitemap 생성
- [ ] JSON-LD 구조화 데이터
- [ ] Open Graph 메타 태그
- [ ] Google Analytics 통합

## 라이센스

이 프로젝트는 MIT 라이센스 하에 있습니다. [LICENSE](LICENSE) 파일 참조.

## 연락처

- **이메일**: [your-email@example.com]
- **GitHub**: [https://github.com/goos](https://github.com/goos)
- **LinkedIn**: [LinkedIn 프로필 URL]
- **포트폴리오**: [https://goos.github.io/portfolio](https://goos.github.io/portfolio)

## 참고 사항

### HashRouter 사용 이유
GitHub Pages는 정적 호스팅만 지원하기 때문에 BrowserRouter 대신 **HashRouter**를 사용합니다.
- URL 형식: `/#/` (예: `https://goos.github.io/portfolio/#/`)
- 새로고침 시에도 라우팅 유지

### 배포 프로세스
```
Feature Branch (feature/SPEC-SCROLLY-001)
    ↓
GitHub Actions 테스트 (npm test)
    ↓
빌드 (npm run build)
    ↓
gh-pages 브랜치 배포
    ↓
GitHub Pages 정적 호스팅
    ↓
https://goos.github.io/portfolio
```

## 문제 해결

### 배포 후 페이지가 보이지 않음
1. GitHub Actions 워크플로우 상태 확인
2. Repository Settings → Pages → Source 브랜치가 `gh-pages`인지 확인
3. 캐시 삭제 후 재접속 (Ctrl+Shift+Delete)

### 애니메이션이 느린 경우
1. 브라우저 개발자 도구에서 Performance 탭 확인
2. GPU 가속 활성화 확인
3. 모바일 환경에서는 자동으로 애니메이션 단순화

### 이미지가 로드되지 않음
1. `src/Assets/` 경로 확인
2. GitHub Pages 배포 시간(몇 분) 대기
3. Hard Refresh (Ctrl+F5 또는 Cmd+Shift+R) 수행

## 추가 리소스

- [Framer Motion 공식 문서](https://www.framer.com/motion/)
- [GSAP ScrollTrigger 가이드](https://greensock.com/scrolltrigger/)
- [Recharts 가이드](https://recharts.org/)
- [React Router 문서](https://reactrouter.com/)
- [GitHub Pages 배포 가이드](https://pages.github.com/)

---

**마지막 업데이트**: 2025-11-04
**상태**: ✅ GitHub Pages 배포 완료
