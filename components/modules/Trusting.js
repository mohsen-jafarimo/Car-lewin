import styles from "./trusting.module.css";

const Trusting = () => {
  return (
    <div className={styles.about}>
      <details className={styles.accordion}>
        <summary>How to Buy??</summary>

        <div className={styles.content}>
          <p>
            Buying a car from our dealership is a straightforward and enjoyable
            process. First, you can browse our extensive online inventory, which
            features a wide range of vehicles to suit every taste and budget.
            Each listing includes detailed descriptions, high-quality images,
            and pricing information to help you make an informed decision. Once
            you find a car that interests you, you can easily schedule a test
            drive to experience the vehicle firsthand
          </p>

          <p>
            After selecting your desired vehicle, our friendly sales team will
            guide you through the purchasing process. We offer flexible
            financing options tailored to your needs, ensuring that you can find
            a payment plan that works for you. Our team is here to answer any
            questions you may have and provide assistance with trade-ins, if
            applicable. We believe in transparency, so there are no hidden fees
            or surprises during the transaction
          </p>

          <p>
            Once all the paperwork is completed, you will be ready to drive away
            in your new car! We take pride in providing exceptional customer
            service, and we want you to feel confident in your purchase.
            Additionally, we offer post-purchase support, including maintenance
            services and warranty options, to ensure that your vehicle remains
            in excellent condition for years to come. Thank you for choosing us
            for your automotive needs
          </p>
        </div>
      </details>
    </div>
  );
};

export default Trusting;
