// @CODE:SCROLLY-001-01: 메인 앱 컴포넌트 - React Router HashRouter 설정
import React, { Suspense } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import ScrollProgressBar from './components/ScrollProgressBar';

// Lazy load scrollytelling page
const ScrollytellingPage = React.lazy(() => import('./components/ScrollytellingPage'));

function App() {
  return (
    <HelmetProvider>
      <Router>
        <ScrollProgressBar />
        <Suspense fallback={<div className="loading-container">로딩 중...</div>}>
          <Routes>
            <Route path="/" element={<ScrollytellingPage />} />
          </Routes>
        </Suspense>
      </Router>
    </HelmetProvider>
  );
}

export default App;
