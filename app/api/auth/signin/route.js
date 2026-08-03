import { verifyPassword } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { sign } from "jsonwebtoken";
import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const { email, password } = await request.json();
    const expiration = 24 * 60 * 60;

    if (!email || !password) {
      return NextResponse.json({ status: 422, message: "invalid user Data" });
    }

    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      return NextResponse.json({ status: 404, message: "user doesnt exist! " });
    }

    const isValid = await verifyPassword(password, user.password);

    if (!isValid) {
      return NextResponse.json({
        status: 422,
        message: "username or password is incorrect",
      });
    }

    const token = sign({ email }, process.env.SECRET_KEY, {
      expiresIn: expiration,
    });

    const response = NextResponse.json({
      status: 200,
      message: "logged in",
      data: { email: user.email, id: user.id },
    });

    response.cookies.set({
      name: "token",
      value: token,
      maxAge: expiration,
      path: "/",
      httpOnly: true,
    });
    return response;
  } catch (err) {
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 },
    );
  }
}
