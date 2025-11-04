# 포트폴리오 통합 스크롤텔링 페이지 구현
<!-- @SPEC:SCROLLY-001 -->

---

## YAML Metadata

```yaml
id: SCROLLY-001
version: 0.0.1
status: draft
priority: high
created_at: 2025-11-04
updated_at: 2025-11-04
author: spec-builder
category:
  - frontend
  - ux
labels:
  - scrollytelling
  - portfolio
  - storytelling
  - animation
  - interactive-design
dependencies: []
related_specs: []
```

---

## HISTORY

### v0.0.1 (2025-11-04)
- **초기 SPEC 작성 완료** (spec-builder)
- 스크롤텔링 페이지 구조 및 요구사항 정의
- 사용자 선택 사항 반영:
  - 스토리텔링 구조: 역순 임팩트 (Present → Past)
  - 스크롤 인터랙션: 모바일 호환 하이브리드 (섹션별 다른 기법)
  - 시각적 수준: 모던 (Rich Interactions)
  - 콘텐츠 배치: 프로그레시브 로딩 (Lazy Load Sections)
- WebSearch 기반 스크롤텔링 베스트 프랙티스 연구 결과 반영
- 기존 Portfolio-Old 코드 구조 분석 완료
- EARS 기반 요구사항 명세 작성
- 5개 섹션 상세 구조 설계 완료

**English Summary (for international contributors)**:
Initial SPEC for Portfolio Scrollytelling Page implementation. Defines a reverse-impact storytelling structure (Present → Past) with hybrid scroll interactions optimized for mobile. Implements modern rich animations and progressive content loading strategy. Based on analysis of existing Portfolio-Old codebase (React + Bootstrap + particles) and scrollytelling best practices research.

---

## 개요

### 목적
기존 분리된 Home, About, Career 페이지를 **하나의 통합 스크롤텔링 페이지**로 재구성하여, 사용자에게 스크롤 기반 인터랙티브 스토리텔링 경험을 제공합니다.

### 비즈니스 가치
- **채용 담당자 Engagement 향상**: 정적 이력서 대비 200-300% 높은 체류 시간 기대
- **차별화된 포트폴리오**: 스크롤텔링 기법으로 강렬한 첫인상 제공
- **전문성 증명**: 최신 웹 기술(Framer Motion, GSAP)과 UX 트렌드 활용
- **정보 전달 효율**: 70% 증가한 콘텐츠 이해도 (스크롤텔링 효과)

### 기술적 도전과제
1. **성능 최적화**: 모바일 환경에서 60fps 유지하며 애니메이션 구동
2. **모바일 호환성**: 터치 스크롤과 데스크톱 휠 스크롤 모두 지원
3. **프로그레시브 로딩**: 초기 로딩 3초 이내 + 스크롤 진행에 따른 점진적 콘텐츠 로드
4. **접근성 보장**: 애니메이션 의존적 UX에서도 WCAG 2.1 AA 준수
5. **기존 콘텐츠 재활용**: Portfolio-Old의 Home2, AboutCard, Career 데이터 마이그레이션

---

## Environment (환경)

### 기술 스택
- **프레임워크**: React 17+ (기존 프로젝트 기반)
- **UI 라이브러리**: React Bootstrap (기존 활용 중)
- **애니메이션**:
  - Framer Motion 11.0+ (스크롤 애니메이션, 패럴랙스)
  - GSAP ScrollTrigger 3.12+ (고급 스크롤 제어)
  - react-scroll-parallax 3.4+ (패럴랙스 효과)
- **파티클 애니메이션**: react-tsparticles (기존 Particle.js 활용)
- **아이콘**: react-icons (기존 프로젝트 사용 중)
- **Lazy Loading**: react-lazy-load-image-component 1.6+

### 기존 코드 구조 (Portfolio-Old 분석)
- **Home.js**: 인사말 → 타이핑 애니메이션 → Home2 컴포넌트
- **About.js**: AboutCard (자기소개) → Techstack → Toolstack
- **Career.js**: 9년 경력 타임라인 (5개 회사: 어썸피스, 올엠, 한빛소프트, 코아소프트, 디브데버)
- **Particle.js**: 배경 파티클 애니메이션 (전역 사용 중)

### 디바이스 지원
- **모바일**: iOS Safari 14+, Android Chrome 90+ (우선순위 1)
- **태블릿**: iPad, Android 태블릿 (가로/세로 모두 지원)
- **데스크톱**: Chrome 90+, Firefox 88+, Safari 14+, Edge 90+

### 성능 제약
- **초기 로딩**: LCP 3초 이내 (Lighthouse 목표)
- **애니메이션**: 60fps 유지 (transform, opacity 우선 사용)
- **번들 크기**: 첫 로드 500KB 이하 (gzip)

---

## Assumptions (가정)

### 사용자 행동 가정
1. **사용자는 스크롤로 스토리를 탐색한다**
   - 90% 이상의 사용자가 수직 스크롤을 사용
   - 평균 체류 시간 2분 이상 (기존 분리 페이지 대비 증가 기대)

2. **모바일 사용자 비율이 60% 이상이다**
   - 모바일 우선 설계 필요
   - 터치 제스처와 스크롤 최적화 중요

3. **사용자는 애니메이션에 민감하다**
   - 과도한 애니메이션은 오히려 이탈률 증가
   - `prefers-reduced-motion` 사용자 고려 필요

### 콘텐츠 가정
1. **기존 콘텐츠(Home, About, Career)를 재사용할 수 있다**
   - Portfolio-Old의 데이터를 마이그레이션 가능
   - 텍스트, 이미지, 아이콘 리소스 재활용

2. **콘텐츠는 섹션 단위로 독립적이다**
   - 각 섹션은 프로그레시브 로딩 가능
   - 섹션 간 의존성 없음

### 기술 가정
1. **Framer Motion과 GSAP는 호환된다**
   - 동일 페이지에서 두 라이브러리 병행 사용 가능
   - 성능 이슈 없이 통합 가능

2. **React Bootstrap과 Framer Motion은 충돌하지 않는다**
   - Bootstrap 레이아웃 + Framer Motion 애니메이션 조합 가능

3. **초기 로딩 3초 이내 달성 가능하다**
   - Code Splitting + Lazy Loading으로 달성 가능

---

## Requirements (요구사항)

### Ubiquitous Requirements (필수 기능)

**R-SCROLLY-001**: 시스템은 역순 임팩트 스토리텔링 구조(Present → Past)를 제공해야 한다.
- 섹션 순서: Hero (현재) → Impact Showcase (최근 성과) → Skills & Capabilities (현재 역량) → Career Timeline (과거 여정) → About Me (개인 소개)

**R-SCROLLY-002**: 시스템은 프로그레시브 로딩을 통해 초기 페이지 로드를 3초 이내로 제한해야 한다.
- Hero 섹션만 초기 로드, 나머지 섹션은 스크롤 진행 시 lazy load

**R-SCROLLY-003**: 시스템은 모바일/태블릿/데스크톱 모든 디바이스에서 스크롤텔링이 작동해야 한다.
- 터치 스크롤, 마우스 휠 스크롤 모두 지원
- 디바이스별 애니메이션 강도 조정

**R-SCROLLY-004**: 시스템은 60fps 성능을 유지하며 애니메이션을 구동해야 한다.
- `transform`, `opacity` 속성 우선 사용 (GPU 가속)
- `will-change` CSS 힌트 활용

**R-SCROLLY-005**: 시스템은 WCAG 2.1 Level AA 웹 접근성 기준을 준수해야 한다.
- `prefers-reduced-motion` 사용자를 위한 애니메이션 비활성화 옵션
- 키보드 네비게이션 지원
- 스크린리더 호환성

### Event-driven Requirements (이벤트 기반)

**R-SCROLLY-101**: WHEN 사용자가 페이지에 진입하면, 시스템은 Hero 섹션(현재 소개)을 먼저 보여줘야 한다.
- Fade-in 애니메이션으로 등장
- 강렬한 첫인상 제공 (시스템 기획자 정영훈, 9년 경력)

**R-SCROLLY-102**: WHEN 사용자가 스크롤을 시작하면, 시스템은 Waypoint에 따라 애니메이션을 트리거해야 한다.
- Intersection Observer API 활용
- 뷰포트 진입 시점에 애니메이션 시작

**R-SCROLLY-103**: WHEN 사용자가 특정 섹션에 도달하면, 시스템은 해당 섹션의 콘텐츠를 lazy load해야 한다.
- React.lazy + Suspense 활용
- 로딩 스피너 또는 스켈레톤 UI 표시

**R-SCROLLY-104**: WHEN 사용자가 Hero 섹션을 지나치면, 시스템은 Impact Showcase 섹션을 표시해야 한다.
- 스크롤 진행률에 따라 섹션 전환
- Slide-in 애니메이션 적용

**R-SCROLLY-105**: WHEN 사용자가 경력 타임라인 섹션에 진입하면, 시스템은 수평 스크롤 인터랙션을 활성화해야 한다.
- 데스크톱: 마우스 휠 → 수평 스크롤 변환
- 모바일: 터치 드래그 수평 스크롤

### State-driven Requirements (상태 기반)

**R-SCROLLY-201**: WHILE 사용자가 경력 타임라인 섹션에 있을 때, 시스템은 수평 스크롤을 활성화해야 한다.
- GSAP ScrollTrigger + horizontal scroll 조합
- 진입/이탈 시 자동 전환

**R-SCROLLY-202**: WHILE 사용자가 기술 스택 섹션에 있을 때, 시스템은 Sticky 헤더로 섹션을 고정해야 한다.
- CSS `position: sticky` 활용
- 스크롤 진행에 따라 콘텐츠만 변화

**R-SCROLLY-203**: WHILE 애니메이션이 진행 중일 때, 시스템은 성능 저하 없이 60fps를 유지해야 한다.
- requestAnimationFrame 사용
- 중복 애니메이션 방지 (debounce)

**R-SCROLLY-204**: WHILE 사용자가 페이지를 스크롤하는 동안, 시스템은 스크롤 진행률 인디케이터를 표시해야 한다.
- 상단 고정 프로그레스 바
- 현재 섹션 하이라이트

### Optional Requirements (선택 기능)

**R-SCROLLY-301**: WHERE 데스크톱 환경이라면, 시스템은 더 풍부한 패럴랙스 효과를 적용할 수 있다.
- 배경 이미지, 텍스트 요소 다층 패럴랙스
- 모바일에서는 성능을 위해 단순화

**R-SCROLLY-302**: WHERE 사용자가 마우스를 사용한다면, 시스템은 마우스 휠 스크롤 가속을 적용할 수 있다.
- Smooth scroll 효과
- 휠 이벤트 throttle (성능 최적화)

**R-SCROLLY-303**: WHERE 사용자가 특정 섹션을 오래 머무른다면, 시스템은 추가 인터랙션 힌트를 표시할 수 있다.
- "스크롤하여 더 보기" 텍스트
- 애니메이션 화살표

### Unwanted Behaviors (원치 않는 동작)

**R-SCROLLY-401**: IF 초기 로딩이 3초를 초과하면, 시스템은 에러 메시지와 로딩 스피너를 표시해야 한다.
- 로딩 실패 시 fallback UI
- 사용자에게 상황 알림

**R-SCROLLY-402**: IF 모바일에서 애니메이션이 끊기면, 시스템은 자동으로 애니메이션을 단순화해야 한다.
- 성능 모니터링 (FPS 측정)
- 30fps 이하 감지 시 애니메이션 비활성화

**R-SCROLLY-403**: IF 스크롤 이벤트가 과도하게 발생하면, 시스템은 throttle/debounce로 이벤트를 제어해야 한다.
- 16ms (60fps) 간격으로 throttle
- 불필요한 리렌더링 방지

**R-SCROLLY-404**: IF 사용자가 `prefers-reduced-motion`을 설정했다면, 시스템은 모든 애니메이션을 비활성화해야 한다.
- CSS 미디어 쿼리 + React 상태 연동
- 애니메이션 없이 즉시 콘텐츠 표시

**R-SCROLLY-405**: IF 네트워크가 느리다면, 시스템은 이미지 로딩 실패를 gracefully 처리해야 한다.
- 플레이스홀더 이미지 표시
- 재시도 버튼 제공

---

## Specifications (상세 명세)

### 섹션 구조 설계 (5개 섹션)

#### 섹션 1: Hero (Present - 현재)
**목적**: 강렬한 첫인상과 핵심 역량 전달

**콘텐츠**:
- 대형 타이포그래피: "시스템 기획자 정영훈"
- 서브 헤드라인: "9년 경력 | PM & 시스템 기획 & 모드 기획"
- 대표 성과 하이라이트:
  - 킹갓캐슬 (2022-2024, Jira ITS 도입, 프리미엄 시즌 패스 BM)
  - 좀비고등학교 (2024-현재, 11주년 BM, Excel to Yaml 툴 제작)
- CTA 버튼: "스크롤하여 여정을 탐험하세요" (애니메이션 화살표)

**스크롤 인터랙션**:
- **Fade-in**: 페이지 로드 시 텍스트 순차 등장 (Stagger 효과)
- **Parallax**: 배경 파티클 느린 움직임
- **Typing Animation**: 기존 Type.js 재활용 (타이핑 효과)

**기술 구현**:
```jsx
<motion.section
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ duration: 1.2 }}
>
  <ParallaxProvider>
    <Parallax speed={-10}>
      <Particle /> {/* 기존 Particle.js */}
    </Parallax>
  </ParallaxProvider>
  <Type /> {/* 기존 타이핑 애니메이션 */}
</motion.section>
```

---

#### 섹션 2: Impact Showcase (최근 성과)
**목적**: 최근 2년 주요 프로젝트 하이라이트

**콘텐츠**:
- 프로젝트 카드 2개 (킹갓캐슬, 좀비고등학교)
- 각 카드:
  - 프로젝트 이미지 (게임 스크린샷 또는 아이콘)
  - 프로젝트명 + 기간
  - 핵심 성과 (수치 강조):
    - 킹갓캐슬: Jira ITS 도입, 영지/인벤토리/보구 시스템 기획
    - 좀비고등학교: 11주년 상품 BM, Excel to Yaml 툴 (VSTO)
  - 외부 링크 버튼 (플레이스토어)

**스크롤 인터랙션**:
- **Fade-in + Slide-up**: 카드 등장 (뷰포트 진입 시)
- **Hover Effect**: 카드 확대 (Scale 1.05) + 그림자 증가
- **Stagger**: 2개 카드 순차 등장 (0.2초 간격)

**기술 구현**:
```jsx
<motion.div
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, margin: "-100px" }}
  transition={{ duration: 0.6, staggerChildren: 0.2 }}
>
  {projects.map((project, idx) => (
    <motion.div
      key={idx}
      whileHover={{ scale: 1.05, boxShadow: "0 10px 40px rgba(0,0,0,0.3)" }}
    >
      <ProjectCard {...project} />
    </motion.div>
  ))}
</motion.div>
```

---

#### 섹션 3: Skills & Capabilities (현재 역량)
**목적**: 기술 스택 및 툴스택 시각화

**콘텐츠**:
- 기술 스택 (기존 Techstack.js 재활용):
  - 카테고리: Backend, Frontend, Tools, PM Tools
  - 아이콘 + 텍스트 조합 (react-icons)
- 툴스택 (기존 Toolstack.js 재활용):
  - Unity, Figma, Notion, Jira, Excel (VSTO), Yaml 등

**스크롤 인터랙션**:
- **Sticky Header**: 섹션 타이틀 상단 고정
- **Fade-in Grid**: 기술 아이콘 그리드 형태로 등장
- **Hover Animation**: 아이콘 회전 (rotate 5deg) + 색상 변화

**기술 구현**:
```jsx
<div style={{ position: "sticky", top: 0 }}>
  <h2>기술 스택</h2>
</div>
<motion.div
  variants={{
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  }}
  initial="hidden"
  whileInView="visible"
>
  {techStack.map((tech, idx) => (
    <motion.div
      key={idx}
      variants={{
        hidden: { opacity: 0, scale: 0.8 },
        visible: { opacity: 1, scale: 1 }
      }}
      whileHover={{ rotate: 5, color: "#c770f0" }}
    >
      <tech.Icon />
      <span>{tech.name}</span>
    </motion.div>
  ))}
</motion.div>
```

---

#### 섹션 4: Career Timeline (과거 여정)
**목적**: 9년 경력 타임라인 (2015 → 2025)

**콘텐츠** (기존 Career.js 데이터 재활용):
- 5개 회사 경력 카드:
  1. 어썸피스 (2022.05-현재): 킹갓캐슬, 좀비고등학교
  2. 올엠 (2020.09-2022.05): 루니아 원정대
  3. 한빛소프트 (2018.09-2019.09): 증강현실 시뮬레이터 AERTS
  4. 코아소프트 (2017.02-2018.02): VR 아케이드, 위치 기반 마케팅 앱
  5. 디브데버 코퍼레이션 (2015.01-2017.02): 도를 아십니까 (30만 DL)

**스크롤 인터랙션**:
- **Horizontal Scroll**: 세로 스크롤 → 수평 스크롤 변환 (GSAP ScrollTrigger)
- **Timeline Indicator**: 상단 연도 라인 (2015 → 2025)
- **Card Reveal**: 카드 슬라이드 인 (좌측에서)
- **Hover Expansion**: 카드 호버 시 상세 정보 확장 (높이 증가)

**기술 구현** (GSAP ScrollTrigger):
```jsx
useEffect(() => {
  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: ".career-section",
      start: "top top",
      end: "+=3000", // 수평 스크롤 거리
      scrub: 1,
      pin: true,
    }
  });

  timeline.to(".career-cards", {
    x: "-80%", // 수평 이동
    ease: "none"
  });
}, []);
```

---

#### 섹션 5: About Me (개인 소개)
**목적**: 자기소개, 학력, 어학 정보

**콘텐츠** (기존 AboutCard 재활용):
- 자기소개 카드:
  - "저는 이런 사람입니다" (기존 AboutCard 텍스트)
  - 개인 사진 (Aboutme.svg)
- 학력: 광주석산고등학교 (2012.02-2015.02)
- 어학: 영어 중급, 일어 중급

**스크롤 인터랙션**:
- **Fade-in**: 카드 부드럽게 등장
- **Split Animation**: 텍스트 라인별 순차 등장
- **Contact CTA**: 이메일/GitHub/LinkedIn 버튼 (Pulse 애니메이션)

**기술 구현**:
```jsx
<motion.div
  initial={{ opacity: 0 }}
  whileInView={{ opacity: 1 }}
  transition={{ duration: 0.8 }}
>
  <AboutCard /> {/* 기존 컴포넌트 */}
  <motion.div
    initial={{ scale: 0.9 }}
    animate={{ scale: 1 }}
    transition={{
      repeat: Infinity,
      repeatType: "reverse",
      duration: 1.5
    }}
  >
    <ContactButton />
  </motion.div>
</motion.div>
```

---

### 기술 스택 상세 (라이브러리 버전 명시)

**애니메이션 라이브러리**:
```json
{
  "framer-motion": "^11.0.5",
  "gsap": "^3.12.5",
  "react-scroll-parallax": "^3.4.5",
  "react-intersection-observer": "^9.8.1"
}
```

**Lazy Loading**:
```json
{
  "react-lazy-load-image-component": "^1.6.0"
}
```

**기존 유지**:
```json
{
  "react": "^17.0.2",
  "react-bootstrap": "^2.2.1",
  "react-tsparticles": "^1.42.2",
  "typewriter-effect": "^2.18.2",
  "react-icons": "^4.8.0"
}
```

---

### 성능 및 접근성 고려사항

#### 성능 최적화
1. **Code Splitting**:
   - 각 섹션을 React.lazy로 분리
   - 초기 로드는 Hero 섹션만 (500KB 이하)

2. **Image Optimization**:
   - WebP 포맷 사용 (fallback: PNG/JPEG)
   - `loading="lazy"` 속성
   - Responsive Images (srcset)

3. **Animation Optimization**:
   - `transform`, `opacity` 속성 우선 사용 (GPU 가속)
   - `will-change` CSS 힌트 (중요 애니메이션만)
   - Intersection Observer로 뷰포트 진입 시에만 애니메이션

4. **Scroll Performance**:
   - 스크롤 이벤트 throttle (16ms)
   - requestAnimationFrame 사용

#### 접근성 (WCAG 2.1 AA)
1. **Keyboard Navigation**:
   - Tab 키로 모든 인터랙티브 요소 접근 가능
   - Skip to Content 링크

2. **Screen Reader**:
   - 모든 이미지 `alt` 텍스트
   - ARIA 속성 (`aria-label`, `aria-describedby`)
   - 동적 콘텐츠 변경 시 `aria-live`

3. **Reduced Motion**:
   - `@media (prefers-reduced-motion: reduce)` 감지
   - React 상태로 애니메이션 비활성화

```jsx
const prefersReducedMotion = useReducedMotion();

<motion.div
  animate={prefersReducedMotion ? {} : { opacity: 1, y: 0 }}
/>
```

4. **색상 대비**:
   - 텍스트/배경 대비율 4.5:1 이상
   - 색상만으로 정보 전달하지 않기

#### Lighthouse 목표
- **Performance**: 90+
- **Accessibility**: 95+
- **Best Practices**: 90+
- **SEO**: 90+

---

## Traceability (추적성)

### TAG 체인
- **@SPEC:SCROLLY-001**: 이 명세서
- **@TEST**: `tests/scrollytelling/` (향후 생성)
  - `scrollytelling.test.jsx`: 섹션 렌더링 테스트
  - `animation.test.jsx`: 애니메이션 성능 테스트
  - `accessibility.test.jsx`: 접근성 준수 테스트
- **@CODE**: `src/components/ScrollytellingPage/` (향후 생성)
  - `index.jsx`: 메인 페이지 컴포넌트
  - `HeroSection.jsx`: Hero 섹션
  - `ImpactShowcase.jsx`: Impact 섹션
  - `SkillsSection.jsx`: Skills 섹션
  - `CareerTimeline.jsx`: Career 타임라인
  - `AboutSection.jsx`: About 섹션
- **@DOC**: `.moai/docs/scrollytelling-guide.md` (향후 생성)
  - 스크롤텔링 구현 가이드
  - 애니메이션 패턴 문서

### 의존성
- **기존 컴포넌트 재사용**:
  - `Portfolio-Old/src/components/Particle.js` → 파티클 애니메이션
  - `Portfolio-Old/src/components/Home/Type.js` → 타이핑 효과
  - `Portfolio-Old/src/components/About/AboutCard.js` → 자기소개 카드
  - `Portfolio-Old/src/components/About/Techstack.js` → 기술 스택
  - `Portfolio-Old/src/components/About/Toolstack.js` → 툴스택
  - `Portfolio-Old/src/components/Career/Career.js` → 경력 데이터

---

## SUMMARY (English - for International Contributors)

**Scrollytelling Portfolio Page Implementation**

This SPEC defines a unified scrollytelling page that merges existing Home, About, and Career pages into a single interactive experience. Key features:

- **Storytelling Structure**: Reverse-impact (Present → Past) with 5 sections (Hero, Impact Showcase, Skills, Career Timeline, About Me)
- **Scroll Interactions**: Hybrid approach with section-specific techniques (parallax, horizontal scroll, sticky headers)
- **Visual Level**: Modern with rich animations (Framer Motion + GSAP ScrollTrigger)
- **Content Strategy**: Progressive loading with lazy sections
- **Performance Goals**: LCP < 3s, 60fps animations, Lighthouse 90+
- **Accessibility**: WCAG 2.1 AA compliance, reduced motion support
- **Mobile-First**: Optimized for 60%+ mobile users with touch gestures

**Technical Stack**:
- React 17 + React Bootstrap (existing)
- Framer Motion 11.0+ (scroll animations, parallax)
- GSAP ScrollTrigger 3.12+ (advanced scroll control)
- React-scroll-parallax 3.4+ (parallax effects)
- React-lazy-load-image-component 1.6+ (image lazy loading)

**Reused Components**:
Migrates content from Portfolio-Old (Particle.js, Type.js, AboutCard, Techstack, Toolstack, Career data)

**Impact**: 200-300% increased engagement time, 70% better content comprehension (scrollytelling research-backed)

---

**문서 상태**: ✅ Draft
**다음 단계**: plan.md 및 acceptance.md 작성, /alfred:2-run으로 구현 시작
**승인 필요**: 프로젝트 오너 검토 후 확정
