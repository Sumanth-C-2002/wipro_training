import React from "react";

// Functional Component
function GroceryList({items }) {

// handleAddToCart  is an arrow function is to show alert when button is clicked
  const handleAddToCart = () => {
    alert("Groceries Added to Cart!");
  };

  return (
// Main container with center alignment and margin
    <div className="text-center mt-4">   
      <h2 className="fw-bold">Groceries List:</h2>
      <ul className="d-inline-block text-start" >

{/* Loop through items array and display each item in a list */}
        {items.map((item, index) => (

// key helps to identify each element uniquely
          <li key={index} className="fw-medium">
            {item}
          </li>
        ))}
      </ul>
        <br></br>
 {/* Button to add groceries to cart, shows alert on click */}
      <button className="btn btn-outline-dark mt-3" onClick={handleAddToCart}>
        Add to Cart
      </button>
    </div>
  );
}

// Export the GroceryList component to make use in App.js
export default GroceryList;