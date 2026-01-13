import React from 'react'
import '../App.css'
import ProjectCard from './ProjectCard.jsx'
 const projects = [
    {
      "count":1,
      "name":"Recipe Hub Website",
      "link":"https://recipehub369.netlify.app",
      "image":"https://i.pinimg.com/1200x/6b/65/41/6b6541cf791ecf8680de60f51e44e95f.jpg",
      "description":"simplle HTML,CSS,JS project of first year build a recipe fetcher website"
    },
    { "count":2,
      "name":"Portfolio Project",
      "link":"https://vivekmakwana.netlify.app",
      "image":"https://i.pinimg.com/736x/f3/6a/ab/f36aab315cf2c175997b22e4b8d05fae.jpg",
      "description":"Builded my own portfolio website using react"
    }
  ];

const Projects = () => {
 
  return (
    <div className='projects-section'>
      <div className='projects-header'>
        <img src="https://i.pinimg.com/736x/bd/10/bd/bd10bd50581d0957ea3b8097b3a9b8cb.jpg" alt="" className='projects-logo'/>
        <h2 className='projects-name'>Projects</h2>

      </div>
        <div className='projects'>
          {projects.map((projects)=>(
            <ProjectCard key={projects.count} name={projects.name} link={projects.link} image={projects.image} description={projects.description} />
          ))}
        </div>
    </div>

  )
}

export default Projects