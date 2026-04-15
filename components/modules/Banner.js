import Image from "next/image";
import styles from "./banner.module.css";
import Link from "next/link";
const Banner = () => {
  return (
    <section className={styles.banner}>
      {/* تصویر پس‌زمینه */}
      <div className={styles.imageWrapper}>
        <Image
          src="/images/Banner.jpg"
          alt="Luxury car"
          fill
          className={styles.image}
          sizes="100vw"
        />
      </div>

      {/* لایه تیره برای خوانایی متن */}
      <div className={styles.overlay} />

      {/* محتوای متنی روی تصویر */}
      <div className={styles.content}>
        <div className={styles.textContainer}>
          <h2 className={styles.title}>Discover Luxury on Wheels</h2>
          <p className={styles.description}>
            At Lewin Car, we specialize in offering a stunning collection of
            modern and luxurious vehicles that redefine elegance and
            performance.
          </p>
          <Link href="/cars" className={styles.btn}>
            View Cars
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Banner;
