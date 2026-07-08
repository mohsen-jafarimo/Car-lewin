import CarsPage from "@/components/template/CarsPage";

export async function getData() {
  const res = await fetch('http://localhost:3000/api/cars' ,{cache:'force-cache'})

  const data = await res.json()

  return data
  
  
}




const Cars =async () => {

  const cars = await getData()

  
  return <CarsPage  data={cars}/>;
};

export default Cars;
