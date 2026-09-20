import React from 'react';
import { Award, Code2, Server, GraduationCap, GitBranch, ShieldCheck } from 'lucide-react';

const StatsBar = () => {
  const stats = [
    {
      icon: <Code2 size={24} className="stat-icon stat-icon-amber" />,
      value: "95+",
      label: "DSA Problems Solved",
      subtext: "Java · Pattern-based"
    },
    {
      icon: <Server size={24} className="stat-icon stat-icon-blue" />,
      value: "5+",
      label: "Microservices Deployed",
      subtext: "Spring Cloud & Eureka"
    },
    {
      icon: <GitBranch size={24} className="stat-icon stat-icon-purple" />,
      value: "28+",
      label: "GitHub Repositories",
      subtext: "Open Source Projects"
    },
    {
      icon: <GraduationCap size={24} className="stat-icon stat-icon-green" />,
      value: "7.54",
      label: "CGPA / 10",
      subtext: "Integrated M.Sc. (CA & IT)"
    }
  ];

  return (
    <section className="stats-bar-section">
      <div className="stats-bar-container">
        {stats.map((stat, index) => (
          <div key={index} className="stat-card">
            <div className="stat-icon-wrap">{stat.icon}</div>
            <div className="stat-details">
              <span className="stat-value">{stat.value}</span>
              <span className="stat-label">{stat.label}</span>
              <span className="stat-subtext">{stat.subtext}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default StatsBar;
