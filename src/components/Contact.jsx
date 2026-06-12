import React, { useState } from 'react';
import { Mail, MapPin, Send } from 'lucide-react';
import { Github, Linkedin } from './Icons';
import { motion } from 'framer-motion';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('sending');
    // Simulate API request
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
    }, 1500);
  };

  return (
    <section id="contact" className="py-20 px-6 md:px-12 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="flex items-center space-x-4 mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-text-primary whitespace-nowrap">
          <span className="text-mint font-mono font-normal">/</span> contact
        </h2>
        <div className="h-[1px] bg-navy-light w-full max-w-[200px] md:max-w-[400px]" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Info Column (Left) */}
        <motion.div 
          className="lg:col-span-5 flex flex-col space-y-6"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-2xl md:text-3xl font-bold text-text-primary leading-tight">
            Let's build something <span className="text-mint">extraordinary</span> together.
          </h3>
          <p className="text-text-secondary text-base md:text-lg leading-relaxed">
            I am currently looking for software development internships and project collaborations. Whether you have a question, want to discuss a project, or just want to say hello, feel free to drop a message!
          </p>

          <div className="flex flex-col space-y-4 pt-4 text-text-secondary font-mono text-sm md:text-base">
            <a 
              href="mailto:deepanjalimondal@gmail.com" 
              className="flex items-center space-x-3 hover:text-mint transition-colors duration-200"
            >
              <Mail size={20} className="text-mint shrink-0" />
              <span>deepanjalimondal@gmail.com</span>
            </a>
            <a 
              href="tel:+919637113196" 
              className="flex items-center space-x-3 hover:text-mint transition-colors duration-200"
            >
              <Send size={20} className="text-mint shrink-0" />
              <span>+91 9637113196</span>
            </a>
            <a 
              href="https://linkedin.com/in/deepanjali-mandal" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center space-x-3 hover:text-mint transition-colors duration-200"
            >
              <Linkedin size={20} className="text-mint shrink-0" />
              <span>linkedin.com/in/deepanjali-mandal</span>
            </a>
            <a 
              href="https://github.com/Deepanjalimandal" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center space-x-3 hover:text-mint transition-colors duration-200"
            >
              <Github size={20} className="text-mint shrink-0" />
              <span>github.com/Deepanjalimandal</span>
            </a>
            <div className="flex items-center space-x-3">
              <MapPin size={20} className="text-mint shrink-0" />
              <span>Chennai, Tamil Nadu 600089, India</span>
            </div>
          </div>
        </motion.div>

        {/* Form Column (Right) */}
        <motion.div 
          className="lg:col-span-7 bg-navy-card border border-mint-border/5 p-8 rounded-2xl shadow-2xl relative"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <form onSubmit={handleSubmit} className="flex flex-col space-y-6">
            <div>
              <label htmlFor="name" className="block text-xs font-mono font-semibold text-mint uppercase tracking-wider mb-2">
                Your Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
                className="w-full bg-navy-light/50 border border-navy-light text-text-primary px-4 py-3 rounded-xl focus:outline-none focus:border-mint transition-colors duration-200 placeholder:text-text-muted text-base"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-xs font-mono font-semibold text-mint uppercase tracking-wider mb-2">
                Your Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                className="w-full bg-navy-light/50 border border-navy-light text-text-primary px-4 py-3 rounded-xl focus:outline-none focus:border-mint transition-colors duration-200 placeholder:text-text-muted text-base"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-xs font-mono font-semibold text-mint uppercase tracking-wider mb-2">
                Your Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                value={formData.message}
                onChange={handleChange}
                placeholder="Type your message here..."
                className="w-full bg-navy-light/50 border border-navy-light text-text-primary px-4 py-3 rounded-xl focus:outline-none focus:border-mint transition-colors duration-200 placeholder:text-text-muted text-base resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={status === 'sending'}
              className="inline-flex items-center justify-center space-x-2 bg-mint hover:bg-mint-hover disabled:bg-mint/40 text-navy-bg font-bold py-3.5 px-6 rounded-xl transition-all duration-300 shadow-lg hover:shadow-mint/10 hover:scale-[1.01]"
            >
              {status === 'sending' ? (
                <span>Sending...</span>
              ) : status === 'success' ? (
                <span>Message Sent!</span>
              ) : (
                <>
                  <span>Send Message</span>
                  <Send size={16} />
                </>
              )}
            </button>
          </form>
        </motion.div>

      </div>

      {/* Footer copyright */}
      <div className="mt-24 pt-8 border-t border-navy-light/40 flex flex-col md:flex-row items-center justify-between text-xs font-mono text-text-muted">
        <div>Designed & Built by Deepanjali Mandal</div>
        <div className="mt-2 md:mt-0">© 2026. All rights reserved.</div>
      </div>
    </section>
  );
};

export default Contact;
