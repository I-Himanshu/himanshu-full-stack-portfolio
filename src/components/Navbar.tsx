
import React, { useState, useEffect } from 'react';
import { Menu, X, Download } from 'lucide-react';
import { PERSONAL_INFO } from '../constants';
import { logEvent } from '../services/analytics';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (name: string) => {
    logEvent('click_nav_link', name);
    setIsMobileMenuOpen(false);
  };

  const handleResumeClick = () => {
    logEvent('download_resume', 'navbar');
  };

  const handleHireClick = () => {
    logEvent('click_hire_me', 'navbar');
  };

  const navLinks = [
    { name: 'About', href: '#home' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
  ];

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled ? 'bg-background/80 backdrop-blur-md border-b border-neutral-800 py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-5xl mx-auto px-6 sm:px-12 flex items-center justify-between">
        <a href="#" className="text-xl font-bold text-white tracking-tight" onClick={() => handleNavClick('Brand Logo')}>
          Himanshu<span className="text-indigo-500">.</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => handleNavClick(link.name)}
              className="text-sm font-medium text-neutral-400 hover:text-white transition-colors"
            >
              {link.name}
            </a>
          ))}
          <div className="flex items-center gap-3">
             <a
              href={PERSONAL_INFO.resume}
              target="_blank"
              rel="noreferrer"
              onClick={handleResumeClick}
              className="px-4 py-2 border border-neutral-700 hover:border-neutral-500 text-neutral-300 hover:text-white text-sm rounded-full transition-all font-medium flex items-center gap-2"
            >
              <Download size={14} />
              Resume
            </a>
            <a
              href="mailto:himanshu.kumar5403@gmail.com"
              onClick={handleHireClick}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm rounded-full transition-colors font-medium"
            >
              Hire Me
            </a>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-neutral-300"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-neutral-900 border-b border-neutral-800 p-6 md:hidden flex flex-col gap-4 shadow-2xl">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => handleNavClick(link.name)}
              className="text-base font-medium text-neutral-400 hover:text-white transition-colors block"
            >
              {link.name}
            </a>
          ))}
          <div className="flex flex-col gap-3 mt-2">
            <a
              href={PERSONAL_INFO.resume}
              target="_blank"
              rel="noreferrer"
              onClick={handleResumeClick}
              className="px-4 py-3 border border-neutral-700 text-neutral-300 text-center rounded-lg hover:text-white font-medium"
            >
              Download Resume
            </a>
            <a
              href="mailto:himanshu.kumar5403@gmail.com"
              onClick={handleHireClick}
              className="px-4 py-3 bg-indigo-600 hover:bg-indigo-700 text-white text-center rounded-lg transition-colors font-medium"
            >
              Hire Me
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
