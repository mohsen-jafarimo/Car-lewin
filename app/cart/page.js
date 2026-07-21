import NoAuth from "@/components/modules/NoAuth"
import { checkAuth } from "@/lib/auth"

const CartPage = () => {
  const token = checkAuth()

  if(!token){
    return <NoAuth/>
  }
  return (
    <div>CartPage</div>
  )
}

export default CartPage