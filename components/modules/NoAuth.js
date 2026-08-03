"use client";
import Image from "next/image";
import styles from "./noAuth.module.css";
import { useRouter } from "next/navigation";
const NoAuth = () => {
  const router = useRouter();
  return (
    <div className={styles.container}>
      <div className={styles.subContainer}>
        <div className={styles.main_Icon}>
          <Image
            src={"/png/cart2.png"}
            width={300}
            height={300}
            priority
            alt="Cart"
          />
        </div>
        <div className={styles.caption}>
          <h2>Your Cart is Empty</h2>
          <p>you do not choose any car ! Start your purchase Now </p>
          <button onClick={() => router.push("/signup")}>
            Signin And Start{" "}
          </button>
        </div>
      </div>
    </div>
  );
};

export default NoAuth;
