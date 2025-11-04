# 구현 계획: 포트폴리오 통합 스크롤텔링 페이지
<!-- @PLAN:SCROLLY-001 -->

**관련 SPEC**: @SPEC:SCROLLY-001 v0.0.3
**작성일**: 2025-11-04
**업데이트**: 2025-11-04
**작성자**: spec-builder

---

## 개요

이 문서는 **@SPEC:SCROLLY-001 v0.0.3 (포트폴리오 통합 스크롤텔링 페이지 구현)**의 실행 계획을 정의합니다. 기존 Portfolio-Old 코드를 기반으로 5개 섹션을 단계적으로 구현하며, TDD 방식을 따릅니다.

**v0.0.3 업데이트 반영사항**:
- GitHub Pages 배포 전략으로 변경 (Synology NAS → GitHub Pages)
- HashRouter 설정 및 구현 계획 추가
- GitHub Actions CI/CD 워크플로우 추가
- SEO 최적화 계획 추가 (react-helmet-async)
- 배포 스크립트 및 package.json 설정 추가

**v0.0.2 주요 변경사항**:
- 오각형 스킬 차트 (Recharts) 구현 계획 추가
- About Me 섹션 구현 계획 추가 (3가지 핵심 가치)
- 픽셀트라이브 경력 데이터 추가 (Career Timeline 6개 회사로 확장)
- 섹션 순서 변경 반영 (Hero → About Me → Skills → Impact Showcase → Career Timeline)
- Impact Showcase 3개 프로젝트로 확장 (킹갓캐슬, 좀비고등학교, 가디스오더)

---

## 우선순위별 마일스톤

### Priority 1: 핵심 기능 (Core Features)
**목표**: 스크롤텔링 페이지의 기본 구조와 필수 섹션 구현

#### 마일스톤 1-1: 프로젝트 설정 및 환경 구성
- **작업**:
  - 새 라이브러리 설치:
    - `npm install framer-motion@^11.0.5`
    - `npm install gsap@^3.12.5`
    - `npm install react-scroll-parallax@^3.4.5`
    - `npm install react-intersection-observer@^9.8.1`
    - `npm install react-lazy-load-image-component@^1.6.0`
    - `npm install recharts@^2.12.0` (오각형 차트)
  - 디렉토리 구조 생성:
    - `src/components/ScrollytellingPage/`
    - `src/components/ScrollytellingPage/sections/`
    - `tests/scrollytelling/`
  - 기존 컴포넌트 마이그레이션:
    - Portfolio-Old에서 Particle.js, Type.js, AboutCard, Techstack, Toolstack 복사

**완료 조건**:
- [ ] 모든 라이브러리 설치 완료 (Recharts 포함)
- [ ] 디렉토리 구조 생성 완료
- [ ] 기존 컴포넌트 마이그레이션 완료
- [ ] 개발 서버 정상 실행 (`npm start`)

---

#### 마일스톤 1-2: Hero 섹션 구현 (Present - 현재)
- **작업**:
  - `HeroSection.jsx` 컴포넌트 생성
  - Framer Motion을 활용한 Fade-in 애니메이션
  - 기존 Type.js 타이핑 애니메이션 통합
  - Particle.js 배경 패럴랙스 적용
  - 프로필 사진 추가 (ResumeTemplate.pdf 참고)
  - 해시태그 섹션 추가: #출시경험 #라이브운영 #AI활용 #프로그래밍 #시스템기획 #자동화 #데이터기반 #PM
  - 연락처 버튼 추가 (이메일, GitHub, LinkedIn)
  - CTA 버튼 ("스크롤하여 여정을 탐험하세요") 구현
  - 반응형 디자인 (모바일/데스크톱)

**기술 접근**:
```jsx
// HeroSection.jsx 구조
import { motion } from 'framer-motion';
import { ParallaxProvider, Parallax } from 'react-scroll-parallax';
import Type from '../Home/Type';
import Particle from '../Particle';

function HeroSection() {
  const hashtags = [
    '#출시경험', '#라이브운영', '#AI활용', '#프로그래밍',
    '#시스템기획', '#자동화', '#데이터기반', '#PM'
  ];

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.2 }}
    >
      <ParallaxProvider>
        <Parallax speed={-10}>
          <Particle />
        </Parallax>
      </ParallaxProvider>

      <img src="profile.jpg" alt="정영훈 프로필 사진" className="profile-photo" />

      <motion.h1
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        출시 경험과 라이브 운영을 겸비한 AI 활용 시스템 기획자
      </motion.h1>

      <motion.h2
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        정영훈
      </motion.h2>

      <Type />

      <motion.div
        className="hashtags"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
      >
        {hashtags.map((tag, idx) => (
          <span key={idx} className="hashtag">{tag}</span>
        ))}
      </motion.div>

      <div className="contact-buttons">
        <Button href="mailto:example@example.com">이메일</Button>
        <Button href="https://github.com/..." target="_blank">GitHub</Button>
        <Button href="https://linkedin.com/..." target="_blank">LinkedIn</Button>
      </div>

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        스크롤하여 여정을 탐험하세요 ↓
      </motion.button>
    </motion.section>
  );
}
```

**테스트 작성** (TDD - RED 단계):
```jsx
// tests/scrollytelling/HeroSection.test.jsx
describe('HeroSection', () => {
  it('렌더링 시 메인 카피가 표시된다', () => {
    render(<HeroSection />);
    expect(screen.getByText(/출시 경험과 라이브 운영을 겸비한 AI 활용 시스템 기획자/i)).toBeInTheDocument();
  });

  it('프로필 사진이 표시된다', () => {
    render(<HeroSection />);
    expect(screen.getByAltText(/정영훈 프로필 사진/i)).toBeInTheDocument();
  });

  it('8개 해시태그가 표시된다', () => {
    render(<HeroSection />);
    expect(screen.getAllByText(/#/i).length).toBeGreaterThanOrEqual(8);
  });

  it('3개 연락처 버튼이 표시된다', () => {
    render(<HeroSection />);
    expect(screen.getByRole('link', { name: /이메일/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /GitHub/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /LinkedIn/i })).toBeInTheDocument();
  });

  it('타이핑 애니메이션이 실행된다', () => {
    render(<HeroSection />);
    expect(screen.getByTestId('type-animation')).toBeInTheDocument();
  });

  it('CTA 버튼이 표시된다', () => {
    render(<HeroSection />);
    expect(screen.getByRole('button', { name: /스크롤하여 여정을 탐험하세요/i })).toBeInTheDocument();
  });
});
```

**완료 조건**:
- [ ] HeroSection 컴포넌트 구현 완료
- [ ] Fade-in 애니메이션 작동
- [ ] 타이핑 애니메이션 통합 완료
- [ ] 프로필 사진 추가
- [ ] 해시태그 섹션 추가
- [ ] 연락처 버튼 3개 추가
- [ ] 반응형 디자인 적용
- [ ] 테스트 통과 (GREEN 단계)
- [ ] 코드 리팩토링 완료 (REFACTOR 단계)

---

#### 마일스톤 1-3: About Me 섹션 구현 (개인 소개)
- **작업**:
  - `AboutSection.jsx` 컴포넌트 생성
  - 3가지 핵심 가치 카드 구현:
    1. 효율성을 중시합니다
    2. 유연함을 추구합니다
    3. 머리는 차갑게, 가슴은 뜨겁게
  - 각 카드에 3개 세부 항목 추가
  - Fade-in 애니메이션 적용
  - Split Animation (텍스트 라인별 순차 등장)
  - Number Counter 애니메이션 (1 → 2 → 3)
  - 반응형 레이아웃 (모바일: 1단, 데스크톱: 3단)

**기술 접근**:
```jsx
// AboutSection.jsx 구조
import { motion } from 'framer-motion';

const coreValues = [
  {
    number: 1,
    title: '효율성을 중시합니다',
    points: [
      '프로젝트의 방향성과 성격을 이해하는 것을 기본이라 생각합니다',
      '추상적인 아이디어를 최적의 형태로 구체화하고 개연성과 일관성, 디테일까지 빈틈없이 기획합니다',
      '빈도 높은 반복성 업무는 자동화하여 업무 효율을 높입니다'
    ]
  },
  {
    number: 2,
    title: '유연함을 추구합니다',
    points: [
      '다양한 변수에 대응할 수 있게 확장성을 고려한 기획을 합니다',
      '스스로의 생각을 무리하게 고집하지 않고, 타당성이 충분하다면 의견을 합쳐 최선책을 세웁니다'
    ]
  },
  {
    number: 3,
    title: '머리는 차갑게, 가슴은 뜨겁게',
    points: [
      '이상적인 최선책을 떠올려도, 비현실적이라면 현실적인 차선책을 찾습니다',
      '열정과 현실성의 균형을 유지하며 실행 가능한 선을 추구합니다'
    ]
  }
];

function AboutSection() {
  return (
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
            <motion.h3
              initial={{ scale: 0.5 }}
              whileInView={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 200 }}
            >
              {value.number}️⃣ {value.title}
            </motion.h3>
            <ul>
              {value.points.map((point, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.3 + i * 0.1 }}
                >
                  {point}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
```

**테스트 작성** (TDD):
```jsx
// tests/scrollytelling/AboutSection.test.jsx
describe('AboutSection', () => {
  it('섹션 타이틀이 렌더링된다', () => {
    render(<AboutSection />);
    expect(screen.getByText(/저는 이런 사람입니다/i)).toBeInTheDocument();
  });

  it('3개 핵심 가치 카드가 렌더링된다', () => {
    render(<AboutSection />);
    expect(screen.getByText(/효율성을 중시합니다/i)).toBeInTheDocument();
    expect(screen.getByText(/유연함을 추구합니다/i)).toBeInTheDocument();
    expect(screen.getByText(/머리는 차갑게, 가슴은 뜨겁게/i)).toBeInTheDocument();
  });

  it('각 카드에 세부 항목이 표시된다', () => {
    render(<AboutSection />);
    expect(screen.getByText(/프로젝트의 방향성과 성격을 이해하는 것을 기본이라 생각합니다/i)).toBeInTheDocument();
    expect(screen.getByText(/다양한 변수에 대응할 수 있게 확장성을 고려한 기획을 합니다/i)).toBeInTheDocument();
  });
});
```

**완료 조건**:
- [ ] AboutSection 컴포넌트 구현 완료
- [ ] 3개 핵심 가치 카드 구현
- [ ] Fade-in 애니메이션 작동
- [ ] Split Animation 작동
- [ ] Number Counter 애니메이션 작동
- [ ] 반응형 레이아웃 적용
- [ ] 테스트 통과
- [ ] 리팩토링 완료

---

#### 마일스톤 1-4: Skills & Capabilities 섹션 구현 (현재 역량)
- **작업**:
  - `SkillsSection.jsx` 컴포넌트 생성
  - **오각형 스킬 차트 구현** (Recharts Radar Chart):
    - 5개 축 데이터: 기획력(10/10), 커뮤니케이션(9/10), 프로그래밍(6/10), 자동화(10/10), 팀운영(8/10)
    - 애니메이션: 차트 데이터 포인트 순차 등장
    - 반응형 크기 조정 (모바일: 300px, 데스크톱: 400px)
  - 기존 Techstack, Toolstack 컴포넌트 통합
  - Sticky Header 구현 (섹션 타이틀 고정)
  - 기술 아이콘 Fade-in Grid 애니메이션
  - Hover 애니메이션 (회전 + 색상 변화)
  - 반응형 그리드 레이아웃

**기술 접근**:
```jsx
// SkillsSection.jsx 구조
import { motion } from 'framer-motion';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';
import Techstack from '../About/Techstack';
import Toolstack from '../About/Toolstack';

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
        <h3>핵심 역량</h3>
        <ResponsiveContainer width="100%" height={400}>
          <RadarChart data={skillsData}>
            <PolarGrid stroke="#c770f0" />
            <PolarAngleAxis dataKey="skill" style={{ fontSize: '14px', fill: '#fff' }} />
            <PolarRadiusAxis angle={90} domain={[0, 10]} />
            <Radar
              name="Skills"
              dataKey="value"
              stroke="#c770f0"
              fill="#c770f0"
              fillOpacity={0.6}
              animationDuration={1500}
              animationBegin={0}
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

**테스트 작성** (TDD):
```jsx
// tests/scrollytelling/SkillsSection.test.jsx
describe('SkillsSection', () => {
  it('기술 스택 섹션이 렌더링된다', () => {
    render(<SkillsSection />);
    expect(screen.getByText(/기술 스택/i)).toBeInTheDocument();
  });

  it('오각형 스킬 차트가 렌더링된다', () => {
    render(<SkillsSection />);
    expect(screen.getByText(/핵심 역량/i)).toBeInTheDocument();
    // Recharts SVG 확인
    expect(document.querySelector('.recharts-wrapper')).toBeInTheDocument();
  });

  it('5개 스킬 축이 표시된다', () => {
    render(<SkillsSection />);
    expect(screen.getByText(/기획력/i)).toBeInTheDocument();
    expect(screen.getByText(/커뮤니케이션/i)).toBeInTheDocument();
    expect(screen.getByText(/프로그래밍/i)).toBeInTheDocument();
    expect(screen.getByText(/자동화/i)).toBeInTheDocument();
    expect(screen.getByText(/팀운영/i)).toBeInTheDocument();
  });

  it('Sticky Header가 작동한다', () => {
    render(<SkillsSection />);
    const header = screen.getByText(/기술 스택/i).parentElement;
    expect(header).toHaveStyle({ position: 'sticky' });
  });

  it('Techstack과 Toolstack이 렌더링된다', () => {
    render(<SkillsSection />);
    expect(screen.getByTestId('techstack')).toBeInTheDocument();
    expect(screen.getByTestId('toolstack')).toBeInTheDocument();
  });
});
```

**완료 조건**:
- [ ] SkillsSection 컴포넌트 구현 완료
- [ ] 오각형 스킬 차트 렌더링 정상
- [ ] 차트 애니메이션 작동 (데이터 포인트 순차 등장)
- [ ] Sticky Header 정상 작동
- [ ] Fade-in Grid 애니메이션 작동
- [ ] 기존 Techstack, Toolstack 통합 완료
- [ ] 반응형 차트 크기 조정
- [ ] 테스트 통과
- [ ] 리팩토링 완료

---

#### 마일스톤 1-5: Impact Showcase 섹션 구현 (최근 성과)
- **작업**:
  - `ImpactShowcase.jsx` 컴포넌트 생성
  - 프로젝트 카드 3개 구현 (킹갓캐슬, 좀비고등학교, 가디스오더)
  - 각 카드 상세 정보 추가:
    - 킹갓캐슬: 누적 다운로드 수, 시스템 UI/UX 기획, 프리미엄 시즌 패스 BM
    - 좀비고등학교: 11주년 BM 런칭, 모드 기획, 애자일 프로세스 도입
    - 가디스오더: 이벤트 시스템 기획, 데이터 관리 툴 개발, 시스템 설계 문서
  - Framer Motion Stagger 애니메이션 적용
  - Hover 효과 (Scale + Box Shadow)
  - 외부 링크 버튼 (킹갓캐슬, 좀비고등학교만)
  - Lazy Loading (React.lazy + Suspense)

**기술 접근**:
```jsx
// ImpactShowcase.jsx 구조
import { motion } from 'framer-motion';
import { LazyLoadImage } from 'react-lazy-load-image-component';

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
      '모드 기획 (크리스마스 멜로디, 요정들의 가든파티, 좀비고 리부트 ACT2)',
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

function ImpactShowcase() {
  return (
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
      <h2>최근 2년 성과 (2024-2025)</h2>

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
          className="project-card"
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
  );
}
```

**테스트 작성** (TDD):
```jsx
// tests/scrollytelling/ImpactShowcase.test.jsx
describe('ImpactShowcase', () => {
  it('프로젝트 카드 3개가 렌더링된다', () => {
    render(<ImpactShowcase />);
    expect(screen.getByText(/킹갓캐슬/i)).toBeInTheDocument();
    expect(screen.getByText(/좀비고등학교/i)).toBeInTheDocument();
    expect(screen.getByText(/가디스오더/i)).toBeInTheDocument();
  });

  it('가디스오더 성과가 표시된다', () => {
    render(<ImpactShowcase />);
    expect(screen.getByText(/이벤트 시스템 기획 및 설계/i)).toBeInTheDocument();
    expect(screen.getByText(/데이터 관리 툴 개발/i)).toBeInTheDocument();
  });

  it('외부 링크 버튼이 2개 작동한다', () => {
    render(<ImpactShowcase />);
    const buttons = screen.getAllByRole('link', { name: /플레이스토어/i });
    expect(buttons).toHaveLength(2);
    expect(buttons[0]).toHaveAttribute('target', '_blank');
  });

  it('Lazy Loading이 적용된다', () => {
    render(<ImpactShowcase />);
    expect(screen.getAllByRole('img')).toHaveLength(3);
  });
});
```

**완료 조건**:
- [ ] ImpactShowcase 컴포넌트 구현 완료
- [ ] 프로젝트 카드 3개 구현 (킹갓캐슬, 좀비고등학교, 가디스오더)
- [ ] 가디스오더 성과 데이터 추가
- [ ] Stagger 애니메이션 작동
- [ ] Hover 효과 적용
- [ ] Lazy Loading 정상 작동
- [ ] 테스트 통과
- [ ] 리팩토링 완료

---

### Priority 2: 고급 기능 (Advanced Features)
**목표**: 수평 스크롤 타임라인과 최종 섹션 구현

#### 마일스톤 2-1: Career Timeline 섹션 구현 (과거 여정)
- **작업**:
  - `CareerTimeline.jsx` 컴포넌트 생성
  - **픽셀트라이브 경력 데이터 추가** (2025.09 - 2025.11):
    - 회사명: (주) 픽셀트라이브
    - 프로젝트: 가디스오더 (Gardis Order)
    - 담당 업무: 이벤트 시스템 기획, 데이터 관리 툴 개발, 시스템 설계 문서 작성
    - 해시태그: #시스템기획 #이벤트시스템 #데이터관리 #툴개발
  - 6개 회사 타임라인 구성 (기존 5개 + 픽셀트라이브 1개):
    1. 픽셀트라이브 (2025.09-2025.11) ← 최신
    2. 어썸피스 (2022.05-현재)
    3. 올엠 (2020.09-2022.05)
    4. 한빛소프트 (2018.09-2019.09)
    5. 코아소프트 (2017.02-2018.02)
    6. 디브데버 코퍼레이션 (2015.01-2017.02)
  - GSAP ScrollTrigger를 활용한 수평 스크롤 구현
  - 타임라인 인디케이터 (2015 → 2025)
  - 카드 Hover Expansion (높이 증가)
  - 모바일 터치 드래그 지원

**기술 접근** (GSAP ScrollTrigger):
```jsx
// CareerTimeline.jsx 구조
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function CareerTimeline() {
  const sectionRef = useRef(null);
  const cardsRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const cards = cardsRef.current;

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: '+=3000', // 수평 스크롤 거리
        scrub: 1,
        pin: true,
      }
    });

    timeline.to(cards, {
      x: '-80%',
      ease: 'none'
    });

    return () => {
      ScrollTrigger.getAll().forEach(st => st.kill());
    };
  }, []);

  const companies = [
    {
      name: '픽셀트라이브',
      period: '2025.09-2025.11',
      position: '시스템기획 파트',
      projects: ['가디스오더 (Gardis Order)'],
      description: '이벤트 시스템 기획 및 설계, 데이터 관리 툴 개발, 시스템 설계 문서 작성',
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

  return (
    <section ref={sectionRef} className="career-section">
      <div className="timeline-indicator">
        <span>2015</span> → <span>2025</span>
      </div>
      <div ref={cardsRef} className="career-cards">
        {companies.map((company, idx) => (
          <motion.div
            key={idx}
            whileHover={{ height: 'auto', boxShadow: '0 15px 50px rgba(0,0,0,0.4)' }}
            className="career-card"
          >
            <h3>{company.name}</h3>
            <p>{company.period}</p>
            {company.position && <p className="position">{company.position}</p>}
            <ul>
              {company.projects.map((project, i) => <li key={i}>{project}</li>)}
            </ul>
            {company.description && <p className="description">{company.description}</p>}
            {company.hashtags && (
              <div className="hashtags">
                {company.hashtags.map((tag, i) => <span key={i}>{tag}</span>)}
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
```

**테스트 작성** (TDD):
```jsx
// tests/scrollytelling/CareerTimeline.test.jsx
describe('CareerTimeline', () => {
  it('6개 회사 카드가 렌더링된다', () => {
    render(<CareerTimeline />);
    expect(screen.getByText(/픽셀트라이브/i)).toBeInTheDocument();
    expect(screen.getByText(/어썸피스/i)).toBeInTheDocument();
    expect(screen.getByText(/올엠/i)).toBeInTheDocument();
    expect(screen.getByText(/한빛소프트/i)).toBeInTheDocument();
    expect(screen.getByText(/코아소프트/i)).toBeInTheDocument();
    expect(screen.getByText(/디브데버 코퍼레이션/i)).toBeInTheDocument();
  });

  it('픽셀트라이브 경력 상세 정보가 표시된다', () => {
    render(<CareerTimeline />);
    expect(screen.getByText(/시스템기획 파트/i)).toBeInTheDocument();
    expect(screen.getByText(/가디스오더/i)).toBeInTheDocument();
    expect(screen.getByText(/이벤트 시스템 기획 및 설계/i)).toBeInTheDocument();
    expect(screen.getByText(/#시스템기획/i)).toBeInTheDocument();
  });

  it('타임라인 인디케이터가 표시된다', () => {
    render(<CareerTimeline />);
    expect(screen.getByText(/2015/i)).toBeInTheDocument();
    expect(screen.getByText(/2025/i)).toBeInTheDocument();
  });

  it('GSAP ScrollTrigger가 초기화된다', () => {
    render(<CareerTimeline />);
    expect(ScrollTrigger.getAll().length).toBeGreaterThan(0);
  });
});
```

**완료 조건**:
- [ ] CareerTimeline 컴포넌트 구현 완료
- [ ] 픽셀트라이브 경력 카드 추가 (최신 회사로 배치)
- [ ] 6개 회사 타임라인 구성
- [ ] GSAP 수평 스크롤 정상 작동
- [ ] 타임라인 인디케이터 표시
- [ ] 카드 Hover Expansion 작동
- [ ] 모바일 터치 드래그 지원
- [ ] 테스트 통과
- [ ] 리팩토링 완료

---

### Priority 3: 최적화 및 검증 (Optimization & Validation)
**목표**: 성능 최적화, 접근성 검증, 최종 폴리싱

#### 마일스톤 3-4: GitHub Pages 배포 설정

**목표**: GitHub Pages 자동 배포 파이프라인 구축

**작업 항목**:

##### 1. gh-pages 패키지 설치
```bash
npm install --save-dev gh-pages
# or
yarn add -D gh-pages
```

##### 2. package.json 배포 스크립트 추가
```json
{
  "homepage": "https://<username>.github.io/portfolio",
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d build"
  }
}
```

##### 3. HashRouter 설정
```jsx
// src/App.jsx
import { HashRouter } from 'react-router-dom';

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<ScrollytellingPage />} />
        {/* 다른 라우트들 */}
      </Routes>
    </HashRouter>
  );
}
```

##### 4. GitHub Actions 워크플로우 작성
**파일 위치**: `.github/workflows/deploy.yml`
**트리거**: main 브랜치 push
**작업 순서**:
1. Node.js 18 설정
2. npm install
3. npm run build
4. GitHub Pages 배포 (peaceiris/actions-gh-pages@v3)

**워크플로우 예시**:
```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v3

      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'npm'

      - name: Install dependencies
        run: npm ci

      - name: Build
        run: npm run build
        env:
          CI: false

      - name: Deploy to GitHub Pages
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./build
```

##### 5. SEO 최적화 (react-helmet-async)
```bash
npm install react-helmet-async
```

```jsx
// src/ScrollytellingPage/index.jsx
import { Helmet } from 'react-helmet-async';

function ScrollytellingPage() {
  return (
    <>
      <Helmet>
        <title>정영훈 | 시스템 기획자 포트폴리오</title>
        <meta name="description" content="출시 경험과 라이브 운영을 겸비한 AI 활용 시스템 기획자" />
        <meta property="og:title" content="정영훈 | 시스템 기획자 포트폴리오" />
        <meta property="og:description" content="9년차 시스템 기획자의 스크롤텔링 포트폴리오" />
        <meta property="og:image" content="https://<username>.github.io/portfolio/og-image.png" />
      </Helmet>
      {/* 컴포넌트 내용 */}
    </>
  );
}
```

##### 6. public/index.html 메타 태그 추가
```html
<!DOCTYPE html>
<html lang="ko">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="theme-color" content="#000000" />
    <meta name="description" content="출시 경험과 라이브 운영을 겸비한 AI 활용 시스템 기획자" />
    <meta property="og:title" content="정영훈 | 시스템 기획자 포트폴리오" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="https://<username>.github.io/portfolio" />
    <title>정영훈 | 포트폴리오</title>
  </head>
  <body>
    <noscript>You need to enable JavaScript to run this app.</noscript>
    <div id="root"></div>
  </body>
</html>
```

**검증 사항**:
- [ ] `npm run deploy` 명령이 정상 작동하는가?
- [ ] GitHub Actions 워크플로우가 자동으로 실행되는가?
- [ ] `<username>.github.io/portfolio` 접속 시 페이지가 로드되는가?
- [ ] HashRouter 라우팅이 정상 작동하는가? (예: `/#/about`)
- [ ] HTTPS가 적용되었는가?
- [ ] SEO 메타 태그가 올바르게 적용되었는가?

**리스크 및 대응**:
- **리스크 6**: GitHub Actions 빌드 실패
  - **대응**: CI: false 환경변수로 warning을 error로 처리하지 않음
  - **대응**: eslint 경고 수정 후 배포

- **리스크 7**: HashRouter SEO 제약
  - **대응**: react-helmet-async로 메타 태그 동적 주입
  - **대응**: Open Graph 태그로 소셜 미디어 공유 최적화
  - **대응**: Google Search Console 등록

**완료 조건**:
- [ ] gh-pages 패키지 설치 완료
- [ ] package.json 배포 스크립트 추가
- [ ] HashRouter 설정 완료
- [ ] GitHub Actions 워크플로우 파일 작성
- [ ] react-helmet-async 설치 및 적용
- [ ] public/index.html 메타 태그 추가
- [ ] 수동 배포 테스트 (`npm run deploy`) 성공
- [ ] 자동 배포 테스트 (main 브랜치 push) 성공
- [ ] 배포된 페이지 접속 및 동작 확인

---

#### 마일스톤 3-1: 성능 최적화
- **작업**:
  - Code Splitting (React.lazy + Suspense 적용)
  - 이미지 최적화 (WebP 변환, responsive images)
  - 애니메이션 성능 최적화 (GPU 가속, will-change)
  - 스크롤 이벤트 throttle (16ms)
  - Lighthouse 성능 측정 (목표: 90+)
  - Bundle 크기 분석 (webpack-bundle-analyzer)
  - Recharts 차트 최적화 (불필요한 리렌더링 방지)

**기술 접근**:
```jsx
// ScrollytellingPage.jsx 메인 컴포넌트
import React, { Suspense, lazy } from 'react';

const HeroSection = lazy(() => import('./sections/HeroSection'));
const AboutSection = lazy(() => import('./sections/AboutSection'));
const SkillsSection = lazy(() => import('./sections/SkillsSection'));
const ImpactShowcase = lazy(() => import('./sections/ImpactShowcase'));
const CareerTimeline = lazy(() => import('./sections/CareerTimeline'));

function ScrollytellingPage() {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ImpactShowcase />
      <CareerTimeline />
    </Suspense>
  );
}
```

**완료 조건**:
- [ ] Code Splitting 적용 완료
- [ ] 이미지 최적화 완료
- [ ] Recharts 차트 최적화 완료
- [ ] Lighthouse Performance 90+ 달성
- [ ] 초기 로딩 3초 이내 달성
- [ ] 60fps 애니메이션 유지
- [ ] Bundle 크기 500KB 이하 달성

---

#### 마일스톤 3-2: 접근성 검증 및 개선
- **작업**:
  - `prefers-reduced-motion` 지원 구현 (오각형 차트 애니메이션 포함)
  - 키보드 네비게이션 테스트 및 수정
  - ARIA 속성 추가 (aria-label, aria-describedby)
  - 오각형 차트 ARIA 레이블 추가
  - 색상 대비 검증 (4.5:1 이상)
  - axe DevTools 검사
  - NVDA/JAWS 스크린리더 테스트
  - Lighthouse Accessibility 95+ 달성

**기술 접근**:
```jsx
// useReducedMotion.js 훅 구현
import { useEffect, useState } from 'react';

function useReducedMotion() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (e) => {
      setPrefersReducedMotion(e.matches);
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  return prefersReducedMotion;
}

// 사용 예시 (오각형 차트에서)
function SkillsSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.section
      animate={prefersReducedMotion ? {} : { opacity: 1, y: 0 }}
    >
      <ResponsiveContainer>
        <RadarChart data={skillsData}>
          <Radar
            animationDuration={prefersReducedMotion ? 0 : 1500}
            aria-label="핵심 역량 오각형 차트: 기획력 10점, 커뮤니케이션 9점, 프로그래밍 6점, 자동화 10점, 팀운영 8점"
          />
        </RadarChart>
      </ResponsiveContainer>
    </motion.section>
  );
}
```

**완료 조건**:
- [ ] prefers-reduced-motion 지원 완료 (오각형 차트 포함)
- [ ] 키보드 네비게이션 정상 작동
- [ ] ARIA 속성 추가 완료 (차트 포함)
- [ ] axe DevTools 검사 통과
- [ ] 스크린리더 테스트 통과
- [ ] Lighthouse Accessibility 95+ 달성

---

#### 마일스톤 3-3: 최종 폴리싱
- **작업**:
  - 스크롤 진행률 인디케이터 추가 (상단 프로그레스 바)
  - 섹션 간 부드러운 전환 효과
  - 로딩 스피너 디자인 개선
  - 에러 경계(Error Boundary) 구현
  - 모바일 테스트 (실제 디바이스)
  - 크로스 브라우저 테스트 (Chrome, Firefox, Safari, Edge)
  - 최종 QA

**기술 접근**:
```jsx
// ScrollProgress.jsx 컴포넌트
import { motion, useScroll } from 'framer-motion';

function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: '5px',
        background: 'linear-gradient(90deg, #c770f0, #6c63ff)',
        scaleX: scrollYProgress,
        transformOrigin: '0%',
        zIndex: 9999
      }}
    />
  );
}
```

**완료 조건**:
- [ ] 스크롤 진행률 인디케이터 추가
- [ ] 로딩 스피너 개선
- [ ] Error Boundary 구현
- [ ] 모바일 실기기 테스트 통과
- [ ] 크로스 브라우저 테스트 통과
- [ ] 최종 QA 통과

---

## 기술 접근 방식

### 아키텍처 설계

#### 컴포넌트 구조
```
src/components/ScrollytellingPage/
├── index.jsx                  // 메인 페이지 컴포넌트
├── sections/
│   ├── HeroSection.jsx        // Hero 섹션 (프로필 사진, 해시태그, 연락처)
│   ├── AboutSection.jsx       // About Me 섹션 (3가지 핵심 가치)
│   ├── SkillsSection.jsx      // Skills 섹션 (오각형 차트, 기술 스택)
│   ├── ImpactShowcase.jsx     // Impact 섹션 (3개 프로젝트)
│   └── CareerTimeline.jsx     // Career 타임라인 (6개 회사)
├── hooks/
│   ├── useScrollProgress.js   // 스크롤 진행률 훅
│   ├── useIntersectionObserver.js  // Waypoint 감지 훅
│   └── useReducedMotion.js    // prefers-reduced-motion 훅
├── utils/
│   ├── animationVariants.js   // Framer Motion variants
│   └── scrollConfig.js        // GSAP ScrollTrigger 설정
└── ScrollProgress.jsx         // 스크롤 진행률 바
```

#### 데이터 관리
```
src/data/
├── projects.json              // Impact Showcase 프로젝트 데이터 (3개)
├── career.json                // Career Timeline 경력 데이터 (6개 회사)
├── skills.json                // Skills 섹션 오각형 차트 데이터 (5개 축)
└── coreValues.json            // About Me 섹션 핵심 가치 (3개)
```

---

### 라이브러리 선택 근거

#### Recharts (v2.12.0) - 오각형 차트
- **선택 이유**:
  - React 친화적 (컴포넌트 기반)
  - Radar Chart 지원 (오각형 그래프)
  - 반응형 디자인 자동 지원 (ResponsiveContainer)
  - 애니메이션 내장
  - 접근성 지원 (ARIA 속성 추가 가능)
- **사용 범위**:
  - Skills 섹션 오각형 차트

#### Framer Motion (v11.0.5)
- **선택 이유**:
  - 선언적 API로 복잡한 애니메이션 간단히 구현
  - React 친화적 (컴포넌트 기반)
  - `useScroll`, `useTransform` 훅으로 스크롤 애니메이션 손쉬움
  - 성능 최적화 자동화 (GPU 가속, will-change)
- **사용 범위**:
  - Fade-in, Slide-in, Stagger 애니메이션
  - Hover, Tap 인터랙션
  - 패럴랙스 효과

#### GSAP ScrollTrigger (v3.12.5)
- **선택 이유**:
  - 수평 스크롤 제어에 최적화
  - Pin 기능으로 섹션 고정 가능
  - 정밀한 스크롤 타이밍 제어
- **사용 범위**:
  - Career Timeline 수평 스크롤
  - 복잡한 스크롤 기반 애니메이션

#### React-scroll-parallax (v3.4.5)
- **선택 이유**:
  - 간단한 패럴랙스 효과 구현
  - 모바일 최적화
- **사용 범위**:
  - Hero 섹션 배경 패럴랙스
  - 이미지 레이어 패럴랙스

---

### 성능 최적화 전략

#### 1. Code Splitting
- **목표**: 초기 번들 크기 500KB 이하
- **방법**: React.lazy + Suspense
- **대상**: 각 섹션 컴포넌트 (HeroSection, AboutSection, SkillsSection, ImpactShowcase, CareerTimeline)

#### 2. 이미지 최적화
- **포맷**: WebP (fallback: JPEG/PNG)
- **Lazy Loading**: `react-lazy-load-image-component`
- **Responsive Images**: `srcset` 속성 활용

#### 3. 애니메이션 최적화
- **GPU 가속**: `transform`, `opacity` 속성 우선 사용
- **will-change**: 중요 애니메이션에만 적용
- **Intersection Observer**: 뷰포트 진입 시에만 애니메이션 트리거

#### 4. 차트 최적화 (Recharts)
- **메모이제이션**: `useMemo`로 차트 데이터 캐싱
- **애니메이션 제어**: `prefers-reduced-motion` 사용자는 애니메이션 0초
- **반응형 크기 조정**: `ResponsiveContainer`로 리렌더링 최소화

#### 5. 스크롤 성능
- **Throttle**: 16ms (60fps) 간격
- **requestAnimationFrame**: 부드러운 애니메이션
- **Debounce**: 리사이즈 이벤트

---

### 접근성 전략

#### 1. Keyboard Navigation
- **Tab 키**: 모든 인터랙티브 요소 접근
- **Enter/Space 키**: 버튼 활성화
- **Escape 키**: 모달 닫기 (해당 시)

#### 2. Screen Reader
- **Alt 텍스트**: 모든 이미지 (프로필 사진, 프로젝트 이미지)
- **ARIA 속성**: `aria-label`, `aria-describedby`, `aria-live`
- **차트 접근성**: 오각형 차트에 `aria-label` 추가 ("핵심 역량 오각형 차트: 기획력 10점, 커뮤니케이션 9점...")
- **Semantic HTML**: `<header>`, `<main>`, `<section>`, `<article>`

#### 3. Reduced Motion
- **CSS 미디어 쿼리**: `@media (prefers-reduced-motion: reduce)`
- **React 훅**: `useReducedMotion`
- **Fallback**: 애니메이션 비활성화 시 즉시 콘텐츠 표시
- **차트 애니메이션**: `animationDuration={prefersReducedMotion ? 0 : 1500}`

---

## 리스크 및 대응 방안

### 리스크 1: 모바일 성능 저하
**증상**: 모바일에서 애니메이션 끊김, 30fps 이하

**대응**:
1. 성능 모니터링 코드 추가 (FPS 측정)
2. 30fps 이하 감지 시 자동 애니메이션 단순화
3. 모바일에서는 패럴랙스 효과 제거 또는 단순화
4. 오각형 차트 애니메이션 단순화 (모바일: animationDuration 500ms)

**코드 예시**:
```jsx
function usePerformanceMonitor() {
  const [lowPerformance, setLowPerformance] = useState(false);

  useEffect(() => {
    let lastTime = performance.now();
    let frames = 0;

    const checkFPS = () => {
      const now = performance.now();
      frames++;

      if (now - lastTime >= 1000) {
        const fps = frames;
        if (fps < 30) {
          setLowPerformance(true);
        }
        frames = 0;
        lastTime = now;
      }

      requestAnimationFrame(checkFPS);
    };

    checkFPS();
  }, []);

  return lowPerformance;
}
```

---

### 리스크 2: 기존 컴포넌트 호환성 문제
**증상**: Portfolio-Old 컴포넌트가 새 구조에서 작동하지 않음

**대응**:
1. 단계별 마이그레이션 (한 번에 하나씩)
2. 기존 컴포넌트 Wrapper 생성 (Props 변환)
3. 필요 시 컴포넌트 재작성

---

### 리스크 3: GSAP vs Framer Motion 충돌
**증상**: 두 라이브러리가 동일 요소 제어 시 충돌

**대응**:
1. 명확한 책임 분리:
   - Framer Motion: Fade-in, Slide-in, Hover
   - GSAP: 수평 스크롤, Pin
2. `ref` 중복 사용 방지
3. 애니메이션 우선순위 정의

---

### 리스크 4: 초기 로딩 3초 초과
**증상**: Lighthouse LCP 3초 초과

**대응**:
1. Code Splitting 강화 (React.lazy)
2. Critical CSS 인라인 삽입
3. 폰트 사전 로드 (`<link rel="preload">`)
4. 이미지 압축 및 최적화
5. Recharts 번들 크기 최적화 (tree shaking)

---

### 리스크 5: Recharts 번들 크기
**증상**: Recharts 라이브러리로 인한 번들 크기 증가

**대응**:
1. Tree Shaking: 필요한 컴포넌트만 import
   ```jsx
   // ❌ 전체 import
   import Recharts from 'recharts';

   // ✅ 필요한 것만 import
   import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';
   ```
2. Code Splitting: SkillsSection을 React.lazy로 분리
3. Alternative 고려: 만약 번들 크기 문제가 심각하면 더 가벼운 차트 라이브러리 (Chart.js, nivo) 고려

---

## 다음 단계 가이드

### 구현 완료 후 실행할 명령어

#### TDD 사이클 실행
```bash
# RED: 테스트 작성 (실패 확인)
npm test -- --watch tests/scrollytelling/HeroSection.test.jsx

# GREEN: 구현 (테스트 통과)
npm test -- tests/scrollytelling/HeroSection.test.jsx

# REFACTOR: 코드 개선 (테스트 유지)
npm test -- tests/scrollytelling/
```

#### Lighthouse 성능 측정
```bash
# 개발 서버 실행
npm start

# 별도 터미널에서 Lighthouse 실행
npm install -g lighthouse
lighthouse http://localhost:3000 --view
```

#### Bundle 크기 분석
```bash
# Webpack Bundle Analyzer 설치
npm install --save-dev webpack-bundle-analyzer

# 빌드 후 분석
npm run build
npx webpack-bundle-analyzer build/static/js/*.js
```

---

## 승인 및 검토

**작성자**: spec-builder
**검토 필요**: 프로젝트 오너 (Gomeng)
**다음 단계**: acceptance.md 작성 → /alfred:2-run SPEC-SCROLLY-001 실행

---

**문서 상태**: ✅ Draft v0.0.3 완료
**관련 문서**: @SPEC:SCROLLY-001 v0.0.3, acceptance.md v0.0.3
