import Image from "next/image";
import styles from "./CarDetailPage.module.css";


function CarDetailsPage(props) {
  const {
    id,
    name,
  brand , 
  speed ,
  hp,
  price ,
  country,
  year
  } = props;

  return (
    <div className={styles.container}>
        <h2>Details</h2>
    <div className={styles.subContainer}>
 <div className={styles.image}>
        <Image src={`/images/${id}.jpeg`} alt={name} width={800} height={800}/>
     </div>
     <div className={styles.details}>
<div className={styles.name}>
    <h3>{brand}</h3>
<h3>{name}</h3>
</div>
<h3>{country} - {year}</h3>
<h3>speed : {speed} KM/H</h3>
<h3> HP: {hp}</h3>
<h3>{price} $</h3>
     </div>
     <button className={styles.orderButton}>ORDER NOW</button>
    </div>
    </div>
  );
}

export default CarDetailsPage;