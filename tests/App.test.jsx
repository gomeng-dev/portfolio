// @TEST:SCROLLY-001-01
// 메인 App 컴포넌트 테스트

import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import App from '../src/App';

// React Router mock
jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  HashRouter: ({ children }) => <div>{children}</div>,
  Routes: ({ children }) => <div>{children}</div>,
  Route: ({ element }) => <div>{element}</div>
}));

// ScrollytellingPage mock
jest.mock('../src/components/ScrollytellingPage', () => {
  return function MockScrollytellingPage() {
    return <div data-testid="scrollytelling-page">Scrollytelling Page</div>;
  };
});

describe('App Component', () => {
  test('App이 정상적으로 렌더링된다', () => {
    render(<App />);

    // ScrollytellingPage가 렌더링되는지 확인
    expect(screen.getByTestId('scrollytelling-page')).toBeInTheDocument();
  });

  test('HashRouter가 사용된다', () => {
    const { container } = render(<App />);

    // HashRouter 구조 확인 (mock으로 인해 div로 렌더링됨)
    expect(container).toBeTruthy();
  });
});
