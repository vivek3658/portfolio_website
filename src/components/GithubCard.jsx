import React from 'react'
import '../App.css'

const GithubCard = ({title,description,extra}) => {
  return (
    <div className='github-info card'>
        <div className='other-info'>
        <a href='https://github.com/vivek3658/' style={{
            fontFamily:"Lucida Sans",
            fontWeight:"bolder",
            textDecoration:"none"
        }}>{title}</a>
        {extra && <small>{extra}</small>}
        </div>
        <p>{description || "No Description"}</p>
    </div>
  )
}

export default GithubCard