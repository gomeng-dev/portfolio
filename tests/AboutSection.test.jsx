// @TEST:SCROLLY-001-03: About Me 섹션 테스트
import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import AboutSection from '../src/components/ScrollytellingPage/sections/AboutSection';

describe('AboutSection', () => {
  // 테스트 1: 섹션이 렌더링되는가?
  test('About Me 섹션이 올바르게 렌더링되어야 한다', () => {
    render(<AboutSection />);
    const section = screen.getByRole('region');
    expect(section).toBeInTheDocument();
  });

  // 테스트 2: 섹션 타이틀이 표시되는가?
  test('섹션 타이틀 "저는 이런 사람입니다"가 표시되어야 한다', () => {
    render(<AboutSection />);
    const heading = screen.getByRole('heading', { level: 2 });
    expect(heading).toBeInTheDocument();
    expect(heading.textContent).toContain('저는 이런 사람입니다');
  });

  // 테스트 3: 3가지 핵심 가치가 모두 표시되는가?
  test('3가지 핵심 가치가 모두 표시되어야 한다', () => {
    render(<AboutSection />);
    expect(screen.getByText(/효율성을 중시합니다/)).toBeInTheDocument();
    expect(screen.getByText(/유연함을 추구합니다/)).toBeInTheDocument();
    expect(screen.getByText(/머리는 차갑게, 가슴은 뜨겁게/)).toBeInTheDocument();
  });

  // 테스트 4: 각 항목의 설명이 표시되는가?
  test('각 핵심 가치의 설명 포인트들이 표시되어야 한다', () => {
    render(<AboutSection />);
    expect(screen.getByText(/프로젝트의 방향성과 성격을 이해하는 것을 기본/)).toBeInTheDocument();
    expect(screen.getByText(/다양한 변수에 대응할 수 있게/)).toBeInTheDocument();
    expect(screen.getByText(/이상적인 최선책을 떠올려도/)).toBeInTheDocument();
  });
});
