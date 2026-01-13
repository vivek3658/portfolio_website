import React from 'react'
import '../App.css'

const Social = () => {
  return (
    <div className='social-section'>
        <div className='social-header'>
          <img src="https://i.pinimg.com/736x/49/32/80/49328097f84b5b6d80ffe0c104e4f429.jpg" alt="" className='social-logo'/>
          <h3>Social & Others</h3>
        </div>
        <div className='social-main'>
          <h4>Social</h4>
          <div className='social'>
            <a href="https://github.com/vivek3658/" target='_blank' className='social-button github'>Github</a>
            <a href="https://www.linkedin.com/in/vivekmakwana3/" target='_blank' className='social-button linkedin'>Linkedin</a>
            <a href="https://x.com/VivekMakwana369" target='_blank' className='social-button x'>X</a>
          </div>
            <h4>Others</h4>
          <div className='others'>
           <a href="" className='other-button resume'>Resume</a>
          </div>
        </div>
    </div>
  )
}

export default Social