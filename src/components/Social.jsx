import React from 'react';
import { ExternalLink } from 'lucide-react';
import { GithubIcon, LinkedinIcon, LeetcodeIcon, XTwitterIcon } from './Icons';

const Social = ({ onOpenResume }) => {
  const socials = [
    {
      name: "GitHub",
      handle: "@vivek3658",
      sub: "28+ Public Repositories",
      icon: <GithubIcon size={20} />,
      url: "https://github.com/vivek3658",
      colorClass: "social-github"
    },
    {
      name: "LinkedIn",
      handle: "vivekmakwana3",
      sub: "Professional Network",
      icon: <LinkedinIcon size={20} />,
      url: "https://www.linkedin.com/in/vivekmakwana3/",
      colorClass: "social-linkedin"
    },
    {
      name: "LeetCode",
      handle: "vivek3658",
      sub: "95+ Solved (Java)",
      icon: <LeetcodeIcon size={20} />,
      url: "https://leetcode.com/u/vivek3658/",
      colorClass: "social-leetcode"
    },
    {
      name: "X (Twitter)",
      handle: "@VivekMakwana369",
      sub: "Tech Thoughts & Updates",
      icon: <XTwitterIcon size={20} />,
      url: "https://x.com/VivekMakwana369",
      colorClass: "social-x"
    }
  ];

  return (
    <div className="social-cards-wrapper">
      <div className="social-cards-grid">
        {socials.map((item, idx) => (
          <a
            key={idx}
            href={item.url}
            target="_blank"
            rel="noreferrer"
            className={`social-platform-card ${item.colorClass}`}
          >
            <div className="platform-icon-wrap">{item.icon}</div>
            <div className="platform-details">
              <div className="platform-name-row">
                <span className="platform-name">{item.name}</span>
                <ExternalLink size={13} className="platform-arrow" />
              </div>
              <span className="platform-handle">{item.handle}</span>
              <span className="platform-sub">{item.sub}</span>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
};

export default Social;