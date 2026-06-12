import React from 'react';
import { Trophy, Star, Target } from 'lucide-react';
import { motion } from 'framer-motion';

const Achievements = () => {
  const achievements = [
    {
      metric: 'Top 50',
      title: 'Smart India Hackathon (SIH)',
      description: 'Selected among the Top 50 teams out of 140 at the college level for Smart India Hackathon, building an AI-based internship recommendation engine.',
      icon: Trophy
    },
    {
      metric: '9.64',
      title: 'CGPA at SRM Institute',
      description: 'Maintaining a cumulative CGPA of 9.64/10.0 in B.Tech Information Technology at SRM Institute of Science and Technology, Chennai.',
      icon: Star
    },
    {
      metric: '20+',
      title: 'Tech Educator at BVJSS NGO',
      description: 'Volunteered as a Tech Educator at BVJSS NGO, improving digital literacy among 20+ underprivileged students through interactive learning initiatives.',
      icon: Target
    }
  ];

  return (
    <section id="achievements" className="py-20 px-6 md:px-12 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="flex items-center space-x-4 mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-text-primary whitespace-nowrap">
          <span className="text-mint font-mono font-normal">/</span> achievements
        </h2>
        <div className="h-[1px] bg-navy-light w-full max-w-[200px] md:max-w-[400px]" />
      </div>

      {/* Grid of Highlights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {achievements.map((ach, index) => {
          const Icon = ach.icon;
          return (
            <motion.div
              key={ach.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-navy-card border border-mint-border/5 p-6 rounded-2xl flex flex-col justify-between hover:border-mint-border/30 transition-all duration-300 transform hover:-translate-y-1 group"
            >
              <div className="flex justify-between items-start mb-6">
                <span className="text-3xl font-extrabold text-mint font-mono leading-none tracking-tight">
                  {ach.metric}
                </span>
                <div className="p-2.5 bg-navy-light rounded-xl text-text-secondary group-hover:text-mint transition-colors duration-200">
                  <Icon size={20} className="stroke-[1.5]" />
                </div>
              </div>
              <div>
                <h3 className="text-lg font-bold text-text-primary mb-2">
                  {ach.title}
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {ach.description}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default Achievements;
