import React from 'react'
import './App.css'
import Hero from './components/Hero'
import Github from './components/Github'
import Leetcode from './components/Leetcode'
import Email from './components/Email'
import Projects from './components/Projects'
import Skills from './components/Skills'
import About from './components/About'
import Social from './components/Social'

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