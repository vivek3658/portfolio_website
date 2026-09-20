import React from 'react';
import { X, Download, Printer, ExternalLink, Mail, Phone, MapPin } from 'lucide-react';

const ResumeModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="resume-modal-container" onClick={(e) => e.stopPropagation()}>
        
        {/* Modal Controls Header */}
        <div className="modal-header-bar">
          <div className="modal-title-group">
            <h3 className="modal-title">Vivek Makwana — Resume</h3>
            <span className="modal-sub">Backend Developer · Java & Spring Boot</span>
          </div>

          <div className="modal-actions-right">
            <button onClick={handlePrint} className="btn-modal-action" title="Print or Save as PDF">
              <Printer size={16} />
              <span>Print / Save PDF</span>
            </button>
            <button onClick={onClose} className="btn-modal-close" aria-label="Close modal">
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Printable / Rendered Resume Body */}
        <div className="resume-paper-view" id="printable-resume">
          
          {/* Header */}
          <div className="resume-header">
            <h1 className="resume-name">VIVEK MAKWANA</h1>
            <div className="resume-role">Backend Developer &nbsp;|&nbsp; Java &nbsp;·&nbsp; Spring Boot &nbsp;·&nbsp; PostgreSQL</div>
            <div className="resume-contact-line">
              <span>Ahmedabad, India</span>
              <span className="bullet-sep">•</span>
              <span>+91 94262 35581</span>
              <span className="bullet-sep">•</span>
              <a href="mailto:vivekmakwana9408@gmail.com">vivekmakwana9408@gmail.com</a>
            </div>
            <div className="resume-links-line">
              <a href="https://github.com/vivek3658" target="_blank" rel="noreferrer">github.com/vivek3658</a>
              <span className="bullet-sep">•</span>
              <a href="https://linkedin.com/in/vivekmakwana3" target="_blank" rel="noreferrer">linkedin.com/in/vivekmakwana3</a>
              <span className="bullet-sep">•</span>
              <a href="https://leetcode.com/u/vivek3658/" target="_blank" rel="noreferrer">leetcode.com/u/vivek3658</a>
            </div>
          </div>

          {/* Summary */}
          <div className="resume-section-block">
            <h2 className="resume-sec-title">SUMMARY</h2>
            <p className="resume-sec-content">
              Computer Applications & IT student (Semester 5) building backend systems in Java and Spring Boot. 
              Currently developing a multi-service web-novel platform covering REST API design, JWT authentication, 
              role-based access control and relational data modelling in PostgreSQL. Practising Data Structures and 
              Algorithms in Java to strengthen problem-solving fundamentals. Seeking an internship or entry-level backend engineering role.
            </p>
          </div>

          {/* Technical Skills */}
          <div className="resume-section-block">
            <h2 className="resume-sec-title">TECHNICAL SKILLS</h2>
            <div className="resume-skills-grid">
              <p><strong>Languages:</strong> Java, JavaScript, SQL</p>
              <p><strong>Backend:</strong> Spring Boot, Spring Data JPA, Spring Security (JWT), REST API design, Node.js, Express</p>
              <p><strong>Databases:</strong> PostgreSQL, MongoDB</p>
              <p><strong>Frontend:</strong> React, HTML, CSS</p>
              <p><strong>Tools & Platforms:</strong> Git, GitHub, Postman, IntelliJ IDEA, Maven</p>
              <p><strong>Concepts:</strong> DBMS, Operating Systems, Computer Networks, OOP, Data Structures & Algorithms</p>
              <p><strong>Currently Learning:</strong> Redis caching, Docker, system design fundamentals</p>
              <p><strong>Languages Spoken:</strong> English, Hindi, Gujarati</p>
            </div>
          </div>

          {/* Projects */}
          <div className="resume-section-block">
            <h2 className="resume-sec-title">PROJECTS</h2>
            
            {/* NovelForge */}
            <div className="resume-project-item">
              <div className="resume-item-top">
                <span className="resume-item-title">
                  <strong>NovelForge — Web-Novel Publishing Platform</strong> &nbsp;|&nbsp; 
                  <a href="https://github.com/vivek3658/novelforge" target="_blank" rel="noreferrer">GitHub</a>
                </span>
                <span className="resume-item-date">Jun 2026 – Present</span>
              </div>
              <p className="resume-project-desc">
                A social reading and publishing platform where authors release serialised novels and readers follow, react and discuss. Built as a multi-service system to practise service boundaries and backend architecture rather than as a single monolith.
              </p>
              <ul className="resume-bullets">
                <li>Designed and implemented REST APIs for the identity and content services, covering novel and chapter CRUD, request validation, pagination and consistent error responses.</li>
                <li>Built stateless authentication with JWT and role-based access control separating reader, author and admin permissions.</li>
                <li>Modelled relational schemas in PostgreSQL using Spring Data JPA, mapping author, novel, chapter and engagement entities with indexed lookups on read-heavy queries.</li>
                <li>Split the system into independently deployable services (identity, content, notification, eureka discovery) behind an API gateway, defining routing and contracts between them.</li>
                <li>Planned next: Redis caching for hot chapter reads, event-driven notifications, and containerised deployment with Docker.</li>
              </ul>
              <div className="resume-tech-line">
                <strong>Tech:</strong> Java, Spring Boot, Spring Data JPA, Spring Security, PostgreSQL, React, Git, GitHub
              </div>
            </div>

            {/* DSA with Java */}
            <div className="resume-project-item">
              <div className="resume-item-top">
                <span className="resume-item-title">
                  <strong>DSA with Java — Solutions & Notes Repository</strong> &nbsp;|&nbsp; 
                  <a href="https://github.com/vivek3658/dsa-with-java" target="_blank" rel="noreferrer">GitHub</a>
                </span>
                <span className="resume-item-date">Ongoing</span>
              </div>
              <ul className="resume-bullets">
                <li>Maintained a public, organised repository of Data Structures and Algorithms solutions in Java, grouped by pattern with complexity analysis and notes.</li>
                <li>Covered arrays, strings, hashing, two pointers, recursion, sorting, linked lists, stacks, queues, trees and binary search.</li>
              </ul>
              <div className="resume-tech-line">
                <strong>Tech:</strong> Java, Git, GitHub
              </div>
            </div>

          </div>

          {/* Education */}
          <div className="resume-section-block">
            <h2 className="resume-sec-title">EDUCATION</h2>
            <div className="resume-item-top">
              <span className="resume-item-title">
                <strong>K S School of Business Management and Information Technology</strong> — Ahmedabad, India
              </span>
              <span className="resume-item-date">Jul 2024 – Present</span>
            </div>
            <div className="resume-sub-line">
              Integrated M.Sc. in Computer Applications & Information Technology — <strong>CGPA 7.54 / 10</strong>
            </div>
            <p className="resume-coursework-line">
              <strong>Relevant coursework:</strong> Database Management Systems, SQL, Operating Systems, Computer Networks, Object-Oriented Programming, Computer Science Fundamentals.
            </p>
          </div>

          {/* Additional */}
          <div className="resume-section-block">
            <h2 className="resume-sec-title">ADDITIONAL & ACHIEVEMENTS</h2>
            <ul className="resume-bullets">
              <li>Solved 95+ Data Structures and Algorithms problems in Java on LeetCode, focusing on recognizing recurring patterns and reasoning about time and space complexity.</li>
              <li>Self-directed learner: actively working through backend system design topics including caching strategies, message queues, and service-to-service communication.</li>
            </ul>
          </div>

        </div>

      </div>
    </div>
  );
};

export default ResumeModal;
