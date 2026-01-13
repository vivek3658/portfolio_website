import React from 'react'
import './App.css'
import Hero from './components/Hero.jsx'
import Github from './components/Github.jsx'
import Leetcode from './components/Leetcode.jsx'
import Email from './components/Email.jsx'
import Projects from './components/Projects.jsx'
import Skills from './components/Skills.jsx'
import About from './components/About.jsx'
import Social from './components/Social.jsx'

const App = () => {
  return (
    <div className='portfolio'>
      <Hero />
      <Github />
      <Skills />
      <About />
      <Projects />
      <Social />
      <Leetcode />
      <Email />
    </div>
  )
}

export default App