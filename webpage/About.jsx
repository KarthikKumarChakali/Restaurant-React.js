import React from 'react'
import style from './about.module.css';

const About = () => {
  return (
    <>
   
        <div id={style.two}>
            <h3>Our Story</h3>
            <p>Founded in 1994, Melina began as a small family-run eatery.</p>
            <p>We've grown into a trusted spot blending tradition with fresh ideas.</p>
            <p>Today, we welcome you with warm service and soulful food.</p>
        </div>
        <div id={style.one}>

        </div>
        <div id={style.three}>
            <h3>In the Kitchen </h3>
            <p>Our kitchen blends traditional recipes with modern techniques to create bold, memorable flavors. <br /> <br />
           --------- Every dish begins with fresh, locally sourced ingredients and a deep respect for craft.--------- <br /><br />
            From prep to plating, we cook with heart — welcoming you to taste the passion behind every bite.
            </p>
        </div>
        <section id={style.img}>
        </section>
        <div id={style.four}>
            <h1>Mon - Fri: 11am - 10pm</h1>
            <h2>Sat - Sun: 11am - 12am</h2>
            <h3>500 Terry Francine Street</h3>
            <h4>San Francisco, CA 94158</h4>
            <h5>Follow Us</h5>
           </div>
           <div id={style.foot}>
             <a href="https://x.com/KARTHIK57191" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
               <img src="https://static.wixstatic.com/media/01ab6619093f45388d66736ec22e5885.png/v1/fill/w_42,h_42,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/01ab6619093f45388d66736ec22e5885.png" alt="Twitter" />
             </a>
             <a href="https://www.facebook.com/karthikkumar.karthi.3975" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
               <img src="https://static.wixstatic.com/media/23fd2a2be53141ed810f4d3dcdcd01fa.png/v1/fill/w_42,h_42,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/23fd2a2be53141ed810f4d3dcdcd01fa.png" alt="Facebook" />
             </a>
             <a href="https://www.instagram.com/this_is_mr.karthi/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
               <img src="https://static.wixstatic.com/media/81af6121f84c41a5b4391d7d37fce12a.png/v1/fill/w_42,h_42,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/81af6121f84c41a5b4391d7d37fce12a.png" alt="Instagram" />
             </a>
        </div>
        <p id={style.p1}>© 2035 by Melina. Powered and secured by karthik</p>
    </>
  )
}

export default About
