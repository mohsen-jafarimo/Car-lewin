import NoAuth from "@/components/modules/NoAuth";
import Page from "@/components/template/cartPage";
import { checkAuth, verifyToken } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { cookies } from "next/headers";

const CartPage = async () => {
  const token = cookies().get("token")?.value;
  if (!token) return <NoAuth />;
  const { email } = verifyToken(token, process.env.SECRET_KEY);
  const userWithCart = await prisma.user.findUnique({
    where: { email },
    include: {
      cart: {
        include: {
          items: {
            include: {
              car: true,
            },
          },
        },
      },
    },
  });
  if (!userWithCart?.cart) {
    return <Page cartItems={[]} totalPrice={0} />;
  }

  const cartContents = userWithCart.cart.items.map((item) => ({
    cartItemId: item.id,
    quantity: item.quantity,
    carId: item.carId,
    // اطلاعات ماشین را از داخل شیء car استخراج می‌کنیم
    details: {
      id: item.car.id,
      name: item.car.name,
      brand: item.car.brand,
      price: item.car.price,
      year: item.car.year,
      image: item.car.image || null, // اگر فیلد تصویر داشتی
    },
  }));

  const totalPrice = cartContents.reduce((sum, item) => {
    return sum + item.details.price * item.quantity;
  }, 0);

  return <Page cartItems={cartContents} totalPrice={totalPrice} />;
};

export default CartPage;
