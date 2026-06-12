import React from 'react';
import { motion } from 'framer-motion';
import { Mail, ArrowRight, FileText } from 'lucide-react';
import HeroPortrait from './HeroPortrait';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-24 pb-12 px-6 md:px-12 max-w-7xl mx-auto overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center w-full">
        
        {/* Custom Artwork Area (Left) */}
        <motion.div 
          className="lg:col-span-5 order-2 lg:order-1 w-full flex justify-center items-center"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <HeroPortrait />
        </motion.div>

        {/* Intro Text Area (Right) */}
        <motion.div 
          className="lg:col-span-7 order-1 lg:order-2 flex flex-col justify-center space-y-6"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.1 }}
        >
          <div className="inline-flex items-center space-x-2 bg-mint-light px-3 py-1 rounded-full border border-mint/20 w-fit">
            <span className="w-2 h-2 rounded-full bg-mint animate-pulse" />
            <span className="text-xs font-mono font-semibold text-mint uppercase tracking-wider">
              Open to new opportunities
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-none text-text-primary">
            hi, <span className="text-mint font-sans font-extrabold">deepanjali</span> here.
          </h1>

          <h2 className="text-2xl md:text-3xl font-semibold text-text-secondary">
            Aspiring Software Development Engineer
          </h2>

          <div className="flex flex-wrap items-center gap-2 text-sm font-mono text-mint/90 uppercase tracking-widest">
            <span>Developer</span>
            <span className="text-text-muted">•</span>
            <span>Problem Solver</span>
            <span className="text-text-muted">•</span>
            <span>Tech Enthusiast</span>
          </div>

          <p className="text-base md:text-lg text-text-secondary leading-relaxed max-w-xl">
            Experienced in building scalable REST APIs and full-stack web applications using Java, Python, JavaScript, React, and FastAPI. Skilled in integrating machine learning models, database design, and delivering data-driven software solutions.
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <a
              href="#contact"
              className="inline-flex items-center justify-center space-x-2 bg-mint hover:bg-mint-hover text-navy-bg font-bold px-6 py-3.5 rounded-xl transition-all duration-300 shadow-lg hover:shadow-mint/20 hover:scale-[1.02]"
            >
              <Mail size={18} />
              <span>Say hi!</span>
            </a>
            <a
              href="https://drive.google.com/file/d/12qaTbnecjhiTff80A5MUoCpBWaFA5fYZ/view?usp=drive_link"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center space-x-2 border border-mint/40 hover:border-mint text-mint bg-transparent font-semibold px-6 py-3.5 rounded-xl transition-all duration-300 hover:bg-mint-light hover:scale-[1.02]"
            >
              <FileText size={18} />
              <span>Resume</span>
              <ArrowRight size={16} className="ml-1" />
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
