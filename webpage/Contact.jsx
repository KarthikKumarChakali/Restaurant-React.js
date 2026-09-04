import React from 'react'
import style from "./contact.module.css";

const Contact = () => {
  return (
    <>
    <div id={style.frame}>
    <iframe src="https://www.google.com/maps/embed?pb=!1m16!1m12!1m3!1d3844.499732591882!2d-122.38991466563503!3d37.77240845630379!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!2m1!1s500%20terry%20francine%20street%20san%20francisco%20ca%2094158!5e0!3m2!1sen!2sin!4v1761907322600!5m2!1sen!2sin" width="94.5%" height="450"></iframe>
    </div>
    <div div id={style.four}>
                <h1>Mon - Fri: 11am - 10pm</h1>
                <h2>Sat - Sun: 11am - 12am</h2>
                <h3>500 Terry Francine Street</h3>
                <h4>San Fransisco, CA  94158</h4>
                <h5>Follow Us</h5>
               </div>
               <div id={style.foot}>
                 <img src="https://static.wixstatic.com/media/01ab6619093f45388d66736ec22e5885.png/v1/fill/w_42,h_42,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/01ab6619093f45388d66736ec22e5885.png" alt="" />
                <img src="https://static.wixstatic.com/media/23fd2a2be53141ed810f4d3dcdcd01fa.png/v1/fill/w_42,h_42,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/23fd2a2be53141ed810f4d3dcdcd01fa.png" alt="" />
                <img src="https://static.wixstatic.com/media/81af6121f84c41a5b4391d7d37fce12a.png/v1/fill/w_42,h_42,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/81af6121f84c41a5b4391d7d37fce12a.png" alt="" />
            </div>
              <p id={style.p1}>© 2035 by Melina. Powered and secured by karthik</p>
    </>
  )
}

export default Contact
