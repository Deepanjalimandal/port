import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Achievements from './components/Achievements';
import Contact from './components/Contact';

function App() {
  return (
    <div className="relative min-h-screen bg-navy-bg text-text-primary overflow-x-hidden scroll-smooth">
      {/* Visual Accent Glows */}
      <div className="absolute top-0 left-0 w-full h-[800px] bg-gradient-to-b from-navy-dark to-transparent opacity-45 pointer-events-none z-0" />
      <div className="absolute top-[20%] right-[-10%] w-[400px] h-[400px] bg-mint/3 rounded-full blur-[120px] pointer-events-none z-0" />
      <div className="absolute bottom-[20%] left-[-10%] w-[500px] h-[500px] bg-mint/2 rounded-full blur-[150px] pointer-events-none z-0" />

      {/* Sticky Top Navbar */}
      <Navbar />

      {/* Core Portfolio Sections */}
      <main className="relative z-10 flex flex-col pt-4">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Certifications />
        <Achievements />
        <Contact />
      </main>
    </div>
  );
}

export default App;
