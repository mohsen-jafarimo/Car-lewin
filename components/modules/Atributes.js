import Clock from "../icons/clock";
import Easy from "../icons/Easy";
import Fast from "../icons/Fast";
import Trust from "../icons/Trust";
import styles from "./atributes.module.css";
const Atributes = () => {
  return (
    <div className={styles.container}>
      <h4 className={styles.title}>Why Us?</h4>

      <div className={styles.icons}>
        <div className={styles.card}>
          <Fast className={styles.icon} />
          <p>Fast</p>
        </div>

        <div className={styles.card}>
          <Clock className={styles.icon} />
          <p>24 - 7</p>
        </div>

        <div className={styles.card}>
          <Easy className={styles.icon} />
          <p>Easy to Get</p>
        </div>

        <div className={styles.card}>
          <Trust className={styles.icon} />
          <p>Trust</p>
        </div>
      </div>
    </div>
  );
};

export default Atributes;
