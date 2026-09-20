import React from 'react';
import { ExternalLink, Layers, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { GithubIcon } from './Icons';

const ProjectCard = ({ project }) => {
  return (
    <div className={`project-card ${project.featured ? 'project-card-featured' : ''}`}>
      {/* Top Banner / Image Area */}
      <div className="card-top">
        <div className="card-header-bar">
          <span className="project-category">{project.category}</span>
          {project.badge && (
            <span className={`project-status-badge ${project.badgeType || 'badge-blue'}`}>
              {project.badge}
            </span>
          )}
        </div>
        <h3 className="project-name">{project.name}</h3>
        <p className="project-subtitle">{project.subtitle}</p>
      </div>

      {/* Description & Key Bullets */}
      <div className="card-body">
        <p className="project-description">{project.description}</p>
        
        {project.bullets && project.bullets.length > 0 && (
          <ul className="project-bullet-list">
            {project.bullets.map((bullet, idx) => (
              <li key={idx} className="project-bullet-item">
                <CheckCircle2 size={14} className="bullet-icon" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        )}

        {/* Tech Stack Chips */}
        <div className="project-tech-chips">
          {project.tags.map((tag, idx) => (
            <span key={idx} className="tech-chip-item">
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Action Links */}
      <div className="card-footer">
        <div className="project-links-row">
          {project.liveUrl && (
            <a 
              href={project.liveUrl} 
              target="_blank" 
              rel="noreferrer" 
              className="btn-project-link live-link"
            >
              <span>Live Application</span>
              <ArrowUpRight size={14} />
            </a>
          )}
          {project.githubUrl && (
            <a 
              href={project.githubUrl} 
              target="_blank" 
              rel="noreferrer" 
              className="btn-project-link github-link"
            >
              <GithubIcon size={14} />
              <span>Source Code</span>
            </a>
          )}
          {project.gatewayUrl && (
            <a 
              href={project.gatewayUrl} 
              target="_blank" 
              rel="noreferrer" 
              className="btn-project-link gateway-link"
            >
              <Layers size={14} />
              <span>Gateway</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;