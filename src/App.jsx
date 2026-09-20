import React, { useState, useEffect } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StatsBar from './components/StatsBar';
import ArchitectureSpotlight from './components/ArchitectureSpotlight';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Leetcode from './components/Leetcode';
import Github from './components/Github';
import About from './components/About';
import Email from './components/Email';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';

const App = () => {
  // Light theme by default (as explicitly requested by user)
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('vivek_portfolio_theme') || 'light';
  });

  const [isResumeOpen, setIsResumeOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('vivek_portfolio_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <div className="portfolio-app-root">
      {/* Top Glassmorphic Navigation */}
      <Navbar 
        theme={theme} 
        toggleTheme={toggleTheme} 
        onOpenResume={() => setIsResumeOpen(true)} 
      />

      {/* Main Content Stream */}
      <main className="main-content">
        {/* Hero Introduction */}
        <Hero onOpenResume={() => setIsResumeOpen(true)} />

        {/* Impactful Live Metrics Bar */}
        <StatsBar />

        {/* Flagship Distributed Architecture Deep-Dive (NovelForge) */}
        <ArchitectureSpotlight />

        {/* Featured Projects Grid */}
        <Projects />

        {/* Technical Skills & Capabilities Matrix */}
        <Skills />

        {/* LeetCode & DSA Problem Solving Engine */}
        <Leetcode />

        {/* GitHub Repositories & Open Source Activity */}
        <Github />

        {/* Background & Education (Integrated M.Sc. CA&IT, CGPA 7.54) */}
        <About />

        {/* Integrated Backend Contact System */}
        <Email />
      </main>

      {/* Professional Tech Footer */}
      <Footer />

      {/* Printable / Interactive Resume Modal */}
      <ResumeModal 
        isOpen={isResumeOpen} 
        onClose={() => setIsResumeOpen(false)} 
      />
    </div>
  );
};

export default App;