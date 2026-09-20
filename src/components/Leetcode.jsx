import React, { useEffect, useState } from 'react';
import { 
  Code, 
  ExternalLink, 
  CheckCircle2, 
  Flame, 
  Award, 
  TrendingUp, 
  Layers, 
  Terminal,
  Activity,
  Sparkles
} from 'lucide-react';
import { BackendService } from '../services/backendService';

const Leetcode = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    BackendService.getLeetcodeStats('vivek3658')
      .then((data) => {
        if (isMounted) {
          setStats(data);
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

  const total = stats?.totalSolved || 95;
  const easy = stats?.easySolved || 64;
  const medium = stats?.mediumSolved || 29;
  const hard = stats?.hardSolved || 2;

  // Percentage calculations
  const easyPct = Math.round((easy / total) * 100) || 67;
  const medPct = Math.round((medium / total) * 100) || 31;
  const hardPct = Math.round((hard / total) * 100) || 2;

  return (
    <section id="leetcode" className="leetcode-section-wrap">
      <div className="section-container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="section-eyebrow">
            <Code size={16} />
            <span>Problem Solving & Algorithms</span>
          </div>
          <h2 className="section-title">
            LeetCode <span className="title-accent">& DSA Problem Mastery</span>
          </h2>
          <p className="section-subtitle">
            Strengthening core algorithmic foundations through daily practice in Java, focusing on time & space complexity, pattern recognition, and robust edge-case handling.
          </p>
        </div>

        {/* LeetCode Dashboard Card */}
        <div className="leetcode-dashboard">
          
          {/* Header Bar */}
          <div className="leetcode-dash-header">
            <div className="dash-user-info">
              <div className="dash-avatar">
                <Terminal size={22} />
              </div>
              <div>
                <div className="dash-username-row">
                  <h3 className="dash-username">vivek3658</h3>
                  <span className="platform-tag">LeetCode</span>
                  <span className="live-tag">
                    <span className="pulse-dot-small"></span>
                    {stats?.isLive ? 'Live API Synced' : 'Verified Stats'}
                  </span>
                </div>
                <p className="dash-sub">Primary Language: Java · 95+ Problems Solved</p>
              </div>
            </div>

            <a 
              href="https://leetcode.com/u/vivek3658/" 
              target="_blank" 
              rel="noreferrer" 
              className="btn-leetcode-profile"
            >
              <span>View LeetCode Profile</span>
              <ExternalLink size={14} />
            </a>
          </div>

          {/* Core Metrics Grid */}
          <div className="leetcode-metrics-grid">
            
            {/* Total Solved Card */}
            <div className="metric-box total-box">
              <div className="metric-box-title">Total Solved</div>
              <div className="metric-box-num text-gradient-primary">{total}</div>
              <div className="metric-box-foot">
                <span>95+ Problems Solved in Java</span>
              </div>
            </div>

            {/* Easy Card */}
            <div className="metric-box easy-box">
              <div className="difficulty-header">
                <span className="diff-name text-easy">Easy</span>
                <span className="diff-pct">{easyPct}%</span>
              </div>
              <div className="metric-box-num text-easy">{easy}</div>
              <div className="progress-track">
                <div className="progress-bar bar-easy" style={{ width: `${easyPct}%` }}></div>
              </div>
              <div className="metric-box-foot">Core fundamentals & structures</div>
            </div>

            {/* Medium Card */}
            <div className="metric-box medium-box">
              <div className="difficulty-header">
                <span className="diff-name text-medium">Medium</span>
                <span className="diff-pct">{medPct}%</span>
              </div>
              <div className="metric-box-num text-medium">{medium}</div>
              <div className="progress-track">
                <div className="progress-bar bar-medium" style={{ width: `${medPct}%` }}></div>
              </div>
              <div className="metric-box-foot">Pattern applications & optimizations</div>
            </div>

            {/* Hard Card */}
            <div className="metric-box hard-box">
              <div className="difficulty-header">
                <span className="diff-name text-hard">Hard</span>
                <span className="diff-pct">{hardPct}%</span>
              </div>
              <div className="metric-box-num text-hard">{hard}</div>
              <div className="progress-track">
                <div className="progress-bar bar-hard" style={{ width: `${Math.max(hardPct, 5)}%` }}></div>
              </div>
              <div className="metric-box-foot">Advanced constraints</div>
            </div>

          </div>

          {/* Submissions & Key Details Banner */}
          <div className="leetcode-sub-row">
            <div className="sub-stat-item">
              <span className="sub-stat-label">Total Submissions</span>
              <span className="sub-stat-val">252+</span>
            </div>
            <div className="sub-stat-item">
              <span className="sub-stat-label">Accepted Submissions</span>
              <span className="sub-stat-val">144</span>
            </div>
            <div className="sub-stat-item">
              <span className="sub-stat-label">Acceptance Rate</span>
              <span className="sub-stat-val">57.1%</span>
            </div>
            <div className="sub-stat-item">
              <span className="sub-stat-label">Core Language</span>
              <span className="sub-stat-val text-primary">Java</span>
            </div>
          </div>

          {/* Two-Column Bottom Row: Recent Problems & Patterns */}
          <div className="leetcode-dash-columns">
            
            {/* Recent Solved Problems */}
            <div className="dash-col">
              <h4 className="col-heading">
                <Activity size={16} className="text-emerald" />
                <span>Recently Solved Problems (Java)</span>
              </h4>
              <div className="recent-problems-list">
                {(stats?.recentSubmissions || []).map((problem, idx) => (
                  <div key={idx} className="problem-item">
                    <div className="problem-info">
                      <span className="problem-title">{problem.title}</span>
                      <span className="problem-lang">{problem.lang}</span>
                    </div>
                    <span className="problem-status accepted">
                      <CheckCircle2 size={13} />
                      <span>{problem.status}</span>
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* DSA Patterns Mastered */}
            <div className="dash-col">
              <h4 className="col-heading">
                <Layers size={16} className="text-primary" />
                <span>DSA Problem Patterns Practiced</span>
              </h4>
              <div className="patterns-grid">
                {[
                  { name: "Two Pointers & Sliding Window", count: "18+ Problems", desc: "Subarray sums, palindromes, fast/slow runners" },
                  { name: "Arrays & Strings", count: "32+ Problems", desc: "Prefix sums, in-place manipulation, hashing" },
                  { name: "Binary Search", count: "8+ Problems", desc: "Search space reduction, monotonic predicates" },
                  { name: "Recursion & Trees", count: "12+ Problems", desc: "DFS/BFS traversals, path sums, binary trees" },
                  { name: "Sorting & Two Pointers", count: "14+ Problems", desc: "Quickselect, merge intervals, frequency sort" },
                  { name: "Linked Lists, Stacks & Queues", count: "11+ Problems", desc: "Monotonic stacks, cycle detection, reversals" }
                ].map((pattern, idx) => (
                  <div key={idx} className="pattern-badge-card">
                    <div className="pattern-header">
                      <span className="pattern-name">{pattern.name}</span>
                      <span className="pattern-count">{pattern.count}</span>
                    </div>
                    <p className="pattern-desc">{pattern.desc}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Leetcode;