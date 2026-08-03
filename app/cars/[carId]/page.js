import CarDetailPage from "@/components/template/CarDetailPage";
import React from "react";
// export async function generateStaticParams(){
// const res = await fetch('http://localhost:3000/api/cars')
// const data = await res.json()

// const paths = data.map(item => {return {carId:item.id}})
//  console.log(paths);

// }

export async function getData(params) {
  const res = await fetch(`http://localhost:3000/api/cars/${params.carId}`, {
    next: { revalidate: 3600 },
  });
  const data = await res.json();
  return data;
}

const CarDetails = async ({ params }) => {
  const car = await getData(params);

  return <CarDetailPage {...car.data} />;
};

export default CarDetails;
