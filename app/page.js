import styles from "./page.module.css";

import HomePage from "@/components/template/HomePage";

export default function Home() {
  return (
    <main className={styles.main}>
      <HomePage />
    </main>
  );
}
