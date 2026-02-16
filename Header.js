import React from 'react'
import {Link} from 'react-router-dom'

function Header() {
  return (
    <div className='banner' id="home">
      <div className='banner_content'>
        <div className='container'>
          <div className='banner_text'>
            <h3>Pizza Delivery</h3>
            <h1>MAESTRO PIZINNI</h1> 
            <p>
              Pizza is a popular Italian dish made with a baked flatbread base 
              topped with sauce, cheese, and various toppings.
            </p>
            <div className='banner_btn'>
              <Link to="/" className='btn btn-smart'>
               DELIVERY NOW
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Header
