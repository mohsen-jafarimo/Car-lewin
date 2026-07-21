import CartIcon from "../icons/cart";
import styles from "./Footer.module.css";

const Footer = () => {
  return (
    <div className={styles.footer}>
      <h4>Create by Mohsen Jafari &copy; {new Date().getFullYear()}</h4>
    
    </div>
  );
};

export default Footer;
