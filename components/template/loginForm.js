"use client"
import {useEffect, useState} from 'react'
import Link from "next/link";
import styles from './signup.module.css'
import { useRouter } from 'next/navigation';

function LoginForm() {
    
    const [email , setEmail]= useState('')
    const [password , setPassword]= useState('')
    const router = useRouter()

    useEffect(()=>{
async function getStatus() {
const res = await fetch('/api/status')
const data = await res.json() 
     data.status === 200 ? router.replace('/dashboard') : null
}
getStatus()
    },[])
const submitHandler =async()=>{
  const res = await fetch('/api/auth/signin' ,{
    method:'POST',
    body:JSON.stringify({
      email,
      password
    }),
    headers:{'Content-Type':'application/json'}
  })
    const data = await res.json()
   
    console.log(data);
    
    if(data.message === 'logged in') {
      router.push('/dashboard')
       router.refresh()
    }
    
    
}

  return (
    <div className={styles.container}>
      <div className={styles.signup_card}>
        <h1>Login</h1>
        <p>login to your adventure.</p>

       
          

          <div className={styles.input_box}>
            <i className="fa-solid fa-envelope"></i>
            <input type="email" placeholder="Email Address" required value={email} onChange={(e)=>setEmail(e.target.value)}/>
          </div>

          <div className={styles.input_box}>
            <i className="fa-solid fa-lock"></i>
            <input type="password" placeholder="Password" required value={password} onChange={(e)=>setPassword(e.target.value)}/>
          </div>
{/* _          <div className={styles.input_box}>
            <i className="fa-solid fa-lock"></i>
            <input
              type="password"
              placeholder="Confirm Password"
              required
            />
          </div> */}

          <button type="submit" onClick={submitHandler}>Sign in</button>
        

        <div className={styles.divider}>
          <span>OR</span>
        </div>

        {/* <div className={styles.social-buttons}>
          <a href="#" className={styles.google}>
            <i className="fab fa-google"></i>
          </a>

          <a href="#" className="facebook">
            <i className="fab fa-facebook-f"></i>
          </a>

          <a href="#" className="github">
            <i className="fab fa-github"></i>
          </a>
        </div> */}

        <div className={styles.login_link}>
          Need a Account ? <Link href={'/signup'}>Signup</Link>
        </div>
      </div>
    </div>
  );
}

export default LoginForm;