import React from 'react';
import { Award, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';

const Certifications = () => {
  const certifications = [
    {
      name: 'AWS Certified Cloud Practitioner',
      issuer: 'Amazon Web Services (AWS)',
      date: 'OCT 2025',
      id: 'AWS-CCP-10023',
      link: '#'
    },
    {
      name: 'Front-End Web Development with React',
      issuer: 'HKUST (Coursera)',
      date: 'JUL 2024',
      id: 'COURSERA-REC-892',
      link: '#'
    },
    {
      name: 'Google IT Automation with Python',
      issuer: 'Google',
      date: 'MAR 2024',
      id: 'GOOGLE-IT-PY-554',
      link: '#'
    },
    {
      name: 'Python Data Structures & Algorithms',
      issuer: 'University of Michigan',
      date: 'DEC 2023',
      id: 'UMICH-DSA-401',
      link: '#'
    }
  ];

  return (
    <section id="certifications" className="py-20 px-6 md:px-12 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="flex items-center space-x-4 mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-text-primary whitespace-nowrap">
          <span className="text-mint font-mono font-normal">/</span> certifications
        </h2>
        <div className="h-[1px] bg-navy-light w-full max-w-[200px] md:max-w-[400px]" />
      </div>

      {/* Grid of Certs */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {certifications.map((cert, index) => (
          <motion.div
            key={cert.name}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="flex items-start space-x-4 bg-navy-card border border-mint-border/5 hover:border-mint-border/20 p-6 rounded-2xl glow-hover relative overflow-hidden group"
          >
            {/* Backdrop Glow Accent */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-mint/2 blur-2xl rounded-full pointer-events-none group-hover:bg-mint/5 transition-all duration-300" />
            
            <div className="p-3 bg-navy-light rounded-xl text-mint shrink-0">
              <Award size={24} className="stroke-[1.5]" />
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between">
                <h3 className="text-lg font-bold text-text-primary group-hover:text-mint transition-colors duration-200 truncate pr-2">
                  {cert.name}
                </h3>
                <a 
                  href={cert.link} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-text-muted hover:text-mint transition-colors duration-200"
                  aria-label="Verify Certificate"
                >
                  <ExternalLink size={16} />
                </a>
              </div>
              <p className="text-sm font-semibold text-text-secondary mt-1">{cert.issuer}</p>
              
              <div className="flex items-center justify-between mt-4 text-xs font-mono text-text-muted">
                <span>ID: {cert.id}</span>
                <span className="text-mint">{cert.date}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Certifications;
