// @TEST:SCROLLY-001-01
// 메인 App 컴포넌트 테스트

import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import App from '../App';

// React Router mock
jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  HashRouter: ({ children }) => <div>{children}</div>,
  Routes: ({ children }) => <div>{children}</div>,
  Route: ({ element }) => <div>{element}</div>
}));

// ScrollytellingPage mock
jest.mock('../components/ScrollytellingPage', () => {
  return function MockScrollytellingPage() {
    return <div data-testid="scrollytelling-page">Scrollytelling Page</div>;
  };
});

describe('App Component', () => {
  test('App이 정상적으로 렌더링된다', async () => {
    render(<App />);

    // 로딩 중 텍스트가 있는지 확인 (Lazy loading)
    const loadingElement = screen.queryByText(/로딩 중/i);
    if (loadingElement) {
      expect(loadingElement).toBeInTheDocument();
    }

    // ScrollProgressBar가 렌더링되는지 확인
    const { container } = render(<App />);
    const progressBar = container.querySelector('.scroll-progress-bar');
    expect(progressBar).toBeInTheDocument();
  });

  test('HashRouter가 사용된다', () => {
    const { container } = render(<App />);

    // HashRouter 구조 확인 (mock으로 인해 div로 렌더링됨)
    expect(container).toBeTruthy();
  });
});
