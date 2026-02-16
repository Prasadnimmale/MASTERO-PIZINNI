import React from 'react'
import { Link } from 'react-router-dom';
import pizza from '../img/image-3.jpg';

function Menu() {
  return (
    <div className='about'>
        <div className='container'>
                    <div className='row'>
                          
                        <div className='col-6'>
                            <div className='about_img'>
                                <img src={pizza} alt='pizza'/>
                            </div>
                        </div>

                        <div className='col-6 p-25'>
                            <h3>The Pizza Menu</h3>
                            <h1>CHICAGO THIN CRUST</h1>
                           <p>Our pizza is crafted with fresh ingredients and baked to perfection.
                           The crispy golden crust, rich tomato sauce, and generous layers of melted cheese create an unforgettable taste experience.
                           </p>
                           <div className='about_btn'>
                           <Link to="/" className='btn btn-smart'>
                            VIEW MORE
                          </Link>
                          </div>
                          </div>
                    </div>
                </div>
    </div>
  )
}

export default Menu