// @TEST:SCROLLY-001-02: Hero 섹션 테스트
// @CODE:SCROLLY-001-02: Hero 섹션 컴포넌트 - Framer Motion 애니메이션 적용
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import './HeroSection.css';

function HeroSection() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Framer Motion 변수들
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  const hashtags = ['#출시경험', '#라이브운영', '#AI활용', '#프로그래밍', '#시스템기획', '#자동화', '#데이터기반', '#PM'];

  return (
    <section className="hero-section" aria-label="hero 섹션으로 강렬한 첫인상과 핵심 역량을 전달합니다">
      <motion.div
        className="hero-container"
        variants={containerVariants}
        initial="hidden"
        animate={isMounted ? 'visible' : 'hidden'}
      >
        {/* 프로필 사진 */}
        <motion.div className="profile-photo-wrapper" variants={itemVariants}>
          <img
            src="https://via.placeholder.com/300x300?text=정영훈"
            alt="정영훈 프로필 사진"
            className="profile-photo"
          />
        </motion.div>

        {/* 타이핑 애니메이션 + 제목 */}
        <motion.div className="hero-title-wrapper" variants={itemVariants}>
          <h1 className="hero-title">
            출시 경험과 라이브 운영을 겸비한<br />
            AI 활용 시스템 기획자
          </h1>
        </motion.div>

        {/* 이름 */}
        <motion.div className="hero-name-wrapper" variants={itemVariants}>
          <h2 className="hero-name">정영훈</h2>
        </motion.div>

        {/* 해시태그 */}
        <motion.div className="hashtags-wrapper" variants={itemVariants}>
          <div className="hashtags" role="list" aria-label="핵심 키워드">
            {hashtags.map((tag, idx) => (
              <span key={idx} className="hashtag" role="listitem">
                {tag}
              </span>
            ))}
          </div>
        </motion.div>

        {/* 연락처 버튼 */}
        <motion.div className="contact-buttons-wrapper" variants={itemVariants}>
          <div className="contact-buttons" aria-label="연락처">
            <a href="mailto:son2688s@naver.com" className="contact-btn email-btn" aria-label="이메일로 연락하기">
              <FaEnvelope className="btn-icon" aria-hidden="true" />
              <span>이메일</span>
            </a>
            <a href="https://github.com/gomeng-dev" className="contact-btn github-btn" aria-label="GitHub 프로필 방문" target="_blank" rel="noopener noreferrer">
              <FaGithub className="btn-icon" aria-hidden="true" />
              <span>GitHub</span>
            </a>
            <a href="https://www.linkedin.com/in/son2688s/" className="contact-btn linkedin-btn" aria-label="LinkedIn 프로필 방문" target="_blank" rel="noopener noreferrer">
              <FaLinkedin className="btn-icon" aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
          </div>
        </motion.div>

        {/* CTA 버튼 */}
        <motion.div className="cta-wrapper" variants={itemVariants}>
          <div className="cta-button" aria-live="polite">
            <p>스크롤하여 여정을 탐험하세요</p>
            <motion.div
              className="arrow"
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              aria-hidden="true"
            >
              ↓
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

export default HeroSection;
