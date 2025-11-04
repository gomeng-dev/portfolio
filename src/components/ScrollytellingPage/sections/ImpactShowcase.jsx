// @CODE:SCROLLY-001-05: Impact Showcase 섹션 - 최근 성과 프로젝트
import React from 'react';
import { motion } from 'framer-motion';
import './ImpactShowcase.css';

function ImpactShowcase() {
  const projects = [
    {
      title: '킹갓캐슬',
      period: '2022.05 - 2024.11',
      achievements: [
        '누적 다운로드: 100만+ 달성',
        '시스템 UI/UX 기획 (영지, 인벤토리, 보구, 가챠, 장신구)',
        '프리미엄 시즌 패스 BM 기획'
      ],
      link: 'https://play.google.com/store/apps/details?id=com.ageofgodscastle'
    },
    {
      title: '좀비고등학교',
      period: '2024.11 - 현재',
      achievements: [
        '11주년 BM 기획 및 런칭',
        '모드 기획 (크리스마스 멜로디, 요정들의 가든파티)',
        '애자일 기반 업무 프로세스 도입'
      ],
      link: 'https://play.google.com/store/apps/details?id=com.nexonms.zombiehs'
    },
    {
      title: '가디스오더',
      period: '2025.09 - 2025.11',
      achievements: [
        '이벤트 시스템 기획 및 설계',
        '데이터 관리 툴 개발',
        '시스템 설계 문서 작성'
      ],
      link: null
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  return (
    <section className="impact-section" aria-label="Impact Showcase 섹션으로 최근 성과를 소개합니다">
      <div className="impact-container">
        {/* 섹션 타이틀 */}
        <motion.div
          className="section-title-wrapper"
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <h2 className="section-title">최근 성과</h2>
        </motion.div>

        {/* 프로젝트 카드들 */}
        <motion.div
          className="projects-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              className="project-card"
              variants={itemVariants}
              whileHover={{
                y: -10,
                boxShadow: '0 20px 50px rgba(0, 0, 0, 0.3)',
              }}
            >
              {/* 프로젝트 제목 */}
              <h3 className="project-title">{project.title}</h3>

              {/* 프로젝트 기간 */}
              <p className="project-period">{project.period}</p>

              {/* 성과 리스트 */}
              <ul className="achievements">
                {project.achievements.map((achievement, idx) => (
                  <li key={idx} className="achievement">
                    {achievement}
                  </li>
                ))}
              </ul>

              {/* 외부 링크 */}
              {project.link && (
                <a href={project.link} className="project-link" target="_blank" rel="noopener noreferrer">
                  플레이스토어에서 보기 →
                </a>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default ImpactShowcase;
