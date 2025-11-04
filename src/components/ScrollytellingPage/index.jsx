// @CODE:SCROLLY-001-01: 스크롤텔링 페이지 메인 컴포넌트
import React, { Suspense } from 'react';
import { Helmet } from 'react-helmet-async';
import './index.css';

// 섹션 컴포넌트 (lazy loading)
const HeroSection = React.lazy(() => import('./sections/HeroSection'));
const AboutSection = React.lazy(() => import('./sections/AboutSection'));
const SkillsSection = React.lazy(() => import('./sections/SkillsSection'));
const ImpactShowcase = React.lazy(() => import('./sections/ImpactShowcase'));
const CareerTimeline = React.lazy(() => import('./sections/CareerTimeline'));

function ScrollytellingPage() {
  return (
    <>
      <Helmet>
        <title>정영훈 - 포트폴리오 | 출시 경험과 라이브 운영을 겸비한 AI 활용 시스템 기획자</title>
        <meta name="description" content="정영훈 포트폴리오 - 출시 경험과 라이브 운영을 겸비한 AI 활용 시스템 기획자입니다." />
        <meta property="og:title" content="정영훈 포트폴리오" />
        <meta property="og:description" content="출시 경험과 라이브 운영을 겸비한 AI 활용 시스템 기획자" />
      </Helmet>

      <div className="scrollytelling-page">
        {/* 스크롤 진행률 인디케이터 */}
        <div className="scroll-progress-bar" />

        {/* Hero 섹션 */}
        <Suspense fallback={<div className="section-loading">로딩 중...</div>}>
          <HeroSection />
        </Suspense>

        {/* About Me 섹션 */}
        <Suspense fallback={<div className="section-loading">로딩 중...</div>}>
          <AboutSection />
        </Suspense>

        {/* Skills 섹션 */}
        <Suspense fallback={<div className="section-loading">로딩 중...</div>}>
          <SkillsSection />
        </Suspense>

        {/* Impact Showcase 섹션 */}
        <Suspense fallback={<div className="section-loading">로딩 중...</div>}>
          <ImpactShowcase />
        </Suspense>

        {/* Career Timeline 섹션 */}
        <Suspense fallback={<div className="section-loading">로딩 중...</div>}>
          <CareerTimeline />
        </Suspense>
      </div>
    </>
  );
}

export default ScrollytellingPage;
