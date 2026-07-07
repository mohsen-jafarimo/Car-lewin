"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./Header.module.css";

function Header() {
  const pathname = usePathname();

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
        <Link
          href="/cars"
          className={
            pathname === "/cars" ? styles.navLinkActive : styles.navLink
          }
        >
          Cars
        </Link>
        <Link
          href="/about"
          className={
            pathname === "/about" ? styles.navLinkActive : styles.navLink
          }
        >
          About
        </Link>
      </nav>
    </header>
  );
}

export default Header;
