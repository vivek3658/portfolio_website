import React from 'react'
import '../App.css'

const Hero = () => {
    
  return (
    <div className='hero-section'>
        <div className='profile-image'></div>
        <h3 className='profile-name'>Vivek Makwana</h3>
        <p className='profile-info'>Aspiring to Be a Software Engneer At Big Tech MNCs</p>
        <p className='profile-info'>Integrated Master of Science in Computer Applications & Information Technology</p>
        <p className='profile-info'>K S School of BM & IT</p>
        <p className='profile-info'>vivekmakwana9408@gmail.com</p>
        <p className='profile-info'>Ahmedabad,India</p>
        <br />
        <span className='profile-tags s1'>Java</span>
        <span className='profile-tags s2'>ReactJS</span>
        <span className='profile-tags s3'>ExpressJS</span>
        <span className='profile-tags s4'>NodeJS</span>
        <p className='gap'>    </p>
        <span className='profile-tags s5'>MongoDB</span>
        <p className='profile-endline'>A Self Taught Learner</p>
    </div>
  )
}

export default Hero