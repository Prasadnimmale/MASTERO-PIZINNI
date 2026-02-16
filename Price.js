import React from 'react'
import pizza1 from '../img/piz-1.jpg';
import pizza2 from '../img/piz-2.jpg';
import pizza3 from '../img/piz-3.jpg';
import pizza4 from '../img/piz-4.jfif';
import pizza5 from '../img/piz-5.jpg';
import pizza6 from '../img/piz-6.jpg';





function Price() {
  return (
    <div className='prices'>
        <div className='container'>
            <div className='row'>
                <div className='col-4'>
                    <div className='price'>
                        <div className='price_img'>
                            <img src={pizza1} alt='img1'/>
                        </div>
                        <h1 className='price_heading'>
                            Pizza Margeritta
                        </h1>
                        <p className='price_text'>
                        Originating from Naples, it is traditionally made with a thin, crispy crust topped with fresh tomato sauce,
                        creamy mozzarella cheese, fragrant basil leaves, a drizzle of olive oil, and a pinch of salt.
                        </p>

                        <p className='price_rs'>$50.00</p>
                    </div>
                </div>

                <div className='col-4'>
                    <div className='price'>
                        <div className='price_img'>
                            <img src={pizza2} alt='img2'/>
                        </div>
                        <h1 className='price_heading'>
                            Beer Pizza Crust
                        </h1>
                        <p className='price_text'>
                        Beer pizza crust is a soft and flavorful crust made by adding beer to the dough, 
                        which enhances its taste and creates a light, airy texture with a slightly crisp finish.
                        The yeast in the beer helps the dough rise naturally, giving it a rich aroma and a unique depth of flavor.
                        </p>

                        <p className='price_rs'>$25.00</p>
                    </div>
                </div>

                <div className='col-4'>
                    <div className='price'>
                        <div className='price_img'>
                            <img src={pizza3} alt='img3'/>
                        </div>
                        <h1 className='price_heading'>
                            Pizza Biscuit Bake
                        </h1>
                        <p className='price_text'>
                        Pizza biscuit bake is a delicious and comforting dish made with soft, 
                        fluffy biscuit dough baked together with pizza sauce, melted cheese, and flavorful toppings,
                         creating a golden, cheesy, and perfectly layered treat.
                        </p>

                        <p className='price_rs'>$150.00</p>
                    </div>
                </div>

                <div className='col-4'>
                    <div className='price'>
                        <div className='price_img'>
                            <img src={pizza4} alt='img4'/>
                        </div>
                        <h1 className='price_heading'>
                            Pizza Prosciutto
                        </h1>
                        <p className='price_text'>
                        Pizza Prosciutto is a flavorful Italian pizza topped with rich tomato sauce, melted mozzarella cheese,
                         and thin slices of delicate prosciutto, 
                        offering a perfect balance of savory, salty, and slightly sweet flavors in every bite.
                        </p>

                        <p className='price_rs'>$100.00</p>
                    </div>
                </div>

                <div className='col-4'>
                    <div className='price'>
                        <div className='price_img'>
                            <img src={pizza5} alt='img5'/>
                        </div>
                        <h1 className='price_heading'>
                            Crazy Crust Pizza
                        </h1>
                        <p className='price_text'>
                        Crazy Crust pizza is a unique and fun twist on traditional pizza, featuring a thick, buttery,
                         and slightly crispy crust that bakes up around the toppings,
                         creating a soft inside with golden, crunchy edges and bold, comforting flavor in every bite.
                        </p>

                        <p className='price_rs'>$22.00</p>
                    </div>
                </div>

                <div className='col-4'>
                    <div className='price'>
                        <div className='price_img'>
                            <img src={pizza6} alt='img6'/>
                        </div>
                        <h1 className='price_heading'>
                            Low Carb Pizza
                        </h1>
                        <p className='price_text'>
                        Low carb pizza is a healthier alternative to traditional pizza, made with a crust using ingredients like almond flour,
                         cauliflower, or cheese, resulting in a light, 
                        flavorful base that’s lower in carbohydrates while still delivering a satisfying, cheesy, and delicious taste.</p>

                        <p className='price_rs'>$80.00</p>
                    </div>
                </div>

                
            </div>
        </div>

    </div>
  )
}

export default Price