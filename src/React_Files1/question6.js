import React from "react";

// Child Component
const CanteenItem = ({ name, price, category, available }) => {
  return (
    <div >
        <ul  className="d-inline-block text-start">
        <li> {name}  Price: ₹{price} Category: {category} Available: {available} </li>
      </ul>
    </div>
  );
};

// Parent Component to show canteen menu and details
const CanteenMenu = () => {
  return (
    <div >
      <h1>Canteen Name:<br></br> Campus Food Court</h1>
      <p><strong>Location:</strong> Block A, Ground Floor</p>
      <p><strong>Open Hours:</strong> 8:00 AM – 8:00 PM</p>
      <h2 >Canteen Menu:</h2>

      {/* Child Components for each menu item */}
      <CanteenItem name="Idli" price={30} category="Breakfast" available="No" />
      <CanteenItem name="Dosa" price={5} category="Breakfast" available="Yes" />
      <CanteenItem name="Vada" price={2} category="Snack" available="No" />
      <CanteenItem name="Poori" price={40} category="Breakfast" available="Yes" />
      <CanteenItem name="Meals" price={120} category="Lunch" available="No" />
    </div>
  );
};
export default CanteenMenu;
