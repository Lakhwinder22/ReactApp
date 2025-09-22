import React, { useState } from "react";

const Home = () => {
  const [car, setCar] = useState({
    color: "Black",
    year: 2025,
    brand: " Tata",
  });

  const updateVal = () => {
    setCar((previousState) => {
      return { ...previousState, color: "white" };
    });
  };
  return (
    <div>
      {car.brand}
      {car.color}
      {car.year}
      <br />
      <button onClick={updateVal}>Set new value</button>
    </div>
  );
};

export default Home;
