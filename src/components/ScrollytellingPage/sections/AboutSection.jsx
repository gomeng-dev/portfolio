// @TEST:SCROLLY-001-03: About Me 섹션 테스트
// @CODE:SCROLLY-001-03: About Me 섹션 컴포넌트
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import './AboutSection.css';

function AboutSection() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const coreValues = [
    {
      number: '1',
      title: '효율성을 중시합니다',
      points: [
        '프로젝트의 방향성과 성격을 이해하는 것을 기본이라 생각합니다',
        '추상적인 아이디어를 최적의 형태로 구체화하고 개연성과 일관성, 디테일까지 빈틈없이 기획합니다',
        '빈도 높은 반복성 업무는 자동화하여 업무 효율을 높입니다'
      ]
    },
    {
      number: '2',
      title: '유연함을 추구합니다',
      points: [
        '다양한 변수에 대응할 수 있게 확장성을 고려한 기획을 합니다',
        '스스로의 생각을 무리하게 고집하지 않고, 타당성이 충분하다면 의견을 합쳐 최선책을 세웁니다'
      ]
    },
    {
      number: '3',
      title: '머리는 차갑게, 가슴은 뜨겁게',
      points: [
        '이상적인 최선책을 떠올려도, 비현실적이라면 현실적인 차선책을 찾습니다',
        '열정과 현실성의 균형을 유지하며 실행 가능한 선을 추구합니다'
      ]
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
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
    <section className="about-section" aria-label="About Me 섹션으로 핵심 가치와 철학을 소개합니다">
      <div className="about-container">
        {/* 섹션 타이틀 */}
        <motion.div
          className="section-title-wrapper"
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <h2 className="section-title">저는 이런 사람입니다</h2>
        </motion.div>

        {/* 핵심 가치 카드들 */}
        <motion.div
          className="core-values"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {coreValues.map((value, idx) => (
            <motion.div
              key={idx}
              className="value-card"
              variants={itemVariants}
              whileHover={{
                y: -10,
                boxShadow: '0 15px 40px rgba(0, 0, 0, 0.3)',
              }}
            >
              {/* 번호 배지 */}
              <div className="value-number">{value.number}</div>

              {/* 제목 */}
              <h3 className="value-title">{value.title}</h3>

              {/* 설명 포인트들 */}
              <ul className="value-points">
                {value.points.map((point, pointIdx) => (
                  <li key={pointIdx} className="point">
                    {point}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default AboutSection;
