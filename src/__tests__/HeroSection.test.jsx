// @TEST:SCROLLY-001-02: Hero 섹션 테스트
import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import HeroSection from '../components/ScrollytellingPage/sections/HeroSection';

describe('HeroSection', () => {
  // 테스트 1: 섹션이 렌더링되는가?
  test('섹션이 올바르게 렌더링되어야 한다', () => {
    render(<HeroSection />);
    const section = screen.getByRole('region', { hidden: true });
    expect(section).toBeInTheDocument();
  });

  // 테스트 2: 메인 제목이 표시되는가?
  test('메인 제목 "출시 경험과 라이브 운영을 겸비한 AI 활용 시스템 기획자"가 표시되어야 한다', () => {
    render(<HeroSection />);
    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading).toBeInTheDocument();
    // <br /> 태그로 인해 공백이 없을 수 있으므로 개별 키워드 확인
    expect(heading.textContent).toContain('출시 경험과 라이브 운영을 겸비한');
    expect(heading.textContent).toContain('AI 활용 시스템 기획자');
  });

  // 테스트 3: 이름이 표시되는가?
  test('이름 "정영훈"이 표시되어야 한다', () => {
    render(<HeroSection />);
    expect(screen.getByText('정영훈')).toBeInTheDocument();
  });

  // 테스트 4: 해시태그들이 표시되는가?
  test('해시태그들이 표시되어야 한다', () => {
    render(<HeroSection />);
    const hashtags = ['#출시경험', '#라이브운영', '#AI활용', '#프로그래밍', '#시스템기획', '#자동화', '#데이터기반', '#PM'];
    hashtags.forEach(tag => {
      expect(screen.getByText(tag)).toBeInTheDocument();
    });
  });

  // 테스트 5: CTA 버튼이 있는가?
  test('CTA 버튼 "스크롤하여 여정을 탐험하세요"가 있어야 한다', () => {
    render(<HeroSection />);
    expect(screen.getByText(/스크롤하여 여정을 탐험하세요/i)).toBeInTheDocument();
  });

  // 테스트 6: 연락처 버튼들이 있는가?
  test('연락처 버튼들(이메일, GitHub, LinkedIn)이 있어야 한다', () => {
    render(<HeroSection />);
    expect(screen.getByRole('link', { name: /이메일/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /github/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /linkedin/i })).toBeInTheDocument();
  });
});
