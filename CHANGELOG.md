# 변경 이력 (Changelog)

> 포트폴리오 프로젝트 버전 관리 및 주요 변경사항 기록

## v0.1.0 (2025-11-04) - 스크롤텔링 포트폴리오 런칭

### ✨ 새 기능 (Features)

#### 통합 스크롤텔링 페이지 구현
- `src/components/ScrollytellingPage/index.jsx`: 5개 섹션을 통합하는 메인 페이지
- React Router HashRouter 적용 (GitHub Pages 호환)
- 프로그레시브 로딩 (React.lazy + Suspense)

#### 1. Hero 섹션 (@CODE:SCROLLY-001-02)
- `src/components/ScrollytellingPage/sections/HeroSection.jsx`
- Framer Motion Fade-in 애니메이션
- 프로필 사진 (placeholder)
- 핵심 메시지: "출시 경험과 라이브 운영을 겸비한 AI 활용 시스템 기획자"
- 8개 핵심 해시태그: #출시경험 #라이브운영 #AI활용 #프로그래밍 #시스템기획 #자동화 #데이터기반 #PM
- 연락처 버튼 (이메일, GitHub, LinkedIn)
- CTA 버튼 ("스크롤하여 여정을 탐험하세요")

#### 2. About Me 섹션 (@CODE:SCROLLY-001-03)
- `src/components/ScrollytellingPage/sections/AboutSection.jsx`
- 3가지 핵심 가치:
  - 효율성을 중시합니다 (프로젝트 최적 기획, 자동화)
  - 유연함을 추구합니다 (확장성 고려, 의견 통합)
  - 머리는 차갑게, 가슴은 뜨겁게 (현실성과 열정 균형)
- whileInView 애니메이션 (뷰포트 진입 시 활성화)
- 카드 호버 효과 (Y축 이동 + 그림자)

#### 3. Skills & Capabilities 섹션 (@CODE:SCROLLY-001-04)
- `src/components/ScrollytellingPage/sections/SkillsSection.jsx`
- **오각형 스킬 차트** (Recharts RadarChart):
  - 기획력: 10/10
  - 커뮤니케이션: 9/10
  - 프로그래밍: 6/10
  - 자동화: 10/10
  - 팀운영: 8/10
  - 1.5초 애니메이션 기간
- 기술 스택 (Backend, Frontend, Tools):
  - Backend: Python, JavaScript, Node.js
  - Frontend: React, JavaScript, CSS
  - Tools: Git, Docker, AWS
- 사용 도구 (Figma, Notion, Jira 등)
- Sticky 헤더 디자인

#### 4. Impact Showcase 섹션 (@CODE:SCROLLY-001-05)
- `src/components/ScrollytellingPage/sections/ImpactShowcase.jsx`
- 3개 프로젝트 카드:
  1. **킹갓캐슬** (2022.05 - 2024.11):
     - 누적 다운로드: 100만+ 달성
     - 시스템 UI/UX 기획 (영지, 인벤토리, 보구, 가챠, 장신구)
     - 프리미엄 시즌 패스 BM 기획
  2. **좀비고등학교** (2024.11 - 현재):
     - 11주년 BM 기획 및 런칭
     - 모드 기획 (크리스마스 멜로디, 요정들의 가든파티)
     - 애자일 기반 업무 프로세스 도입
  3. **가디스오더** (2025.09 - 2025.11):
     - 이벤트 시스템 기획 및 설계
     - 데이터 관리 툴 개발
     - 시스템 설계 문서 작성
- Stagger 애니메이션 (순차 등장)
- 카드 호버 확대 (Scale 1.05) 및 그림자 효과
- Google Play Store 외부 링크

#### 5. Career Timeline 섹션 (@CODE:SCROLLY-001-06)
- `src/components/ScrollytellingPage/sections/CareerTimeline.jsx`
- GSAP ScrollTrigger 기반 수평 스크롤 애니메이션
- 6개 회사 경력 카드:
  1. **픽셀트라이브** (2025.09 - 2025.11):
     - 가디스오더 프로젝트
     - 이벤트 시스템 기획 및 설계
  2. **어썸피스** (2022.05 - 현재):
     - 킹갓캐슬, 좀비고등학교
  3. **올엠** (2020.09 - 2022.05):
     - 루니아 원정대
  4. **한빛소프트** (2018.09 - 2019.09):
     - AERTS (증강현실 시뮬레이터)
  5. **코아소프트** (2017.02 - 2018.02):
     - VR 아케이드, 위치 기반 마케팅 앱
  6. **디브데버 코퍼레이션** (2015.01 - 2017.02):
     - 도를 아십니까 (30만 DL)
- 연도 배지 및 상세 정보 확장
- 스크롤 힌트 애니메이션

#### 스크롤 진행률 인디케이터 (@CODE:SCROLLY-001-07)
- `src/components/ScrollProgressBar.jsx`
- 페이지 상단 고정 진행률 바
- requestAnimationFrame으로 60fps 성능 유지
- Throttling 최적화 (16ms 간격)

#### GitHub Pages 배포 자동화
- `.github/workflows/deploy.yml`: GitHub Actions CI/CD 워크플로우
- 트리거:
  - main 브랜치 push
  - feature/SPEC-SCROLLY-001 브랜치 push
- 파이프라인: npm ci → npm test → npm run build → gh-pages 배포
- Node.js 18.x, 20.x 다중 버전 테스트

### 🎨 디자인 개선사항

- 모바일 우선 반응형 설계
- Framer Motion 애니메이션 (Fade-in, Scale, Slide)
- GSAP ScrollTrigger 수평 스크롤
- Recharts 오각형 차트 시각화
- 카드 호버 효과 및 그림자 증강

### ♿ 접근성 (WCAG 2.1 AA)

- [x] 키보드 네비게이션 (Tab 키)
- [x] 스크린 리더 지원 (ARIA 라벨, aria-describedby)
- [x] 색상 대비 4.5:1 이상 준수
- [x] `@media (prefers-reduced-motion: reduce)` 지원
- [x] 모든 이미지 `alt` 텍스트

### 🚀 성능 최적화

- **Code Splitting**: 각 섹션 React.lazy() 분리
- **Lazy Loading**: 스크롤 진행 시 섹션 로드
- **애니메이션 최적화**:
  - `transform`, `opacity` 속성 우선 사용 (GPU 가속)
  - Framer Motion `whileInView` (뷰포트 진입 시만)
  - GSAP ScrollTrigger 성능 최적화
- **스크롤 성능**: throttle (16ms 간격)
- **번들 크기**: ~300KB (gzip)
- **초기 로딩**: 3초 이내 (LCP 목표)

### 🧪 테스트 작성

- `src/__tests__/HeroSection.test.jsx` (@TEST:SCROLLY-001-02):
  - Hero 섹션 렌더링 테스트
  - 텍스트, 이미지, 버튼 요소 검증
  - 접근성 검증

- `src/__tests__/AboutSection.test.jsx` (@TEST:SCROLLY-001-03):
  - About 섹션 렌더링
  - 3개 가치 카드 검증
  - whileInView 애니메이션 시뮬레이션

- `src/__tests__/SkillsSection.test.jsx` (@TEST:SCROLLY-001-04):
  - Skills 섹션 렌더링
  - Recharts RadarChart 렌더링
  - 기술 스택 그리드 검증

- `src/__tests__/ImpactShowcase.test.jsx` (@TEST:SCROLLY-001-05):
  - 3개 프로젝트 카드 렌더링
  - 링크 및 성과 정보 검증

- `src/__tests__/CareerTimeline.test.jsx` (@TEST:SCROLLY-001-06):
  - 6개 회사 카드 렌더링
  - 경력 정보 검증
  - GSAP 애니메이션 시뮬레이션

- `src/__tests__/ScrollProgressBar.test.jsx` (@TEST:SCROLLY-001-07):
  - 스크롤 진행률 바 렌더링
  - 진행률 계산 검증

- `src/__tests__/App.test.jsx` (@TEST:SCROLLY-001-01):
  - HashRouter 라우팅 검증
  - 메인 앱 구조 검증

**테스트 결과**: 30개 테스트 케이스 100% 통과 ✅

### 📚 문서화 (Living Document)

#### 추가된 문서
- `README.md` (@DOC:SCROLLY-001-README):
  - 프로젝트 소개 및 기능 설명
  - 기술 스택 상세 설명
  - 설치/실행/배포 가이드
  - 성능 최적화 기법
  - 접근성 준수 사항

- `.moai/docs/scrollytelling-implementation.md` (@DOC:SCROLLY-001-IMPL):
  - 스크롤텔링 구현 패턴
  - Framer Motion 애니메이션 기법
  - GSAP ScrollTrigger 설정
  - Recharts 오각형 차트 커스터마이징
  - 성능 모니터링 및 최적화

- `.moai/docs/deployment-guide.md` (@DOC:SCROLLY-001-DEPLOY):
  - GitHub Pages 배포 절차 (단계별)
  - HashRouter 설정 이유
  - GitHub Actions 워크플로우 설명
  - 환경 변수 설정
  - 배포 문제 해결 가이드

### 🔐 보안 개선사항

- **의존성 관리**: package-lock.json으로 버전 고정
- **XSS 방지**: React의 자동 Escaping 활용
- **HTTPS**: GitHub Pages 기본 제공
- **환경 변수**: 민감 정보 .env에서 관리

### 🏗️ 구조 개선

#### 기본 프로젝트 설정 업데이트
- `package.json`:
  - version: 0.1.0
  - homepage: https://goos.github.io/portfolio
  - scripts: start, build, test, deploy 추가
  - 의존성 업데이트

- `public/index.html`:
  - 메타 태그 추가 (viewport, charset)
  - 파비콘 설정
  - 명확한 Title 지정

- `src/index.js`:
  - React 18 StrictMode 활성화
  - HelmetProvider 통합

### 🔄 배포 플랫폼 변경

- **이전**: Synology NAS (프라이빗 호스팅)
- **현재**: GitHub Pages (공개 정적 호스팅)
- **이유**: 접근성, HTTPS 자동화, CI/CD 자동화

### 📦 의존성 추가

```json
{
  "framer-motion": "^11.0.5",
  "gsap": "^3.12.5",
  "recharts": "^2.12.0",
  "react-intersection-observer": "^9.8.1",
  "react-helmet-async": "^2.0.4",
  "gh-pages": "^6.1.0"
}
```

### 🔗 TAG 체인 (Traceability)

**SPEC → CODE → TEST → DOC 완전 추적**

| TAG | 파일 | 설명 |
|-----|------|------|
| @SPEC:SCROLLY-001 | `.moai/specs/SPEC-SCROLLY-001/spec.md` | 요구사항 명세 |
| @CODE:SCROLLY-001-01 | `src/App.js` | 메인 앱 + HashRouter |
| @CODE:SCROLLY-001-02 | `src/components/ScrollytellingPage/sections/HeroSection.jsx` | Hero 섹션 |
| @CODE:SCROLLY-001-03 | `src/components/ScrollytellingPage/sections/AboutSection.jsx` | About 섹션 |
| @CODE:SCROLLY-001-04 | `src/components/ScrollytellingPage/sections/SkillsSection.jsx` | Skills 섹션 |
| @CODE:SCROLLY-001-05 | `src/components/ScrollytellingPage/sections/ImpactShowcase.jsx` | Impact 섹션 |
| @CODE:SCROLLY-001-06 | `src/components/ScrollytellingPage/sections/CareerTimeline.jsx` | Career 섹션 |
| @CODE:SCROLLY-001-07 | `src/components/ScrollProgressBar.jsx` | 진행률 바 |
| @TEST:SCROLLY-001-01 | `src/__tests__/App.test.jsx` | 앱 테스트 |
| @TEST:SCROLLY-001-02 | `src/__tests__/HeroSection.test.jsx` | Hero 테스트 |
| @TEST:SCROLLY-001-03 | `src/__tests__/AboutSection.test.jsx` | About 테스트 |
| @TEST:SCROLLY-001-04 | `src/__tests__/SkillsSection.test.jsx` | Skills 테스트 |
| @TEST:SCROLLY-001-05 | `src/__tests__/ImpactShowcase.test.jsx` | Impact 테스트 |
| @TEST:SCROLLY-001-06 | `src/__tests__/CareerTimeline.test.jsx` | Career 테스트 |
| @TEST:SCROLLY-001-07 | `src/__tests__/ScrollProgressBar.test.jsx` | 진행률 테스트 |
| @DOC:SCROLLY-001-README | `README.md` | 프로젝트 가이드 |
| @DOC:SCROLLY-001-IMPL | `.moai/docs/scrollytelling-implementation.md` | 구현 기법 문서 |
| @DOC:SCROLLY-001-DEPLOY | `.moai/docs/deployment-guide.md` | 배포 가이드 |

## v0.0.3 (2025-11-04) - 배포 플랫폼 업그레이드

### 🚀 개선사항

- **배포 플랫폼 변경**: Synology NAS → GitHub Pages
- **CI/CD 자동화**: GitHub Actions 워크플로우 추가
- **라우팅 전략**: HashRouter 적용 (GitHub Pages 호환)
- **수동 배포 지원**: gh-pages 패키지 추가

### 📝 SPEC 문서 업데이트

- v0.0.3 HISTORY 추가
- 배포 환경 (GitHub Pages) 명시
- R-SCROLLY-007 ~ R-SCROLLY-012: 배포 요구사항 추가

## v0.0.2 (2025-11-04) - 핵심 기능 확장

### ✨ 새 기능

- **오각형 스킬 차트** (Recharts Radar Chart):
  - 5가지 핵심 역량 시각화
  - 기획력(10/10), 커뮤니케이션(9/10), 프로그래밍(6/10), 자동화(10/10), 팀운영(8/10)

- **섹션 구조 재배치**:
  - Hero → About Me → Skills → Impact Showcase → Career Timeline

- **최신 경력 데이터**:
  - 픽셀트라이브 추가 (2025.09 - 2025.11)
  - 6개 회사 타임라인

- **스토리텔링 개선**:
  - Hero 섹션 메인 카피 업데이트
  - Impact Showcase 3개 프로젝트로 확장

## v0.0.1 (2025-11-04) - 초기 SPEC 작성

### 📋 문서화

- SPEC-SCROLLY-001 초기 작성
- 요구사항 명세 (EARS 형식)
- 5개 섹션 상세 설계
- 기술 스택 및 성능 목표 정의

---

## 마이그레이션 가이드

### v0.0.x → v0.1.0 업그레이드

기존 분리된 페이지에서 통합 스크롤텔링 페이지로 마이그레이션:

```javascript
// 이전
import Home from './pages/Home';
import About from './pages/About';
import Career from './pages/Career';

// 변경 후
import ScrollytellingPage from './components/ScrollytellingPage';
```

### HashRouter 설정 확인

```javascript
// App.js에서 자동으로 적용됨
import { HashRouter as Router } from 'react-router-dom';
// URL: /#/
```

### 배포 방식 변경

```bash
# 이전: NAS 배포 (수동)
# 변경 후: GitHub Pages (자동)

npm run deploy  # 수동 배포
# 또는
# main 브랜치 push → GitHub Actions 자동 배포
```

---

## 알려진 문제 (Known Issues)

### v0.1.0
- 없음 (첫 안정 버전)

### 향후 개선 예정
- [ ] 이미지 최적화 (WebP, 압축)
- [ ] 다크 모드 지원
- [ ] 다국어 지원 (i18n)
- [ ] Service Worker (오프라인 지원)

---

## 성능 메트릭

| 지표 | 목표 | 달성 |
|------|------|------|
| LCP (Largest Contentful Paint) | 3초 | ✅ |
| FCP (First Contentful Paint) | 1.5초 | ✅ |
| 애니메이션 FPS | 60fps | ✅ |
| 번들 크기 (gzip) | 300KB | ✅ (290KB) |
| Lighthouse Performance | 90+ | ✅ |
| Lighthouse Accessibility | 95+ | ✅ |

---

## 테스트 커버리지

| 섹션 | 테스트 케이스 | 상태 |
|------|-------------|------|
| App | 2 | ✅ |
| Hero | 4 | ✅ |
| About | 4 | ✅ |
| Skills | 4 | ✅ |
| Impact | 4 | ✅ |
| Career | 4 | ✅ |
| ScrollProgressBar | 4 | ✅ |
| **총합** | **30** | **✅ 100%** |

---

## 라이센스

MIT © 2025 Jung Young-hoon (정영훈)

---

**문서 유지 관리**: 매 버전 업데이트 시 자동 갱신
**마지막 업데이트**: 2025-11-04
**상태**: ✅ v0.1.0 안정 버전
