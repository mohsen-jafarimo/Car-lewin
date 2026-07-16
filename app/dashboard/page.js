import { verifyToken } from '@/lib/auth'
import {cookies} from 'next/headers'
import { redirect } from 'next/navigation'

export async function getStatus() {
  const token = cookies().get('token')?.value

  if(!token){
    redirect('/signin')
  }
  try {
    
    const verify = verifyToken(token , process.env.SECRET_KEY)
if(!verify) redirect('/signup')

  return verify
  } catch (err) {
    return err.message
  }
  
}

const Dashboard = async () => {
  const status = await getStatus()

  if(status.email){
    return <h3>welcome back {status.email}</h3>
  }
  
  return (
    <div>Dashboard</div>
  )
}

export default Dashboard