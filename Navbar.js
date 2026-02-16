import React from 'react'
import {Link} from 'react-router-dom'
import logo from '../img/logo.jpg';


function Navbar() {
  return (
     <nav className="navbar">
            <div className="navbar_text">
              <div className="logo">
                <img src={logo} alt="logo" />
              </div>
    
              <ul className="navbar_ul">
                <li><Link to="/">Home</Link></li>
                <li><Link to="/about">About</Link></li>
                <li><Link to="/">Shop</Link></li>
                <li><Link to="/">Menu</Link></li>
                <li><Link to="/contact">Contact</Link></li>

              </ul>
            </div>
          </nav>
  )
}

export default Navbar