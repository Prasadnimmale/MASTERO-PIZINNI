import React, { useState } from "react";
import axios from 'axios';
import '../contact.css'



function Contact() {

    const[data,setData]= useState({
       name:"",
       email:"",
       contact_number:"" 
    })

    const handleChange=(e)=>{
        setData({
            ...data,[e.target.name]:e.target.value
        })
    }

    const handleSubmit=async(e)=>{
        e.preventDefault();
        await axios.post("http://localhost:7000/contact",data)
        alert("contact details submitted");
        setData({
            name:"",
            email:"",
            contact_number:""
        })
    }
  return (
    <div className="contact-page">
      <div className="contact-container">
        
        <h1>Contact Us</h1>

        <form  onSubmit={handleSubmit}className="contact-form">
          <div className="form-group">
            <label>Name</label>
            <input name="name" value= {data.name} onChange={handleChange} placeholder="Enter your name" />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input name="email"  value={data.email} onChange={handleChange} placeholder="Enter your email" />
          </div>

          <div className="form-group">
            <label>Contact Number</label>
            <input name="contact_number" value={data.contact_number} onChange={handleChange} placeholder="Enter your phone number" />
          </div>

          <button type="submit" className="contact-btn">
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}

export default Contact;
