import CarsPage from "@/components/template/CarsPage";

export async function getData(searchParams) {
  
  const res = await fetch(`http://localhost:3000/api/cars` ,{cache:'force-cache'})

  const data = await res.json()
const filteredData = await data.filter((car) => {
    let matches = true;

    // Filter by Brand
    if (searchParams.Brand && car.brand !== searchParams.Brand) {
      matches = false;
    }

    // Filter by Price
    if (searchParams.Price) {
      if (searchParams.Price === "more-40000" && car.price <= 40000) matches = false;
      if (searchParams.Price === "less-40000" && car.price >= 40000) matches = false;
      if (searchParams.Price === "more-100000" && car.price <= 100000) matches = false;
    }

    return matches;
  });

  return filteredData
  
  
}




const Cars =async ({searchParams}) => {

  const cars = await getData(searchParams)

  
  return <CarsPage  data={cars}/>;
};

export default Cars;
