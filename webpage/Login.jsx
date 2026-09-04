import React from 'react';
import style from './login.module.css';

const Login = () => {
  return (
    <>
      <section id={style.container}>
        <section id={style.container2}>
         <div id={style.left}>
         <h1>Welcome back!</h1>
        <h5>Enter your personal details to use all of site</h5>
        <p id={style.h52}>features</p>
      <a href="/">
      <button id={style.but1}>Sign-In</button>
      </a>
      </div>
       <h1 id={style.top}>Create Account</h1>
      <h5 id={style.top1}>or use your email for registration</h5>
       <form action="/">
  <div>
    <a href="#"><img id={style.i1} src="https://cdn-icons-png.flaticon.com/128/2504/2504914.png" alt="Facebook" /></a>
    <a href="#"><img id={style.i2} src="https://cdn-icons-png.flaticon.com/128/1312/1312139.png" alt="Instagram" /></a>
    <a href="#"><img id={style.i3} src="https://cdn-icons-png.flaticon.com/128/2111/2111432.png" alt="LinkedIn" /></a>
    <a href="#"><img id={style.i4} src="https://cdn-icons-png.flaticon.com/128/2504/2504923.png" alt="Twitter" /></a>
  </div>
  <input type="text" id={style.name}placeholder="Name" required />
  <input type="email" id={style.email}placeholder="Email" required />
  <input type="password" id={style.password} placeholder="Password" required />
  <a href="/">
  <button id={style.but} type="submit">Sign-up</button>
  </a>
</form>
        </section>
      </section>
    </>
  );
};

export default Login;