import {compare, hash} from 'bcryptjs'
import {  verify } from 'jsonwebtoken'
import { cookies } from 'next/headers'
async function hashPassword(password) {
 
    
    const hashedPassword = await hash(password , 10)
    return hashedPassword
}



async function verifyPassword(password , hashedPassword) {
    const isValid = await compare(password , hashedPassword)
    return isValid
}


 function verifyToken(token , secretKey){
const verifyToken = verify(token , secretKey)
return verifyToken
 } 
function checkAuth (){
const token =  cookies().get('token')?.value
return token

}
 
export {hashPassword , verifyPassword , verifyToken , checkAuth}