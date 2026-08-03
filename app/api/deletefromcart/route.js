import { verifyToken } from "@/lib/auth";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
export async function DELETE(req) {
  try {
    const token = cookies().get("token").value;
    const { cartItemId } = await req.json();
    if (!token) {
      return NextResponse.json({
        message: "unauthorized",
        status: 401,
      });
    }
    const { email } = verifyToken(token, process.env.SECRET_KEY);

    const deleteItem = await prisma.cartItem.deleteMany({
      where: {
        carId: Number(cartItemId),
        cart: {
          user: { email: email },
        },
      },
    });

    if (deletedItem.count === 0) {
      return NextResponse.json(
        { error: "Item not found or access denied" },
        { status: 403 },
      );
    }

    return NextResponse.json({ message: "item deleted successfully" });
  } catch (err) {
    return NextResponse.json({ error: "Server Error" }, { status: 500 });
  }
}
