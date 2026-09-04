import React from 'react'
import sty from"./order.module.css";
import { Link } from 'react-router-dom';

const Order = () => {
  return (
   <>
   <section id={sty.section}>
   <div className={sty.img}>
   </div>
   <div className={sty.text}>
    <h1>Order Online</h1>
    <p>You can order online! Browse our menu items and choose what you’d like to order from us.</p>
    <a href="">Accepting Orders</a>
    <h6></h6>
    <form action="" id={sty.form}>
      <label htmlFor="">Menu</label>
      <select name="" id={sty.set}>
        <option value="">Select Food Item</option>
        <option value="">Soup of the Day  $9.99</option>
        <option value="">Bread with Olive Oil&Balsamic Dip  $9.99</option>
        <option value="">Organic Spinach Salad  $9.99</option>
        <option value="">Roasted Vegitables  10.99</option>
        <option value="">Smoked Salmon Toasts  $14.99</option>
        <option value="">Crispy Calamari  $11.99</option>
        <option value="">Pumpkin Ravioli  $20.99</option>
        <option value="">Four-Onion Tart  $18.99</option>
        <option value="">Moules Mariniere  $16.99</option>
        <option value="">Rosemary Chicken  $20.99</option>
        <option value="">Salmon in Black Butter  $19.99</option>
        <option value="">Melina's Burger  $13.99</option>
      </select>
    </form>
     <p to="">
        <button>Pickup</button>
      </p>
      <button>Delivery</button>
      <h2>Pickup Time: Up to 30 minutes</h2>
      <h3>Change Pickup Time</h3>
      <form action="" id={sty.on}>
        <label htmlFor="">Set Pickup Time</label>
        <input type="time" name="" id="" />
      </form>
      <h4>Pickup Address: San Francisco, CA</h4>
      <h5>THANK YOU!</h5>
      <marquee behavior="" direction="">Melina's Food with Flavoured love</marquee>
   </div>
   </section>
   </>
  )
}

export default Order
