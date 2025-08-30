import React, { useState } from "react";

// Arrow Functional Component and having state variables 
const Phone = () => {
  const [phone, setPhone] = useState({
// useState to manage phone details

    brand: "Apple",
    model: "Iphone 16",
    price: 86999,
  });

// Function to increase the price by 3000
  const increasePrice = () => {
     setPhone({
      brand: phone.brand,   // keep brand same
      model: phone.model,   // keep model same
      price: phone.price + 3000, // only updating price
    });
  };

  return (
    <div className="container text-center mt-5">
      <h2>📱 Phone Details</h2>
      <p>
        <b>Brand: </b> {phone.brand}
      </p>
      <p>
        <b>Model: </b> {phone.model}
      </p>
      <p>
        <b>Price: </b> ₹{phone.price}
      </p>
      
{/* Button to increase price */}
      <button onClick={increasePrice} className="btn btn-primary btn-lg mt-3">
        Increase Price
      </button>
    </div>
  );
};

export default Phone;