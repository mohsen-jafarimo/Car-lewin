import { NextResponse } from "next/server";
import {cookies} from 'next/headers'
import { verifyToken } from "@/lib/auth";


export async function GET(req) {
   try {
    const token = cookies().get('token')?.value
    
    if(!token){
        return NextResponse.json({status:401 , message :'you are not logged in'})
    }

    const verify = verifyToken(token , process.env.SECRET_KEY)

    if(!verify){
return  NextResponse.json({status:401 , message:'the system detect you are not our member'})
    }


    return NextResponse.json({status:200 , data:verify.email})
   } catch (err) {
    return NextResponse.json({
        message:err.message,
        status:500
    })
   }
   



    return NextResponse.json("hello")
    
}