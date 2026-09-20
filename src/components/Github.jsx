import React, { useEffect, useState } from 'react';
import { 
  ExternalLink, 
  GitBranch, 
  Star, 
  FolderGit2, 
  Code2, 
  Layers,
  Sparkles
} from 'lucide-react';
import { GithubIcon } from './Icons';
import GithubCard from './GithubCard';
import { BackendService } from '../services/backendService';

const Github = () => {
  const [gitData, setGitData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    BackendService.getGithubData('vivek3658')
      .then((data) => {
        if (isMounted) {
          setGitData(data);
          setLoading(false);
        }
      })
      .catch(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const repos = gitData?.repos || [];
  const user = gitData?.user || {};
  const languages = gitData?.languages || [];

  return (
    <section id="github" className="github-section-wrap">
      <div className="section-container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="section-eyebrow">
            <GithubIcon size={16} />
            <span>Open Source & Activity</span>
          </div>
          <h2 className="section-title">
            GitHub <span className="title-accent">Repositories & Codebases</span>
          </h2>
          <p className="section-subtitle">
            Public repositories showcasing backend microservices, algorithmic patterns in Java, and system design study materials.
          </p>
        </div>

        {/* Profile Card & Language Distribution Bar */}
        <div className="github-overview-card">
          <div className="github-profile-row">
            <div className="github-user-meta">
              <img 
                src="https://avatars.githubusercontent.com/u/177377053?v=4" 
                alt="Vivek Makwana" 
                className="github-avatar-small"
              />
              <div>
                <div className="github-name-title">
                  <h3 className="github-username">vivek3658</h3>
                  <span className="github-badge">Developer</span>
                </div>
                <p className="github-bio">
                  {user.bio || "Computer Applications & IT | Backend Developer (Java, Spring Boot, PostgreSQL)"}
                </p>
              </div>
            </div>

            <div className="github-counts-row">
              <div className="git-count-chip">
                <span className="count-num">{gitData?.totalRepos || 28}</span>
                <span className="count-lbl">Public Repos</span>
              </div>
              <div className="git-count-chip">
                <span className="count-num">1</span>
                <span className="count-lbl">Followers</span>
              </div>
              <a 
                href="https://github.com/vivek3658" 
                target="_blank" 
                rel="noreferrer" 
                className="btn-visit-github"
              >
                <span>Visit GitHub Profile</span>
                <ExternalLink size={14} />
              </a>
            </div>
          </div>

          {/* Language Breakdown */}
          {languages.length > 0 && (
            <div className="github-languages-block">
              <div className="lang-bar-title">Primary Codebase Languages:</div>
              <div className="lang-bar-visual">
                {languages.slice(0, 5).map((l, i) => (
                  <div 
                    key={i} 
                    className={`lang-segment ${l.name.toLowerCase()}`} 
                    style={{ width: `${Math.max(l.percentage, 8)}%` }}
                    title={`${l.name}: ${l.count} repos (${l.percentage}%)`}
                  ></div>
                ))}
              </div>
              <div className="lang-legend-row">
                {languages.slice(0, 5).map((l, i) => (
                  <div key={i} className="lang-legend-item">
                    <span className={`lang-bullet ${l.name.toLowerCase()}`}></span>
                    <span className="lang-text">{l.name} ({l.percentage}%)</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Repositories Grid */}
        <div className="repos-grid">
          {repos.slice(0, 6).map((repo, idx) => (
            <GithubCard 
              key={idx}
              title={repo.name}
              description={repo.description}
              language={repo.language}
              stars={repo.stargazers_count}
              forks={repo.forks_count}
              url={repo.html_url}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default Github;