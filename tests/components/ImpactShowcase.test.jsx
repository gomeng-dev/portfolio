// @TEST:SCROLLY-001-05
// Impact Showcase 섹션 테스트

import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import ImpactShowcase from '../../src/components/ScrollytellingPage/sections/ImpactShowcase';

describe('ImpactShowcase Section', () => {
  test('섹션이 정상적으로 렌더링된다', () => {
    render(<ImpactShowcase />);

    // 섹션 제목 확인
    expect(screen.getByText(/주요 성과/i)).toBeInTheDocument();
  });

  test('3개의 프로젝트 카드가 렌더링된다', () => {
    render(<ImpactShowcase />);

    // 프로젝트명 확인
    expect(screen.getByText(/킹갓캐슬/i)).toBeInTheDocument();
    expect(screen.getByText(/좀비고등학교/i)).toBeInTheDocument();
    expect(screen.getByText(/가디스오더/i)).toBeInTheDocument();
  });

  test('각 프로젝트 카드에 기간 정보가 표시된다', () => {
    render(<ImpactShowcase />);

    // 기간 정보 확인
    expect(screen.getByText(/2022\.05 - 2024\.11/i)).toBeInTheDocument();
    expect(screen.getByText(/2024\.11 - 현재/i)).toBeInTheDocument();
    expect(screen.getByText(/2025\.09 - 2025\.11/i)).toBeInTheDocument();
  });

  test('프로젝트 성과 리스트가 렌더링된다', () => {
    render(<ImpactShowcase />);

    // 킹갓캐슬 성과 확인
    expect(screen.getByText(/시스템 UI\/UX 기획/i)).toBeInTheDocument();

    // 좀비고등학교 성과 확인
    expect(screen.getByText(/11주년 BM 기획 및 런칭/i)).toBeInTheDocument();

    // 가디스오더 성과 확인
    expect(screen.getByText(/이벤트 시스템 기획 및 설계/i)).toBeInTheDocument();
  });

  test('접근성: 섹션에 적절한 role이 있다', () => {
    const { container } = render(<ImpactShowcase />);

    const section = container.querySelector('section');
    expect(section).toBeInTheDocument();
  });
});
