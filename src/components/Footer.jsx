import React from 'react';
import { Terminal, Mail, ArrowUp, Heart, Sparkles } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer-wrap">
      <div className="section-container">
        <div className="footer-top-row">
          
          <div className="footer-brand">
            <div className="footer-brand-logo">
              <Terminal size={18} />
              <span>Vivek Makwana</span>
            </div>
            <p className="footer-brand-desc">
              Backend Developer specializing in Java, Spring Boot, Microservices, and PostgreSQL.
            </p>
          </div>

          <div className="footer-links-group">
            <a href="#hero" className="footer-nav-link">Overview</a>
            <a href="#architecture" className="footer-nav-link">Architecture</a>
            <a href="#projects" className="footer-nav-link">Projects</a>
            <a href="#skills" className="footer-nav-link">Skills</a>
            <a href="#leetcode" className="footer-nav-link">LeetCode (95+)</a>
            <a href="#github" className="footer-nav-link">GitHub</a>
            <a href="#about" className="footer-nav-link">About</a>
            <a href="#contact" className="footer-nav-link">Contact</a>
          </div>

          <div className="footer-actions">
            <div className="footer-social-row">
              <a href="https://github.com/vivek3658" target="_blank" rel="noreferrer" className="footer-social-btn" aria-label="GitHub">
                <GithubIcon size={16} />
              </a>
              <a href="https://www.linkedin.com/in/vivekmakwana3" target="_blank" rel="noreferrer" className="footer-social-btn" aria-label="LinkedIn">
                <LinkedinIcon size={16} />
              </a>
              <a href="mailto:vivekmakwana9408@gmail.com" className="footer-social-btn" aria-label="Email">
                <Mail size={16} />
              </a>
            </div>

            <button onClick={scrollToTop} className="btn-back-to-top" title="Back to top">
              <ArrowUp size={15} />
              <span>Top</span>
            </button>
          </div>

        </div>

        <div className="footer-bottom-row">
          <div className="footer-copy">
            © {new Date().getFullYear()} Vivek Makwana. Designed & engineered for production standards.
          </div>
          <div className="footer-status-pill">
            <span className="pulse-dot-small"></span>
            <span>Microservices Hosted on Render · Portfolio on Netlify</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
