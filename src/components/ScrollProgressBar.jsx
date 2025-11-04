// @CODE:SCROLLY-001-07: 스크롤 진행률 인디케이터 컴포넌트
import React, { useState, useEffect } from 'react';
import './ScrollProgressBar.css';

function ScrollProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // 스크롤 진행률 계산 (throttled)
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
          const scrolled = (window.scrollY / windowHeight) * 100;
          setProgress(Math.min(scrolled, 100));
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return <div className="scroll-progress-bar" style={{ width: `${progress}%` }} />;
}

export default ScrollProgressBar;
