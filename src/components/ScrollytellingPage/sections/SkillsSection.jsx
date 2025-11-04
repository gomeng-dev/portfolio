// @TEST:SCROLLY-001-04: Skills 섹션 테스트
// @CODE:SCROLLY-001-04: Skills 섹션 컴포넌트 - Recharts 오각형 차트
import React from 'react';
import { motion } from 'framer-motion';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';
import './SkillsSection.css';

function SkillsSection() {
  // 오각형 스킬 차트 데이터
  const skillsData = [
    { skill: '기획력', value: 10, fullMark: 10 },
    { skill: '커뮤니케이션', value: 9, fullMark: 10 },
    { skill: '프로그래밍', value: 6, fullMark: 10 },
    { skill: '자동화', value: 10, fullMark: 10 },
    { skill: '팀운영', value: 8, fullMark: 10 },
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
    <section className="skills-section" aria-label="Skills 섹션으로 기술 스택과 역량을 소개합니다">
      <div className="skills-container">
        {/* 섹션 타이틀 */}
        <motion.div
          className="section-title-wrapper"
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <h2 className="section-title">기술 스택</h2>
        </motion.div>

        {/* 오각형 차트 */}
        <motion.div
          className="chart-wrapper"
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <div className="radar-chart-container">
            <ResponsiveContainer width="100%" height={400}>
              <RadarChart data={skillsData}>
                <PolarGrid strokeOpacity={0.3} stroke="rgba(255, 255, 255, 0.3)" />
                <PolarAngleAxis
                  dataKey="skill"
                  tick={{ fill: 'rgba(255, 255, 255, 0.8)', fontSize: 12 }}
                />
                <PolarRadiusAxis
                  angle={90}
                  domain={[0, 10]}
                  tick={{ fill: 'rgba(255, 255, 255, 0.6)', fontSize: 11 }}
                />
                <Radar
                  name="Skills"
                  dataKey="value"
                  stroke="#667eea"
                  fill="#667eea"
                  fillOpacity={0.5}
                  animationDuration={1500}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* 기술 스택 리스트 (향후 추가 가능) */}
        <motion.div
          className="tech-stack-wrapper"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <h3 className="subsection-title">주요 기술</h3>
          <div className="tech-categories">
            <div className="tech-category">
              <h4>Backend</h4>
              <div className="tech-list">
                <span className="tech-badge">Python</span>
                <span className="tech-badge">JavaScript</span>
                <span className="tech-badge">Node.js</span>
              </div>
            </div>
            <div className="tech-category">
              <h4>Frontend</h4>
              <div className="tech-list">
                <span className="tech-badge">React</span>
                <span className="tech-badge">JavaScript</span>
                <span className="tech-badge">CSS</span>
              </div>
            </div>
            <div className="tech-category">
              <h4>Tools</h4>
              <div className="tech-list">
                <span className="tech-badge">Git</span>
                <span className="tech-badge">Docker</span>
                <span className="tech-badge">AWS</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default SkillsSection;
