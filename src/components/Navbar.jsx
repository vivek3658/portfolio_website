import React, { useState } from 'react';
import { 
  Sun, 
  Moon, 
  Menu, 
  X, 
  FileText, 
  Terminal, 
  Sparkles,
  ExternalLink
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

const Navbar = ({ theme, toggleTheme, onOpenResume }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Overview', href: '#hero' },
    { label: 'Architecture', href: '#architecture' },
    { label: 'Projects', href: '#projects' },
    { label: 'Skills', href: '#skills' },
    { label: 'LeetCode & DSA', href: '#leetcode' },
    { label: 'GitHub', href: '#github' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' }
  ];

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="navbar-wrapper">
      <div className="navbar-container">
        {/* Brand Logo */}
        <a href="#hero" className="navbar-brand">
          <div className="brand-badge">
            <Terminal size={18} className="brand-icon" />
          </div>
          <div className="brand-text">
            <span className="brand-name">Vivek Makwana</span>
            <span className="brand-tag">Backend Engineer</span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="desktop-nav">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="nav-link">
              {link.label}
            </a>
          ))}
        </nav>

        {/* Action Controls */}
        <div className="nav-actions">
          {/* Resume Button */}
          <button 
            onClick={onOpenResume} 
            className="btn-resume"
            title="View Vivek's Resume"
          >
            <FileText size={15} />
            <span>Resume</span>
          </button>

          {/* Theme Toggle */}
          <button 
            onClick={toggleTheme} 
            className="btn-theme-toggle" 
            aria-label="Toggle light or dark theme"
            title={theme === 'light' ? 'Switch to Dark Theme' : 'Switch to Light Theme'}
          >
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          </button>

          {/* Mobile Menu Hamburger */}
          <button 
            className="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="mobile-nav-drawer">
          <div className="mobile-nav-links">
            {navLinks.map((link) => (
              <a 
                key={link.href} 
                href={link.href} 
                className="mobile-nav-link"
                onClick={handleLinkClick}
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="mobile-drawer-footer">
            <button 
              onClick={() => { onOpenResume(); setMobileMenuOpen(false); }} 
              className="btn-resume mobile-resume-btn"
            >
              <FileText size={16} />
              <span>View Full Resume</span>
            </button>
            <div className="mobile-social-row">
              <a href="https://github.com/vivek3658" target="_blank" rel="noreferrer" className="mobile-social-icon">
                <GithubIcon size={18} />
              </a>
              <a href="https://www.linkedin.com/in/vivekmakwana3" target="_blank" rel="noreferrer" className="mobile-social-icon">
                <LinkedinIcon size={18} />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
