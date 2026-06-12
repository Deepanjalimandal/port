import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Experience = () => {
  const [activeTab, setActiveTab] = useState(0);

  const experiences = [
    {
      role: 'Web Development Intern',
      company: 'Camomile Healthcare',
      url: '#',
      date: 'MAR 2026 - JUN 2026',
      points: [
        'Designed and developed a full-stack appointment booking system using React, REST APIs, and database integration, reducing manual scheduling effort by 40% and improving booking efficiency.',
        'Built and integrated an intelligent chatbot for real-time query resolution, reducing response time by 50% and enhancing user engagement through efficient conversational flow and backend integration.',
      ]
    },
    {
      role: 'Product Development Intern',
      company: 'Dezprox',
      url: '#',
      date: 'JAN 2026 - JUN 2026',
      points: [
        'Developed and deployed a full-stack website using React and REST APIs, contributing to a scalable production architecture and improving feature delivery efficiency by 30%.',
        'Translated business requirements into production-ready modules while collaborating with cross-functional teams to optimize UI performance and backend integrations, enhancing system responsiveness and overall user experience.',
      ]
    },
    {
      role: 'B.Tech - Information Technology',
      company: 'SRM Institute of Science and Technology',
      url: '#',
      date: 'JUL 2023 - PRESENT',
      points: [
        'Pursuing Bachelor of Technology in Information Technology at Chennai, India campus.',
        'Maintaining an outstanding academic record with a cumulative CGPA of 9.64/10.0.',
        'Studying core domains: Object-Oriented Analysis, Data Structures & Algorithms, Database Management, and Web Technologies.',
      ]
    },
    {
      role: 'Tech Educator (Volunteer)',
      company: 'BVJSS NGO',
      url: '#',
      date: 'JUL 2024 - PRESENT',
      points: [
        'Volunteered as a Tech Educator at BVJSS NGO, improving digital literacy among underprivileged students through interactive learning initiatives.',
        'Designed and delivered weekly basic computer operation and logic building courses to 20+ children.',
      ]
    }
  ];

  return (
    <section id="experience" className="py-20 px-6 md:px-12 max-w-5xl mx-auto">
      {/* Section Header */}
      <div className="flex items-center space-x-4 mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-text-primary whitespace-nowrap">
          <span className="text-mint font-mono font-normal">/</span> experience
        </h2>
        <div className="h-[1px] bg-navy-light w-full max-w-[200px] md:max-w-[400px]" />
      </div>

      {/* Tabs and Details Wrapper */}
      <div className="flex flex-col md:flex-row gap-8 md:gap-12 min-h-[300px]">
        
        {/* Left Vertical Tab Buttons */}
        <div className="flex md:flex-col overflow-x-auto md:overflow-x-visible border-b md:border-b-0 md:border-l border-navy-light scrollbar-none whitespace-nowrap md:w-48 shrink-0">
          {experiences.map((exp, idx) => (
            <button
              key={exp.company}
              onClick={() => setActiveTab(idx)}
              className={`relative py-3 px-5 text-left text-sm font-mono tracking-wider font-semibold transition-all duration-300 w-full outline-none select-none
                ${activeTab === idx 
                  ? 'text-mint bg-mint-light/5' 
                  : 'text-text-secondary hover:text-mint hover:bg-mint-light/2'
                }`}
            >
              {/* Highlight bar on the left (Desktop) / bottom (Mobile) */}
              {activeTab === idx && (
                <motion.div 
                  className="absolute left-0 bottom-0 md:bottom-auto md:top-0 w-full h-[2px] md:w-[2px] md:h-full bg-mint" 
                  layoutId="activeTabIndicator"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
              {exp.company.split(' ')[0]} {/* Shorthand company name */}
            </button>
          ))}
        </div>

        {/* Right Details Panel */}
        <div className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col space-y-4"
            >
              <h3 className="text-xl md:text-2xl font-bold text-text-primary">
                {experiences[activeTab].role}{' '}
                <span className="text-mint font-semibold">
                  @ <a href={experiences[activeTab].url} className="hover:underline transition-all duration-200">{experiences[activeTab].company}</a>
                </span>
              </h3>
              <p className="text-sm font-mono text-text-secondary tracking-widest uppercase">
                {experiences[activeTab].date}
              </p>

              {/* Experience Points */}
              <ul className="space-y-4 pt-2">
                {experiences[activeTab].points.map((point, i) => (
                  <li key={i} className="flex items-start space-x-3 text-text-secondary text-base leading-relaxed">
                    <span className="text-mint text-[10px] select-none pt-1.5 shrink-0">▶</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
};

export default Experience;
