import React from 'react'
import '../App.css'
const skills = [
  {
    skill: "Java",
    description: "Solving Data Structures and Algorithms problems on LeetCode using Java"
  },
  {
    skill: "ReactJS",
    description: "Building responsive and component-based frontend applications"
  },
  {
    skill: "NodeJS",
    description: "Server-side development using Node.js for scalable applications"
  },
  {
    skill: "ExpressJS",
    description: "Creating RESTful APIs and backend services"
  },
  {
    skill: "MongoDB",
    description: "Working with NoSQL databases and schema design"
  },
  {
    skill: "MERN Stack",
    description: "End-to-end web development using MongoDB, Express, React, and Node.js"
  },
  {
    skill: "Git",
    description: "Version control, branching, and collaboration using Git"
  },
  {
    skill: "GitHub",
    description: "Hosting repositories, managing projects, and collaboration"
  }
];


const Skills = () => {
  return (
    <div className='skills-section'>
      <div className='skills-header'>

        <img src="https://i.pinimg.com/736x/3a/30/04/3a3004eea3d936844acf06e1cc9fa2b4.jpg" alt="" className='skills-logo'/>
        <h3>Skills</h3>
      </div>
        {skills.map(skills =>(
          <div className='skills-card'>
          <h3>{skills.skill}</h3>
          <p>{skills.description}</p>
          </div>
        ))}
    </div>
  )
}

export default Skills