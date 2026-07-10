import {prisma} from '@/lib/prisma'
import { NextResponse } from 'next/server'
export async function POST(request) {
console.log(request);


    return NextResponse.json("hello")
    
}