import styles from "./About.module.css";

const About = () => {
  return (
    <div className={styles.about}>
      <details className={styles.accordion}>
        <summary>Who We Are?</summary>

        <div className={styles.content}>
          <p>
            <strong>Lewin Car</strong> is a trusted car sales company dedicated
            to helping customers find the perfect vehicle at the right price. We
            offer a wide selection of quality new and pre-owned cars from
            leading brands, ensuring every customer has access to reliable and
            affordable transportation.
          </p>

          <p>
            Our team is committed to providing a transparent and hassle-free
            buying experience. From choosing the right vehicle to financing
            options and after-sales support, we work closely with every customer
            to make the car buying journey simple, enjoyable, and stress-free.
          </p>

          <p>
            At <strong>Lewin Car</strong>, customer satisfaction is at the heart
            of everything we do. We believe in building long-term relationships
            through honesty, quality service, and competitive pricing, making us
            a trusted destination for anyone looking to purchase their next
            vehicle.
          </p>
        </div>
      </details>
    </div>
  );
};

export default About;
