# 인수 기준: 포트폴리오 통합 스크롤텔링 페이지
<!-- @ACCEPTANCE:SCROLLY-001 -->

**관련 SPEC**: @SPEC:SCROLLY-001 v0.0.3
**작성일**: 2025-11-04
**업데이트**: 2025-11-04
**작성자**: spec-builder

---

## 개요

이 문서는 **@SPEC:SCROLLY-001 v0.0.3 (포트폴리오 통합 스크롤텔링 페이지 구현)**의 인수 기준(Acceptance Criteria)을 정의합니다. 모든 기준은 **Given-When-Then** 형식의 BDD(Behavior-Driven Development) 시나리오로 작성됩니다.

**v0.0.3 업데이트 반영사항**:
- GitHub Pages 배포 검증 시나리오 추가 (시나리오 13)
- 수동 배포 검증 시나리오 추가 (시나리오 14)
- HashRouter 라우팅 검증 추가
- SEO 메타 태그 검증 추가

**v0.0.2 주요 변경사항**:
- 오각형 스킬 차트 렌더링 및 애니메이션 검증 시나리오 추가
- About Me 섹션 (3가지 핵심 가치) 검증 시나리오 추가
- 픽셀트라이브 경력 데이터 검증 시나리오 추가
- Hero 섹션 프로필 사진, 해시태그, 연락처 버튼 검증 시나리오 추가
- Impact Showcase 3개 프로젝트 검증 시나리오 추가

---

## 인수 시나리오 (Acceptance Scenarios)

### 시나리오 1: 초기 페이지 로드 및 Hero 섹션 표시

**Given**: 사용자가 브라우저에서 포트폴리오 페이지 URL에 접근한다

**When**: 페이지가 로드된다

**Then**:
- Hero 섹션이 3초 이내에 표시되어야 한다 (LCP < 3s)
- 메인 카피 "출시 경험과 라이브 운영을 겸비한 AI 활용 시스템 기획자"가 Fade-in 애니메이션으로 등장해야 한다
- 이름 "정영훈"이 표시되어야 한다
- 프로필 사진이 표시되어야 한다
- 8개 해시태그가 표시되어야 한다 (#출시경험, #라이브운영, #AI활용, #프로그래밍, #시스템기획, #자동화, #데이터기반, #PM)
- 3개 연락처 버튼(이메일, GitHub, LinkedIn)이 표시되어야 한다
- 타이핑 애니메이션(Type.js)이 실행되어야 한다
- 배경 파티클 애니메이션이 작동해야 한다
- CTA 버튼 "스크롤하여 여정을 탐험하세요"가 표시되어야 한다
- 스크롤 진행률 인디케이터(상단 프로그레스 바)가 표시되어야 한다

**검증 방법**:
```javascript
// Vitest 테스트 코드
describe('Hero 섹션 초기 로드', () => {
  it('3초 이내에 Hero 섹션이 렌더링된다', async () => {
    const startTime = performance.now();
    render(<ScrollytellingPage />);

    await waitFor(() => {
      expect(screen.getByText(/출시 경험과 라이브 운영을 겸비한 AI 활용 시스템 기획자/i)).toBeInTheDocument();
    }, { timeout: 3000 });

    const loadTime = performance.now() - startTime;
    expect(loadTime).toBeLessThan(3000);
  });

  it('메인 카피가 Fade-in 애니메이션으로 등장한다', () => {
    render(<ScrollytellingPage />);
    const mainCopy = screen.getByText(/출시 경험과 라이브 운영을 겸비한 AI 활용 시스템 기획자/i);
    expect(mainCopy).toHaveStyle({ opacity: 1 }); // 애니메이션 완료 후
  });

  it('프로필 사진이 표시된다', () => {
    render(<ScrollytellingPage />);
    expect(screen.getByAltText(/정영훈 프로필 사진/i)).toBeInTheDocument();
  });

  it('8개 해시태그가 표시된다', () => {
    render(<ScrollytellingPage />);
    expect(screen.getAllByText(/#/i).length).toBeGreaterThanOrEqual(8);
  });

  it('3개 연락처 버튼이 표시된다', () => {
    render(<ScrollytellingPage />);
    expect(screen.getByRole('link', { name: /이메일/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /GitHub/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /LinkedIn/i })).toBeInTheDocument();
  });

  it('CTA 버튼이 표시된다', () => {
    render(<ScrollytellingPage />);
    expect(screen.getByRole('button', { name: /스크롤하여 여정을 탐험하세요/i })).toBeInTheDocument();
  });
});
```

**Lighthouse 검증**:
- Performance 점수: 90 이상
- LCP (Largest Contentful Paint): 2.5초 이하
- FID (First Input Delay): 100ms 이하
- CLS (Cumulative Layout Shift): 0.1 이하

---

### 시나리오 2: 스크롤에 따른 섹션 전환 및 애니메이션 트리거

**Given**: 사용자가 Hero 섹션을 본 상태이다

**When**: 사용자가 페이지를 아래로 스크롤한다

**Then**:
- Impact Showcase 섹션이 뷰포트에 진입하면 Fade-in + Slide-up 애니메이션이 트리거되어야 한다
- 프로젝트 카드 2개(킹갓캐슬, 좀비고등학교)가 Stagger 효과로 순차 등장해야 한다 (0.2초 간격)
- 스크롤 진행률 바가 스크롤 위치에 따라 증가해야 한다
- 애니메이션은 60fps를 유지해야 한다 (성능 저하 없음)

**검증 방법**:
```javascript
// Vitest 테스트 코드
describe('스크롤 기반 애니메이션', () => {
  it('Impact Showcase 섹션이 뷰포트 진입 시 애니메이션이 트리거된다', async () => {
    render(<ScrollytellingPage />);

    // Intersection Observer 시뮬레이션
    const impactSection = screen.getByTestId('impact-showcase');
    fireEvent.scroll(window, { target: { scrollY: 800 } });

    await waitFor(() => {
      expect(impactSection).toHaveStyle({ opacity: 1, transform: 'translateY(0px)' });
    });
  });

  it('프로젝트 카드가 Stagger 효과로 등장한다', async () => {
    render(<ScrollytellingPage />);
    fireEvent.scroll(window, { target: { scrollY: 800 } });

    const cards = screen.getAllByTestId('project-card');
    expect(cards).toHaveLength(2);

    // 첫 번째 카드가 먼저 등장 (0초)
    await waitFor(() => {
      expect(cards[0]).toHaveStyle({ opacity: 1 });
    });

    // 두 번째 카드가 0.2초 후 등장
    await waitFor(() => {
      expect(cards[1]).toHaveStyle({ opacity: 1 });
    }, { timeout: 250 });
  });
});
```

**성능 검증** (Chrome DevTools Performance):
- FPS: 60fps 유지 (녹색 영역)
- 스크립트 실행 시간: 16ms 이하 (60fps 기준)

---

### 시나리오 2-1: About Me 섹션 3가지 핵심 가치 표시

**Given**: 사용자가 Hero 섹션을 지나 About Me 섹션에 도달했다

**When**: About Me 섹션이 뷰포트에 진입한다

**Then**:
- 섹션 타이틀 "저는 이런 사람입니다"가 표시되어야 한다
- 3개 핵심 가치 카드가 순차적으로 등장해야 한다 (Stagger 효과, 0.3초 간격)
- 각 카드는 다음 내용을 포함해야 한다:
  1. "효율성을 중시합니다" (3개 세부 항목)
  2. "유연함을 추구합니다" (2개 세부 항목)
  3. "머리는 차갑게, 가슴은 뜨겁게" (2개 세부 항목)
- 각 카드 번호가 애니메이션으로 등장해야 한다 (Scale 0.5 → 1)
- 세부 항목이 좌측에서 슬라이드 인으로 등장해야 한다

**검증 방법**:
```javascript
// Vitest 테스트 코드
describe('About Me 섹션', () => {
  it('섹션 타이틀이 렌더링된다', () => {
    render(<ScrollytellingPage />);
    fireEvent.scroll(window, { target: { scrollY: 1000 } });
    expect(screen.getByText(/저는 이런 사람입니다/i)).toBeInTheDocument();
  });

  it('3개 핵심 가치 카드가 렌더링된다', () => {
    render(<ScrollytellingPage />);
    fireEvent.scroll(window, { target: { scrollY: 1000 } });

    expect(screen.getByText(/효율성을 중시합니다/i)).toBeInTheDocument();
    expect(screen.getByText(/유연함을 추구합니다/i)).toBeInTheDocument();
    expect(screen.getByText(/머리는 차갑게, 가슴은 뜨겁게/i)).toBeInTheDocument();
  });

  it('각 카드에 세부 항목이 표시된다', () => {
    render(<ScrollytellingPage />);
    fireEvent.scroll(window, { target: { scrollY: 1000 } });

    expect(screen.getByText(/프로젝트의 방향성과 성격을 이해하는 것을 기본이라 생각합니다/i)).toBeInTheDocument();
    expect(screen.getByText(/다양한 변수에 대응할 수 있게 확장성을 고려한 기획을 합니다/i)).toBeInTheDocument();
    expect(screen.getByText(/열정과 현실성의 균형을 유지하며 실행 가능한 선을 추구합니다/i)).toBeInTheDocument();
  });

  it('카드가 Stagger 효과로 순차 등장한다', async () => {
    render(<ScrollytellingPage />);
    fireEvent.scroll(window, { target: { scrollY: 1000 } });

    const cards = screen.getAllByTestId('value-card');
    expect(cards).toHaveLength(3);

    // 첫 번째 카드가 먼저 등장
    await waitFor(() => {
      expect(cards[0]).toHaveStyle({ opacity: 1 });
    });

    // 두 번째 카드가 0.3초 후 등장
    await waitFor(() => {
      expect(cards[1]).toHaveStyle({ opacity: 1 });
    }, { timeout: 350 });

    // 세 번째 카드가 0.6초 후 등장
    await waitFor(() => {
      expect(cards[2]).toHaveStyle({ opacity: 1 });
    }, { timeout: 650 });
  });
});
```

**수동 검증**:
- About Me 섹션으로 스크롤하며 카드 순차 등장 확인
- 번호 애니메이션 (Scale) 육안 확인
- 세부 항목 슬라이드 인 애니메이션 확인

---

### 시나리오 2-2: Skills 섹션 오각형 차트 렌더링

**Given**: 사용자가 About Me 섹션을 지나 Skills 섹션에 도달했다

**When**: Skills 섹션이 뷰포트에 진입한다

**Then**:
- "핵심 역량" 헤더가 표시되어야 한다
- 오각형 스킬 차트(Recharts Radar Chart)가 렌더링되어야 한다
- 5개 축이 표시되어야 한다:
  - 기획력: 10/10
  - 커뮤니케이션: 9/10
  - 프로그래밍: 6/10
  - 자동화: 10/10
  - 팀운영: 8/10
- 차트가 1.5초 애니메이션으로 그려져야 한다
- 차트 크기가 반응형으로 조정되어야 한다 (ResponsiveContainer)
- 차트 색상이 테마 색상(#c770f0)을 사용해야 한다

**검증 방법**:
```javascript
// Vitest 테스트 코드
describe('오각형 스킬 차트', () => {
  it('차트가 렌더링된다', () => {
    render(<ScrollytellingPage />);
    fireEvent.scroll(window, { target: { scrollY: 1500 } });

    expect(screen.getByText(/핵심 역량/i)).toBeInTheDocument();
    expect(document.querySelector('.recharts-wrapper')).toBeInTheDocument();
  });

  it('5개 스킬 축이 표시된다', () => {
    render(<ScrollytellingPage />);
    fireEvent.scroll(window, { target: { scrollY: 1500 } });

    expect(screen.getByText(/기획력/i)).toBeInTheDocument();
    expect(screen.getByText(/커뮤니케이션/i)).toBeInTheDocument();
    expect(screen.getByText(/프로그래밍/i)).toBeInTheDocument();
    expect(screen.getByText(/자동화/i)).toBeInTheDocument();
    expect(screen.getByText(/팀운영/i)).toBeInTheDocument();
  });

  it('차트가 애니메이션으로 등장한다', async () => {
    render(<ScrollytellingPage />);
    fireEvent.scroll(window, { target: { scrollY: 1500 } });

    const chart = document.querySelector('.recharts-radar');

    await waitFor(() => {
      expect(chart).toHaveStyle({ opacity: 1 });
    }, { timeout: 1600 });
  });

  it('차트 ARIA 레이블이 설정된다', () => {
    render(<ScrollytellingPage />);
    fireEvent.scroll(window, { target: { scrollY: 1500 } });

    const chart = document.querySelector('.recharts-radar');
    expect(chart).toHaveAttribute('aria-label', expect.stringContaining('핵심 역량 오각형 차트'));
  });
});
```

**수동 검증**:
- Skills 섹션으로 스크롤하며 차트 애니메이션 확인
- 모바일/데스크톱에서 반응형 크기 조정 확인
- 색상 테마(#c770f0) 적용 확인

---

### 시나리오 3: Impact Showcase 3개 프로젝트 표시

**Given**: 사용자가 Skills 섹션을 지나 Impact Showcase 섹션에 도달했다

**When**: Impact Showcase 섹션이 뷰포트에 진입한다

**Then**:
- 섹션 타이틀 "최근 2년 성과 (2024-2025)"가 표시되어야 한다
- 3개 프로젝트 카드가 순차적으로 등장해야 한다 (Stagger 효과, 0.2초 간격)
- 각 카드는 다음 정보를 포함해야 한다:
  - **킹갓캐슬** (2022.05 - 2024.11)
    - 누적 다운로드 수
    - 시스템 UI/UX 기획
    - 프리미엄 시즌 패스 BM
    - 플레이스토어 링크
  - **좀비고등학교** (2024.11 - 현재)
    - 11주년 BM 런칭
    - 모드 기획
    - 애자일 프로세스 도입
    - 플레이스토어 링크
  - **가디스오더** (2025.09 - 2025.11)
    - 이벤트 시스템 기획
    - 데이터 관리 툴 개발
    - 시스템 설계 문서 작성
    - 링크 없음

**검증 방법**:
```javascript
// Vitest 테스트 코드
describe('Impact Showcase 3개 프로젝트', () => {
  it('3개 프로젝트 카드가 렌더링된다', () => {
    render(<ScrollytellingPage />);
    fireEvent.scroll(window, { target: { scrollY: 2000 } });

    expect(screen.getByText(/킹갓캐슬/i)).toBeInTheDocument();
    expect(screen.getByText(/좀비고등학교/i)).toBeInTheDocument();
    expect(screen.getByText(/가디스오더/i)).toBeInTheDocument();
  });

  it('가디스오더 성과가 표시된다', () => {
    render(<ScrollytellingPage />);
    fireEvent.scroll(window, { target: { scrollY: 2000 } });

    expect(screen.getByText(/이벤트 시스템 기획 및 설계/i)).toBeInTheDocument();
    expect(screen.getByText(/데이터 관리 툴 개발/i)).toBeInTheDocument();
    expect(screen.getByText(/시스템 설계 문서 작성/i)).toBeInTheDocument();
  });

  it('플레이스토어 링크가 2개만 표시된다', () => {
    render(<ScrollytellingPage />);
    fireEvent.scroll(window, { target: { scrollY: 2000 } });

    const links = screen.getAllByRole('link', { name: /플레이스토어/i });
    expect(links).toHaveLength(2);
    expect(links[0]).toHaveAttribute('target', '_blank');
    expect(links[1]).toHaveAttribute('target', '_blank');
  });

  it('카드가 Stagger 효과로 순차 등장한다', async () => {
    render(<ScrollytellingPage />);
    fireEvent.scroll(window, { target: { scrollY: 2000 } });

    const cards = screen.getAllByTestId('project-card');
    expect(cards).toHaveLength(3);

    // 첫 번째 카드 (킹갓캐슬)
    await waitFor(() => {
      expect(cards[0]).toHaveStyle({ opacity: 1 });
    });

    // 두 번째 카드 (좀비고등학교) - 0.2초 후
    await waitFor(() => {
      expect(cards[1]).toHaveStyle({ opacity: 1 });
    }, { timeout: 250 });

    // 세 번째 카드 (가디스오더) - 0.4초 후
    await waitFor(() => {
      expect(cards[2]).toHaveStyle({ opacity: 1 });
    }, { timeout: 450 });
  });
});
```

**수동 검증**:
- Impact Showcase 섹션으로 스크롤하며 카드 순차 등장 확인
- 3개 프로젝트 정보 확인 (킹갓캐슬, 좀비고등학교, 가디스오더)
- 가디스오더 카드에 플레이스토어 링크 없음 확인

---

### 시나리오 3-1: Impact Showcase 카드 호버 인터랙션

**Given**: 사용자가 Impact Showcase 섹션을 보고 있다

**When**: 사용자가 프로젝트 카드에 마우스를 올린다 (Hover)

**Then**:
- 카드가 1.05배 확대되어야 한다 (Scale 애니메이션)
- 카드 그림자가 증가해야 한다 (Box Shadow 변화)
- 애니메이션은 부드럽게 실행되어야 한다 (ease-out)

**검증 방법**:
```javascript
// Vitest 테스트 코드
describe('프로젝트 카드 Hover 효과', () => {
  it('카드 Hover 시 Scale 애니메이션이 작동한다', async () => {
    render(<ScrollytellingPage />);

    const card = screen.getAllByTestId('project-card')[0];
    fireEvent.mouseEnter(card);

    await waitFor(() => {
      expect(card).toHaveStyle({ transform: 'scale(1.05)' });
    });
  });

  it('카드 Hover 시 Box Shadow가 증가한다', async () => {
    render(<ScrollytellingPage />);

    const card = screen.getAllByTestId('project-card')[0];
    const initialShadow = window.getComputedStyle(card).boxShadow;

    fireEvent.mouseEnter(card);

    await waitFor(() => {
      const hoverShadow = window.getComputedStyle(card).boxShadow;
      expect(hoverShadow).not.toBe(initialShadow);
    });
  });
});
```

**수동 검증**:
- 데스크톱 브라우저에서 카드에 마우스 올려보기
- 확대 및 그림자 변화 육안 확인

---

### 시나리오 4: Skills 섹션 Sticky Header 작동

**Given**: 사용자가 Skills & Capabilities 섹션에 진입했다

**When**: 사용자가 섹션 내에서 스크롤한다

**Then**:
- "기술 스택" 타이틀이 뷰포트 상단에 고정되어야 한다 (Sticky Header)
- 기술 아이콘 그리드는 스크롤과 함께 자연스럽게 이동해야 한다
- Sticky Header는 섹션을 벗어나면 해제되어야 한다

**검증 방법**:
```javascript
// Vitest 테스트 코드
describe('Skills 섹션 Sticky Header', () => {
  it('섹션 타이틀이 상단에 고정된다', () => {
    render(<ScrollytellingPage />);

    const header = screen.getByText(/기술 스택/i).parentElement;
    expect(header).toHaveStyle({ position: 'sticky', top: '0' });
  });

  it('기술 아이콘이 Fade-in Grid로 등장한다', async () => {
    render(<ScrollytellingPage />);
    fireEvent.scroll(window, { target: { scrollY: 1500 } });

    const techIcons = screen.getAllByTestId('tech-icon');

    // Stagger 효과로 순차 등장
    for (let i = 0; i < techIcons.length; i++) {
      await waitFor(() => {
        expect(techIcons[i]).toHaveStyle({ opacity: 1 });
      }, { timeout: (i + 1) * 100 + 500 });
    }
  });
});
```

**수동 검증**:
- Skills 섹션에서 스크롤하며 타이틀 고정 확인
- 기술 아이콘 순차 등장 육안 확인

---

### 시나리오 5: Career Timeline 6개 회사 표시 및 수평 스크롤 (데스크톱)

**Given**: 사용자가 데스크톱 브라우저에서 Career Timeline 섹션에 진입했다

**When**: 사용자가 마우스 휠을 아래로 스크롤한다

**Then**:
- 세로 스크롤이 수평 스크롤로 변환되어야 한다 (GSAP ScrollTrigger)
- 경력 카드 6개가 좌측에서 우측으로 이동해야 한다 (역순: 픽셀트라이브 → 어썸피스 → 올엠 → 한빛소프트 → 코아소프트 → 디브데버)
- 타임라인 인디케이터(상단 연도 라인)가 표시되어야 한다 (2015 → 2025)
- **픽셀트라이브 카드**가 최신 회사로 첫 번째에 표시되어야 한다:
  - 회사명: (주) 픽셀트라이브
  - 기간: 2025.09-2025.11
  - 직책: 시스템기획 파트
  - 프로젝트: 가디스오더 (Gardis Order)
  - 담당 업무: 이벤트 시스템 기획 및 설계, 데이터 관리 툴 개발, 시스템 설계 문서 작성
  - 해시태그: #시스템기획, #이벤트시스템, #데이터관리, #툴개발
- 섹션을 벗어나면 다시 세로 스크롤로 돌아와야 한다

**검증 방법**:
```javascript
// Vitest 테스트 코드 (GSAP ScrollTrigger 테스트)
describe('Career Timeline 수평 스크롤', () => {
  it('섹션 진입 시 GSAP ScrollTrigger가 활성화된다', async () => {
    render(<ScrollytellingPage />);

    fireEvent.scroll(window, { target: { scrollY: 2500 } });

    await waitFor(() => {
      const scrollTriggers = ScrollTrigger.getAll();
      expect(scrollTriggers.length).toBeGreaterThan(0);
    });
  });

  it('경력 카드 6개가 렌더링된다', () => {
    render(<ScrollytellingPage />);
    fireEvent.scroll(window, { target: { scrollY: 2500 } });

    const careerCards = screen.getAllByTestId('career-card');
    expect(careerCards).toHaveLength(6);

    // 6개 회사명 검증
    expect(screen.getByText(/픽셀트라이브/i)).toBeInTheDocument();
    expect(screen.getByText(/어썸피스/i)).toBeInTheDocument();
    expect(screen.getByText(/올엠/i)).toBeInTheDocument();
    expect(screen.getByText(/한빛소프트/i)).toBeInTheDocument();
    expect(screen.getByText(/코아소프트/i)).toBeInTheDocument();
    expect(screen.getByText(/디브데버 코퍼레이션/i)).toBeInTheDocument();
  });

  it('픽셀트라이브 경력 상세 정보가 표시된다', () => {
    render(<ScrollytellingPage />);
    fireEvent.scroll(window, { target: { scrollY: 2500 } });

    expect(screen.getByText(/시스템기획 파트/i)).toBeInTheDocument();
    expect(screen.getByText(/가디스오더/i)).toBeInTheDocument();
    expect(screen.getByText(/이벤트 시스템 기획 및 설계/i)).toBeInTheDocument();
    expect(screen.getByText(/#시스템기획/i)).toBeInTheDocument();
    expect(screen.getByText(/#이벤트시스템/i)).toBeInTheDocument();
    expect(screen.getByText(/#데이터관리/i)).toBeInTheDocument();
    expect(screen.getByText(/#툴개발/i)).toBeInTheDocument();
  });

  it('픽셀트라이브 카드가 첫 번째에 위치한다', () => {
    render(<ScrollytellingPage />);
    fireEvent.scroll(window, { target: { scrollY: 2500 } });

    const careerCards = screen.getAllByTestId('career-card');
    const firstCard = careerCards[0];

    expect(firstCard).toHaveTextContent(/픽셀트라이브/i);
    expect(firstCard).toHaveTextContent(/2025.09-2025.11/i);
  });

  it('타임라인 인디케이터가 표시된다', () => {
    render(<ScrollytellingPage />);
    fireEvent.scroll(window, { target: { scrollY: 2500 } });

    expect(screen.getByText(/2015/i)).toBeInTheDocument();
    expect(screen.getByText(/2025/i)).toBeInTheDocument();
  });
});
```

**수동 검증** (Chrome DevTools Device Emulation):
- 데스크톱 해상도(1920x1080)에서 수평 스크롤 작동 확인
- 마우스 휠 → 수평 이동 변환 확인

---

### 시나리오 6: Career Timeline 모바일 터치 드래그 (모바일)

**Given**: 사용자가 모바일 디바이스에서 Career Timeline 섹션에 진입했다

**When**: 사용자가 경력 카드를 좌우로 터치 드래그한다

**Then**:
- 카드가 터치 방향으로 부드럽게 이동해야 한다
- 관성 스크롤(Inertia Scroll)이 작동해야 한다
- 카드가 화면 밖으로 이탈하지 않아야 한다 (경계 제한)

**검증 방법**:
```javascript
// Vitest 테스트 코드 (터치 이벤트 시뮬레이션)
describe('Career Timeline 모바일 터치', () => {
  it('터치 드래그 시 카드가 이동한다', async () => {
    render(<ScrollytellingPage />);

    const careerSection = screen.getByTestId('career-timeline');

    // 터치 시작
    fireEvent.touchStart(careerSection, {
      touches: [{ clientX: 100, clientY: 100 }]
    });

    // 터치 이동 (좌측으로)
    fireEvent.touchMove(careerSection, {
      touches: [{ clientX: 50, clientY: 100 }]
    });

    // 터치 종료
    fireEvent.touchEnd(careerSection);

    await waitFor(() => {
      const cards = screen.getByTestId('career-cards');
      const transform = window.getComputedStyle(cards).transform;
      expect(transform).not.toBe('none');
    });
  });
});
```

**수동 검증** (실제 모바일 디바이스):
- iPhone 13 (iOS Safari) 테스트
- Galaxy S21 (Android Chrome) 테스트
- 터치 드래그 부드러움 확인

---

### 시나리오 7: About Me 섹션 Contact CTA 버튼 작동

**Given**: 사용자가 About Me 섹션에 도달했다

**When**: 사용자가 Contact CTA 버튼(이메일/GitHub/LinkedIn)을 클릭한다

**Then**:
- 이메일 버튼 클릭 시 메일 클라이언트가 열려야 한다 (`mailto:`)
- GitHub 버튼 클릭 시 새 탭에서 GitHub 프로필이 열려야 한다
- LinkedIn 버튼 클릭 시 새 탭에서 LinkedIn 프로필이 열려야 한다
- 버튼은 Pulse 애니메이션을 반복해야 한다 (주목 유도)

**검증 방법**:
```javascript
// Vitest 테스트 코드
describe('About Me Contact CTA', () => {
  it('이메일 버튼이 mailto 링크를 가진다', () => {
    render(<ScrollytellingPage />);
    const emailBtn = screen.getByRole('link', { name: /이메일/i });
    expect(emailBtn).toHaveAttribute('href', expect.stringContaining('mailto:'));
  });

  it('GitHub 버튼이 새 탭에서 열린다', () => {
    render(<ScrollytellingPage />);
    const githubBtn = screen.getByRole('link', { name: /GitHub/i });
    expect(githubBtn).toHaveAttribute('target', '_blank');
    expect(githubBtn).toHaveAttribute('href', expect.stringContaining('github.com'));
  });

  it('LinkedIn 버튼이 새 탭에서 열린다', () => {
    render(<ScrollytellingPage />);
    const linkedinBtn = screen.getByRole('link', { name: /LinkedIn/i });
    expect(linkedinBtn).toHaveAttribute('target', '_blank');
    expect(linkedinBtn).toHaveAttribute('href', expect.stringContaining('linkedin.com'));
  });

  it('버튼이 Pulse 애니메이션을 반복한다', async () => {
    render(<ScrollytellingPage />);
    const emailBtn = screen.getByRole('link', { name: /이메일/i });

    // 초기 scale 값
    const initialScale = window.getComputedStyle(emailBtn).transform;

    // 1.5초 후 scale 변화 확인 (Pulse 애니메이션)
    await new Promise(resolve => setTimeout(resolve, 1500));
    const animatedScale = window.getComputedStyle(emailBtn).transform;

    expect(animatedScale).not.toBe(initialScale);
  });
});
```

**수동 검증**:
- 각 버튼 클릭하여 링크 작동 확인
- Pulse 애니메이션 육안 확인

---

### 시나리오 8: 성능 요구사항 충족 (Lighthouse 검증)

**Given**: 포트폴리오 페이지가 완전히 구현되었다

**When**: Lighthouse 성능 감사를 실행한다

**Then**:
- Performance 점수: 90 이상
- Accessibility 점수: 95 이상
- Best Practices 점수: 90 이상
- SEO 점수: 90 이상

**검증 방법**:
```bash
# Lighthouse CLI 실행
lighthouse https://portfolio.example.com --view

# 또는 Chrome DevTools Lighthouse 탭 사용
```

**세부 지표 검증**:
| 지표 | 목표 | 검증 방법 |
|------|------|----------|
| LCP (Largest Contentful Paint) | ≤ 2.5s | Lighthouse Core Web Vitals |
| FID (First Input Delay) | ≤ 100ms | Lighthouse Core Web Vitals |
| CLS (Cumulative Layout Shift) | ≤ 0.1 | Lighthouse Core Web Vitals |
| Total Bundle Size | ≤ 500KB (gzip) | Webpack Bundle Analyzer |
| 초기 로딩 시간 | ≤ 3s | Chrome DevTools Network 탭 |

**스크린샷 증거**:
- Lighthouse 보고서 스크린샷 첨부
- Bundle Analyzer 결과 스크린샷 첨부

---

### 시나리오 9: 접근성 요구사항 충족 (WCAG 2.1 AA)

**Given**: 포트폴리오 페이지가 완전히 구현되었다

**When**: 접근성 검사 도구를 실행한다

**Then**:
- axe DevTools 검사에서 위반사항 0개
- 키보드로 모든 인터랙티브 요소 접근 가능
- 스크린리더(NVDA/JAWS)로 콘텐츠 이해 가능
- `prefers-reduced-motion` 사용자를 위한 대체 경험 제공

**검증 방법**:

#### 1. axe DevTools 자동 검사
```javascript
// Vitest + jest-axe 테스트
import { axe, toHaveNoViolations } from 'jest-axe';

expect.extend(toHaveNoViolations);

describe('접근성 검증', () => {
  it('WCAG 2.1 AA 위반사항이 없다', async () => {
    const { container } = render(<ScrollytellingPage />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
```

#### 2. 키보드 네비게이션 수동 검사
**절차**:
1. Tab 키로 첫 번째 인터랙티브 요소(CTA 버튼) 이동
2. Tab 키로 순차적으로 모든 버튼/링크 접근
3. Enter 키로 버튼 활성화
4. Shift+Tab으로 역방향 이동

**기대 결과**:
- 모든 인터랙티브 요소 Tab 접근 가능
- Focus 스타일 명확하게 표시 (outline 또는 border)
- 논리적 Tab 순서 (위→아래, 좌→우)

#### 3. 스크린리더 수동 검사
**절차** (NVDA - Windows):
1. NVDA 실행 (Ctrl+Alt+N)
2. 포트폴리오 페이지 접속
3. 화살표 키로 콘텐츠 탐색
4. 이미지 alt 텍스트 확인
5. ARIA 레이블 읽히는지 확인

**기대 결과**:
- 모든 이미지에 alt 텍스트 읽힘
- 섹션 제목이 명확하게 읽힘
- ARIA 속성(aria-label)이 적절히 읽힘

#### 4. Reduced Motion 검사
```javascript
// Vitest 테스트
describe('Reduced Motion 지원', () => {
  it('prefers-reduced-motion 사용자에게 애니메이션을 비활성화한다', () => {
    // 미디어 쿼리 모킹
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: jest.fn().mockImplementation(query => ({
        matches: query === '(prefers-reduced-motion: reduce)',
        media: query,
        addEventListener: jest.fn(),
        removeEventListener: jest.fn()
      }))
    });

    render(<ScrollytellingPage />);

    const heroSection = screen.getByTestId('hero-section');
    // 애니메이션 속성이 제거되었는지 확인
    expect(heroSection).not.toHaveStyle({ transition: expect.anything() });
  });
});
```

**수동 검증** (Chrome DevTools):
1. DevTools → Rendering 탭 열기
2. "Emulate CSS media feature prefers-reduced-motion" 체크
3. 페이지 새로고침
4. 애니메이션이 비활성화되었는지 확인

---

### 시나리오 10: 모바일 반응형 디자인 작동

**Given**: 사용자가 다양한 디바이스에서 포트폴리오에 접근한다

**When**: 화면 크기가 변경된다

**Then**:
- 320px (iPhone SE) ~ 2560px (4K 모니터) 모든 해상도에서 정상 표시
- 모바일(< 768px): 1단 레이아웃, 햄버거 메뉴 (해당 시)
- 태블릿(768px ~ 1024px): 2단 레이아웃
- 데스크톱(> 1024px): 3-4단 레이아웃, 풍부한 패럴랙스

**검증 방법**:
```javascript
// Vitest 테스트 (viewport 변경 시뮬레이션)
describe('반응형 디자인', () => {
  it('모바일(375px)에서 1단 레이아웃이 적용된다', () => {
    global.innerWidth = 375;
    global.innerHeight = 667;
    global.dispatchEvent(new Event('resize'));

    render(<ScrollytellingPage />);

    const projectCards = screen.getAllByTestId('project-card');
    // 카드 너비가 100%인지 확인
    expect(projectCards[0]).toHaveStyle({ width: '100%' });
  });

  it('데스크톱(1920px)에서 패럴랙스 효과가 활성화된다', () => {
    global.innerWidth = 1920;
    global.innerHeight = 1080;
    global.dispatchEvent(new Event('resize'));

    render(<ScrollytellingPage />);

    const parallaxElements = screen.getAllByTestId('parallax-element');
    expect(parallaxElements.length).toBeGreaterThan(0);
  });
});
```

**수동 검증** (Chrome DevTools Device Emulation):
- iPhone SE (375x667): 1단 레이아웃 확인
- iPad (768x1024): 2단 레이아웃 확인
- Desktop (1920x1080): 3-4단 레이아웃 확인

---

### 시나리오 11: 에러 처리 및 Fallback UI

**Given**: 네트워크가 불안정하거나 리소스 로딩이 실패할 수 있다

**When**: 이미지 로딩 실패 또는 컴포넌트 오류가 발생한다

**Then**:
- 이미지 로딩 실패 시 플레이스홀더 이미지 표시
- 컴포넌트 오류 시 Error Boundary가 Fallback UI 표시
- 사용자에게 재시도 옵션 제공

**검증 방법**:
```javascript
// Vitest 테스트 (Error Boundary)
describe('에러 처리', () => {
  it('컴포넌트 오류 시 Error Boundary가 작동한다', () => {
    const ErrorComponent = () => {
      throw new Error('Test error');
    };

    const { container } = render(
      <ErrorBoundary>
        <ErrorComponent />
      </ErrorBoundary>
    );

    expect(screen.getByText(/문제가 발생했습니다/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /다시 시도/i })).toBeInTheDocument();
  });

  it('이미지 로딩 실패 시 플레이스홀더가 표시된다', () => {
    render(<ScrollytellingPage />);

    const image = screen.getAllByRole('img')[0];
    fireEvent.error(image);

    expect(image).toHaveAttribute('src', expect.stringContaining('placeholder'));
  });
});
```

**수동 검증** (Chrome DevTools Network):
1. Network 탭 → Offline 모드
2. 페이지 새로고침
3. Fallback UI 표시 확인

---

### 시나리오 13: GitHub Pages 배포 검증

#### Given
개발자가 main 브랜치에 코드를 push함

#### When
GitHub Actions 워크플로우가 자동으로 실행됨

#### Then
1. **빌드 성공**
   - GitHub Actions 워크플로우 상태: ✅ Success
   - 빌드 시간: < 5분
   - 빌드 결과물: /build 폴더 생성

2. **배포 성공**
   - gh-pages 브랜치에 배포됨
   - GitHub Pages 상태: Active
   - URL: `https://<username>.github.io/portfolio` 접속 가능

3. **페이지 로드 검증**
   - 초기 로딩 시간: < 3초
   - Hero 섹션이 표시됨
   - HTTPS 적용됨 (🔒 표시)

4. **HashRouter 라우팅 검증**
   - 기본 URL: `/#/` (루트)
   - About Me 섹션 스크롤 시 URL 변경 없음 (단일 페이지)
   - 브라우저 뒤로가기/앞으로가기 정상 작동

5. **SEO 메타 태그 검증**
   - `<title>` 태그: "정영훈 | 시스템 기획자 포트폴리오"
   - `<meta name="description">` 태그 존재
   - Open Graph 태그 존재 (og:title, og:description, og:image)

#### 검증 도구
- GitHub Actions: 워크플로우 상태 확인
- Browser DevTools: Network 탭 (로딩 시간), Elements 탭 (메타 태그)
- Lighthouse: 성능/SEO 점수 (목표: 90+)
- Facebook Debugger: Open Graph 태그 검증

**검증 방법**:
```javascript
// Vitest 테스트 코드
describe('GitHub Pages 배포', () => {
  it('배포된 페이지가 로드된다', async () => {
    const response = await fetch('https://<username>.github.io/portfolio');
    expect(response.status).toBe(200);
    expect(response.headers.get('content-type')).toContain('text/html');
  });

  it('HTTPS가 적용되어 있다', async () => {
    const response = await fetch('https://<username>.github.io/portfolio');
    expect(response.url).toContain('https://');
  });

  it('SEO 메타 태그가 존재한다', async () => {
    const response = await fetch('https://<username>.github.io/portfolio');
    const html = await response.text();

    expect(html).toContain('<title>정영훈 | 시스템 기획자 포트폴리오</title>');
    expect(html).toContain('<meta name="description"');
    expect(html).toContain('<meta property="og:title"');
  });
});
```

**수동 검증**:
- GitHub Actions 탭에서 워크플로우 실행 확인
- `https://<username>.github.io/portfolio` 브라우저 접속
- Chrome DevTools → Elements 탭 → `<head>` 메타 태그 확인
- Lighthouse 실행 (Performance, SEO 점수 확인)

---

### 시나리오 14: 수동 배포 검증 (npm run deploy)

#### Given
개발자가 로컬에서 수동 배포를 원함

#### When
터미널에서 `npm run deploy` 실행

#### Then
1. **빌드 실행**
   - predeploy script 실행: `npm run build`
   - /build 폴더 생성
   - 빌드 완료 메시지 출력

2. **gh-pages 배포**
   - gh-pages 패키지가 build 폴더를 gh-pages 브랜치에 push
   - 배포 완료 메시지: "Published"
   - gh-pages 브랜치 생성 확인

3. **배포 확인**
   - 1-2분 후 `https://<username>.github.io/portfolio` 업데이트됨
   - 새로운 변경사항이 반영됨
   - 브라우저 캐시 무시 (Ctrl+Shift+R) 후 확인

#### 검증 방법
**수동 검증**:
```bash
# 1. 수동 배포 실행
npm run deploy

# 예상 출력:
# > portfolio@0.1.0 predeploy
# > npm run build
#
# Creating an optimized production build...
# Compiled successfully.
#
# > portfolio@0.1.0 deploy
# > gh-pages -d build
#
# Published

# 2. gh-pages 브랜치 확인
git branch -r | grep gh-pages
# 예상 출력: origin/gh-pages

# 3. 브라우저에서 확인
# https://<username>.github.io/portfolio 접속
```

**테스트 코드**:
```javascript
// tests/deployment/deploy.test.js
describe('수동 배포 (npm run deploy)', () => {
  it('package.json에 배포 스크립트가 존재한다', () => {
    const packageJson = require('../../package.json');
    expect(packageJson.scripts.predeploy).toBe('npm run build');
    expect(packageJson.scripts.deploy).toBe('gh-pages -d build');
  });

  it('homepage 필드가 설정되어 있다', () => {
    const packageJson = require('../../package.json');
    expect(packageJson.homepage).toContain('github.io/portfolio');
  });
});
```

---

## 품질 게이트 (Quality Gates)

### Gate 1: 단위 테스트 통과
**조건**: 모든 단위 테스트(Vitest) 통과
**명령어**: `npm test -- tests/scrollytelling/`
**기준**: Pass율 100%

### Gate 2: Lighthouse 성능 기준 충족
**조건**:
- Performance: 90+
- Accessibility: 95+
- Best Practices: 90+
- SEO: 90+

### Gate 3: 접근성 자동 검사 통과
**조건**: axe DevTools 위반사항 0개
**명령어**: `npm test -- tests/accessibility/`

### Gate 4: 크로스 브라우저 테스트 통과
**조건**: Chrome, Firefox, Safari, Edge에서 정상 작동
**검증**: BrowserStack 또는 수동 테스트

### Gate 5: 모바일 실기기 테스트 통과
**조건**: iPhone 13, Galaxy S21에서 정상 작동
**검증**: 실제 디바이스 테스트

---

## Definition of Done (DoD)

### 구현 완료 조건
- [ ] 5개 섹션 모두 구현 완료 (Hero, Impact, Skills, Career, About)
- [ ] TDD 사이클 완료 (RED → GREEN → REFACTOR)
- [ ] 단위 테스트 통과율 100%
- [ ] 통합 테스트 통과
- [ ] 코드 리뷰 완료 (self-review)
- [ ] Lighthouse 성능 기준 충족 (Performance 90+, Accessibility 95+)
- [ ] axe DevTools 접근성 검사 통과 (위반사항 0개)
- [ ] 키보드 네비게이션 수동 검사 통과
- [ ] 스크린리더(NVDA/JAWS) 수동 검사 통과
- [ ] prefers-reduced-motion 지원 검증
- [ ] 크로스 브라우저 테스트 통과 (Chrome, Firefox, Safari, Edge)
- [ ] 모바일 실기기 테스트 통과 (iPhone 13, Galaxy S21)
- [ ] 반응형 디자인 검증 (320px ~ 2560px)
- [ ] 에러 처리 및 Fallback UI 구현
- [ ] 문서화 완료 (코드 주석, README 업데이트)
- [ ] Git 커밋 메시지 규칙 준수 (Conventional Commits)
- [ ] `.moai/docs/scrollytelling-guide.md` 작성 완료

### 배포 준비 조건
- [ ] 프로덕션 빌드 정상 완료 (`npm run build`)
- [ ] 빌드 번들 크기 500KB 이하 (gzip)
- [ ] **GitHub Pages 배포 설정 완료**
  - [ ] gh-pages 패키지 설치
  - [ ] package.json 배포 스크립트 추가
  - [ ] homepage 필드 설정
- [ ] **HashRouter 설정 완료**
  - [ ] React Router HashRouter 적용
  - [ ] 라우팅 테스트 통과
- [ ] **GitHub Actions CI/CD 워크플로우 작성**
  - [ ] `.github/workflows/deploy.yml` 파일 생성
  - [ ] 워크플로우 테스트 성공
- [ ] **SEO 최적화 완료**
  - [ ] react-helmet-async 설치 및 적용
  - [ ] public/index.html 메타 태그 추가
  - [ ] Open Graph 태그 설정
- [ ] **HTTPS 자동 적용** (GitHub Pages 기본)
- [ ] **수동 배포 테스트** (`npm run deploy`) 성공
- [ ] **자동 배포 테스트** (main 브랜치 push) 성공
- [ ] Google Analytics 연동 (선택사항)

---

## 검증 체크리스트

### 기능 검증
- [ ] 시나리오 1: 초기 페이지 로드 및 Hero 섹션 표시
- [ ] 시나리오 2: 스크롤에 따른 섹션 전환 및 애니메이션 트리거
- [ ] 시나리오 2-1: About Me 섹션 3가지 핵심 가치 표시
- [ ] 시나리오 2-2: Skills 섹션 오각형 차트 렌더링
- [ ] 시나리오 3: Impact Showcase 3개 프로젝트 표시
- [ ] 시나리오 3-1: Impact Showcase 카드 호버 인터랙션
- [ ] 시나리오 4: Skills 섹션 Sticky Header 작동
- [ ] 시나리오 5: Career Timeline 6개 회사 표시 및 수평 스크롤 (데스크톱)
- [ ] 시나리오 6: Career Timeline 모바일 터치 드래그 (모바일)
- [ ] 시나리오 7: About Me 섹션 Contact CTA 버튼 작동
- [ ] 시나리오 8: 성능 요구사항 충족 (Lighthouse 검증)
- [ ] 시나리오 9: 접근성 요구사항 충족 (WCAG 2.1 AA)
- [ ] 시나리오 10: 모바일 반응형 디자인 작동
- [ ] 시나리오 11: 에러 처리 및 Fallback UI
- [ ] **시나리오 13: GitHub Pages 배포 검증**
- [ ] **시나리오 14: 수동 배포 검증 (npm run deploy)**

### 품질 게이트
- [ ] Gate 1: 단위 테스트 통과
- [ ] Gate 2: Lighthouse 성능 기준 충족
- [ ] Gate 3: 접근성 자동 검사 통과
- [ ] Gate 4: 크로스 브라우저 테스트 통과
- [ ] Gate 5: 모바일 실기기 테스트 통과

### 최종 승인
- [ ] 프로젝트 오너 검토 완료
- [ ] SPEC 승인
- [ ] 배포 승인

---

## 다음 단계

### 구현 시작
```bash
# SPEC 문서 확인
cat .moai/specs/SPEC-SCROLLY-001/spec.md
cat .moai/specs/SPEC-SCROLLY-001/plan.md
cat .moai/specs/SPEC-SCROLLY-001/acceptance.md

# TDD 구현 시작
/alfred:2-run SPEC-SCROLLY-001
```

### 테스트 실행
```bash
# 단위 테스트
npm test -- tests/scrollytelling/

# Watch 모드
npm test -- --watch tests/scrollytelling/

# 커버리지
npm test -- --coverage tests/scrollytelling/
```

### 성능 측정
```bash
# Lighthouse CLI
lighthouse http://localhost:3000 --view

# Bundle 분석
npm run build
npx webpack-bundle-analyzer build/static/js/*.js
```

---

**문서 상태**: ✅ Draft v0.0.3 완료
**관련 문서**: @SPEC:SCROLLY-001 v0.0.3, plan.md v0.0.3
**검토 필요**: 프로젝트 오너 (Gomeng)
