import { prisma } from "@/lib/prisma";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { jwtDecode } from "jwt-decode";
import { verifyToken } from "@/lib/auth";

export async function POST(req) {
  try {
    const token = cookies().get("token")?.value;

    if (!token) {
      return NextResponse.json({
        status: 401,
        message: "you are not logged in",
      });
    }
    const { email } = verifyToken(token, process.env.SECRET_KEY);
    const { carId } = await req.json();

    if (!carId) {
      return NextResponse.json({
        message: "CarId is required ",
        status: 400,
      });
    }

    const user = await prisma.user.findUnique({
      where: {
        email,
      },
    });

    if (!user) {
      return NextResponse.json({
        message: "user not found",
        status: 404,
      });
    }
    let cart = await prisma.cart.findUnique({
      where: {
        userId: user.id,
      },
    });
    // // console.log(cart);

    if (!cart) {
      cart = await prisma.cart.create({
        data: {
          userId: user.id,
        },
      });
    }

    const existingCar = await prisma.cartItem.findFirst({
      where: {
        cartId: cart.id,
        carId: carId,
      },
    });

    if (existingCar) {
      const updatedItem = await prisma.cartItem.update({
        where: { id: existingCar.id },
        data: {
          quantity: {
            increment: 1,
          },
        },
      });

      return NextResponse.json({
        message: "quantity updated ",
        data: updatedItem,
      });
    } else {
      const addItem = await prisma.cartItem.create({
        data: {
          cartId: cart.id,
          carId,
          quantity: 1,
        },
      });

      return NextResponse.json({
        message: "add to cart successfully ",
        data: addItem,
      });
    }
  } catch (err) {
    console.error("Add to cart error:", error);
    return NextResponse.json(
      {
        status: 500,
        message: "Internal Server Error",
      },
      { status: 500 },
    );
  }
}
