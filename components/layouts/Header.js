import Link from "next/link";
import styles from "./Header.module.css";
import Signout from "../modules/Signout";
import { checkAuth } from "@/lib/auth";
import CartIcon from "../icons/cart";


function Header() {
const token = checkAuth()

  return (
    <header className={styles.header}>
      {/* ===== سمت چپ: لوگو + عنوان ===== */}
      <Link href="/" className={styles.brand}>
        <div className={styles.logoWrapper}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="size-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m21 7.5-9-5.25L3 7.5m18 0-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9"
            />
          </svg>
        </div>
        <span className={styles.brandTitle}>
          Lewin <span className={styles.brandAccent}>Car</span>
        </span>
      </Link>
  
      {/* ===== سمت راست: لینک‌های ناوبری ===== */}
      <nav className={styles.nav}>
     <div className={styles.icon}>
<Link href='/cart'><CartIcon/></Link>
     </div>
        <Link
          href="/cars"
          className={styles.navLink
          }
        >
          Cars
        </Link>
     {token ? <Signout/> : <Link href="/signup" className={styles.navLink}>Signup</Link>}
      </nav>
    </header>
  );
}

export default Header;
