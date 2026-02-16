import React from 'react'
import { Link } from 'react-router-dom'


function Shop() {
  return (
    <div className='shop'>
        <div className='container'>
            <div className='shop_text'>
                <div>
                    <h1>Free Delivery With 
                        PIZZA OF THE DAY
                         only 8.99 USD</h1>
                    <div className='shop_btn'>
                      <Link to="/" className='btn btn-smart'>
                      SHOP NOW
                     </Link>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Shop