import React, { useState } from 'react'
import '../App.css'

const Email = () => {
  const [formData,setFormData] = useState({
    email:"",
    subject:"",
    description:""
  });
  const handleChange = (e) =>{
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }
  const handleSubmit = async (e) =>{
    e.preventDefault();
    const { email ,subject,description} = formData;
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      email
    )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(description)}`;

    window.open(gmailUrl, "_blank");
  };
    

  const handleReset = ()=>{
      setFormData({
          email:"",
          subject:"",
          description:""
      });
    }
  return (
    <div className='email-section'>
        <img src="https://i.pinimg.com/1200x/88/e1/4c/88e14cc7e7fcbb0e0e09de26cec86c61.jpg" alt="" className='email-logo'/>
        <h1>Contact Me</h1>
        <form className='email-form' onSubmit={handleSubmit}>
          <label>Enter Email Id</label>
          <input type="email" name="email" value={formData.email} onChange={handleChange} className='input' required/>
          <label htmlFor="subject">Enter Your Subject</label>
          <input type="text" name="subject" value={formData.subject} onChange={handleChange} className='input' required/>
          <label htmlFor="mail">Write Here</label>
          <textarea type="text" className='input mail' name='description' value={formData.description} onChange={handleChange} required></textarea>
          <button type="reset" className='button-reset' onClick={handleReset}>Clear</button>
          <button type="submit" className='button-submit'>Send Mail</button>
        </form>
    </div>
  )
}

export default Email