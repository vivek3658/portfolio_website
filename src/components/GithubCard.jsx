import React from 'react';
import { GitFork, Star, ExternalLink, BookOpen, Terminal } from 'lucide-react';

const GithubCard = ({ title, description, language, stars = 0, forks = 0, url }) => {
  return (
    <div className="github-repo-card">
      <div className="repo-card-top">
        <div className="repo-name-row">
          <BookOpen size={16} className="repo-icon" />
          <a 
            href={url || `https://github.com/vivek3658/${title}`} 
            target="_blank" 
            rel="noreferrer" 
            className="repo-title-link"
          >
            {title}
          </a>
        </div>
        <span className="repo-public-tag">Public</span>
      </div>

      <p className="repo-description">
        {description || "Backend system codebase and implementation notes."}
      </p>

      <div className="repo-meta-row">
        {language && (
          <div className="repo-lang-chip">
            <span className={`lang-color-dot ${language.toLowerCase()}`}></span>
            <span className="lang-name">{language}</span>
          </div>
        )}

        <div className="repo-stats-right">
          {stars > 0 && (
            <span className="repo-stat">
              <Star size={13} />
              <span>{stars}</span>
            </span>
          )}
          {forks > 0 && (
            <span className="repo-stat">
              <GitFork size={13} />
              <span>{forks}</span>
            </span>
          )}
          <a 
            href={url || `https://github.com/vivek3658/${title}`} 
            target="_blank" 
            rel="noreferrer" 
            className="repo-ext-link" 
            title="Open Repository"
          >
            <ExternalLink size={13} />
          </a>
        </div>
      </div>
    </div>
  );
};

export default GithubCard;