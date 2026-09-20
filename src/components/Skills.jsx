import React from 'react';
import { 
  Server, 
  Code2, 
  Database, 
  Cpu, 
  Wrench, 
  Compass, 
  BookOpen, 
  Sparkles,
  CheckCircle2
} from 'lucide-react';

const SKILL_CATEGORIES = [
  {
    title: "Backend & Distributed Systems",
    icon: <Server size={20} className="text-emerald" />,
    badge: "Core Specialization",
    badgeType: "badge-emerald",
    skills: [
      { name: "Spring Boot 3", level: "Advanced", desc: "Production microservices, IoC container, auto-config" },
      { name: "Spring Data JPA", level: "Advanced", desc: "Entity mapping, custom JPQL queries, pagination" },
      { name: "Spring Security & JWT", level: "Proficient", desc: "Stateless auth, filters, BCrypt, RBAC" },
      { name: "REST API Design", level: "Advanced", desc: "HTTP contracts, error handling, status codes" },
      { name: "Spring Cloud & Eureka", level: "Proficient", desc: "API Gateway routing, service discovery" },
      { name: "Node.js & Express", level: "Proficient", desc: "Asynchronous I/O, middleware architecture" }
    ]
  },
  {
    title: "Programming Languages",
    icon: <Code2 size={20} className="text-blue" />,
    badge: "Strong Fundamentals",
    badgeType: "badge-blue",
    skills: [
      { name: "Java (JDK 17/21)", level: "Primary", desc: "OOP principles, collections framework, streams, multithreading basics" },
      { name: "SQL", level: "Advanced", desc: "Relational queries, complex joins, indexing, schema design" },
      { name: "JavaScript (ES6+)", level: "Proficient", desc: "Promises, async/await, DOM, modular code" }
    ]
  },
  {
    title: "Databases & Storage",
    icon: <Database size={20} className="text-purple" />,
    badge: "Data Modeling",
    badgeType: "badge-purple",
    skills: [
      { name: "PostgreSQL", level: "Advanced", desc: "Relational schemas, foreign keys, query optimization, indexing" },
      { name: "MongoDB", level: "Proficient", desc: "NoSQL document stores, aggregation pipelines" },
      { name: "Redis", level: "Learning", desc: "In-memory caching for low-latency read operations" }
    ]
  },
  {
    title: "CS Fundamentals & Concepts",
    icon: <Cpu size={20} className="text-amber" />,
    badge: "Theory & Practice",
    badgeType: "badge-amber",
    skills: [
      { name: "Data Structures & Algorithms", level: "95+ LeetCode", desc: "Two pointers, sliding window, trees, hashing, binary search" },
      { name: "Database Management (DBMS)", level: "Academic & Applied", desc: "ACID properties, normalization, indexing, concurrency" },
      { name: "Operating Systems", level: "Core Coursework", desc: "Processes, threads, CPU scheduling, memory management" },
      { name: "Computer Networks", level: "Core Coursework", desc: "TCP/IP, HTTP/HTTPS, DNS, OSI layers" },
      { name: "Object-Oriented Design (OOP)", level: "Applied", desc: "Encapsulation, inheritance, polymorphism, abstraction" }
    ]
  },
  {
    title: "Developer Tools & DevOps",
    icon: <Wrench size={20} className="text-slate" />,
    badge: "Workflow",
    badgeType: "badge-slate",
    skills: [
      { name: "Git & GitHub", level: "Proficient", desc: "Branching strategies, PR reviews, merge workflows" },
      { name: "IntelliJ IDEA", level: "Primary IDE", desc: "Java debugging, profiler, Maven integration" },
      { name: "Postman", level: "Proficient", desc: "API testing, automated collections, mock environments" },
      { name: "Maven", level: "Proficient", desc: "Build lifecycle, dependency management, plugins" },
      { name: "Docker", level: "Currently Learning", desc: "Containerizing Spring Boot microservices" }
    ]
  },
  {
    title: "Frontend & Spoken Languages",
    icon: <Compass size={20} className="text-indigo" />,
    badge: "Versatility",
    badgeType: "badge-indigo",
    skills: [
      { name: "React 19", level: "Proficient", desc: "Hooks, component architecture, state management" },
      { name: "HTML5 & Modern CSS", level: "Proficient", desc: "Responsive layout, Flexbox, Grid, design systems" },
      { name: "English", level: "Professional", desc: "Full professional technical communication" },
      { name: "Hindi & Gujarati", level: "Native / Fluent", desc: "Conversational & native fluency" }
    ]
  }
];

const Skills = () => {
  return (
    <section id="skills" className="skills-section">
      <div className="section-container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="section-eyebrow">
            <Wrench size={16} />
            <span>Technical Capabilities</span>
          </div>
          <h2 className="section-title">
            Engineering <span className="title-accent">Skills & Toolkit</span>
          </h2>
          <p className="section-subtitle">
            A comprehensive matrix of technologies, frameworks, and architectural principles 
            grounded in robust Computer Science fundamentals.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="skills-categories-grid">
          {SKILL_CATEGORIES.map((cat, idx) => (
            <div key={idx} className="skill-category-card">
              
              <div className="category-header">
                <div className="category-icon-wrap">
                  {cat.icon}
                </div>
                <div className="category-title-group">
                  <h3 className="category-title">{cat.title}</h3>
                  <span className={`category-badge ${cat.badgeType}`}>{cat.badge}</span>
                </div>
              </div>

              <div className="category-skills-list">
                {cat.skills.map((skill, sIdx) => (
                  <div key={sIdx} className="skill-item">
                    <div className="skill-item-header">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-level-chip">{skill.level}</span>
                    </div>
                    <p className="skill-desc">{skill.desc}</p>
                  </div>
                ))}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;