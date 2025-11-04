// @CODE:SCROLLY-001-06: Career Timeline 섹션 - GSAP ScrollTrigger 수평 스크롤
import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import './CareerTimeline.css';

gsap.registerPlugin(ScrollTrigger);

function CareerTimeline() {
  const careerRef = useRef(null);
  const cardsRef = useRef(null);

  const companies = [
    {
      name: '픽셀트라이브',
      period: '2025.09 - 2025.11',
      projects: ['가디스오더'],
      description: '이벤트 시스템 기획 및 설계, 데이터 관리 툴 개발',
      hashtags: ['#시스템기획', '#이벤트시스템', '#데이터관리', '#툴개발']
    },
    {
      name: '어썸피스',
      period: '2022.05 - 현재',
      projects: ['킹갓캐슬', '좀비고등학교'],
      description: '게임 시스템 기획 및 운영',
      hashtags: ['#시스템기획', '#게임기획', '#운영', '#기획']
    },
    {
      name: '올엠',
      period: '2020.09 - 2022.05',
      projects: ['루니아 원정대'],
      description: '모바일 게임 기획 및 운영',
      hashtags: ['#게임기획', '#운영']
    },
    {
      name: '한빛소프트',
      period: '2018.09 - 2019.09',
      projects: ['AERTS'],
      description: '증강현실 시뮬레이터 프로젝트',
      hashtags: ['#AR', '#시뮬레이터']
    },
    {
      name: '코아소프트',
      period: '2017.02 - 2018.02',
      projects: ['VR 아케이드'],
      description: 'VR 콘텐츠 및 위치 기반 마케팅',
      hashtags: ['#VR', '#위치기반']
    },
    {
      name: '디브데버 코퍼레이션',
      period: '2015.01 - 2017.02',
      projects: ['도를 아십니까'],
      description: '모바일 게임 개발 및 기획',
      hashtags: ['#모바일게임', '#30만DL']
    }
  ];

  useEffect(() => {
    // 수평 스크롤 애니메이션 설정 (GSAP ScrollTrigger)
    const cards = cardsRef.current;
    if (cards) {
      gsap.registerPlugin(ScrollTrigger);

      gsap.to(cards, {
        x: () => -(cards.scrollWidth - window.innerWidth),
        ease: 'none',
        scrollTrigger: {
          trigger: careerRef.current,
          start: 'top top',
          end: () => `+=${cards.scrollWidth}`,
          scrub: 1,
          pin: true,
          invalidateOnRefresh: true,
        },
      });
    }

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  const itemVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  return (
    <section className="career-section" ref={careerRef} aria-label="Career Timeline 섹션">
      <div className="career-container">
        {/* 섹션 타이틀 */}
        <motion.div
          className="section-title-wrapper"
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <h2 className="section-title">경력 여정</h2>
          <p className="section-subtitle">2015년부터 현재까지의 여정을 스크롤해주세요</p>
        </motion.div>

        {/* 타임라인 카드들 (수평 스크롤) */}
        <div className="timeline-wrapper">
          <div className="career-cards" ref={cardsRef}>
            {companies.map((company, idx) => (
              <motion.div
                key={idx}
                className="career-card"
                variants={itemVariants}
              >
                {/* 연도 배지 */}
                <div className="year-badge">{company.period.split(' - ')[0].split('.')[0]}</div>

                {/* 회사명 */}
                <h3 className="company-name">{company.name}</h3>

                {/* 기간 */}
                <p className="company-period">{company.period}</p>

                {/* 프로젝트 */}
                <div className="projects">
                  {company.projects.map((project, idx) => (
                    <span key={idx} className="project-badge">
                      {project}
                    </span>
                  ))}
                </div>

                {/* 설명 */}
                <p className="description">{company.description}</p>

                {/* 해시태그 */}
                <div className="hashtags">
                  {company.hashtags.map((tag, idx) => (
                    <span key={idx} className="hashtag">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 스크롤 힌트 */}
        <motion.div
          className="scroll-hint"
          animate={{ x: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          ← 스크롤하여 경력을 탐험하세요 →
        </motion.div>
      </div>
    </section>
  );
}

export default CareerTimeline;
