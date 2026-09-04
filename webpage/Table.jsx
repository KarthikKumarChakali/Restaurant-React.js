import React from 'react'
import style from "./table.module.css";

const Table = () => {
  return (
    <>
    <section id={style.tableback}>
      <div>
      <h1>Reserve a Table</h1>
      <p>Select your details and we’ll try to get the best seats for you.</p>
      </div>
      <div>
      <form action="" id='style.form' >
        <div id={style.f}>
      <label htmlFor="" id={style.label}>Party Size: </label>
      <select name="" className={style.opt}>
        <option value="">1 guest</option> 
        <option value="">2 guests</option>
        <option value="">3 guests</option>
        <option value="">4 guests</option>
        <option value="">5 guests</option>
        <option value="">6 guests</option>
      </select>
      </div>
      <div id={style.d}>
      <label htmlFor="" id={style.label}>Date: </label>
      <input type="date"  />
      </div>
      <div id={style.time}>
      <label htmlFor="" id={style.label}>Time: </label>
      <input type="time" name="" id="" />
      </div>
        <select name="" id={style.table}>
          <option value="">Find a Table</option>
          <option value="">1</option>
          <option value="">2</option>
          <option value="">3</option>
          <option value="">4</option>
          <option value="">5</option>
          <option value="">6</option>
        </select>
      </form>
      </div>
    </section>
    <div id={style.fiximg}>
    </div>
    <section className={style.feed}>
      <div id={style.left}>
      <h1>...We would love...</h1>
      <h1>to hear from you</h1><br /><br />
      <p>Tel:123 456 6780</p>
      <p>info@mysite.com</p><br /><br /><br />
      <h5>500 Terry Francine Street</h5>
      <h5>San Fransisco, CA  94158</h5>
      <a href="">
        <img src="https://static.wixstatic.com/media/01ab6619093f45388d66736ec22e5885.png/v1/fill/w_42,h_42,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/01ab6619093f45388d66736ec22e5885.png" alt="" />
        <img src="https://static.wixstatic.com/media/23fd2a2be53141ed810f4d3dcdcd01fa.png/v1/fill/w_42,h_42,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/23fd2a2be53141ed810f4d3dcdcd01fa.png" alt="" />
        <img src="https://static.wixstatic.com/media/81af6121f84c41a5b4391d7d37fce12a.png/v1/fill/w_42,h_42,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/81af6121f84c41a5b4391d7d37fce12a.png" alt="" />
      </a>
      </div>
      <div className={style.right}>
      <form action="">
        <div id={style.first}>
        <label htmlFor="">First Name*</label>
        <input type="text" name="" id=""  required/>
        </div>
        <div id={style.second}>
        <label htmlFor="">Last Name*</label>
        <input type="text" name="" id="" required/>
        </div>
        <div id={style.three}>
        <label htmlFor="">Email*</label>
        <input type="mail" name="" id="" required/>
        </div>
        <div id={style.four}>
        <label htmlFor="">Subject</label>
        <input type="text" name="" id="" />
        </div>
        <div id={style.five}>
          <label htmlFor="">Leave us a Message</label>
          <input type="decs" name="" id="" />
        </div>
        <input type="submit" name="" id="" />
      </form>
      </div>

    </section>
    </>
  )
}

export default Table
