import { cookies } from "next/headers";
import { NextResponse } from "next/server";


export async function POST(req) {

    const response =NextResponse.json({success:true , message:'Logged Out Successfuly'})

    
    response.cookies.set('token' , '' ,{
        maxAge:new Date(0),
        httpOnly:true,
        path:'/'
    })
    

return response
    
}