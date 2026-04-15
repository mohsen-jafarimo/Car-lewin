import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {

  
  
  try {
    const cars = await prisma.car.findMany();
    return NextResponse.json(cars, { status: 200 });
  } catch (err) {
    console.error("GET_ALL_CARS_ERROR:", err);
    return NextResponse.json(
      { error: "خطا در دریافت لیست خودروها" },
      { status: 500 },
    );
  }
}
