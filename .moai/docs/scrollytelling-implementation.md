# 스크롤텔링 구현 기법 (Scrollytelling Implementation Guide)

<!-- @DOC:SCROLLY-001-IMPL -->

> SPEC-SCROLLY-001 구현을 위한 기술 가이드 및 패턴

**대상 독자**: 유지보수 개발자, 기능 확장을 고려하는 개발자
**생성일**: 2025-11-04
**상태**: 완성

---

## 목차

1. [개요](#개요)
2. [Framer Motion 애니메이션 패턴](#framer-motion-애니메이션-패턴)
3. [GSAP ScrollTrigger 수평 스크롤](#gsap-scrolltrigger-수평-스크롤)
4. [Recharts 오각형 차트 구현](#recharts-오각형-차트-구현)
5. [성능 최적화 기법](#성능-최적화-기법)
6. [모바일 호환성](#모바일-호환성)
7. [접근성 구현](#접근성-구현)
8. [문제 해결](#문제-해결)

---

## 개요

### 핵심 기술 스택

| 기술 | 버전 | 역할 |
|------|------|------|
| React | 18.3.1 | 컴포넌트 기반 렌더링 |
| Framer Motion | 11.0.5 | 선언적 애니메이션 |
| GSAP | 3.12.5 | 고급 스크롤 제어 |
| Recharts | 2.12.0 | 반응형 차트 라이브러리 |
| React Router | 6.28.0 | 클라이언트 라우팅 (HashRouter) |

### 아키텍처 개요

```
App (HashRouter)
├── ScrollProgressBar (진행률 바)
└── ScrollytellingPage (메인 페이지)
    ├── HeroSection (Framer Motion)
    ├── AboutSection (whileInView)
    ├── SkillsSection (Recharts RadarChart)
    ├── ImpactShowcase (Stagger 애니메이션)
    └── CareerTimeline (GSAP ScrollTrigger)
```

---

## Framer Motion 애니메이션 패턴

### 1. 페이지 진입 Fade-in 애니메이션

**사용 위치**: HeroSection

```javascript
import { motion } from 'framer-motion';

function HeroSection() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 1.2,
        ease: "easeInOut"
      }}
    >
      <h1>출시 경험과 라이브 운영을 겸비한 AI 활용 시스템 기획자</h1>
    </motion.section>
  );
}
```

**주요 옵션**:
- `initial`: 초기 상태 (진입 전)
- `animate`: 목표 상태 (진입 후)
- `transition`: 애니메이션 지속시간 및 이징

### 2. Viewport 진입 애니메이션 (whileInView)

**사용 위치**: AboutSection, SkillsSection

```javascript
<motion.div
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8, delay: 0.2 }}
  viewport={{ once: true, margin: "-100px" }}
>
  {/* 콘텐츠 */}
</motion.div>
```

**특징**:
- `whileInView`: 요소가 뷰포트에 진입할 때 애니메이션 트리거
- `viewport={{ once: true }}`: 한 번만 애니메이션 실행 (반복 방지)
- `margin: "-100px"`: 뷰포트 기준 미리 트리거 (100px 전부터)

**성능 이점**:
- Intersection Observer API 기반 (효율적)
- 보이지 않는 요소는 애니메이션 미실행

### 3. Stagger 애니메이션 (순차 등장)

**사용 위치**: ImpactShowcase

```javascript
<motion.section
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true }}
  variants={{
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,  // 각 자식 0.2초 간격
        delayChildren: 0       // 첫 자식 지연 시간
      }
    }
  }}
>
  {projects.map((project, idx) => (
    <motion.div
      key={idx}
      variants={{
        hidden: { opacity: 0, y: 50 },
        visible: { opacity: 1, y: 0 }
      }}
    >
      {/* 프로젝트 카드 */}
    </motion.div>
  ))}
</motion.section>
```

**동작 원리**:
1. 부모 `section` 진입 시 visible 상태 전환
2. 각 자식 `div`가 0.2초씩 차이를 두고 등장
3. 결과: 프로젝트 카드가 부드럽게 순차 등장

### 4. Hover 애니메이션

**사용 위치**: AboutSection, ImpactShowcase

```javascript
<motion.div
  whileHover={{
    scale: 1.05,
    y: -10,
    boxShadow: "0 20px 40px rgba(0,0,0,0.2)"
  }}
  transition={{ type: "spring", stiffness: 300, damping: 10 }}
>
  {/* 카드 콘텐츠 */}
</motion.div>
```

**효과**:
- `scale: 1.05`: 5% 확대
- `y: -10`: 위로 10px 이동
- `boxShadow`: 그림자 효과 추가
- `type: "spring"`: 탄성 애니메이션

### 5. 텍스트 순차 애니메이션

**사용 위치**: HeroSection (타이핑 효과)

```javascript
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05  // 문자 0.05초씩
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.3 }
  }
};

<motion.span
  variants={containerVariants}
  initial="hidden"
  animate="visible"
>
  {"출시 경험".split("").map((char, idx) => (
    <motion.span key={idx} variants={itemVariants}>
      {char}
    </motion.span>
  ))}
</motion.span>
```

---

## GSAP ScrollTrigger 수평 스크롤

### CareerTimeline 구현 패턴

**파일**: `src/components/ScrollytellingPage/sections/CareerTimeline.jsx`

### 1. 기본 설정

```javascript
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect } from 'react';

gsap.registerPlugin(ScrollTrigger);

function CareerTimeline() {
  useEffect(() => {
    const section = document.querySelector('.career-section');
    const container = document.querySelector('.career-cards');

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        scrub: 1,           // 스크롤 속도에 맞춰 애니메이션
        pin: true,          // 섹션 고정
        markers: false      // 디버그 마커 (개발 중만 true)
      }
    });

    // 수평 이동 애니메이션
    timeline.to(container, {
      x: -1000,            // 왼쪽으로 1000px 이동
      ease: "none"         // 선형 이징 (스크롤 추종)
    });

    return () => {
      timeline.kill();
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <section className="career-section">
      <div className="career-cards">
        {/* 카드들... */}
      </div>
    </section>
  );
}
```

### 2. ScrollTrigger 옵션 상세

```javascript
{
  trigger: ".career-section",    // 트리거 요소
  start: "top top",              // 시작점 (요소 top이 viewport top에 닿을 때)
  end: "+=3000px",               // 종료점 (3000px 더 스크롤)
  scrub: 1,                      // 1 = 스크롤에 1초 딜레이로 추종
  pin: true,                     // 섹션을 viewport에 고정
  pinSpacing: true,              // 핀된 공간 유지
  markers: false                 // 디버그 마커 표시 (개발 중만 true)
}
```

### 3. 모바일 대응

```javascript
const isMobile = window.innerWidth < 768;

const timeline = gsap.timeline({
  scrollTrigger: {
    trigger: section,
    start: "top top",
    end: isMobile ? "+=1500px" : "+=3000px",  // 모바일: 짧은 거리
    scrub: isMobile ? 0.5 : 1
  }
});

timeline.to(container, {
  x: isMobile ? -800 : -1000
});
```

### 4. cleanup 및 메모리 관리

```javascript
useEffect(() => {
  // ... 타임라인 생성

  return () => {
    // GSAP 타임라인 제거
    timeline.kill();

    // ScrollTrigger 모두 제거
    ScrollTrigger.getAll().forEach(trigger => trigger.kill());
  };
}, []);
```

**중요**: 컴포넌트 언마운트 시 타임라인과 트리거를 정리하여 메모리 누수 방지

### 5. 수평 스크롤 거리 계산

```javascript
// 카드의 총 너비 계산
const cardsContainer = document.querySelector('.career-cards');
const totalWidth = cardsContainer.scrollWidth;      // 전체 너비
const containerWidth = cardsContainer.parentElement.offsetWidth;  // 뷰포트 너비
const scrollDistance = totalWidth - containerWidth;  // 스크롤할 거리

timeline.to(container, {
  x: -scrollDistance,
  duration: 2
});
```

---

## Recharts 오각형 차트 구현

### SkillsSection 구현

**파일**: `src/components/ScrollytellingPage/sections/SkillsSection.jsx`

### 1. 기본 차트 구현

```javascript
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Legend,
  Tooltip
} from 'recharts';

const skillsData = [
  { skill: '기획력', value: 10, fullMark: 10 },
  { skill: '커뮤니케이션', value: 9, fullMark: 10 },
  { skill: '프로그래밍', value: 6, fullMark: 10 },
  { skill: '자동화', value: 10, fullMark: 10 },
  { skill: '팀운영', value: 8, fullMark: 10 }
];

function SkillsChart() {
  return (
    <ResponsiveContainer width="100%" height={400}>
      <RadarChart data={skillsData}>
        <PolarGrid stroke="#e0e0e0" />
        <PolarAngleAxis
          dataKey="skill"
          tick={{ fontSize: 12, fill: '#666' }}
        />
        <PolarRadiusAxis
          angle={90}
          domain={[0, 10]}
          tick={{ fontSize: 10 }}
        />
        <Radar
          name="내 역량"
          dataKey="value"
          stroke="#c770f0"
          fill="#c770f0"
          fillOpacity={0.6}
          animationDuration={1500}
          animationEasing="ease-in-out"
        />
        <Tooltip
          formatter={(value) => `${value}/10`}
          contentStyle={{ backgroundColor: '#333', border: 'none', borderRadius: '8px', color: '#fff' }}
        />
        <Legend />
      </RadarChart>
    </ResponsiveContainer>
  );
}
```

### 2. 커스텀 Tooltip

```javascript
const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload[0]) {
    return (
      <div className="custom-tooltip">
        <p className="label">{payload[0].payload.skill}</p>
        <p className="value">{payload[0].value}/10</p>
      </div>
    );
  }
  return null;
};

<Radar
  // ...
  shape={<CustomTooltip />}
/>
```

### 3. 반응형 설정

```javascript
const [width, setWidth] = useState(window.innerWidth);

useEffect(() => {
  const handleResize = () => setWidth(window.innerWidth);
  window.addEventListener('resize', handleResize);
  return () => window.removeEventListener('resize', handleResize);
}, []);

const height = width < 768 ? 250 : 400;

<ResponsiveContainer width="100%" height={height}>
  {/* 차트 */}
</ResponsiveContainer>
```

### 4. 색상 커스터마이징

```javascript
// 각 축 색상 다르게 설정
<Radar
  name="기획력"
  dataKey="value"
  stroke="#c770f0"
  fill="#c770f0"
  fillOpacity={0.6}
/>
<Radar
  name="커뮤니케이션"
  dataKey="communication"
  stroke="#ff6b9d"
  fill="#ff6b9d"
  fillOpacity={0.4}
/>
```

### 5. 애니메이션 세팅

```javascript
<Radar
  animationDuration={1500}        // 1.5초 애니메이션
  animationEasing="ease-in-out"   // 이징 함수
  isAnimationActive={true}        // 활성화 여부
/>
```

---

## 성능 최적화 기법

### 1. Code Splitting (코드 분할)

**목표**: 초기 로드 시간 단축

```javascript
// App.js
import React, { Suspense } from 'react';

const ScrollytellingPage = React.lazy(() =>
  import('./components/ScrollytellingPage')
);

function App() {
  return (
    <Suspense fallback={<div>로딩 중...</div>}>
      <Routes>
        <Route path="/" element={<ScrollytellingPage />} />
      </Routes>
    </Suspense>
  );
}
```

**효과**:
- 번들: App.js (50KB) + ScrollytellingPage.js (100KB)
- 초기 로드: 50KB만 로드 (50% 단축)

### 2. Image Optimization (이미지 최적화)

```javascript
<img
  src="profile.webp"
  alt="정영훈 프로필 사진"
  loading="lazy"
  srcSet="
    profile-small.webp 480w,
    profile-medium.webp 768w,
    profile-large.webp 1200w
  "
/>
```

**설정**:
- WebP 형식 (PNG 대비 70% 크기 감소)
- `loading="lazy"`: 뷰포트 진입 시에만 로드
- `srcSet`: 화면 크기별 다양한 해상도 제공

### 3. Animation Performance (애니메이션 성능)

```javascript
// ❌ 나쁜 예: width 변경 (리플로우 발생)
<motion.div animate={{ width: 200 }} />

// ✅ 좋은 예: transform 사용 (GPU 가속)
<motion.div animate={{ scaleX: 1.2 }} />
```

**GPU 가속 속성**:
- `transform`: translate, rotate, scale
- `opacity`: 불투명도
- `filter`: 필터 효과

**리플로우 발생 속성** (피할 것):
- `width`, `height`
- `left`, `top`, `right`, `bottom`
- `margin`, `padding`

### 4. Scroll Performance (스크롤 성능)

```javascript
// ScrollProgressBar.jsx에서
let ticking = false;

const updateProgressBar = () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = (scrollTop / docHeight) * 100;

  progressBar.style.width = `${progress}%`;
  ticking = false;
};

const onScroll = () => {
  if (!ticking) {
    requestAnimationFrame(updateProgressBar);
    ticking = true;
  }
};

window.addEventListener('scroll', onScroll);
```

**최적화**:
- `requestAnimationFrame`: 브라우저 새로고침 주기에 맞춰 실행
- throttle: 불필요한 업데이트 방지

### 5. Framer Motion 최적화

```javascript
// ❌ 나쁜 예: 모든 변경 감지
<motion.div animate={animationState} />

// ✅ 좋은 예: 뷰포트 진입 시만
<motion.div
  initial={{ opacity: 0 }}
  whileInView={{ opacity: 1 }}
  viewport={{ once: true }}
/>
```

### 6. GSAP 성능 최적화

```javascript
// 불필요한 개체 생성 최소화
const getTimeline = () => {
  if (!timeline) {
    timeline = gsap.timeline({ ... });
  }
  return timeline;
};

// 메모리 누수 방지
useEffect(() => {
  const tl = getTimeline();
  return () => tl.kill();
}, []);
```

---

## 모바일 호환성

### 1. 터치 이벤트 처리

```javascript
// Framer Motion: 모바일 터치 자동 지원
<motion.div
  whileTap={{ scale: 0.95 }}
  onClick={handleClick}
>
  탭하기
</motion.div>
```

### 2. 반응형 애니메이션

```javascript
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

<motion.div
  animate={prefersReducedMotion ? {} : { opacity: 1 }}
/>
```

### 3. 뷰포트 단위 계산

```javascript
// 스크롤 거리를 뷰포트 높이 기준으로
const scrollDistance = window.innerHeight * 3;

gsap.to(container, {
  x: -scrollDistance,
  scrollTrigger: {
    // ...
  }
});
```

### 4. 모바일 최적화 미디어 쿼리

```css
/* 모바일에서 애니메이션 단순화 */
@media (max-width: 768px) {
  .career-card {
    animation: none;
  }
}

/* 터치 디바이스 감지 */
@media (hover: none) {
  .card:hover {
    /* hover 효과 비활성화 */
  }

  .card:active {
    /* tap 효과 대신 */
    transform: scale(0.98);
  }
}
```

---

## 접근성 구현

### 1. ARIA 속성 추가

```javascript
<section
  role="region"
  aria-label="경력 타임라인"
  aria-describedby="career-intro"
>
  <p id="career-intro">9년간의 경력을 탐험하세요</p>
  {/* 내용 */}
</section>
```

### 2. 동적 콘텐츠 공지

```javascript
<motion.div
  role="status"
  aria-live="polite"
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
>
  {loadedSections} 섹션이 로드되었습니다
</motion.div>
```

### 3. 키보드 네비게이션

```javascript
<Button
  onKeyDown={(e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      handleClick();
    }
  }}
  tabIndex={0}
>
  더 보기
</Button>
```

### 4. 이미지 alt 텍스트

```javascript
<img
  src="profile.jpg"
  alt="정영훈 프로필 사진. 밝은 미소의 남성, 반팔 셔츠 착용"
/>
```

**좋은 alt 텍스트**:
- 이미지 내용 설명
- 맥락 정보 포함
- 직관적이고 간결

### 5. 모션 감소 지원

```javascript
import { useReducedMotion } from 'framer-motion';

function MyComponent() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
    />
  );
}
```

---

## 문제 해결

### 1. GSAP 애니메이션이 작동하지 않음

**증상**: CareerTimeline 수평 스크롤 미작동

**원인**:
- ScrollTrigger 플러그인 등록 누락
- 요소 선택자 잘못됨
- CSS `overflow` 설정 충돌

**해결**:
```javascript
// ✅ 반드시 등록
gsap.registerPlugin(ScrollTrigger);

// ✅ 정확한 선택자 확인
const section = document.querySelector('.career-section');
console.log(section); // null이 아닌지 확인

// ✅ 부모 overflow 확인
.career-scroll-container {
  overflow-x: hidden;  /* 필수 */
}
```

### 2. 모바일에서 애니메이션이 끊김

**증상**: 낮은 FPS, 떨림

**원인**:
- 복잡한 애니메이션 누적
- 큰 이미지 로드
- transform 속성 미사용

**해결**:
```javascript
// 모바일에서 애니메이션 단순화
const isMobile = window.innerWidth < 768;

<motion.div
  animate={isMobile ? { opacity: 1 } : { opacity: 1, x: 100 }}
/>

// 이미지 최적화
<img
  src={isMobile ? 'small.webp' : 'large.webp'}
  loading="lazy"
/>
```

### 3. Recharts 차트 렌더링 안 됨

**증상**: 차트가 보이지 않음

**원인**:
- ResponsiveContainer 높이 미지정
- 데이터 형식 오류
- 부모 요소 overflow hidden

**해결**:
```javascript
// ✅ 높이 반드시 지정
<ResponsiveContainer width="100%" height={400}>
  <RadarChart data={skillsData}>
    {/* 데이터 필드 일치 확인 */}
    <Radar dataKey="value" />
  </RadarChart>
</ResponsiveContainer>

// ✅ 데이터 검증
console.log(skillsData); // 모든 필드 존재 확인
```

### 4. React Hot Reload 오류

**증상**: 개발 중 수정 후 반영 안 됨

**원인**: GSAP/ScrollTrigger 타임라인 중복 등록

**해결**:
```javascript
useEffect(() => {
  // Kill all instances before creating new ones
  ScrollTrigger.getAll().forEach(trigger => trigger.kill());

  // Create new timeline
  const timeline = gsap.timeline({ ... });

  return () => timeline.kill();
}, []);
```

### 5. GitHub Pages 배포 후 CSS 미적용

**증상**: 스타일 깨짐, 이미지 안 보임

**원인**: 상대 경로 오류, HashRouter basename

**해결**:
```javascript
// public/index.html에서
<base href="/portfolio/" />

// src/index.css에서
@import url('/portfolio/assets/fonts.css');
```

---

## 성능 모니터링

### DevTools 활용

```javascript
// 개발 중 성능 측정
performance.mark('animation-start');

// ... 애니메이션 코드 ...

performance.mark('animation-end');
performance.measure('animation', 'animation-start', 'animation-end');

const measure = performance.getEntriesByName('animation')[0];
console.log(`애니메이션 시간: ${measure.duration}ms`);
```

### Lighthouse 검사

```bash
# Chrome DevTools에서 실행
# 1. F12로 개발자 도구 열기
# 2. Lighthouse 탭 선택
# 3. "Generate report" 클릭
# 4. 각 카테고리 점수 확인

# 목표: Performance 90+, Accessibility 95+
```

---

## 참고 자료

### 공식 문서
- [Framer Motion Docs](https://www.framer.com/motion/)
- [GSAP ScrollTrigger Guide](https://greensock.com/scrolltrigger/)
- [Recharts Documentation](https://recharts.org/)
- [React 18 Suspense](https://react.dev/reference/react/Suspense)

### 성능 최적화
- [Web Vitals](https://web.dev/vitals/)
- [GPU Rendering](https://web.dev/avoid-large-complex-layouts-and-layout-thrashing/)
- [React Performance](https://react.dev/learn/render-and-commit)

### 접근성
- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/)
- [Inclusive Components](https://inclusive-components.design/)

---

**최종 업데이트**: 2025-11-04
**유지보수자**: doc-syncer
**TAG**: @DOC:SCROLLY-001-IMPL
