import Link from "next/link";
import styles from "./Card.module.css";
import Image from "next/image";

function Card(props) {
  const { id, name , brand , price , country , year , speed , hp } = props;

  return (
    <div className={styles.container}>
      <Image src={`/images/${id}.jpeg`} alt={name} width={400} height={400} />
      <div className={styles.details}>
        <h4>{name} -  {brand}</h4>
        <div>
          <h4>{year}</h4>
          <h4>{speed} Km/h</h4>

          
        </div>
      </div>
      <div className={styles.price}>
   
   
          <span>{price}  $</span>
       
      
      </div>
      <Link href={`/cars/${id}`}>See Details</Link>
    </div>
  );
}

export default Card;