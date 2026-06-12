import React, { useState, useEffect } from 'react';
import { Menu, X, Mail, FileText } from 'lucide-react';
import { Github, Linkedin } from './Icons';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Certifications', href: '#certifications' },
    { name: 'Achievements', href: '#achievements' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'glassmorphism py-4 shadow-lg' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <a href="#home" className="text-xl font-bold text-gradient tracking-wider">
          Deepanjali Mandal
        </a>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-text-secondary hover:text-mint transition-colors duration-200"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center space-x-5">
          <a
            href="mailto:deepanjalimondal@gmail.com"
            className="text-text-secondary hover:text-mint transition-colors duration-200"
            aria-label="Email"
          >
            <Mail size={20} />
          </a>
          <a
            href="https://github.com/Deepanjalimandal"
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-secondary hover:text-mint transition-colors duration-200"
            aria-label="GitHub"
          >
            <Github size={20} />
          </a>
          <a
            href="https://linkedin.com/in/deepanjali-mandal"
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-secondary hover:text-mint transition-colors duration-200"
            aria-label="LinkedIn"
          >
            <Linkedin size={20} />
          </a>
          <a
            href="https://drive.google.com/file/d/12qaTbnecjhiTff80A5MUoCpBWaFA5fYZ/view?usp=drive_link"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-mint text-mint text-xs font-semibold px-4 py-2 rounded-lg hover:bg-mint-light hover:border-mint transition-all duration-300"
          >
            Resume
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="lg:hidden text-text-primary hover:text-mint focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Sidebar */}
      {isOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full glassmorphism py-6 px-6 shadow-2xl border-t border-mint-border">
          <div className="flex flex-col space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-base font-medium text-text-secondary hover:text-mint transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-4 flex items-center space-x-6">
              <a
                href="mailto:deepanjalimondal@gmail.com"
                className="text-text-secondary hover:text-mint"
                aria-label="Email"
              >
                <Mail size={22} />
              </a>
              <a
                href="https://github.com/Deepanjalimandal"
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-secondary hover:text-mint"
                aria-label="GitHub"
              >
                <Github size={22} />
              </a>
              <a
                href="https://linkedin.com/in/deepanjali-mandal"
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-secondary hover:text-mint"
                aria-label="LinkedIn"
              >
                <Linkedin size={22} />
              </a>
              <a
                href="https://drive.google.com/file/d/12qaTbnecjhiTff80A5MUoCpBWaFA5fYZ/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="border border-mint text-mint text-sm font-semibold px-4 py-2 rounded-lg hover:bg-mint-light transition-colors duration-200"
              >
                Resume
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
