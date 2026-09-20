import React from 'react';
import { 
  User, 
  GraduationCap, 
  BookOpen, 
  MapPin, 
  Award, 
  CheckCircle2, 
  Target, 
  Compass, 
  Sparkles
} from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="about-section-wrap">
      <div className="section-container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="section-eyebrow">
            <User size={16} />
            <span>Background & Engineering Journey</span>
          </div>
          <h2 className="section-title">
            About <span className="title-accent">Vivek Makwana</span>
          </h2>
          <p className="section-subtitle">
            A self-directed backend engineer grounded in data structures, relational schemas, and microservice boundaries.
          </p>
        </div>

        <div className="about-layout-grid">
          
          {/* Left Column: Bio Story */}
          <div className="about-story-card">
            <h3 className="story-title">
              Engineering Mindset & Philosophy
            </h3>
            
            <p className="story-paragraph">
              I am a Computer Applications & IT student currently in my 5th semester, 
              focusing on building robust, scalable backend systems in <strong>Java</strong> and <strong>Spring Boot</strong>. 
              Rather than sticking to basic monolithic web apps, I actively explore distributed architectures—designing 
              microservices, stateless JWT authorization filters, dynamic service discovery, and high-read relational schemas in PostgreSQL.
            </p>

            <p className="story-paragraph">
              To build strong algorithmic intuition, I solve Data Structures and Algorithms problems in Java daily 
              (having solved <strong>95+ LeetCode problems</strong> grouped strictly by algorithmic patterns). 
              I reason methodically about time and space trade-offs, edge cases, and maintainable object-oriented code.
            </p>

            <p className="story-paragraph">
              My current engineering goals center around production scalability: integrating <strong>Redis caching</strong> for 
              hot read queries, asynchronous message queues for distributed notifications, and containerized deployment with <strong>Docker</strong>. 
              I am actively seeking an internship or entry-level backend engineering role where I can contribute to mission-critical systems.
            </p>

            <div className="about-pillars">
              <div className="pillar-item">
                <CheckCircle2 size={16} className="pillar-icon" />
                <span>Stateless Authentication & RBAC</span>
              </div>
              <div className="pillar-item">
                <CheckCircle2 size={16} className="pillar-icon" />
                <span>Clean RESTful API Contracts</span>
              </div>
              <div className="pillar-item">
                <CheckCircle2 size={16} className="pillar-icon" />
                <span>PostgreSQL Relational Data Modeling</span>
              </div>
              <div className="pillar-item">
                <CheckCircle2 size={16} className="pillar-icon" />
                <span>Pattern-Based Algorithmic Thinking</span>
              </div>
            </div>
          </div>

          {/* Right Column: Education & Credentials */}
          <div className="about-education-col">
            
            {/* Education Card */}
            <div className="education-card">
              <div className="card-top-row">
                <div className="edu-icon-wrap">
                  <GraduationCap size={24} />
                </div>
                <span className="cgpa-pill">CGPA: 7.54 / 10</span>
              </div>

              <h4 className="degree-title">Integrated M.Sc. in Computer Applications & IT</h4>
              <p className="institution-name">
                K S School of Business Management and Information Technology
              </p>
              
              <div className="edu-meta-row">
                <span className="edu-meta-item">
                  <MapPin size={13} />
                  <span>Ahmedabad, India</span>
                </span>
                <span className="edu-meta-item">
                  <BookOpen size={13} />
                  <span>Semester 5 (Jul 2024 – Present)</span>
                </span>
              </div>

              <div className="coursework-block">
                <span className="coursework-label">Relevant Coursework:</span>
                <div className="course-tags">
                  <span className="course-tag">Database Management Systems</span>
                  <span className="course-tag">SQL & Relational Design</span>
                  <span className="course-tag">Operating Systems</span>
                  <span className="course-tag">Computer Networks</span>
                  <span className="course-tag">Object-Oriented Programming</span>
                  <span className="course-tag">CS Fundamentals</span>
                  <span className="course-tag">Data Structures & Algorithms</span>
                </div>
              </div>
            </div>

            {/* Quick Highlights Box */}
            <div className="highlights-box">
              <h5 className="box-title">
                <Target size={17} className="text-primary" />
                <span>Current Learning Focus</span>
              </h5>
              <ul className="focus-list">
                <li>
                  <strong>Redis Caching:</strong> Implementing read-through and cache-aside patterns for hot chapters.
                </li>
                <li>
                  <strong>Docker & Containers:</strong> Containerizing Spring Boot microservices and multi-container orchestration.
                </li>
                <li>
                  <strong>Distributed Systems Design:</strong> Studying high-availability patterns, idempotent APIs, and eventual consistency.
                </li>
              </ul>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default About;