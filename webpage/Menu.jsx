import React from 'react'
import style from './menu.module.css';

const Menu = () => {
  return (
   <>
   <section id={style.back}>
    <h2>Menu</h2>
    <p>Starters</p>
   <section id={style.one}>
    <div id={style.one1}>
      <h3>★ Soup of the Day</h3>
      <p>Aromatic chicken soup infused with black pepper, ginger, and garlic. Bold, warming, and spiced with South Indian soul.</p>
      <h4>$9.99</h4>
    </div>
    <div id={style.one1}>
      <h3>Bread with Olive Oil & Balsamic Dip</h3>
      <p> Warm artisan bread served with a classic dip of extra virgin olive oil and aged balsamic vinegar. A simple, elegant pairing that’s rich, tangy, and irresistibly smooth.</p>
      <h6>Wheat</h6>
      <h4>$9.99</h4>
    </div>
    <div id={style.one1}>
      <h3>Organic Spinach Salad</h3>
      <p>Fresh organic spinach tossed with cherry tomatoes, toasted seeds, and a light lemon vinaigrette. Crisp, clean, and naturally nourishing with every bite.</p>
      <h6>Vegan</h6>
      <h4>$9.99</h4>
    </div>
   </section>
    <section id={style.one}>
    <div id={style.one1}>
      <h3>Roasted Vegetables</h3>
      <p>Oven-roasted seasonal vegetables tossed with garlic, rosemary, and smoked paprika.and fully rustic flavor in every bite.</p>
      <h6>Vegan</h6>
      <h4>$10.99</h4>
    </div>
    <div id={style.one1}>
      <h3>Smoked Salmon Toasts</h3>
      <p> Toasted sourdough topped with smoked salmon, dill cream cheese, and capers. Silky, tangy, and herbaceous with a bright citrus finish and irresistibly smooth in every bite.</p>
      <h4>$14.99</h4>
    </div>
    <div id={style.one1}>
      <h3>Crispy Calamari</h3>
      <p>Lightly breaded calamari rings flash-fried to golden perfection, served with lemon and spiced aioli. Crispy, tender, and irresistibly savory in every bite.</p>
      <h6>Vegan</h6>
      <h4>$11.99</h4>
    </div>
   </section>
    <br /><h1>Main Course</h1>
    <section id={style.one}>
    <div id={style.one1}>
      <h3>Pumpkin Ravioli</h3>
      <p>Slow-simmered lamb broth infused with fennel, cumin, and coriander. Deep, soothing, and layered with South Indian soul.</p>
      <h4>$20.99</h4>
    </div>
    <div id={style.one1}>
      <h3>Four-Onion Tart</h3>
      <p>Caramelized layers of sweet, red, white, and spring onions baked into a flaky pastry shell. Rich, mellow, and deeply savory with every bite.</p>
       <h6>Vegan</h6>
      <h4>$18.99</h4>
    </div>
    <div id={style.one1}>
      <h3>Moules Mariniere</h3>
      <p>Tender baby kale tossed with sun-dried cranberries, roasted almonds, and a maple-balsamic glaze. Bright, earthy, and deeply satisfying with every bite.</p>
      <h6>Vegan</h6>
      <h4>$16.99</h4>
    </div>
   </section>
   <section id={style.one}>
    <div id={style.one1}>
      <h3>Rosemary Chicken</h3>
      <p>Slow-simmered lentil stew infused with turmeric, curry leaves, and crushed pepper. Earthy, nourishing,on layered with soul on.</p>
      <h4>$20.99</h4>
    </div>
    <div id={style.one1}>
      <h3>Salmon in Black Butter</h3>
      <p> Toasted sourdough slices served with a rustic blend of cold-pressed olive oil and sun-aged balsamic vinegar. A timeless, tangy, and smooth.</p>
      <h4>$19.99</h4>
    </div>
    <div id={style.one1}>
      <h3>Melina’s Burger</h3>
      <p>Fresh baby arugula tossed with sliced strawberries, candied pecans, and a sweet raspberry vinaigrette. Bright, juicy, and naturally refreshing with every bite.</p>
      <h4>$13.99</h4>
    </div>
   </section>
    <section id={style.two}>
    <div id={style.one4}>
      <h3>Mon - Fri: 11am - 10pm</h3>
      <h3>Sat - Sun: 11am - 12am</h3>
    </div>
    <div id={style.one2}>
      <h3>500 Terry Francine Street</h3>
        <h3>San Fransisco, CA  94158</h3>      
    </div>
    <div id={style.one3}>
      <h3>Follow Us</h3>
      </div>
      <div id={style.img}>
      <img src="https://static.wixstatic.com/media/01ab6619093f45388d66736ec22e5885.png/v1/fill/w_42,h_42,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/01ab6619093f45388d66736ec22e5885.png" alt="" />
               <img src="https://static.wixstatic.com/media/23fd2a2be53141ed810f4d3dcdcd01fa.png/v1/fill/w_42,h_42,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/23fd2a2be53141ed810f4d3dcdcd01fa.png" alt="" />
               <img src="https://static.wixstatic.com/media/81af6121f84c41a5b4391d7d37fce12a.png/v1/fill/w_42,h_42,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/81af6121f84c41a5b4391d7d37fce12a.png" alt="" />
    </div>
   </section>
   <h4>© 2035 by Melina. Powered and secured by karthik</h4> 
   </section>


          
   
   </>
  )
}

export default Menu
