// @TEST:SCROLLY-001-07
// ScrollProgressBar 컴포넌트 테스트

import React from 'react';
import { render } from '@testing-library/react';
import '@testing-library/jest-dom';
import ScrollProgressBar from '../components/ScrollProgressBar';

// requestAnimationFrame is mocked globally in setupTests.js

describe('ScrollProgressBar Component', () => {
  test('컴포넌트가 정상적으로 렌더링된다', () => {
    const { container } = render(<ScrollProgressBar />);

    const progressBar = container.querySelector('.scroll-progress-bar');
    expect(progressBar).toBeInTheDocument();
  });

  test('초기 너비가 0%이다', () => {
    const { container } = render(<ScrollProgressBar />);

    const progressBar = container.querySelector('.scroll-progress-bar');
    expect(progressBar).toHaveStyle({ width: '0%' });
  });

  test('진행률 바가 DOM에 존재한다', () => {
    const { container } = render(<ScrollProgressBar />);

    const progressBar = container.querySelector('.scroll-progress-bar');
    expect(progressBar).toBeInTheDocument();
    expect(progressBar).toHaveStyle({ width: '0%' });
  });

  test('스크롤 이벤트 리스너가 등록된다', () => {
    const addEventListenerSpy = jest.spyOn(window, 'addEventListener');

    render(<ScrollProgressBar />);

    expect(addEventListenerSpy).toHaveBeenCalledWith(
      'scroll',
      expect.any(Function)
    );

    addEventListenerSpy.mockRestore();
  });
});
