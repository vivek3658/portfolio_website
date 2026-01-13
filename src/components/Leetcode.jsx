import React, { useEffect, useState } from 'react'
import '../App.css'


const Leetcode = () => {
  return (
    <div className='leetcode-section'>
        <img src="https://i.pinimg.com/736x/70/e5/8d/70e58d25d404c1ca60b24b2c165eb048.jpg" alt="" className='leetcode-logo'/>
        <div className='leetcode-main'>

        <div className='diff-section'>
        <h3 className='leetcode-diff easy'>Easy</h3>
        <h2 className='count easy'>11</h2>
        </div>
        <div className='diff-section'>
        <h3 className='leetcode-diff medium'>Medium</h3>
        <h2 className='count medium'>6</h2>
        </div>
        <div className='diff-section'>
        <h3 className='leetcode-diff hard'>Hard</h3>
        <h2 className='count hard'>0</h2>
        </div>
        </div>
    </div>
  )
}

export default Leetcode