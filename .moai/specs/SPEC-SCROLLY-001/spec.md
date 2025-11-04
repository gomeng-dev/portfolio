# 포트폴리오 통합 스크롤텔링 페이지 구현
<!-- @SPEC:SCROLLY-001 -->

---

## YAML Metadata

```yaml
id: SCROLLY-001
version: 0.0.3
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

### v0.0.3 (2025-11-04)
- **CHANGED**: 배포 플랫폼을 Synology NAS에서 GitHub Pages로 변경
- **ADDED**: React Router HashRouter 전략 적용 (URL: /#/)
- **ADDED**: GitHub Actions CI/CD 워크플로우 자동 배포
- **ADDED**: gh-pages 패키지를 통한 수동 배포 지원
- **ENVIRONMENT**: GitHub Pages (정적 사이트 호스팅)
- **DOMAIN**: `<username>.github.io/portfolio`
- **AUTHOR**: @Goos

### v0.0.2 (2025-11-04)
- **오각형 그래프 (Pentagon Skills Chart) 추가** (spec-builder)
  - Skills 섹션에 5가지 핵심 역량 시각화 추가
  - Recharts 라이브러리 기반 Radar Chart 구현
  - 축: 기획력(10/10), 커뮤니케이션(9/10), 프로그래밍(6/10), 자동화(10/10), 팀운영(8/10)
- **ResumeTemplate.pdf 포맷 참고**
  - 섹션 구조 재배치: Hero → About Me → Skills → Impact Showcase → Career Timeline
  - PROFILE 섹션 구조 적용 (프로필 사진 + 해시태그 + 연락처)
  - About Me 섹션에 3가지 핵심 가치 추가 (효율성, 유연함, 머리는 차갑게 가슴은 뜨겁게)
- **픽셀트라이브 경력 추가** (2025.09 - 2025.11)
  - Career Timeline에 최신 경력 데이터 추가
  - 6개 회사 타임라인으로 확장 (기존 5개 → 6개)
- **스토리텔링 정보 반영**
  - Hero 섹션 메인 카피 업데이트: "출시 경험과 라이브 운영을 겸비한 AI 활용 시스템 기획자"
  - Impact Showcase 섹션 3개 프로젝트로 확장 (킹갓캐슬, 좀비고등학교, 가디스오더)
  - 최근 2년 성과 중심으로 콘텐츠 재구성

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
v0.0.2 Update: Added pentagon skills chart visualization (5 core competencies), restructured sections based on ResumeTemplate.pdf (Hero → About Me → Skills → Impact Showcase → Career Timeline), added Pixeltribe career history (2025.09-2025.11), and updated storytelling content with AI-powered system planner positioning and 3-project Impact Showcase (King God Castle, Zombie High School, Gardis Order).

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

### 개발 환경
- **프레임워크**: React 18.3+ (SPA)
- **UI 라이브러리**: React Bootstrap 2.10+
- **애니메이션**:
  - Framer Motion 11.0.5 (스크롤 애니메이션, 패럴랙스)
  - GSAP ScrollTrigger 3.12.5 (고급 스크롤 제어)
  - react-scroll-parallax 3.4+ (패럴랙스 효과)
- **차트 라이브러리**: Recharts 2.12+ (오각형 스킬 차트)
- **파티클 애니메이션**: react-tsparticles (기존 Particle.js 활용)
- **아이콘**: react-icons (기존 프로젝트 사용 중)
- **Lazy Loading**: react-lazy-load-image-component 1.6+

### 배포 환경
- **호스팅**: GitHub Pages (정적 사이트)
- **도메인**: `<username>.github.io/portfolio` (기본 도메인)
- **HTTPS**: 자동 제공 (GitHub Pages 기본)
- **라우팅**: React Router HashRouter (/#/ 패턴)
- **빌드**: npm run build → /build 폴더
- **배포 브랜치**: gh-pages

### CI/CD
- **GitHub Actions**: main 브랜치 push 시 자동 배포
- **수동 배포**: `npm run deploy` (gh-pages 패키지)
- **빌드 시간**: < 5분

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

### 배포 가정
1. **정적 사이트 호스팅**: GitHub Pages (SSR 불가, CSR only)
2. **HashRouter 사용**: URL에 # 포함 (예: /#/about)
3. **HTTPS 기본 제공**: GitHub Pages 자동 SSL
4. **SEO 제한**: CSR + HashRouter로 인한 SEO 제약 (react-helmet으로 최소화)
5. **Base URL**: `/portfolio` (리포지토리명)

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
- 섹션 순서: Hero (현재) → About Me (개인 소개) → Skills & Capabilities (현재 역량) → Impact Showcase (최근 성과) → Career Timeline (과거 여정)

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

**R-SCROLLY-006**: 시스템은 Skills 섹션에서 5가지 핵심 역량을 오각형 그래프로 시각화해야 한다.
- Recharts Radar Chart 사용
- 5개 축: 기획력(10/10), 커뮤니케이션(9/10), 프로그래밍(6/10), 자동화(10/10), 팀운영(8/10)

### Deployment Requirements (배포 요구사항)

**R-SCROLLY-007**: 시스템은 GitHub Pages에 React SPA로 배포되어야 한다.
- 정적 사이트 호스팅
- HTTPS 자동 제공

**R-SCROLLY-008**: 시스템은 HashRouter를 사용하여 라우팅을 처리해야 한다.
- URL 형식: `/#/` (예: `/#/about`)
- 새로고침 시에도 라우팅 유지

**R-SCROLLY-009** (Event-driven): WHEN main 브랜치에 코드가 push되면, 시스템은 GitHub Actions를 통해 자동으로 빌드 및 배포되어야 한다.
- 워크플로우 파일: `.github/workflows/deploy.yml`
- Node.js 18 환경
- npm ci → npm run build → gh-pages 배포

**R-SCROLLY-010** (State-driven): WHILE 배포가 진행 중일 때, 시스템은 GitHub Actions 워크플로우 상태를 표시해야 한다.
- Actions 탭에서 진행 상황 확인 가능
- 성공/실패 상태 명확히 표시

**R-SCROLLY-011** (Optional): WHERE 수동 배포가 필요한 경우, 시스템은 `npm run deploy` 명령으로 배포할 수 있다.
- gh-pages 패키지 사용
- predeploy 스크립트 자동 실행

**R-SCROLLY-012** (Unwanted Behaviors): IF 빌드가 실패하면, 시스템은 배포를 중단하고 에러 로그를 표시해야 한다.
- GitHub Actions 워크플로우 실패
- 에러 메시지 명확히 표시
- 이전 배포 버전 유지

### Event-driven Requirements (이벤트 기반)

**R-SCROLLY-101**: WHEN 사용자가 페이지에 진입하면, 시스템은 Hero 섹션(현재 소개)을 먼저 보여줘야 한다.
- Fade-in 애니메이션으로 등장
- 강렬한 첫인상 제공 ("출시 경험과 라이브 운영을 겸비한 AI 활용 시스템 기획자")

**R-SCROLLY-102**: WHEN 사용자가 스크롤을 시작하면, 시스템은 Waypoint에 따라 애니메이션을 트리거해야 한다.
- Intersection Observer API 활용
- 뷰포트 진입 시점에 애니메이션 시작

**R-SCROLLY-103**: WHEN 사용자가 특정 섹션에 도달하면, 시스템은 해당 섹션의 콘텐츠를 lazy load해야 한다.
- React.lazy + Suspense 활용
- 로딩 스피너 또는 스켈레톤 UI 표시

**R-SCROLLY-104**: WHEN 사용자가 Hero 섹션을 지나치면, 시스템은 About Me 섹션을 표시해야 한다.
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

**R-SCROLLY-205**: WHILE Skills 섹션이 뷰포트에 진입하면, 시스템은 오각형 그래프를 애니메이션으로 그려야 한다.
- Recharts Radar Chart 애니메이션
- 데이터 포인트 순차 등장 (Stagger 효과)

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
- 프로필 사진 (상단 우측 또는 중앙)
- 대형 타이포그래피: "출시 경험과 라이브 운영을 겸비한 AI 활용 시스템 기획자"
- 이름: "정영훈"
- 해시태그: #출시경험 #라이브운영 #AI활용 #프로그래밍 #시스템기획 #자동화 #데이터기반 #PM
- 연락처: 이메일, GitHub, LinkedIn 버튼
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

  <img src="profile.jpg" alt="정영훈 프로필 사진" className="profile-photo" />
  <Type /> {/* 타이핑 애니메이션 */}

  <motion.div className="hashtags">
    {hashtags.map((tag, idx) => (
      <span key={idx} className="hashtag">{tag}</span>
    ))}
  </motion.div>

  <div className="contact-buttons">
    <Button href="mailto:example@example.com">이메일</Button>
    <Button href="https://github.com/...">GitHub</Button>
    <Button href="https://linkedin.com/...">LinkedIn</Button>
  </div>
</motion.section>
```

---

#### 섹션 2: About Me (개인 소개)
**목적**: 3가지 핵심 가치 전달 (ResumeTemplate.pdf 참고)

**콘텐츠**:
- 섹션 타이틀: "저는 이런 사람입니다"
- 3가지 핵심 가치:
  1. **효율성을 중시합니다**
     - 프로젝트의 방향성과 성격을 이해하는 것을 기본이라 생각합니다
     - 추상적인 아이디어를 최적의 형태로 구체화하고 개연성과 일관성, 디테일까지 빈틈없이 기획합니다
     - 빈도 높은 반복성 업무는 자동화하여 업무 효율을 높입니다
  2. **유연함을 추구합니다**
     - 다양한 변수에 대응할 수 있게 확장성을 고려한 기획을 합니다
     - 스스로의 생각을 무리하게 고집하지 않고, 타당성이 충분하다면 의견을 합쳐 최선책을 세웁니다
  3. **머리는 차갑게, 가슴은 뜨겁게**
     - 이상적인 최선책을 떠올려도, 비현실적이라면 현실적인 차선책을 찾습니다
     - 열정과 현실성의 균형을 유지하며 실행 가능한 선을 추구합니다

**스크롤 인터랙션**:
- **Fade-in**: 카드 부드럽게 등장
- **Split Animation**: 텍스트 라인별 순차 등장
- **Number Counter**: 각 항목 번호 애니메이션 (1 → 2 → 3)

**기술 구현**:
```jsx
<motion.section
  initial={{ opacity: 0 }}
  whileInView={{ opacity: 1 }}
  transition={{ duration: 0.8 }}
>
  <h2>저는 이런 사람입니다</h2>

  <div className="core-values">
    {coreValues.map((value, idx) => (
      <motion.div
        key={idx}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: idx * 0.3 }}
        className="value-card"
      >
        <h3>{value.number}️⃣ {value.title}</h3>
        <ul>
          {value.points.map((point, i) => (
            <li key={i}>{point}</li>
          ))}
        </ul>
      </motion.div>
    ))}
  </div>
</motion.section>
```

---

#### 섹션 3: Skills & Capabilities (현재 역량)
**목적**: 기술 스택 및 오각형 그래프 시각화

**콘텐츠**:
- **오각형 스킬 차트** (Recharts Radar Chart):
  - 축 1: 기획력 (Planning) - 10/10
  - 축 2: 커뮤니케이션 (Communication) - 9/10
  - 축 3: 프로그래밍 능력 (Programming) - 6/10
  - 축 4: 자동화 (Automation) - 10/10
  - 축 5: 팀운영 (Team Management) - 8/10
- 기술 스택 (기존 Techstack.js 재활용):
  - 카테고리: Backend, Frontend, Tools, PM Tools
  - 아이콘 + 텍스트 조합 (react-icons)
- 툴스택 (기존 Toolstack.js 재활용):
  - Unity, Figma, Notion, Jira, Excel (VSTO), Yaml 등

**스크롤 인터랙션**:
- **Sticky Header**: 섹션 타이틀 상단 고정
- **Radar Chart Animation**: 차트 데이터 포인트 순차 등장
- **Fade-in Grid**: 기술 아이콘 그리드 형태로 등장
- **Hover Animation**: 아이콘 회전 (rotate 5deg) + 색상 변화

**기술 구현**:
```jsx
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';

const skillsData = [
  { skill: '기획력', value: 10, fullMark: 10 },
  { skill: '커뮤니케이션', value: 9, fullMark: 10 },
  { skill: '프로그래밍', value: 6, fullMark: 10 },
  { skill: '자동화', value: 10, fullMark: 10 },
  { skill: '팀운영', value: 8, fullMark: 10 },
];

function SkillsSection() {
  return (
    <section>
      <div style={{ position: 'sticky', top: 0, zIndex: 10 }}>
        <h2>기술 스택</h2>
      </div>

      {/* 오각형 스킬 차트 */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="skills-chart"
      >
        <ResponsiveContainer width="100%" height={400}>
          <RadarChart data={skillsData}>
            <PolarGrid />
            <PolarAngleAxis dataKey="skill" />
            <PolarRadiusAxis angle={90} domain={[0, 10]} />
            <Radar
              name="Skills"
              dataKey="value"
              stroke="#c770f0"
              fill="#c770f0"
              fillOpacity={0.6}
              animationDuration={1500}
            />
          </RadarChart>
        </ResponsiveContainer>
      </motion.div>

      {/* 기존 기술 스택 */}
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
        viewport={{ once: true }}
      >
        <Techstack />
      </motion.div>

      <h2>사용하는 툴</h2>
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
        viewport={{ once: true }}
      >
        <Toolstack />
      </motion.div>
    </section>
  );
}
```

---

#### 섹션 4: Impact Showcase (최근 성과)
**목적**: 최근 2년 주요 프로젝트 하이라이트 (2024-2025)

**콘텐츠**:
- 프로젝트 카드 3개 (킹갓캐슬, 좀비고등학교, 가디스오더)
- 각 카드:
  - 프로젝트 이미지 (게임 스크린샷 또는 아이콘)
  - 프로젝트명 + 기간
  - 핵심 성과 (수치 강조):
    - **킹갓캐슬** (2022-2024):
      - 누적 다운로드: XX만 건 달성
      - 시스템 UI/UX 기획 (영지, 인벤토리, 보구, 가챠, 장신구)
      - 프리미엄 시즌 패스 BM 기획
    - **좀비고등학교** (2024-현재):
      - 11주년 BM 기획 및 런칭
      - 모드 기획 (크리스마스 멜로디, 요정들의 가든파티, 좀비고 리부트 ACT2)
      - 애자일 기반 업무 프로세스 도입
    - **가디스오더** (2025):
      - 이벤트 시스템 기획 및 설계
      - 데이터 관리 툴 개발
      - 시스템 설계 문서 작성
  - 외부 링크 버튼 (플레이스토어)

**스크롤 인터랙션**:
- **Fade-in + Slide-up**: 카드 등장 (뷰포트 진입 시)
- **Hover Effect**: 카드 확대 (Scale 1.05) + 그림자 증가
- **Stagger**: 3개 카드 순차 등장 (0.2초 간격)

**기술 구현**:
```jsx
const projects = [
  {
    title: '킹갓캐슬',
    period: '2022.05 - 2024.11',
    achievements: [
      '누적 다운로드: XX만 건 달성',
      '시스템 UI/UX 기획 (영지, 인벤토리, 보구, 가챠, 장신구)',
      '프리미엄 시즌 패스 BM 기획'
    ],
    link: 'https://play.google.com/...'
  },
  {
    title: '좀비고등학교',
    period: '2024.11 - 현재',
    achievements: [
      '11주년 BM 기획 및 런칭',
      '모드 기획 (크리스마스 멜로디, 요정들의 가든파티)',
      '애자일 기반 업무 프로세스 도입'
    ],
    link: 'https://play.google.com/...'
  },
  {
    title: '가디스오더',
    period: '2025.09 - 2025.11',
    achievements: [
      '이벤트 시스템 기획 및 설계',
      '데이터 관리 툴 개발',
      '시스템 설계 문서 작성'
    ],
    link: null
  }
];

<motion.section
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true, margin: "-100px" }}
  variants={{
    visible: {
      transition: { staggerChildren: 0.2 }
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
      whileHover={{
        scale: 1.05,
        boxShadow: "0 10px 40px rgba(0,0,0,0.3)"
      }}
    >
      <h3>{project.title}</h3>
      <p>{project.period}</p>
      <ul>
        {project.achievements.map((item, i) => <li key={i}>{item}</li>)}
      </ul>
      {project.link && (
        <Button href={project.link} target="_blank">
          플레이스토어
        </Button>
      )}
    </motion.div>
  ))}
</motion.section>
```

---

#### 섹션 5: Career Timeline (과거 여정)
**목적**: 9년 경력 타임라인 (2015 → 2025)

**콘텐츠** (역순 타임라인):
- 6개 회사 경력 카드:
  1. **픽셀트라이브** (2025.09 - 2025.11, 2개월):
     - 직책: 시스템기획 파트
     - 프로젝트: 가디스오더 (Gardis Order)
     - 담당 업무: 이벤트 시스템 기획 및 설계, 데이터 관리 툴 개발, 시스템 설계 문서 작성
     - 해시태그: #시스템기획 #이벤트시스템 #데이터관리 #툴개발
  2. **어썸피스** (2022.05 - 현재):
     - 킹갓캐슬 (2022-2024), 좀비고등학교 (2024-현재)
  3. **올엠** (2020.09 - 2022.05):
     - 루니아 원정대
  4. **한빛소프트** (2018.09 - 2019.09):
     - 증강현실 시뮬레이터 AERTS
  5. **코아소프트** (2017.02 - 2018.02):
     - VR 아케이드, 위치 기반 마케팅 앱
  6. **디브데버 코퍼레이션** (2015.01 - 2017.02):
     - 도를 아십니까 (30만 DL)

**스크롤 인터랙션**:
- **Horizontal Scroll**: 세로 스크롤 → 수평 스크롤 변환 (GSAP ScrollTrigger)
- **Timeline Indicator**: 상단 연도 라인 (2015 → 2025)
- **Card Reveal**: 카드 슬라이드 인 (좌측에서)
- **Hover Expansion**: 카드 호버 시 상세 정보 확장 (높이 증가)

**기술 구현** (GSAP ScrollTrigger):
```jsx
const companies = [
  {
    name: '픽셀트라이브',
    period: '2025.09-2025.11',
    projects: ['가디스오더'],
    description: '이벤트 시스템 기획 및 설계, 데이터 관리 툴 개발',
    hashtags: ['#시스템기획', '#이벤트시스템', '#데이터관리', '#툴개발']
  },
  {
    name: '어썸피스',
    period: '2022.05-현재',
    projects: ['킹갓캐슬', '좀비고등학교']
  },
  {
    name: '올엠',
    period: '2020.09-2022.05',
    projects: ['루니아 원정대']
  },
  {
    name: '한빛소프트',
    period: '2018.09-2019.09',
    projects: ['AERTS']
  },
  {
    name: '코아소프트',
    period: '2017.02-2018.02',
    projects: ['VR 아케이드']
  },
  {
    name: '디브데버 코퍼레이션',
    period: '2015.01-2017.02',
    projects: ['도를 아십니까']
  },
];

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

**차트 라이브러리**:
```json
{
  "recharts": "^2.12.0"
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
  - `pentagonChart.test.jsx`: 오각형 차트 렌더링 테스트
- **@CODE**: `src/components/ScrollytellingPage/` (향후 생성)
  - `index.jsx`: 메인 페이지 컴포넌트
  - `HeroSection.jsx`: Hero 섹션
  - `AboutSection.jsx`: About Me 섹션
  - `SkillsSection.jsx`: Skills 섹션 (오각형 차트 포함)
  - `ImpactShowcase.jsx`: Impact 섹션
  - `CareerTimeline.jsx`: Career 타임라인
- **@DOC**: `.moai/docs/scrollytelling-guide.md` (향후 생성)
  - 스크롤텔링 구현 가이드
  - 애니메이션 패턴 문서
  - Recharts 차트 커스터마이징 가이드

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

**Scrollytelling Portfolio Page Implementation (v0.0.3 Update)**

This SPEC defines a unified scrollytelling page that merges existing Home, About, and Career pages into a single interactive experience.

**Key updates in v0.0.3**:
- **Deployment Platform Change**: Synology NAS → **GitHub Pages**
- **Routing Strategy**: React Router **HashRouter** (/#/ URL pattern)
- **CI/CD**: **GitHub Actions** auto-deployment on main branch push
- **SEO Optimization**: react-helmet-async for meta tags (CSR + HashRouter SEO constraints mitigation)
- **Deployment**: gh-pages package for manual deployment (`npm run deploy`)
- **HTTPS**: Auto-enabled (GitHub Pages default)

**Key updates in v0.0.2**:
- **Pentagon Skills Chart**: 5 core competencies visualization using Recharts Radar Chart (Planning: 10/10, Communication: 9/10, Programming: 6/10, Automation: 10/10, Team Management: 8/10)
- **Restructured Sections**: Hero → About Me → Skills → Impact Showcase → Career Timeline (based on ResumeTemplate.pdf)
- **Pixeltribe Career Addition**: Latest work experience (2025.09-2025.11) added to Career Timeline (6 companies total)
- **Enhanced Storytelling**: Updated Hero section positioning ("AI-powered system planner with launch & live operation experience"), expanded Impact Showcase to 3 projects (King God Castle, Zombie High School, Gardis Order)

**Technical Stack**:
- React 18.3+ + React Bootstrap 2.10+ (SPA)
- Framer Motion 11.0.5 (scroll animations, parallax)
- GSAP ScrollTrigger 3.12.5 (advanced scroll control)
- Recharts 2.12+ (pentagon chart visualization)
- React-scroll-parallax 3.4+ (parallax effects)
- React-lazy-load-image-component 1.6+ (image lazy loading)
- react-helmet-async (SEO optimization)

**Deployment**:
- **Platform**: GitHub Pages (Static Site Hosting)
- **Domain**: `<username>.github.io/portfolio` (default)
- **Router**: HashRouter (/#/ pattern for GitHub Pages compatibility)
- **CI/CD**: GitHub Actions (`.github/workflows/deploy.yml`)
- **Manual Deploy**: `npm run deploy` (gh-pages package)

**Reused Components**:
Migrates content from Portfolio-Old (Particle.js, Type.js, AboutCard, Techstack, Toolstack, Career data)

**Impact**: 200-300% increased engagement time, 70% better content comprehension (scrollytelling research-backed)

---

**문서 상태**: ✅ Draft v0.0.3
**다음 단계**: /alfred:2-run SPEC-SCROLLY-001으로 구현 시작
**승인 필요**: 프로젝트 오너 검토 후 확정
