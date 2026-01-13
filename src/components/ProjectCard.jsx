import React from 'react'
import '../App.css'


const ProjectCard = ({name,link,image,description}) => {
  return (
    <div className='project-card'>
        <img src={image} alt="" className='projects-image'/>
        <h4 className='projects-name'>{name}</h4>
        <p className='projects-description'>{description}</p>
        <a href={link} className='projects-button'>Live Link</a>
    </div>
  )
}

export default ProjectCard