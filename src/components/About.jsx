import React from 'react'
import '../App.css'

const About = () => {
  return (
    <div className='about-section'>
      <div className='about-header'>
        <img src="https://i.pinimg.com/736x/5e/d6/39/5ed63905c998c5c3cd29f2ab3890ee2e.jpg" alt="" className='about-logo'/>
        <h3>About</h3>
      </div>
      <p className='about-paragraph'>
        I’m a college student and aspiring software engineer focused on <br />
        building strong fundamentals in data structures, <br />
        algorithms, and full-stack development. I enjoy turning <br />
        ideas into clean, functional web applications and continuously <br />
        improving my problem-solving skills through consistent practice. <br />
        <br />
        Currently, I work with the MERN stack and spend time solving coding <br />
        problems, building real projects, and learning how production-level <br /> 
        systems are designed. I believe in steady progress over shortcuts <br /> 
        and aim to grow into an engineer who writes clear, reliable, and <br />
        scalable code. <br />
        <br />
        I’m driven by long-term goals, disciplined habits, and a mindset of <br />
        continuous learning.</p>
    </div>
  )
}

export default About