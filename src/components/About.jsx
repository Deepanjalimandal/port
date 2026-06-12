import React from 'react';
import { motion } from 'framer-motion';
import avatar from '../assets/portrait.jpg';

const About = () => {

  return (
    <section id="about" className="py-20 px-6 md:px-12 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="flex items-center space-x-4 mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-text-primary whitespace-nowrap">
          <span className="text-mint font-mono font-normal">/</span> about me
        </h2>
        <div className="h-[1px] bg-navy-light w-full max-w-[300px] md:max-w-[500px]" />
      </div>

      {/* Two-Column Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        
        {/* About Text (Left) */}
        <motion.div 
          className="lg:col-span-7 flex flex-col space-y-6 text-text-secondary text-base md:text-lg leading-relaxed"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p>
            Hello! My name is <span className="text-mint">Deepanjali Mandal</span>, and I am an Information Technology student at <span className="text-text-primary">SRM Institute of Science and Technology</span> in Chennai. I am a passionate developer focused on building scalable, data-driven applications that merge software engineering with intelligence.
          </p>
          <p>
            Currently, I am pursuing my B.Tech in IT while actively developing full-stack web applications and integrating machine learning workflows. I have experience designing REST APIs, optimization structures, and backend systems using Python, Java, and JavaScript.
          </p>
          <p>
            Here is my core technical stack and skills:
          </p>
          
          {/* Tech Grid */}
          <div className="flex flex-col space-y-2.5 pt-2">
            {[
              { label: 'Languages', value: 'C, C++, Java, Python, JavaScript' },
              { label: 'Frontend', value: 'React' },
              { label: 'Backend & Framework', value: 'FastAPI, Flask, Django' },
              { label: 'Databases', value: 'PostgreSQL, MySQL, MongoDB' },
              { label: 'Machine Learning', value: 'NLP, Retrieval-Augmented Generation (RAG), Data Preprocessing, Model Training' }
            ].map((skill) => (
              <div key={skill.label} className="text-sm md:text-base font-mono flex items-start">
                <span className="text-mint mr-2 shrink-0">▶</span>
                <span className="text-text-primary font-bold mr-1">{skill.label}:</span>
                <span className="text-text-secondary">{skill.value}</span>
              </div>
            ))}
          </div>

          <p className="pt-2">
            Outside of university coursework, I enjoy volunteering as a Tech Educator to teach underprivileged students coding, participating in hackathons like SIH, and exploring retrieval-augmented generation systems.
          </p>
        </motion.div>

        {/* Profile Image Frame (Right) */}
        <motion.div 
          className="lg:col-span-5 flex justify-center lg:justify-end lg:-translate-x-1/4"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Accent Box Frame */}
          <div className="relative group max-w-[300px] md:max-w-[340px]">
            {/* The offset border layer */}
            <div className="absolute inset-0 border-2 border-mint rounded-2xl translate-x-4 translate-y-4 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-300 ease-out" />
            
            {/* The Image Overlay/Container */}
            <div className="relative overflow-hidden rounded-2xl bg-mint-light">
              <img 
                src={avatar} 
                alt="Deepanjali Mandal" 
                className="w-full h-auto object-cover filter contrast-[1.05] brightness-[0.95] group-hover:brightness-100 transition-all duration-300"
                style={{ transform: 'rotate(90deg)' }}
              />
              <div className="absolute inset-0 bg-mint/10 group-hover:bg-transparent transition-colors duration-300 pointer-events-none" />
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default About;
