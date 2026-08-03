"use client";
import Trash from "../icons/Trash";
import NoAuth from "../modules/NoAuth";
import styles from "./cartPage.module.css";
import { useRouter } from "next/navigation";

const Page = ({ cartItems, totalPrice }) => {
  const router = useRouter();
  const handledelete = async (id) => {
    const res = await fetch("/api/deletefromcart", {
      method: "DELETE",
      body: JSON.stringify({ cartItemId: id }),
      headers: { "Content-Type": "application/json" },
    });

    const data = await res.json();
    console.log(data);
    router.refresh();
  };

  if (cartItems.length === 0) {
    return <NoAuth />;
  }

  return (
    <div className={styles.cartPage}>
      <header className={styles.cartHeader}>
        <h1>Your Shopping Cart</h1>
      </header>

      <div className={styles.cartLayout}>
        <div className={styles.cartContainer}>
          {cartItems.map((item) => (
            <div key={item.cartItemId} className={styles.cartCard}>
              <div className={styles.cardTop}>
                <div>
                  <h2>{item.details.name}</h2>
                  <span className={styles.brand}>{item.details.brand}</span>
                </div>
                <div className={styles.priceBox}>
                  ${item.details.price.toLocaleString()}
                </div>
              </div>

              <div className={styles.cardDetails}>
                <div className={styles.detailItem}>
                  <span>Year</span>
                  <strong>{item.details.year}</strong>
                </div>
                <div className={styles.detailItem}>
                  <span>Quantity</span>
                  <strong>{item.quantity}</strong>
                </div>
              </div>

              <button
                className={styles.removeBtn}
                onClick={() => handledelete(item.details.id)}
              >
                <span>Remove</span>
                <span className={styles.trash}>
                  <Trash />
                </span>
              </button>
            </div>
          ))}
        </div>

        <aside className={styles.cartSummary}>
          <h3>Summary</h3>
          <div className={styles.summaryRow}>
            <span>Total Price</span>
            <strong>${totalPrice.toLocaleString()}</strong>
          </div>
          <button className={styles.checkoutBtn}>Checkout</button>
        </aside>
      </div>
    </div>
  );
};

export default Page;
