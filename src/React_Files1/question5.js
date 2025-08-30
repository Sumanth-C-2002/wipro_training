import React, { useState } from "react";

// Array of available brands
const brands = ["Dell", "Acer", "HP", "Apple(MacBook)"];

// Arrow Functional Component
const Electronics = () => {
// useState for item name
  const [name] = useState("Laptop");
// useState for brand index
  const [brandIndex, setBrandIndex] = useState(0);
// useState for price  
  const [price, setPrice] = useState(55000);

// Function to change the brand  
  const changeBrand = () => {
    setBrandIndex((prev) => (prev + 1) % brands.length);
  };

// Function to increase the price by 3000
  const increasePrice = () => {
    setPrice((p) => p + 3000);
  };

  return (
    <div className="text-center mt-5">
      <h2 className="mb-4">🔌 Electronic Item Details</h2>
      <h4 className="mb-3">Name: {name}</h4>
      <p className="mb-1">Brand: {brands[brandIndex]}</p>
      <p className="mb-3">Price: ₹{price}</p>

{/* Button to change brand */}    
      <button className="btn btn-secondary me-2" onClick={changeBrand}>
        Change Brand
      </button>

{/* Button to increase price */}      
      <button className="btn btn-primary" onClick={increasePrice}>
        Increase Price
      </button>
    </div>
  );
};

export default Electronics;
