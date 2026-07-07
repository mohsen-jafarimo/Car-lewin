import About from "../modules/About";
import Accordions from "../modules/Accordions";
import Atributes from "../modules/Atributes";
import Banner from "../modules/Banner";
import styles from "./hempPage.module.css";
const HomePage = () => {
  return (
    <div className={styles.home}>
      <Banner />
      <Atributes />
      <Accordions />
    </div>
  );
};

export default HomePage;
