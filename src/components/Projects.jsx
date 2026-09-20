import React, { useState } from 'react';
import { FolderGit2, Sparkles, Filter } from 'lucide-react';
import ProjectCard from './ProjectCard';

const PROJECTS_DATA = [
  {
    id: 'novelforge',
    name: 'NovelForge',
    subtitle: 'Distributed Multi-Service Web-Novel Platform',
    category: 'Backend & Microservices',
    featured: true,
    badge: 'Flagship Project',
    badgeType: 'badge-emerald',
    description: 'A scalable web-novel publishing and social reading platform built as a multi-service distributed architecture in Spring Boot, Spring Cloud, PostgreSQL, and React.',
    bullets: [
      'Designed REST APIs for Identity & Content services with request validation, pagination & consistent error contracts.',
      'Stateless authentication with JWT & role-based access control (Reader, Author, Admin).',
      'Engineered PostgreSQL relational schemas in Spring Data JPA with indexed lookups on read-heavy novel chapters.',
      'Decoupled services behind Spring Cloud API Gateway with Eureka dynamic service discovery.'
    ],
    tags: ['Java', 'Spring Boot', 'Spring Data JPA', 'Spring Security', 'PostgreSQL', 'Eureka', 'API Gateway', 'React'],
    liveUrl: 'https://novelforge-7aa8.onrender.com/',
    githubUrl: 'https://github.com/vivek3658/novelforge',
    gatewayUrl: 'https://api-gateway-g43i.onrender.com'
  },
  {
    id: 'dsa-java',
    name: 'DSA with Java — Solutions & Patterns',
    subtitle: 'Data Structures & Algorithms Repository',
    category: 'Algorithms & DSA',
    featured: true,
    badge: '95+ Solved',
    badgeType: 'badge-amber',
    description: 'A curated and maintained repository of 95+ algorithmic problem solutions in Java, organized systematically by algorithmic patterns with time and space complexity reasoning.',
    bullets: [
      'Grouped problems by patterns: Two Pointers, Sliding Window, Fast/Slow Pointers, Binary Search, and Tree traversals.',
      'Includes detailed complexity analysis (Big-O time/space) and clean edge-case handling.',
      'Strengthened foundational problem-solving for scalable backend engineering interviews.'
    ],
    tags: ['Java', 'Algorithms', 'Data Structures', 'LeetCode', 'Complexity Analysis', 'Git'],
    liveUrl: 'https://leetcode.com/u/vivek3658/',
    githubUrl: 'https://github.com/vivek3658/dsa-with-java'
  },
  {
    id: 'portfolio-v2',
    name: 'Developer Portfolio 2.0',
    subtitle: 'Modern Engineering Portfolio with Embedded Backend',
    category: 'Full Stack',
    featured: false,
    badge: 'Live',
    badgeType: 'badge-blue',
    description: 'Personal portfolio engineered to big-tech standards featuring an embedded backend engine, live LeetCode & GitHub stats sync, microservices health inspector, and responsive Light-first design.',
    bullets: [
      'Engineered embedded client-side and serverless backend handling contact messaging and live health monitoring.',
      'Real-time LeetCode API integration caching verified stats and solved problem breakdown.',
      'Responsive design system with fluid layout, light/dark themes, and zero overflow bugs.'
    ],
    tags: ['React 19', 'Vite', 'Lucide Icons', 'REST API', 'Netlify Functions', 'CSS Design System'],
    liveUrl: 'https://vivekmakwana.netlify.app',
    githubUrl: 'https://github.com/vivek3658/portfolio_website'
  },
  {
    id: 'recipe-hub',
    name: 'Recipe Hub Web App',
    subtitle: 'Interactive Recipe Discovery Platform',
    category: 'Frontend & API',
    featured: false,
    badge: 'First Year Project',
    badgeType: 'badge-gray',
    description: 'An interactive food discovery web application allowing users to search ingredients, explore diverse cuisines, and retrieve cooking instructions via external REST APIs.',
    bullets: [
      'Implemented dynamic ingredient search and filtering with asynchronous JavaScript fetch calls.',
      'Clean responsive layout built from foundational HTML5, CSS3, and JavaScript.'
    ],
    tags: ['JavaScript', 'HTML5', 'CSS3', 'REST API Fetch', 'Responsive Design'],
    liveUrl: 'https://recipehub369.netlify.app',
    githubUrl: 'https://github.com/vivek3658'
  }
];

const Projects = () => {
  const [filter, setFilter] = useState('All');

  const categories = ['All', 'Backend & Microservices', 'Algorithms & DSA', 'Full Stack'];

  const filteredProjects = filter === 'All' 
    ? PROJECTS_DATA 
    : PROJECTS_DATA.filter(p => p.category === filter || (filter === 'Full Stack' && (p.category === 'Full Stack' || p.category === 'Frontend & API')));

  return (
    <section id="projects" className="projects-section">
      <div className="section-container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="section-eyebrow">
            <FolderGit2 size={16} />
            <span>Showcase & Codebases</span>
          </div>
          <h2 className="section-title">
            Featured <span className="title-accent">Projects & Systems</span>
          </h2>
          <p className="section-subtitle">
            A demonstration of backend architecture, distributed systems, clean REST APIs, and algorithmic problem-solving.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="project-filter-bar">
          <div className="filter-chip-group">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`filter-btn ${filter === cat ? 'active' : ''}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

      </div>
    </section>
  );
};

export default Projects;