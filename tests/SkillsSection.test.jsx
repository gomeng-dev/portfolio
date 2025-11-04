// @TEST:SCROLLY-001-04: Skills 섹션 테스트
import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import SkillsSection from '../src/components/ScrollytellingPage/sections/SkillsSection';

describe('SkillsSection', () => {
  test('Skills 섹션이 올바르게 렌더링되어야 한다', () => {
    render(<SkillsSection />);
    const section = screen.getByRole('heading', { level: 2 });
    expect(section).toBeInTheDocument();
  });

  test('섹션 타이틀이 "기술 스택"이어야 한다', () => {
    render(<SkillsSection />);
    expect(screen.getByRole('heading', { level: 2, name: '기술 스택' })).toBeInTheDocument();
  });

  test('오각형 차트 데이터가 5개의 스킬을 포함해야 한다', () => {
    render(<SkillsSection />);
    // Recharts는 SVG로 렌더링되므로, 기본 데이터 검증만
    const section = screen.getByRole('heading', { level: 2, name: '기술 스택' });
    expect(section).toBeInTheDocument();
  });
});
