import React from 'react';
import { 
  MapPin, 
  Mail, 
  Phone, 
  ArrowRight, 
  Terminal, 
  Layers, 
  Code, 
  CheckCircle,
  Download,
  Sparkles
} from 'lucide-react';
import { GithubIcon, LinkedinIcon, LeetcodeIcon } from './Icons';

const Hero = ({ onOpenResume }) => {
  return (
    <section id="hero" className="hero-section">
      <div className="hero-container">
        
        {/* Left Column: Text & Intro */}
        <div className="hero-content">
          {/* Status Badge */}
          <div className="status-badge">
            <span className="pulse-indicator">
              <span className="pulse-dot"></span>
              <span className="pulse-ring"></span>
            </span>
            <span className="status-text">Available for Backend Roles & Internships</span>
          </div>

          {/* Main Title & Role */}
          <h1 className="hero-title">
            Hi, I'm <span className="highlight-text">Vivek Makwana</span>
          </h1>
          <h2 className="hero-subtitle">
            Backend Developer <span className="subtitle-divider">|</span> Java · Spring Boot · PostgreSQL
          </h2>

          {/* Bio / Summary */}
          <p className="hero-bio">
            Computer Applications & IT student (Semester 5) engineering high-reliability backend 
            microservices with <strong>Java</strong>, <strong>Spring Boot</strong>, and <strong>PostgreSQL</strong>. 
            Currently architecting a distributed web-novel ecosystem (<a href="#architecture" className="text-link">NovelForge</a>) 
            with JWT auth, RBAC, Eureka service discovery, and relational modeling. 
            Practicing Data Structures & Algorithms daily to solidify scalable system foundations.
          </p>

          {/* Tech Stack Pills */}
          <div className="hero-tags">
            <span className="tech-tag tag-java">Java 21</span>
            <span className="tech-tag tag-spring">Spring Boot 3</span>
            <span className="tech-tag tag-jpa">Spring Data JPA</span>
            <span className="tech-tag tag-postgres">PostgreSQL</span>
            <span className="tech-tag tag-jwt">Spring Security (JWT)</span>
            <span className="tech-tag tag-cloud">Eureka & Gateway</span>
            <span className="tech-tag tag-react">React</span>
          </div>

          {/* Hero Action Buttons */}
          <div className="hero-cta-group">
            <a href="#architecture" className="btn-primary">
              <span>Explore NovelForge</span>
              <ArrowRight size={17} />
            </a>
            <a href="#leetcode" className="btn-secondary">
              <Code size={17} />
              <span>DSA & LeetCode (95+)</span>
            </a>
            <button onClick={onOpenResume} className="btn-outline">
              <Download size={16} />
              <span>Resume</span>
            </button>
          </div>

          {/* Contact Details Quick Row */}
          <div className="hero-contact-row">
            <a href="mailto:vivekmakwana9408@gmail.com" className="hero-contact-item" title="Send email">
              <Mail size={15} />
              <span>vivekmakwana9408@gmail.com</span>
            </a>
            <a href="tel:+919426235581" className="hero-contact-item" title="Call">
              <Phone size={15} />
              <span>+91 94262 35581</span>
            </a>
            <span className="hero-contact-item location-chip">
              <MapPin size={15} />
              <span>Ahmedabad, Gujarat, India</span>
            </span>
          </div>

          {/* Social Links */}
          <div className="hero-social-links">
            <a 
              href="https://github.com/vivek3658" 
              target="_blank" 
              rel="noreferrer" 
              className="social-pill"
              title="GitHub Profile"
            >
              <GithubIcon size={16} />
              <span>github.com/vivek3658</span>
            </a>
            <a 
              href="https://linkedin.com/in/vivekmakwana3" 
              target="_blank" 
              rel="noreferrer" 
              className="social-pill"
              title="LinkedIn Profile"
            >
              <LinkedinIcon size={16} />
              <span>linkedin.com/in/vivekmakwana3</span>
            </a>
            <a 
              href="https://leetcode.com/u/vivek3658/" 
              target="_blank" 
              rel="noreferrer" 
              className="social-pill leetcode-pill"
              title="LeetCode Profile"
            >
              <LeetcodeIcon size={16} />
              <span>LeetCode (95+ Solved)</span>
            </a>
          </div>
        </div>

        {/* Right Column: Profile Visual Card */}
        <div className="hero-visual">
          <div className="profile-card-wrapper">
            {/* Ambient Back Glow */}
            <div className="avatar-ambient-glow"></div>

            {/* Profile Avatar Frame */}
            <div className="avatar-frame">
              <img 
                src="/profile.jpeg" 
                alt="Vivek Makwana" 
                className="profile-avatar"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "https://avatars.githubusercontent.com/u/177377053?v=4";
                }}
              />
              <div className="avatar-badge" title="Verified Backend Developer">
                <CheckCircle size={18} className="verified-check" />
              </div>
            </div>

            {/* Floating Info Pill 1: Spring Boot */}
            <div className="floating-badge badge-spring">
              <div className="floating-badge-dot green"></div>
              <div>
                <div className="floating-badge-title">Spring Boot</div>
                <div className="floating-badge-sub">Microservices Core</div>
              </div>
            </div>

            {/* Floating Info Pill 2: LeetCode */}
            <div className="floating-badge badge-leetcode">
              <div className="floating-badge-dot amber"></div>
              <div>
                <div className="floating-badge-title">95+ Solved</div>
                <div className="floating-badge-sub">Java Algorithms</div>
              </div>
            </div>

            {/* Floating Info Pill 3: PostgreSQL */}
            <div className="floating-badge badge-postgres">
              <div className="floating-badge-dot blue"></div>
              <div>
                <div className="floating-badge-title">PostgreSQL</div>
                <div className="floating-badge-sub">Relational Schemas</div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;