import React from 'react';
import { motion } from 'framer-motion';
import { Folder, ExternalLink } from 'lucide-react';
import { Github } from './Icons';

const Projects = () => {
  const projects = [
    {
      title: 'Early Dementia Detection System (AI-Based)',
      description: 'Developed an AI-based early dementia detection system using Python, Machine Learning, and predictive modeling techniques, improving preliminary risk assessment through data-driven insights. Engineered data preprocessing pipelines and end-to-end ML workflows (data cleaning, feature extraction, model training) to build a scalable decision-support system for healthcare analysis.',
      tech: ['Python', 'Machine Learning', 'Scikit-learn', 'Data Preprocessing'],
      github: 'https://github.com/Deepanjalimandal',
      live: '#',
      date: 'JAN 2026 - APR 2026'
    },
    {
      title: 'AI-Based Internship Recommendation Engine (SIH)',
      description: 'Designed and implemented an AI-driven internship recommendation system using Python and NLP-based skill matching algorithms, enhancing recommendation relevance and personalization. Built scalable recommendation logic leveraging multiple parameters (skills, location, duration, sector) to process 100+ input combinations and deliver data-driven internship suggestions.',
      tech: ['Python', 'NLP', 'FastAPI', 'Skill Matching'],
      github: 'https://github.com/Deepanjalimandal',
      live: '#',
      date: 'JUN 2025 - JUL 2025'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } }
  };

  return (
    <section id="projects" className="py-20 px-6 md:px-12 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="flex items-center space-x-4 mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-text-primary whitespace-nowrap">
          <span className="text-mint font-mono font-normal">/</span> projects
        </h2>
        <div className="h-[1px] bg-navy-light w-full max-w-[200px] md:max-w-[400px]" />
      </div>

      {/* Grid of Projects */}
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-100px' }}
      >
        {projects.map((proj) => (
          <motion.div
            key={proj.title}
            variants={itemVariants}
            className="flex flex-col bg-navy-card rounded-2xl p-6 border border-mint-border/5 hover:border-mint-border/40 shadow-xl transition-all duration-300 transform hover:-translate-y-2 group"
          >
            {/* Card Header (Folder and Links) */}
            <div className="flex items-center justify-between mb-6">
              <Folder className="text-mint w-10 h-10 stroke-[1.5]" />
              <div className="flex items-center space-x-4 text-text-secondary">
                <a 
                  href={proj.github} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="hover:text-mint transition-colors duration-200"
                  aria-label="GitHub Repository"
                >
                  <Github size={20} />
                </a>
                <a 
                  href={proj.live} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="hover:text-mint transition-colors duration-200"
                  aria-label="Live Demo Link"
                >
                  <ExternalLink size={20} />
                </a>
              </div>
            </div>

            {/* Card Body */}
            <div className="flex-1">
              <h3 className="text-xl font-bold text-text-primary mb-3 group-hover:text-mint transition-colors duration-200">
                {proj.title}
              </h3>
              <p className="text-sm md:text-base text-text-secondary leading-relaxed mb-6">
                {proj.description}
              </p>
            </div>

            {/* Card Footer (Tech list) */}
            <div className="pt-4 border-t border-navy-light/40">
              <ul className="flex flex-wrap gap-x-3 gap-y-1.5 font-mono text-xs text-text-muted">
                {proj.tech.map((t) => (
                  <li key={t} className="hover:text-mint transition-colors duration-200">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Projects;
