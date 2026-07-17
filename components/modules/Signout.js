"use client"
import { useRouter } from 'next/navigation'
import styles from './signout.module.css'
const Signout = () => {
   const router = useRouter()
const handleSignOut =async()=>{
    await fetch('/api/signout',{
        method:'POST' ,
    })
    router.push('/login')
    router.refresh()
}

  return (
   <button className={styles.btn} onClick={handleSignOut}>Signout</button>
  )
}

export default Signout