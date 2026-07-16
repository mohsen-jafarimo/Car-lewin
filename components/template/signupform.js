"use client"
import { useEffect, useState } from "react";
import styles from  "./signup.module.css";
import { useRouter } from "next/navigation";
import Link from "next/link";
function SignupForm() {
    // const [name , setName]= useState('')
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
  const res = await fetch('/api/auth/signup' ,{
    method:'POST',
    body:JSON.stringify({
      email,
      password
    }),
    headers:{'Content-Type':'application/json'}
  })
    const data = await res.json()
    console.log(data);
    if(data.message ==="User created successfully") router.push('/login')
}

  return (
    <div className={styles.container}>
      <div className={styles.signup_card}>
        <h1>Create Account</h1>
        <p>Join us today! Its quick and easy.</p>

       
          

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

          <button type="submit" onClick={submitHandler}>Create Account</button>
        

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
          Already have an account? <Link href={'/login'}>Login</Link>
        </div>
      </div>
    </div>
  );
}

export default SignupForm;