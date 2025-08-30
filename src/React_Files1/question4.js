import React from "react";

// Arrow Functional Component 
const SweetsList = () => {
// Array of sweet objects with id, name, and price
  const sweets = [
    { id: 1, name: "Laddu", price: 50 },
    { id: 2, name: "Jalebi", price: 40 },
    { id: 3, name: "Rasgulla", price: 60 },
    { id: 4, name: "Gulab Jamun", price: 70 },
  ];

  return (
    <div >
      <h2 className="fw-bold">Sweets List:</h2>
      <ul  className="d-inline-block text-start">

{/* Loop through sweets array and display each sweet */}
        {sweets.map((sweet) => (
           
// key helps to identify each list item uniquely
          <li key={sweet.id}>
            {sweet.name} - Price: ₹{sweet.price}
          </li>
        ))}
      </ul>
    </div>
  );
};
export default SweetsList;

