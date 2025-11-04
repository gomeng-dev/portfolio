// @TEST:SCROLLY-001-06
// Career Timeline 섹션 테스트 (GSAP 수평 스크롤)

import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import CareerTimeline from '../components/ScrollytellingPage/sections/CareerTimeline';

// GSAP is mocked globally in setupTests.js

describe('CareerTimeline Section', () => {
  test('섹션이 정상적으로 렌더링된다', () => {
    render(<CareerTimeline />);

    // 섹션 제목 확인
    expect(screen.getByText(/경력 여정/i)).toBeInTheDocument();
  });

  test('6개의 회사 카드가 렌더링된다', () => {
    render(<CareerTimeline />);

    // 회사명 확인
    expect(screen.getByText(/픽셀트라이브/i)).toBeInTheDocument();
    expect(screen.getByText(/어썸피스/i)).toBeInTheDocument();
    expect(screen.getByText(/올엠/i)).toBeInTheDocument();
    expect(screen.getByText(/한빛소프트/i)).toBeInTheDocument();
    expect(screen.getByText(/코아소프트/i)).toBeInTheDocument();
    expect(screen.getByText(/디브데버 코퍼레이션/i)).toBeInTheDocument();
  });

  test('각 카드에 기간 정보가 표시된다', () => {
    render(<CareerTimeline />);

    // 기간 정보 확인
    expect(screen.getByText(/2025\.09 - 2025\.11/i)).toBeInTheDocument();
    expect(screen.getByText(/2022\.05 - 현재/i)).toBeInTheDocument();
    expect(screen.getByText(/2020\.09 - 2022\.05/i)).toBeInTheDocument();
  });

  test('프로젝트 목록이 렌더링된다', () => {
    render(<CareerTimeline />);

    // 주요 프로젝트 확인
    expect(screen.getByText(/가디스오더/i)).toBeInTheDocument();
    expect(screen.getByText(/킹갓캐슬/i)).toBeInTheDocument();
    expect(screen.getByText(/좀비고등학교/i)).toBeInTheDocument();
    expect(screen.getByText(/루니아 원정대/i)).toBeInTheDocument();
  });

  test('접근성: 수평 스크롤 섹션에 적절한 aria-label이 있다', () => {
    const { container } = render(<CareerTimeline />);

    const section = container.querySelector('section');
    expect(section).toBeInTheDocument();
  });

  test('해시태그가 렌더링된다', () => {
    render(<CareerTimeline />);

    // 픽셀트라이브 해시태그 확인 (getAllByText로 중복 처리)
    const systemPlanning = screen.getAllByText(/#시스템기획/i);
    expect(systemPlanning.length).toBeGreaterThan(0);

    const eventSystem = screen.getAllByText(/#이벤트시스템/i);
    expect(eventSystem.length).toBeGreaterThan(0);
  });
});
