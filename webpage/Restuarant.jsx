import React from 'react'
import { Link } from 'react-router-dom'
import { BrowserRouter, Routes, Route,} from 'react-router-dom';
import About from './About';
import Menu from './Menu';
import Order from "./Order";
import Table from './Table';
import Contact from './Contact';
import Login from './Login';

const Restuarant = () => {
  return (
    <>
    <section id='nav'>
        <div className='a'>
       <Link to="/">Melina</Link>
       </div>
       <article id='nav2'>
       <Link to="/About">About</Link>
       <Link to="/Menu">Menu</Link>
       <Link to="/Order">Order Online</Link>
       <Link to="/Table">Book a Table</Link>
       <Link to="/Contact">Contact</Link>
       <Link to="/Login">Log In</Link>
       <Link to="/Cart">
       {/* <img className='cart' src="https://cdn-icons-png.flaticon.com/128/3737/3737151.png" alt="" /> */}
       </Link>
       </article>
    </section>
    <Routes>
        <Route
          path="/"
          element={
            <>
    <section className='sidenav'>
    </section>
        <h2 className='side'>Welcome </h2>
        <div className='p1'>
        <p>Welcome to a place where flavor meets comfort.</p>
        <p>-Every dish tells a story, and yours begins here.-</p>
        <p>----------------Come hungry, leave happy.----------------</p> 
       <Link to="/Order"><button className='button'>Order Online</button></Link>
        </div>
        <div className='footer'>
            <div className='div0'>
            <p>Mon - Fri: 11am - 10pm</p>
            <p>Sat - Sun: 11am - 12am</p>
            </div>
            <div className='div1'>
            <p>500 Terry Francine Street</p>
            <p>San Fransisco, CA  94158</p>
            </div><br />
            <div className='div2'>
            <p>Follow Us</p>
            <a href="https://x.com/KARTHIK57191" target="_blank" rel="noopener noreferrer">
            <img src="https://static.wixstatic.com/media/01ab6619093f45388d66736ec22e5885.png/v1/fill/w_42,h_42,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/01ab6619093f45388d66736ec22e5885.png" 
            alt="Twitter" 
            style={{
         width:'25px',
        height: '25px',
        cursor: 'pointer',
        }} 
            />
            </a>
            <a href="https://www.facebook.com/karthikkumar.karthi.3975" target="_blank" rel="noopener noreferrer">
           <img src="https://static.wixstatic.com/media/23fd2a2be53141ed810f4d3dcdcd01fa.png/v1/fill/w_42,h_42,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/23fd2a2be53141ed810f4d3dcdcd01fa.png" 
           alt="Facebook"
           style={{
         width:'25px',
        height: '25px',
        cursor: 'pointer',
        }} 
           />
           </a>
<a href="https://www.instagram.com/this_is_mr.karthi/" target="_blank" rel="noopener noreferrer">
  <img
    src="https://static.wixstatic.com/media/81af6121f84c41a5b4391d7d37fce12a.png/v1/fill/w_42,h_42,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/81af6121f84c41a5b4391d7d37fce12a.png"
    alt="Instagram"
    style={{
       width:'25px',
    height: '25px',
    cursor: 'pointer',
    }}
  />
</a>            </div>
        </div>
         <p className='end'>© 2035 by Melina. Powered and secured by karthik</p>
    </>
    }
        />
        {/* This makes Restaurant load by default */}
        <Route path="/About" element={<About />} />
        <Route path="/Menu" element={<Menu />} />
        <Route path='/Order' element={<Order/>}/>
        <Route path='/Table' element={<Table/>}/>
        <Route path='/Contact' element={<Contact/>}/>
        <Route path='/Login' element={<Login/>}/>
      </Routes>
    </>

  )
}

export default Restuarant
