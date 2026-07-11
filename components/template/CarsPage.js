"use client";
import { useEffect, useState } from "react";
import { useRouter} from "next/navigation";
import styles from "./Cars.module.css";
import Card from "../modules/Card";

const CarsPage = ({data}) => {
  const [query, setQuery] = useState({ Brand: "", Price: "" });
const router = useRouter()
  useEffect(() => {
    console.log("hello");
  }, []);

  const changeHandler = (e) => {
    setQuery({ ...query, [e.target.name]: e.target.value });
  };

  const searchHandler = () => {
    const params = new URLSearchParams({
      Brand:query.Brand,
      Price:query.Price
    })

    router.push(`/cars?${params.toString()}`)
  };
  return (
    <div className={styles.container}>
      <h2>Cars </h2>
      <div className={styles.subContainer}>
        <div className={styles.select}>
          <select
            value={query.Brand}
            name="Brand"
            onChange={changeHandler}
          >
            <option value="">Brand</option>
            <option value="Toyota">Toyota</option>
            <option value="Honda">Honda</option>
            <option value="Ford">Ford</option>
            <option value="Tesla">Tesla</option>
            <option value="Audi">Audi</option>
            <option value="BMW">BMW</option>
            <option value="Mercedes-Benz">Mercedes-Benz</option>
          <option value="Mazda">Mazda</option>
            <option value="KIA">KIA</option>
            <option value="Hyundai">Hyundai</option>
            <option value="Nissan">Nissan</option>
            <option value="Land Rover">Land Rover</option>
            <option value="Porsche">Porsche</option>
          </select>
          <select value={query.Price} name="Price" onChange={changeHandler}>
            <option value="">Price</option>
            <option value="more-40000">More than 40000 $</option>
            <option value="less-40000">Less than 40000 $</option>
            <option value="more-100000">More than 100000 $</option>

          </select>
          <button onClick={searchHandler}>Search</button>
        </div>
        <div className={styles.cards}>
          {!data.length ? (<h3>Search Car..</h3>) : null}
          {data.map((food) => (
            <Card key={food.id} {...food} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default CarsPage;
