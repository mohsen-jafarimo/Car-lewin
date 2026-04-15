import { prisma } from "@/lib/prisma";
import { NextResponse , NextRequest } from "next/server";

export async function GET(req) {
  const url = new URL(req.url)
  const id =url.pathname.split('/')[3]
  const car = await prisma.car.findUnique({
    where:{
        id:+id
    }
  })
  if(!car){
    return NextResponse.json({errer:"the car doesnt found" , status:401})
  }
    return NextResponse.json({data:car , status:200})
}